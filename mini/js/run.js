// Una impresión: reglas puras, sin pantalla. El juego la dibuja y las pruebas la juegan solas.
{
const D = typeof module !== 'undefined' ? require('./data.js') : self.DATA, F = D.field, TAU = Math.PI * 2;
const seeded = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const tab = (t, a, n) => n < t.length ? t[n] : t[t.length - 1] * a ** (n - t.length + 1);
const hpOf = n => tab(D.hp.table, D.hp.after, n), valOf = n => D.val.base * D.val.grow ** n;

class Run {
  constructor(S, stage, opt = {}) {
    this.S = { ...S }; this.stage = stage; this.scale = stage % 6; this.opt = opt; this.hp0 = opt.hp || hpOf(stage);
    const seed = opt.seed ?? Math.floor(Math.random() * 1e9); this.rng = seeded(seed); this.crng = seeded(seed + 77); this.frng = seeded(seed + 991);
    this.t = this.S.time; this.max = this.S.time; this.extra = 0; this.clock = 0; this.x = 0; this.z = 1.5; this.pieces = []; this.puddles = []; this.drones = []; this.queue = []; this.knots = [];
    this.coins = 0; this.done = 0; this.combo = 0; this.comboT = 0; this.bestCombo = 0; this.fever = 0; this.turbo = 0; this.xp = 0; this.lv = 0; this.need = D.level.first;
    this.cards = {}; this.fused = []; this.offer = null; this.rerolls = this.S.reroll; this.pt = 0; this.pulses = 0; this.sp = 0; this.swT = 4; this.goldT = 5; this.knT = 5; this.lastN = 0;
    this.boss = null; this.bossN = 0; this.bossAt = D.boss.at[this.scale]; this.bossBest = 0; this.over = false; this.events = []; this.uid = 0; this.sweep = null; this.sa = 0; this.busy = true;
    this.stats = { done:0, total:0, combo:0, gold:0, turbo:0, cards:0, best:0, boss:0, fused:0, clean:0, knot:0 }; this.counts = {};
    for (let i = 0; i < this.S.start; i++) this.gift();
    for (let i = 0; i < this.count() * .85; i++) this.spawn();
  }
  c(k) { return this.cards[k] || 0; }
  e(k) { return this.c(k) * this.up(k); } // nivel de la carta con su mejora permanente
  up(k) { return 1 + D.cardUp.each * ((this.S.up && this.S.up[k]) || 0); }
  has(f) { return this.fused.includes(f); }
  ev(type, o) { this.events.push({ type, ...o }); }
  flow() { return this.S.flow * 1.35 ** this.e('hot'); }
  rad() { return this.S.rad * (1 + .16 * this.e('wide') + .06 * this.e('mag')) * (this.turbo > 0 ? 1.3 : 1); }
  rate() { return this.S.rate * 1.2 ** this.e('fast') * (this.turbo > 0 ? 1.7 : 1); }
  count() { return Math.min(64, this.S.count * (1 + .3 * this.e('rain'))); }

  // ---- piezas ----
  spawn(o = {}) {
    const r = this.rng, top = Math.min(5, 1 + Math.floor(this.done / 9) + this.S.big); let k = o.k;
    if (k === undefined) { let sum = 0; for (let i = 0; i <= top; i++) sum += D.weights[i]; let x = r() * sum; k = 0; while (k < top && (x -= D.weights[k]) > 0) k++; }
    // Mientras más terminas en una impresión, más duras y valiosas llegan
    const deep = this.done / 50, hp = this.hp0 * D.hp.piece[k] * (1 + deep ** 1.5), size = .5 + k * .075, a = r() * TAU, v = this.scale === 2 ? 1.15 : .22;
    let x = o.x, z = o.z; if (x === undefined) for (let tries = 0; tries < 6; tries++) { x = (r() * 2 - 1) * F.x; z = F.z0 + r() * (F.z1 - F.z0); if (this.pieces.every(p => (p.x - x) ** 2 + (p.z - z) ** 2 > 1.1)) break; }
    const p = { id:++this.uid, i:this.scale * 6 + k, k, x, z, r:size, hp, max:hp, val:valOf(this.stage) * D.val.piece[k] * (1 + deep * .4), gold:o.gold || r() < this.S.gold + .08 * this.e('gold'), vx:Math.cos(a) * v, vz:Math.sin(a) * v, age:0, hit:0, rot:r() * TAU, shield:0, child:!!o.child };
    if (this.scale === 2 && k >= 2) { p.vx = Math.sign(p.vx) * (1.4 + r()); p.vz *= .15; }
    if (this.scale === 3 && k >= 2 && r() < .3) p.shield = 2;
    this.pieces.push(p); return p;
  }
  spawnBoss() {
    const n = this.bossN, hp = this.hp0 * D.boss.hp[this.scale] * (this.stage > 5 ? D.boss.later : 1) * 3.2 ** n;
    this.boss = { id:++this.uid, boss:true, i:36 + this.scale, k:5, x:0, z:-2, r:1.55, hp, max:hp, val:valOf(this.stage) * D.boss.val * 2.6 ** n, vx:.35, vz:.1, age:0, hit:0, rot:0, shield:0, gold:false };
    this.pieces.push(this.boss); this.addTime(D.boss.bonus); this.ev('boss', { n });
  }
  // El tiempo extra rinde cada vez menos: ninguna impresión dura para siempre
  addTime(s) { s *= Math.max(0, 1 - this.extra / 30); this.extra += s; this.t += s; this.max = Math.max(this.max, this.t); }
  hit(p, amt, src = 'main') {
    if (p.dead || p.age < .12) return;
    if (p.shield) { if (src !== 'main') return; p.shield--; p.hit = 1; this.ev(p.shield ? 'clank' : 'crack', { p }); return; }
    const crit = this.frng() < this.S.crit; if (crit) amt *= 3; if (p.boss) amt *= this.S.boss;
    amt = Math.min(amt, p.hp); p.hp -= amt; if (!p.boss) p.stuck = true; p.hit = 1; this.ev('hit', { p, amt, crit, src });
    if (p.boss) this.bossBest = Math.max(this.bossBest, this.bossN ? 1 : 1 - p.hp / p.max);
    if (p.hp <= p.max * 1e-9) this.finish(p);
  }
  finish(p) {
    p.dead = true; this.done++; this.combo++; this.comboT = this.S.cw; this.bestCombo = Math.max(this.bestCombo, this.combo);
    const gain = p.val * this.S.val * (p.gold ? D.gold : 1) * (1 + Math.min(this.combo, D.comboCap) * this.S.cv) * (this.turbo > 0 ? 2 : 1);
    this.coins += gain; if (!p.boss) this.counts[p.i] = (this.counts[p.i] || 0) + 1;
    const st = this.stats; st.total = st.done = this.done; st.combo = this.bestCombo; if (p.gold) st.gold++; if (!st.knot) st.clean = this.done;
    this.ev('done', { p, gain });
    this.addTime(this.S.save + .05 * this.e('spool')); if (this.has('motor') && this.done % 8 === 0) this.addTime(1);
    if (p.boss) { this.boss = null; this.bossN++; st.boss++; this.bossAt = Math.round(this.done + this.bossAt * 1.1); this.addTime(5); this.ev('bossDone', { p, n:this.bossN }); }
    if (this.S.turbo && this.turbo <= 0) { this.fever += (p.gold ? 3 : 1) + (p.boss ? 8 : 0); if (this.fever >= 22) { this.fever = 0; this.turbo = this.S.turboT; st.turbo++; this.ev('turbo'); } }
    if (this.S.cards) { this.xp += (1 + p.k * .25) * this.S.xp; if (this.xp >= this.need && !this.offer) this.levelUp(); }
    const f = this.flow(); if (this.c('boom')) this.queue.push({ at:this.clock + .05, k:'boom', x:p.x, z:p.z, d:f * (.7 + .5 * this.c('boom')) * this.up('boom'), r:1.05 + .17 * this.c('boom') });
    if (this.c('zap')) this.queue.push({ at:this.clock + .07, k:'zap', x:p.x, z:p.z, d:f * (1 + .35 * this.c('zap')) * this.up('zap'), n:1 + this.c('zap') });
    if (this.scale === 5 && !p.child && p.k >= 3 && !p.boss) for (let i = 0; i < 2; i++) this.spawn({ k:i, x:p.x + (i ? .5 : -.5), z:p.z, child:true });
  }

  // ---- cartas ----
  deck() { return Object.keys(D.cards).filter(k => (!D.cards[k].need || this.opt.all || this.S.deck.includes(k)) && this.c(k) < D.cardMax); }
  deal() {
    const pool = this.deck(), out = [], fu = Object.keys(D.fusions).find(f => !this.has(f) && D.fusions[f].of.every(k => this.c(k) >= 2)); if (fu) out.push('+' + fu);
    // Lo que ya tienes sale un poco más: ayuda a completar una estrategia
    while (out.length < this.S.choice && pool.length) { const w = pool.map(k => this.c(k) ? 1.7 : 1); let x = this.crng() * w.reduce((a, b) => a + b, 0), i = 0; while (i < pool.length - 1 && (x -= w[i]) > 0) i++; out.push(pool.splice(i, 1)[0]); }
    return out;
  }
  levelUp() { const o = this.deal(); if (!o.length) { this.xp = -1e9; return; } this.xp -= this.need; this.lv++; this.need = D.level.first + D.level.step * this.lv * (1 + this.lv * .12); this.offer = o; this.ev('level'); }
  reroll() { if (!this.offer || this.rerolls < 1) return false; this.rerolls--; this.offer = this.deal(); return true; }
  gift() { const p = Object.keys(D.cards).filter(k => (!D.cards[k].need || this.S.deck.includes(k)) && this.c(k) < 2); const k = p[Math.floor(this.crng() * p.length)]; this.cards[k] = this.c(k) + 1; }
  pick(k) {
    if (!this.offer || !this.offer.includes(k)) return; this.offer = null; this.stats.cards++;
    if (k[0] === '+') { this.fused.push(k.slice(1)); this.stats.fused++; this.ev('fusion', { k:k.slice(1) }); }
    else { this.cards[k] = this.c(k) + 1; this.stats.best = Math.max(this.stats.best, this.cards[k]); if (k === 'spool') this.addTime(4); }
    this.addTime(1); if (this.xp >= this.need) this.levelUp();
  }

  // ---- paso ----
  area(x, z, r, d, src) { for (const p of [...this.pieces]) if (!p.dead && (p.x - x) ** 2 + (p.z - z) ** 2 < (r + p.r * .75) ** 2) this.hit(p, d, src); }
  near(x, z, n = 1, max = 99) { return this.pieces.filter(p => !p.dead && p.age > .15 && !p.shield).map(p => [p, (p.x - x) ** 2 + (p.z - z) ** 2]).filter(a => a[1] < max * max).sort((a, b) => a[1] - b[1]).slice(0, n).map(a => a[0]); }
  step(dt, tx = this.x, tz = this.z) {
    if (this.over || this.offer) return;
    this.clock += dt; this.t -= dt * (this.busy ? 1 : D.drain); const e = 1 - Math.exp(-dt * 26); this.x += (tx - this.x) * e; this.z += (tz - this.z) * e;
    if (this.comboT > 0 && (this.comboT -= dt) <= 0) { if (this.combo > 4) this.ev('comboEnd', { n:this.combo }); this.combo = 0; }
    if (this.turbo > 0 && (this.turbo -= dt) <= 0) this.ev('turboEnd');
    this.move(dt);
    const f = this.flow(), R = this.rad(), beat = 1 / this.rate(); this.pt += dt;
    if (this.pt >= beat) { this.pt = Math.min(this.pt - beat, beat); this.pulses++;
      const ec = this.c('echo'), big = ec && this.pulses % (8 - ec) === 0; this.ev('pulse', { r:big ? R * 1.7 : R, big });
      this.busy = this.pieces.some(p => (p.x - this.x) ** 2 + (p.z - this.z) ** 2 < (R + p.r * .75) ** 2);
      this.area(this.x, this.z, big ? R * 1.7 : R, big ? f * 3 * this.up('echo') : f, 'main');
      if (this.has('sun')) for (const p of [...this.pieces]) this.hit(p, f * .14, 'sun');
      const sn = this.c('sat'), sr = R + (this.has('ring') ? 1.5 : .75); for (let i = 0; i < sn; i++) { const a = this.sa + i * TAU / sn, x = this.x + Math.cos(a) * sr, z = this.z + Math.sin(a) * sr; this.area(x, z, .55, f * .65 * this.up('sat'), 'sat'); if (this.has('ring') && this.pulses % 3 === 0) this.puddle(x, z); }
      if (this.c('trail') && this.pulses % 2 === 0) this.puddle(this.x, this.z);
      for (const u of this.puddles) this.area(u.x, u.z, u.r, f * (.16 + .07 * this.c('trail')) * this.up('trail'), 'trail');
    }
    this.sa += dt * 2.6; for (const u of this.puddles) u.t -= dt; this.puddles = this.puddles.filter(u => u.t > 0);
    // drones
    const dn = this.c('drone') * (this.has('swarm') ? 2 : 1); while (this.drones.length < dn) this.drones.push({ x:this.x, z:this.z, cd:this.drones.length * .1, tg:null });
    for (const d of this.drones) { if (!d.tg || d.tg.dead) d.tg = this.near(d.x, d.z, 6)[Math.floor(this.frng() * 6)] || this.near(d.x, d.z)[0] || null; if (d.tg) { const dx = d.tg.x - d.x, dz = d.tg.z - d.z, l = Math.hypot(dx, dz) || 1, s = Math.min(l, 6 * dt); if (l > .7) { d.x += dx / l * s; d.z += dz / l * s; } if ((d.cd -= dt) <= 0 && l < 1.2) { d.cd = .34; this.ev('shot', { x:d.x, z:d.z, p:d.tg }); const p = d.tg; this.hit(p, f * .55 * this.up('drone'), 'drone'); if (this.has('swarm')) this.area(p.x, p.z, .9, f * .3, 'swarm'); } } }
    // rodillo
    if (this.c('sweep')) { if (!this.sweep && (this.swT -= dt) <= 0) { this.swT = 4; this.sweep = { z:F.z0 - .5, hit:new Set() }; this.ev('sweep'); } if (this.sweep) { const w = this.sweep; w.z += dt * 13; for (const p of [...this.pieces]) if (p.z < w.z && !w.hit.has(p.id)) { w.hit.add(p.id); this.hit(p, f * (1 + this.c('sweep')) * this.up('sweep'), 'sweep'); if (this.has('hole') && !p.boss) p.pull = .5; } if (w.z > F.z1 + .5) this.sweep = null; } }
    if (this.has('midas') && (this.goldT -= dt) <= 0) { this.goldT = 5; for (let i = 0; i < 4; i++) this.spawn({ gold:true }); }
    // efectos encadenados, con un instante de retraso para que se vean
    for (let g = 0; g < 60 && this.queue.length && this.queue[0].at <= this.clock; g++) { const q = this.queue.shift();
      if (q.k === 'boom') { this.ev('boom', q); this.area(q.x, q.z, q.r, q.d, 'boom'); }
      else { const l = this.near(q.x, q.z, q.n, 3.4); this.ev('zap', { x:q.x, z:q.z, to:l.map(p => [p.x, p.z]) }); for (const p of l) { this.hit(p, q.d, 'zap'); if (this.has('chain')) this.area(p.x, p.z, .9, q.d * .5, 'chain'); } } }
    this.pieces = this.pieces.filter(p => !p.dead);
    const n = this.count(), have = this.pieces.length; if (have < n) { this.sp += dt * this.S.spawn * (1 + .3 * this.c('rain')) * (.4 + 1.3 * (n - have) / n); while (this.sp >= 1) { this.sp--; this.spawn(); } } else this.sp = 0;
    if (!this.boss && this.done >= this.bossAt) this.spawnBoss();
    if (this.scale >= 1 && !this.opt.noKnots) { if ((this.knT -= dt) <= 0 && this.knots.length < 2 + Math.floor(this.scale / 2)) { this.knT = 4.5; const s = this.rng() < .5 ? -1 : 1; this.knots.push({ x:s * (F.x + .4), z:F.z0 + 1 + this.rng() * (F.z1 - F.z0 - 2), vx:-s * (.7 + .4 * this.rng()), vz:(this.rng() - .5) * .8, age:0, id:++this.uid }); }
      for (const k of this.knots) { k.x += k.vx * dt; k.z += k.vz * dt; k.age += dt; if (k.age > .5 && Math.hypot(k.x - this.x, k.z - this.z) < .62) { k.dead = true; if (this.S.knot) { this.coins += valOf(this.stage) * 4 * this.S.val; this.ev('snip', { k }); } else { this.t -= 1.5; this.stats.knot++; this.ev('knot', { k }); } } if (k.age > 2 && Math.abs(k.x) > F.x + .5) k.dead = true; } this.knots = this.knots.filter(k => !k.dead); }
    if (this.t <= 0) { this.t = 0; this.over = true; this.ev('end'); }
  }
  puddle(x, z) { if (this.puddles.length < 26) this.puddles.push({ x, z, r:.62, t:2.2 }); }
  move(dt) {
    const P = this.pieces, mr = this.rad() * 2.3, mg = this.e('mag');
    for (const p of P) { p.age += dt; p.hit = Math.max(0, p.hit - dt * 6);
      if (p.stuck) { p.vx = p.vz = 0; p.pull = 0; continue; } // la primera capa pega la pieza a la cama
      if (this.scale === 4 && !p.boss) { const w = .16 + .05 * p.k, z = p.z + 1; p.vx = -z * w; p.vz = p.x * w; if (Math.hypot(p.x, z) > 3.6) { p.vx -= p.x * .12; p.vz -= z * .12; } }
      p.x += p.vx * dt; p.z += p.vz * dt; if (mg || p.pull > 0) { const dx = this.x - p.x, dz = this.z - p.z, l = Math.hypot(dx, dz) || 1; let s = 0; if (p.pull > 0) { p.pull -= dt; s = 6; } else if (l < mr && l > .4 && !p.boss) s = .55 + .4 * mg; s = Math.min(s * dt, Math.max(0, l - .4)); p.x += dx / l * s; p.z += dz / l * s; }
      const X = F.x - (p.boss ? 1 : 0); if (p.x < -X) { p.x = -X; p.vx = Math.abs(p.vx); } if (p.x > X) { p.x = X; p.vx = -Math.abs(p.vx); } if (p.z < F.z0) { p.z = F.z0; p.vz = Math.abs(p.vz); } if (p.z > F.z1) { p.z = F.z1; p.vz = -Math.abs(p.vz); } }
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j], dx = b.x - a.x, dz = b.z - a.z, m = (a.r + b.r) * .85, q = dx * dx + dz * dz; if (q < m * m && q > 1e-6) { const l = Math.sqrt(q), s = (m - l) * Math.min(1, dt * 5) / l * .5; if (!a.boss && !a.stuck) { a.x -= dx * s; a.z -= dz * s; } if (!b.boss && !b.stuck) { b.x += dx * s; b.z += dz * s; } } }
  }
}
const api = { Run, seeded, hpOf, valOf, costOf:n => tab(D.costs, D.costAfter, n) }; if (typeof module !== 'undefined') module.exports = api; else Object.assign(self, api);
}
