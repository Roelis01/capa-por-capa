// Progreso permanente: árbol, taller, misiones, colección y guardado. Sin pantalla.
{
const N = typeof module !== 'undefined', D = N ? require('./data.js') : self.DATA, { valOf, costOf, hpOf } = N ? require('./run.js') : self;
const MUL = ['flow','rate','val','spawn','idle','boss','xp'], NP = D.pieces.length;
const fin = (x, hi = 1e300) => Number.isFinite(x) ? Math.min(hi, Math.max(0, x)) : 0, int = (x, hi = 1e9) => Math.floor(fin(x, hi));

class Meta {
  constructor(saved) { this.s = Meta.clean(saved) || Meta.fresh(); this.fillMissions(); this.stats(); }
  static fresh() { return { v:1, coins:0, gears:0, earned:0, nodes:{}, stage:0, top:0, fill:{}, hp:[3], cost:[1], counts:Array(NP).fill(0), shop:Array(NP).fill(0), bin:0, laws:[], lawDue:0, fus:[], mat:'pla', up:{}, seen:[], tips:[], missions:[], mdone:0, runs:0, tries:0, total:0, combo:0, secs:0, bosses:0, daily:{ day:'', best:0, streak:0 }, opt:{ fx:true, music:true, vib:true, nums:true }, t:Date.now() }; }
  static clean(d) {
    if (!d || typeof d !== 'object' || d.v !== 1) return null; const f = Meta.fresh();
    for (const k of ['coins','earned','bin','secs']) f[k] = fin(d[k]); for (const k of ['gears','mdone','runs','tries','total','combo','bosses','lawDue']) f[k] = int(d[k]);
    f.top = int(d.top, 300); f.stage = Math.min(f.top, int(d.stage));
    for (const k in D.nodes) { const v = int(d.nodes && d.nodes[k], D.nodes[k].max); if (v) f.nodes[k] = v; }
    for (const k of ['counts','shop']) f[k] = f[k].map((_, i) => Array.isArray(d[k]) ? int(d[k][i], k === 'shop' ? 1500 : 1e12) : 0);
    if (D.materials.some(m => m.id === d.mat && m.at <= f.top)) f.mat = d.mat;
    for (const k in D.cards) { const v = int(d.up && d.up[k], D.cardUp.cost.length); if (v) f.up[k] = v; }
    if (d.fill && typeof d.fill === 'object') for (const k in d.fill) if (/^\d{1,3}$/.test(k)) f.fill[k] = fin(d.fill[k], 1);
    for (let n = 0; n <= f.top; n++) for (const [k, t] of [['hp', hpOf], ['cost', costOf]]) { const v = Array.isArray(d[k]) ? d[k][n] : 0; f[k][n] = Number.isFinite(v) && v > 0 ? v : t(n); }
    const list = (a, ok) => Array.isArray(a) ? a.filter(ok).slice(0, 400) : [];
    f.laws = list(d.laws, x => D.laws.some(l => l.id === x)); f.fus = list(d.fus, x => D.fusions[x]); f.seen = list(d.seen, x => typeof x === 'string'); f.tips = list(d.tips, x => typeof x === 'string');
    f.missions = list(d.missions, m => m && D.missions.some(x => x.id === m.id)).slice(0, 3).map(m => ({ id:m.id, n:Math.max(1, int(m.n)), have:fin(m.have), pay:int(m.pay, 9) }));
    if (d.daily && typeof d.daily === 'object') f.daily = { day:String(d.daily.day || '').slice(0, 10), best:int(d.daily.best, 1e12), streak:int(d.daily.streak) };
    for (const k in f.opt) f.opt[k] = !(d.opt && d.opt[k] === false); f.t = Math.min(Date.now(), fin(d.t)) || Date.now(); return f;
  }
  stats() {
    const S = { ...D.base, deck:[], up:this.s.up };
    const put = (k, v, n) => { if (k === 'card') S.deck.push(v); else if (k === 'cards' || k === 'turbo') S[k] = true; else if (MUL.includes(k)) S[k] *= v ** n; else S[k] += v * n; };
    for (const id in this.s.nodes) { const d = D.nodes[id]; put(d.eff, d.v, this.s.nodes[id]); }
    for (const l of this.s.laws) put(...D.laws.find(x => x.id === l).eff, 1);
    S.val *= 1 + D.starVal * this.starSum(); return this.S = S;
  }
  // Una etapa nueva arranca justo donde termina tu fuerza: ni pared ni paseo, seas hábil o no
  anchor(n) { const S = this.S, A = D.anchor, one = l => Math.max(1, l); this.s.hp[n] = Math.max(this.s.hp[n - 1] * 1.5, S.flow * S.rate * (1 + 2 * S.crit) / D.base.rate * D.hp.table[0] * A.hp[Math.min(n, 6)]); this.s.cost[n] = Math.max(this.s.cost[n - 1] * 4, valOf(n) * S.val * A.cost[Math.min(n, 6)] * one(S.gold * 5 + 1)); }
  // Práctica: si una etapa se resiste, cada intento de más la hace un poco más fácil. Así nadie se queda atorado
  ease(n = this.s.stage) { return n === this.s.top ? Math.max(D.ease.min, D.ease.each ** Math.max(0, this.s.tries - D.ease.from)) : 1; }
  runFor(n = this.s.stage) { return { hp:this.s.hp[n] * this.ease(n) }; }
  // ---- árbol ----
  lv(id) { return this.s.nodes[id] || 0; }
  cost(id) { const n = D.nodes[id]; return n.gear ? n.cost : Math.ceil(n.cost * this.s.cost[n.s] * (n.max === 999 ? 2.6 : D.treeGrow) ** this.lv(id)); }
  open(id) { const n = D.nodes[id]; return this.s.top >= n.s && (!n.req || this.lv(n.req) > 0); }
  can(id) { const n = D.nodes[id]; return this.open(id) && this.lv(id) < n.max && this.cost(id) <= (n.gear ? this.s.gears : this.s.coins); }
  buy(id) { if (!this.can(id)) return false; this.s[D.nodes[id].gear ? 'gears' : 'coins'] -= this.cost(id); this.s.nodes[id] = this.lv(id) + 1; this.stats(); return true; }
  buyable() { return Object.keys(D.nodes).filter(id => this.can(id)); }
  // ---- material ----
  mats() { return D.materials.filter(m => m.at <= this.s.top); }
  mat() { return D.materials.find(m => m.id === this.s.mat); }
  runStats() { const S = { ...this.S }, m = this.mat().mul; for (const k in m) S[k] *= m[k]; return S; }
  // ---- cartas ----
  cardHave(k) { return !D.cards[k].need || this.S.deck.includes(k); }
  upCost(k) { return D.cardUp.cost[this.s.up[k] || 0]; }
  upBuy(k) { const c = this.upCost(k); if (!c || !this.cardHave(k) || c > this.s.gears) return false; this.s.gears -= c; this.s.up[k] = (this.s.up[k] || 0) + 1; this.stats(); return true; }
  // ---- colección y taller ----
  starsOf(i) { return D.stars.filter(n => this.s.counts[i] >= n).length; }
  starSum() { let n = 0; for (let i = 0; i < NP; i++) n += this.starsOf(i); return n; }
  shopOpen() { return this.s.top > 0; }
  pv(i) { const p = D.pieces[i]; const s = Math.min(p.s, this.s.top); return this.s.cost[s] / D.anchor.cost[s] * D.val.piece[p.k]; }
  shopCost(i) { return Math.ceil(this.pv(i) * D.shop.cost * D.shop.g ** this.s.shop[i]); }
  shopRate(i, l = this.s.shop[i]) { return l ? this.pv(i) * D.shop.rate * l * 2 ** Math.floor(l / 10) * (1 + D.shop.star * this.starsOf(i)) * this.S.idle : 0; }
  income() { let x = 0; for (let i = 0; i < NP; i++) x += this.shopRate(i); return x; }
  shopBuy(i) { const c = this.shopCost(i); if (!this.shopOpen() || !this.s.counts[i] || c > this.s.coins) return false; this.s.coins -= c; this.s.shop[i]++; return true; }
  shopBest() { let best = -1, w = Infinity; for (let i = 0; i < NP; i++) if (this.s.counts[i]) { const l = this.s.shop[i], c = this.shopCost(i), to = Math.floor(l / 10) * 10 + 10; let q = c / (this.shopRate(i, l + 1) - this.shopRate(i, l)); if (to - l <= 3) q = Math.min(q, c * (to - l) * 1.2 / (this.shopRate(i, to) - this.shopRate(i, l))); if (c <= this.s.coins && q < w) { w = q; best = i; } } return best; }
  shopAll() { let n = 0; const cap = this.s.coins * .5; let spent = 0; for (; n < 400; n++) { const i = this.shopBest(); if (i < 0) break; const c = this.shopCost(i); if (spent + c > cap && n) break; if (c > cap) break; this.shopBuy(i); spent += c; } return n; }
  tick(dt) { if (dt > 0) this.s.bin = Math.min(this.income() * 3600 * D.shop.hours + 1e-9, this.s.bin + this.income() * dt); }
  away(now = Date.now()) { const dt = Math.max(0, (now - this.s.t) / 1000), was = this.s.bin; this.s.t = now; if (dt > 0) this.tick(dt); return { secs:dt, got:Math.max(0, this.s.bin - was) }; }
  collect() { const x = this.s.bin; this.s.bin = 0; this.s.coins += x; this.s.earned += x; return x; }
  // ---- misiones ----
  mOpen() { return this.s.runs >= 4; }
  has(k) { return !k || (k === 'gold' ? this.S.gold > 0 : k === 'turbo' ? this.S.turbo : k === 'cards' ? this.S.cards : k === 'fuse' ? this.s.top >= 1 && this.S.deck.length > 0 : k === 'knots' ? this.s.top >= 1 : true); }
  fillMissions() { this.S || this.stats(); const m = this.s.missions, sc = Math.min(8, this.s.top); while (m.length < 3) { const pool = D.missions.filter(x => this.has(x.need) && !m.some(y => y.id === x.id) && x.id !== this.lastM); const x = pool[Math.floor(Math.random() * pool.length)]; m.push({ id:x.id, n:x.n(sc), have:0, pay:D.missionPay[Math.floor(Math.random() * 2)] }); } }
  claim(k) { const m = this.s.missions[k]; if (!m || m.have < m.n) return 0; this.s.gears += m.pay; this.s.mdone++; this.lastM = m.id; this.s.missions.splice(k, 1); this.fillMissions(); const x = this.s.missions.pop(); this.s.missions.splice(k, 0, x); return m.pay; }
  // ---- fin de una impresión ----
  apply(run) {
    const s = this.s, out = { coins:run.coins, stage:run.stage, newStage:false, gears:0, found:[], stars:0 }, before = this.starSum();
    s.coins += run.coins; s.earned += run.coins; s.runs++; s.total += run.done; s.secs += run.clock; s.combo = Math.max(s.combo, run.bestCombo); s.bosses += run.bossN;
    for (const i in run.counts) { if (!s.counts[i]) out.found.push(+i); s.counts[i] += run.counts[i]; }
    out.record = run.bossBest > (s.fill[run.stage] || 0); s.fill[run.stage] = Math.max(s.fill[run.stage] || 0, run.bossBest);
    if (run.stage === s.top) s.tries++;
    if (run.bossN) { out.gears = run.bossN; if (run.stage === s.top) { s.tries = 0; s.top++; s.stage = s.top; this.anchor(s.top); out.newStage = true; out.gears += 3; if (s.top % 6 === 0) s.lawDue++; } } s.gears += out.gears;
    for (const f of run.fused) if (!s.fus.includes(f)) { s.fus.push(f); out.newFus = true; }
    if (this.mOpen()) for (const m of s.missions) { const d = D.missions.find(x => x.id === m.id), v = run.stats[m.id] || 0; m.have = d.how === 'max' ? Math.max(m.have, v) : m.have + v; }
    this.stats(); out.stars = this.starSum() - before; return out;
  }
  lawChoices() { const k = this.s.laws.length, r = (k * 7 + 3) % D.laws.length; return [0, 1, 2].map(i => D.laws[(r + i * 2 + (k % 2 && i === 2 ? 1 : 0)) % D.laws.length]).filter((x, i, a) => a.indexOf(x) === i); }
  takeLaw(id) { if (!this.s.lawDue || !D.laws.some(l => l.id === id)) return; this.s.laws.push(id); this.s.lawDue--; this.stats(); }
  // ---- reto del día: mismas reglas y mismas piezas para todos ----
  static today(d = new Date()) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
  static dailyRun(day = Meta.today()) { let h = 7; for (const c of day) h = Math.imul(h, 31) + c.charCodeAt(0) | 0; h = Math.abs(h); const sc = h % 5;
    return { stage:sc, opt:{ seed:h, all:true, daily:day }, S:{ ...D.base, flow:.8 * hpOf(sc), rate:4, rad:1.35, time:40, count:22, spawn:6, val:10 / D.val.grow ** sc, gold:.05, crit:.05, cards:true, turbo:true, choice:3, reroll:1, deck:[] } }; }
  applyDaily(run) { const d = this.s.daily, day = run.opt.daily, score = Math.round(run.coins), first = d.day !== day, y = new Date(day + 'T12:00'); y.setDate(y.getDate() - 1); if (first) { d.streak = d.day === Meta.today(y) ? d.streak + 1 : 1; d.day = day; d.best = 0; } const rec = score > d.best; d.best = Math.max(d.best, score); const gears = first ? 4 + Math.min(4, d.streak) : 0; this.s.gears += gears; return { score, rec, first, gears, best:d.best, streak:d.streak }; }
}
if (N) module.exports = Meta; else self.Meta = Meta;
}
