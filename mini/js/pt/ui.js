// Pantallas, dedo, guardado y ciclo principal.
{
const D = DATA, $ = s => document.querySelector(s), KEY = 'imprimetodo.v1', { fmt, time, pic, stageName } = Pages, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const enc = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))), dec = s => JSON.parse(decodeURIComponent(escape(atob(s.trim())))), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
let G, run = null, tab = 'home', paused = false, tx = 0, tz = 1.5, acc = 0, last = 0, started = false, intro = false, lowS = 0, buyN = 0, noSave = false, slowN = 0, frames = 0, wake = 0, keys = {}, shownCoins = 0, tour = '';
// Dentro del simulador: el taller manda cuánto se puede ganar y el pedido relámpago, y aquí se ve
let taller = null, pago = null; const avisa = o => { try { if (parent !== self) parent.postMessage(o, '*'); } catch {} }, fin = r => { pago = null; avisa({ imprimeTodo:'fin', piezas:r.done, racha:r.bestCombo }); };
const pesos = () => !pago ? '' : `<div class="bl"><div><b>${pago.x ? `+$${pago.x} para seu negócio` : 'Você já recebeu o de hoje'}</b><p>${pago.reto ? `Inclui $${pago.reto} do pedido relâmpago. ` : ''}${pago.queda ? `Hoje você ainda pode ganhar $${pago.queda}.` : 'Amanhã você volta a receber. Pode continuar jogando.'}</p></div></div>`;
addEventListener('message', e => { if (e.source !== parent || parent === self || !e.data) return; if (e.data.taller) { taller = e.data.taller; if (taller.pago) pago = { ...taller.pago, queda:taller.queda }; }
  if (e.data.imprimeTodo === 'atras' && G) return avisa({ imprimeTodo:'atras', hecho:atras() });
  if (e.data.imprimeTodo === 'salir') { if (run && !run.over) { fin(run); run.opt.daily ? G.applyDaily(run) : G.apply(run); run.over = true; run = null; } paused = true; if (G) save(); noSave = true; avisa({ imprimeTodo:'adios' }); } });
const buzz = p => { if (G.s.opt.vib) try { navigator.vibrate && navigator.vibrate(p); } catch {} };
const say = t => { const p = document.createElement('p'); p.textContent = t; $('#toasts').append(p); while ($('#toasts').children.length > 2) $('#toasts').firstChild.remove(); setTimeout(() => p.remove(), 3200); };
const shout = t => { const e = $('#shout'); e.textContent = t; e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); };
function save() { if (noSave) return; G.s.t = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(G.s)); } catch {} }
const sheet = h => { $('#sheet').innerHTML = h; $('#sheet').hidden = false; $('#sheet').scrollTop = 0; };
const closeSheet = () => { $('#sheet').hidden = true; };

// ---- inicio ----
const TABS = [['tree', 'Melhorias', () => G.s.runs > 0], ['shop', 'Oficina', () => G.shopOpen()], ['home', 'Imprimir', () => true], ['album', 'Coleção', () => G.s.runs > 1], ['more', 'Mais', () => true]];
function nav() {
  const badge = { tree:G.buyable().length, shop:G.shopOpen() && !G.income() ? 1 : 0, album:G.S.cards && G.s.runs > 5 ? Object.keys(D.cards).filter(k => G.cardHave(k) && G.upCost(k) <= G.s.gears).length && G.s.gears > 9 ? 1 : 0 : 0, home:G.mOpen() ? G.s.missions.filter(m => m.have >= m.n).length : 0 };
  $('nav').innerHTML = TABS.filter(t => t[2]()).map(([k, n]) => `<button data-tab="${k}" ${tab === k ? 'aria-current="page"' : ''}>${icon(k)}${n}${badge[k] && tab !== k ? `<span class="dot">${badge[k]}</span>` : ''}</button>`).join('');
}
function money() { shownCoins = G.s.coins; $('#coins').textContent = fmt(G.s.coins); $('#gears').textContent = fmt(G.s.gears); $('#gears').style.visibility = G.s.gears || G.s.mdone ? '' : 'hidden'; }
function home() {
  const s = G.s, n = s.stage, sc = D.scales[n % 6], best = s.top > n ? 1 : s.fill[n] || 0; View.home(36 + n % 6, best); $('#where h1').textContent = sc.name; $('#where p').textContent = n >= 6 ? `Universo ${Math.floor(n / 6) + 1}` : `Etapa ${n + 1} de 6`; $('#prev').disabled = n === 0; $('#nextS').disabled = n >= s.top;
  $('#goal').innerHTML = s.top > n ? `<b>${sc.boss[1]}: terminada</b>` : `<b>${sc.boss[1]}</b><div><i style="width:${Math.max(2, best * 100)}%"></i></div>${G.ease() < 1 ? `<small>Sua prática: tudo imprime ${Math.round((1 / G.ease() - 1) * 100)}% mais rápido</small>` : ''}`;
  $('#missions').innerHTML = G.mOpen() ? s.missions.map((m, i) => { const ok = m.have >= m.n; return `<button class="mi ${ok ? 'ok' : ''}" data-m="${i}"><span>${D.missions.find(x => x.id === m.id).text(m.n)}</span><span class="n">${ok ? 'Receber!' : `${fmt(m.have)}/${m.n}`}</span><span class="gear">${m.pay}</span></button>`; }).join('') : '';
  const dl = $('#daily'); dl.hidden = s.top < 1; dl.innerHTML = `${icon('gold')}Desafio de hoje${s.daily.day !== Meta.today() ? '<span class="dot">1</span>' : ''}`; const mt = G.mat(); $('#mat').hidden = s.top < 1; $('#mat').innerHTML = `<i style="--c:${mt.col}"></i>${mt.short || mt.name}`; Sound.mood(n % 6, 0);
}
function go(t) {
  tab = t; for (const k of ['home', 'tree', 'shop', 'album', 'more']) $('#' + k).hidden = k !== t; $('#bar').hidden = $('nav').hidden = false; $('#quick').hidden = t !== 'tree'; const n = Math.min(5, G.s.stage % 6); document.documentElement.style.setProperty('--bed', View.bed(n));
  if (t === 'home') home(); else { Pages[t](); if (t === 'tree') { const e = Pages.sel && $('#n-' + Pages.sel), b = $('#tree .scroll'); if (e) b.scrollTop = Math.max(0, e.getBoundingClientRect().top - b.getBoundingClientRect().top + b.scrollTop - b.clientHeight * .45); } } nav(); money();
}

// ---- imprimir ----
function begin(o = {}) {
  closeSheet(); const n = G.s.stage; if (o.daily) { const d = Meta.dailyRun(); run = new Run(d.S, d.stage, d.opt); } else run = new Run(G.runStats(), n, G.runFor(n));
  View.nums = G.s.opt.nums; View.start(run, o.daily ? D.materials[0].col : G.mat().col); started = false; paused = false; acc = 0; tx = 0; tz = 1.5; run.x = tx; run.z = tz; lowS = 0; for (const k of ['home', 'tree', 'shop', 'album', 'more', 'bar']) $('#' + k).hidden = true; $('nav').hidden = true; $('#hud').hidden = false; $('#app').classList.add('playing'); $('#shout').classList.remove('go'); $('#deck').hidden = !run.S.cards; cardsRow(); intro = G.s.runs === 0; $('#intro').hidden = !intro; document.documentElement.style.setProperty('--bed', View.bed(run.scale));
  Sound.mood(run.scale, 1); if (!intro) { shout('Vamos imprimir!'); setTimeout(() => { started = true; }, calm ? 0 : 350); } const sc = D.scales[run.scale]; if (!o.daily && sc.twist && !G.s.tips.includes(sc.id)) { G.s.tips.push(sc.id); say(sc.twist); } if (run.S.start) say('Você começa com: ' + Object.keys(run.cards).map(k => D.cards[k].name).join(', '));
}
function cardsRow() { $('#mine').innerHTML = Object.entries(run.cards).map(([k, l]) => `<span class="chip">${icon(D.cards[k].icon)}<b>${l}</b></span>`).join('') + run.fused.map(f => `<span class="chip fu">${icon(f)}</span>`).join(''); }
function draft() { if (!run || !run.offer) return;
  const v = $('#draft'); v.hidden = false; v.innerHTML = `<h2>Escolha uma carta</h2>` + run.offer.map(k => { if (k[0] === '+') { const f = D.fusions[k.slice(1)]; return `<button class="cd fus" data-c="${k}">${icon(k.slice(1))}<div><p class="tag">Fusão! ${f.of.map(x => D.cards[x].name).join(' + ')}</p><b>${f.name}</b><p>${f.text}</p></div></button>`; }
    const c = D.cards[k], l = run.c(k), near = Object.values(D.fusions).some(f => f.of.includes(k) && f.of.some(x => x !== k && run.c(x))); return `<button class="cd" data-c="${k}">${icon(c.icon)}<div><b>${c.name}</b><p>${c.text}</p><div class="pips">${Array.from({ length:5 }, (_, i) => `<i class="${i < l ? 'on' : i === l ? 'new' : ''}"></i>`).join('')}${near && l < 2 ? '<p class="tag" style="margin:-6px 0 0 6px">Leva a uma fusão</p>' : ''}</div></div></button>`; }).join('') + (run.rerolls ? `<button class="soft" id="re">${icon('reroll')}Trocar cartas (${run.rerolls})</button>` : '');
  v.dataset.t = performance.now(); Sound.play('level'); buzz(20);
}
function chosen(k) { if (performance.now() - $('#draft').dataset.t < 260) return; run.pick(k); $('#draft').hidden = true; Sound.play('card'); cardsRow(); if (run.offer) draft(); }
function onEvents() {
  const list = run.events; if (!list.length) return; run.events = []; View.events(list, fmt);
  for (const e of list) switch (e.type) {
    case 'pulse': Sound.play(e.big ? 'big' : 'pulse', run.turbo > 0 ? 2 : 0); break; case 'hit': Sound.play('hit'); break;
    case 'done': Sound.play('done', run.combo); if (e.p.gold) Sound.play('gold'); if (run.combo > 2) { const c = $('#combo'); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); } if (e.p.gold || e.p.k > 3) buzz(12); if (run.combo && run.combo % 50 === 0) shout(`Sequência de ${run.combo}!`); break;
    case 'level': draft(); break; case 'fusion': shout(D.fusions[e.k].name); Sound.play('fusion'); buzz([30, 40, 60]); break;
    case 'turbo': shout('Turbo!'); Sound.play('turbo'); Sound.mood(run.scale, 2); $('#glow').className = 'on'; buzz([20, 30, 20]); break; case 'turboEnd': Sound.mood(run.scale, 1); $('#glow').className = ''; break;
    case 'boss': shout(D.scales[run.scale].boss[1]); Sound.play('boss'); buzz(60); break; case 'bossDone': shout(run.stage === G.s.top && !run.opt.daily && e.n === 1 ? 'Etapa superada!' : 'Gigante!'); Sound.play('bossDone'); buzz([60, 50, 120]); break;
    case 'knot': Sound.play('knot'); buzz(80); { const g = $('#glow'), was = run.turbo > 0 ? 'on' : ''; g.className = 'bad'; setTimeout(() => { g.className = was; }, 160); } break; case 'snip': case 'clank': case 'crack': case 'boom': case 'zap': case 'sweep': Sound.play(e.type); break;
    case 'end': finish(); return;
  }
}
function finish() {
  const r = run; Sound.play('end'); fin(r); Sound.mood(r.scale, 0); $('#glow').className = ''; $('#draft').hidden = true; paused = true; shout('Acabou o filamento!'); G.s.t = Date.now();
  const out = r.opt.daily ? G.applyDaily(r) : G.apply(r); if (!r.opt.daily) G.tick(r.clock); save(); setTimeout(() => { if (run !== r) return; run = null; $('#hud').hidden = true; $('#app').classList.remove('playing'); View.stop(); if (r.opt.daily) dailyEnd(r, out); else if (out.newStage) newStage(r, out); else result(r, out); }, 1250);
}
const count = (el, to) => { if (!el) return; const t0 = performance.now(), dur = calm ? 1 : 750; let n = 0; const f = t => { const u = Math.min(1, (t - t0) / dur); el.textContent = fmt(to * (1 - (1 - u) ** 3)); if (n++ % 4 === 0 && u < 1) Sound.play('coin', n / 4); if (u < 1 && el.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); };
const trio = r => `<div class="trio"><p><b>${fmt(r.done)}</b>peças</p><p><b>${fmt(r.bestCombo)}</b>melhor sequência</p><p><b>${r.lv ? r.lv : r.stats.boss}</b>${r.lv ? 'cartas' : 'gigantes'}</p></div>`;
function result(r, o) {
  go('home'); const n = G.buyable().length, b = D.scales[r.scale].boss[1], f = r.bossN ? 1 : r.bossBest, ms = G.mOpen() ? G.s.missions.filter(m => m.have >= m.n).length : 0;
  sheet(`<h2>${o.record && !r.bossN ? 'Novo recorde!' : r.bossN ? 'Grande impressão!' : 'Boa impressão'}</h2><div class="sum"><span class="price coin" id="won">0</span>${trio(r)}${o.found.length ? `<div class="new">${o.found.map(i => `${pic(i, '', D.pieces[i].name)}`).join('')}</div><p style="text-align:center">${o.found.length === 1 ? 'Peça nova na sua coleção' : 'Peças novas na sua coleção'}</p>` : ''}<div class="bl">${pic(36 + r.scale)}<div><b>${b}</b><p>${r.bossN ? `Terminada${r.bossN > 1 ? ` ${r.bossN} vezes` : ''}. +${o.gears} engrenagens` : f > 0 ? `Você chegou a ${Math.floor(f * 100)}%` : `Aparece ao terminar ${r.bossAt} peças. Você fez ${r.done}`}</p><div class="meter"><i style="width:${(f || Math.min(1, r.done / r.bossAt)) * 100}%"></i></div></div></div>${ms ? `<div class="bl"><div><b>${ms === 1 ? 'Você cumpriu uma missão' : `Você cumpriu ${ms} missões`}</b><p>${ms === 1 ? 'Receba' : 'Receba'} na tela de início.</p></div></div>` : ''}${pesos()}</div><div class="go"><button class="cta alt" data-go="home">Início</button>${n ? `<button class="cta" data-go="tree">Melhorar<small>${n === 1 ? '1 disponível' : n + ' disponíveis'}</small></button>` : '<button class="cta" data-go="play">Outra vez</button>'}</div>${n && G.s.runs > 1 ? '<button class="soft" data-go="play">Imprimir outra vez</button>' : ''}`); count($('#won'), r.coins);
}
function newStage(r, o) {
  go('home'); const n = G.s.top, uni = n % 6 === 0, sc = D.scales[n % 6], news = n < 6 ? [`<b>Material novo:</b> ${D.materials[n].name}. ${D.materials[n].text}`] : []; if (n === 1) news.push('<b>Oficina:</b> impressoras que ganham moedas sem você.', '<b>Desafio de hoje:</b> a mesma impressão para todos os seus conhecidos.'); Sound.play('win');
  sheet(`${pic(36 + r.scale, 'hero')}<h2>${uni ? 'Você imprimiu o universo' : 'Etapa superada!'}</h2><p>${uni ? (n === 6 ? 'Você começou com um chaveiro e não resta mais nada para imprimir. Então é hora de fazer outro universo, com uma lei do seu gosto.' : 'Mais um universo pronto. Escolha a lei do próximo.') : `Você terminou “${D.scales[r.scale].boss[1]}”. Agora vem: ${sc.name.toLowerCase()}.`}</p><div class="sum"><span class="price coin" id="won">0</span>${trio(r)}<div class="bl"><div><span class="price gear" style="font-size:24px;justify-content:start">+${o.gears}</span><p>As engrenagens compram as melhorias redondas da árvore.</p>${news.map(x => `<p style="margin-top:7px">${x}</p>`).join('')}</div></div>${pesos()}</div><button class="cta" style="flex:none" data-go="${uni ? 'law' : 'tree'}">${uni ? 'Escolher uma lei' : 'Ver melhorias novas'}</button>`); count($('#won'), r.coins);
}
function law() { sheet(`<h2>Escolha uma lei</h2><p>Vale para sempre, em todos os seus universos.</p>` + G.lawChoices().map(l => `<button class="cd" data-law="${l.id}">${icon(l.id)}<div><b>${l.name}</b><p>${l.text}</p></div></button>`).join('')); }
function matSheet() { sheet(`<h2>Escolha seu material</h2>` + D.materials.map(m => { const open = m.at <= G.s.top, on = m.id === G.s.mat; return `<button class="cd mt ${on ? 'on' : ''}" ${open ? `data-mat="${m.id}"` : 'disabled'}><i class="sp" style="--c:${open ? m.col : '#b9b0a0'}"></i><div><b>${open ? m.name : 'A descobrir'}</b><p>${open ? `${m.temp} °C. ${m.text}` : `Chega com a etapa ${m.at + 1}, ${D.scales[m.at].name.toLowerCase()}.`}</p></div>${on ? icon('check') : ''}</button>`; }).join('') + `<button class="soft" data-go="home2">Voltar</button>`); }
function dailyInfo() { const d = G.s.daily, r = Meta.dailyRun(), done = d.day === Meta.today(); sheet(`${pic(36 + r.stage, 'hero')}<h2>Desafio de hoje</h2><p>Todos jogam a mesma impressão com as mesmas melhorias: ${D.scales[r.stage].name.toLowerCase()}, em PLA. Seu progresso não conta, só sua habilidade.</p><div class="sum"><div class="trio" style="margin:0"><p><b>${done ? fmt(d.best) : '–'}</b>seu melhor hoje</p><p><b>${d.streak}</b>dias seguidos</p><p><b>${done ? 'Pronto' : '+' + (5 + Math.min(3, d.streak))}</b>engrenagens</p></div></div><div class="go"><button class="cta alt" data-go="home">Voltar</button><button class="cta" data-go="daily">Jogar</button></div>`); }
function dailyEnd(r, o) { go('home'); sheet(`<h2>${o.rec ? 'Seu melhor de hoje!' : 'Desafio terminado'}</h2><div class="sum"><p style="text-align:center;margin:0">Pontos</p><span class="price" id="won">0</span>${trio(r)}${o.gears ? `<div class="bl"><div><span class="price gear" style="font-size:24px;justify-content:start">+${o.gears}</span><p>Por jogar o desafio de hoje. Você tem ${o.streak} ${o.streak === 1 ? 'dia seguido' : 'dias seguidos'}.</p></div></div>` : ''}${pesos()}</div><button class="wide" id="brag" data-s="${o.score}" data-d="${r.done}" data-c="${r.bestCombo}" style="background:#4a7dff;margin:0">Copiar resultado para se gabar</button><div class="go"><button class="cta alt" data-go="home">Início</button><button class="cta" data-go="daily">Outra vez</button></div>`); count($('#won'), o.score); }
function pause(v) { if (!run || run.over || v === paused) return; paused = v; if (v) sheet(`<h2>Pausa</h2>${Object.keys(run.cards).length ? `<div class="sum">${Object.entries(run.cards).map(([k, l]) => `<div class="fu" style="padding:6px 0">${icon(D.cards[k].icon)}<div><b>${D.cards[k].name} · nível ${l}</b><p>${D.cards[k].text}</p></div></div>`).join('')}</div>` : ''}<button class="cta" style="flex:none" data-go="resume">Continuar</button><button class="soft" data-go="quit">Terminar esta impressão</button>${taller ? '<p>Com o botão de voltar você retorna à oficina e recebe o que já ganhou.</p>' : ''}`); else closeSheet(); }
// Atrás del teléfono: cierra lo de encima, pausa si estás imprimiendo y, si no queda nada, devuelve falso para volver al taller
function atras() { if (run) { if (run.over) return true; if (paused) return false; pause(true); return true; } if (!$('#sheet').hidden) { if ($('#sheet [data-law]')) return false; if ($('#sheet [data-go=law]')) law(); else closeSheet(); return true; } if (tab !== 'home') { Pages.fresh(); go('home'); return true; } return false; }
for (const k of ['pointerup', 'click']) document.addEventListener(k, e => e.isTrusted && avisa({ imprimeTodo:'toque' }));
const copyText = async (t, ok) => { try { await navigator.clipboard.writeText(t); say(ok); } catch { say('Não foi possível copiar neste navegador'); } };
const confirmBox = (t, p, yes, fn) => { sheet(`<h2>${t}</h2><p>${p}</p><button class="cta" style="flex:none" data-go="home2">Cancelar</button><button class="soft" id="yes">${yes}</button>`); $('#yes').onclick = fn; };

// ---- toques ----
document.addEventListener('click', e => {
  Sound.start(); const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.c) return chosen(d.c); if (b.id === 're') { if (run.reroll()) { draft(); } return; }
  if (d.n) { const again = Pages.sel === d.n; if (again && G.can(d.n)) return buyNode(); Pages.pick(d.n); Sound.play('tap'); return; } if (b.id === 'buyN') return buyNode();
  if (d.p) { if (G.shopBuy(+d.p)) { Sound.play('buy', G.s.shop[d.p] % 10); buzz(10); if (G.s.shop[d.p] % 10 === 0) say(`${D.pieces[d.p].name}: produz o dobro!`); Pages.refreshShop(); money(); save(); nav(); } else Sound.play('no'); return; }
  if (d.up) { if (G.upBuy(d.up)) { Sound.play('buy', 5); buzz(12); say(`${D.cards[d.up].name}: mais forte para sempre`); const y = $('#album .scroll').scrollTop; Pages.album(); $('#album .scroll').scrollTop = y; money(); nav(); save(); } else Sound.play('no'); return; }
  if (b.id === 'take') { if (G.s.bin >= 1) { const x = G.collect(); Sound.play('claim'); buzz(20); say(`+${fmt(x)} moedas`); Pages.refreshShop(); money(); nav(); save(); } else Sound.play('no'); return; }
  if (b.id === 'allUp') { const n = G.shopAll(); if (n) { Sound.play('buy', 4); say(n === 1 ? 'Você subiu 1 nível' : `Você subiu ${n} níveis`); Pages.refreshShop(); money(); nav(); save(); } else { Sound.play('no'); say('Cada nível custa mais da metade das suas moedas'); } return; }
  if (d.m) { const p = G.claim(+d.m); if (p) { Sound.play('claim'); buzz(20); say(`+${p} engrenagens`); home(); nav(); money(); save(); } return; }
  if (d.tab) { Sound.play('tap'); Pages.fresh(); return go(d.tab); }
  if (d.opt) { G.s.opt[d.opt] = !G.s.opt[d.opt]; b.setAttribute('aria-checked', G.s.opt[d.opt]); if (d.opt === 'fx' || d.opt === 'music') Sound.set(d.opt, G.s.opt[d.opt]); Sound.play('tap'); return save(); }
  if (d.law) { G.takeLaw(d.law); Sound.play('fusion'); save(); closeSheet(); say('Seu novo universo já tem lei'); if (G.s.lawDue) return law(); return go('tree'); }
  if (b.id === 'copy') return copyText(enc(G.s), 'Código copiado'); if (b.id === 'brag') return copyText(`Imprima tudo · Desafio de ${new Date().toLocaleDateString('pt-BR', { day:'numeric', month:'long' })}
${fmt(+d.s)} pontos, ${d.d} peças, sequência de ${d.c}
Você me vence?`, 'Copiado. Cole na sua conversa');
  if (b.id === 'load') { let s = null; try { s = Meta.clean(dec($('#code').value)); } catch {} if (!s) { Sound.play('no'); return say('Esse código não é válido'); } return confirmBox('Carregar este jogo?', `Tem ${s.runs} impressões e chega a ${stageName(s.top).toLowerCase()}. Substitui o que você tem agora.`, 'Sim, carregar', () => { G = new Meta(s); G.s.t = Date.now(); Pages.init(G); save(); closeSheet(); say('Jogo carregado'); go('home'); }); }
  if (b.id === 'wipe') return confirmBox('Apagar seu jogo?', 'Todo o seu progresso neste navegador se perde. Não dá para desfazer.', 'Sim, apagar tudo', () => { noSave = true; try { localStorage.removeItem(KEY); } catch {} location.reload(); });
  if (d.mat) { G.s.mat = d.mat; Sound.play('card'); save(); closeSheet(); return home(); } if (b.id === 'mat') { Sound.play('tap'); return matSheet(); }
  if (b.id === 'play') { Sound.play('tap'); return begin(); } if (b.id === 'daily') { Sound.play('tap'); return dailyInfo(); } if (b.id === 'prev' || b.id === 'nextS') { G.s.stage = Math.max(0, Math.min(G.s.top, G.s.stage + (b.id === 'prev' ? -1 : 1))); Sound.play('tap'); return go('home'); } if (b.id === 'pause') return pause(true);
  const g = d.go; if (!g) return; Sound.play('tap'); if (g === 'play') begin(); else if (g === 'daily') begin({ daily:true }); else if (g === 'resume') pause(false); else if (g === 'quit') { closeSheet(); paused = false; run.t = 0; run.step(0); onEvents(); } else if (g === 'law') law(); else if (g === 'home2') closeSheet(); else if (g === 'shop') { G.collect(); closeSheet(); save(); go('shop'); } else { closeSheet(); Pages.fresh(); go(g); }
});
function buyNode() { const id = Pages.sel; if (!G.buy(id)) { Sound.play('no'); return; } const n = D.nodes[id]; Sound.play('buy', buyN++ % 7); buzz(12); if (n.eff === 'cards') say('Agora você escolhe cartas enquanto imprime'); if (n.eff === 'card') say(`${D.cards[n.v].name} entrou no seu baralho`); Pages.refreshTree(id); money(); nav(); save(); }
const st = $('#stage'); const aim = e => { const r = st.getBoundingClientRect(); [tx, tz] = View.ground(e.clientX - r.left, e.clientY - r.top, e.pointerType === 'touch' ? 58 : 0); };
st.addEventListener('pointerdown', e => { Sound.start(); if (!run) return; aim(e); try { st.setPointerCapture(e.pointerId); } catch {} if (intro) { intro = false; started = true; $('#intro').hidden = true; } });
st.addEventListener('pointermove', e => { if (run && !paused && (e.pointerType === 'mouse' || e.buttons)) aim(e); });
for (const t of ['touchstart', 'touchmove', 'contextmenu', 'gesturestart']) st.addEventListener(t, e => e.preventDefault(), { passive:false });
addEventListener('keydown', e => { if (!run || !/^Arrow|^Escape$/.test(e.key)) return; e.preventDefault(); if (e.key === 'Escape') return pause(!paused); keys[e.key] = 1; if (intro) { intro = false; started = true; $('#intro').hidden = true; } }); addEventListener('keyup', e => { delete keys[e.key]; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (run && !run.offer) pause(true); Sound.pause(true); if (G) save(); } else { Sound.pause(false); G.away(); last = 0; if (tab === 'shop' && !run) Pages.refreshShop(); } }); addEventListener('pagehide', () => G && save());

// ---- marcador ----
const memo = {}; const put = (s, k, v) => { if (memo[s + k] !== v) { memo[s + k] = v; const e = $(s); if (k === 'text') e.textContent = v; else if (k === 'hide') e.hidden = v; else if (k === 'class') e.className = v; else e.style[k] = v; } };
function hud() {
  const r = run, left = r.t, re = taller && taller.reto; put('#reto', 'hide', !re); if (re) { put('#reto', 'text', r.done >= re.n ? `Pedido pronto! +$${re.paga}` : `Pedido de $${re.paga}: ${r.done} de ${re.n}`); put('#reto', 'class', r.done >= re.n ? 'ok' : ''); } put('#fil i', 'transform', `scaleX(${Math.max(0, Math.min(1, left / r.max)).toFixed(3)})`); put('#fil b', 'text', Math.max(0, Math.ceil(left * 10)) + ' g'); put('#fil', 'class', left < 5 ? 'low' : ''); if (left < 5 && !paused) { const s = Math.ceil(left); if (s !== lowS) { lowS = s; Sound.play('low'); } }
  put('#rc', 'text', fmt(r.coins)); if (r.boss) { put('#big', 'class', 'boss'); put('#big span', 'text', D.scales[r.scale].boss[1]); put('#big i', 'transform', `scaleX(${(1 - r.boss.hp / r.boss.max).toFixed(3)})`); } else { const n = Math.max(0, r.bossAt - r.done); put('#big', 'class', ''); put('#big span', 'text', `Peça gigante em ${n}`); put('#big i', 'transform', `scaleX(${Math.min(1, r.done / r.bossAt).toFixed(3)})`); }
  put('#combo', 'hide', r.combo < 3); put('#combo b', 'text', '×' + r.combo); if (r.combo < 30 === $('#combo').classList.contains('hot')) $('#combo').classList.toggle('hot', r.combo >= 30); if (r.S.cards) put('#xp i', 'transform', `scaleX(${Math.max(0, Math.min(1, r.xp / r.need)).toFixed(3)})`);
}
let idleT = 0, saveT = 0;
function frame(now) {
  requestAnimationFrame(frame); if (document.hidden) return; let dt = last ? Math.min(.1, (now - last) / 1000) : .016; last = now;
  if (run) {
    const kx = (keys.ArrowRight || 0) - (keys.ArrowLeft || 0), kz = (keys.ArrowDown || 0) - (keys.ArrowUp || 0); if (kx || kz) { tx = Math.max(-3.8, Math.min(3.8, tx + kx * 8 * dt)); tz = Math.max(-6.3, Math.min(4.4, tz + kz * 8 * dt)); }
    if (started && !paused && !run.offer) { acc += dt * View.timeScale(dt); let g = 0; while (acc >= 1 / 60 && g++ < 6) { run.step(1 / 60, tx, tz); acc -= 1 / 60; if (run.offer || run.over) break; } if (g > 6) acc = 0; } else if (!started) { run.x += (tx - run.x) * .3; run.z += (tz - run.z) * .3; if (run.t === run.S.time) for (const p of run.pieces) p.age = Math.min(1, p.age + dt); }
    onEvents(); if (run) hud();
    if (dt > .021) slowN++; if (++frames >= 60) { if (slowN > 30) View.slower(); frames = slowN = 0; } // si va lento, baja la nitidez y la recuerda
  } else { G.tick(dt); if ((idleT += dt) > .5) { idleT = 0; if (tab === 'shop') Pages.refreshShop(); } }
  if ((saveT += dt) > 6 && !run) { saveT = 0; save(); }
  if (run || tab === 'home') View.frame(paused || run && run.offer ? Math.min(dt, .016) * (run && run.offer ? .25 : 1) : dt);
}
function boot(extraState) {
  let raw = null; try { raw = JSON.parse(localStorage.getItem(KEY)); } catch {} if (!raw && extraState && extraState.v) raw = extraState; G = new Meta(raw); Pages.init(G); View.init($('#stage'), $('#over'), calm); for (const k of ['fx', 'music']) Sound.set(k, G.s.opt[k]); $('#pause').innerHTML = icon('pause'); $('#quick').innerHTML = icon('home') + 'Imprimir'; $('#prev').innerHTML = icon('left'); $('#nextS').innerHTML = icon('right');
  self.claude?.hot?.snapshot?.(() => G.s); const a = G.away(); if (G.s.runs === 0) begin(); else { go('home'); if (G.s.lawDue) law(); else if (a.secs > 600 && a.got >= 1) { sheet(`${pic(G.s.shop.reduce((b, l, i) => l ? i : b, 0), 'hero')}<h2>Sua oficina não parou</h2><p>Em ${time(a.secs)} juntou</p><div class="sum"><span class="price coin" id="won">0</span></div><button class="cta" style="flex:none" data-go="shop">Recolher</button>`); count($('#won'), G.s.bin); } }
  avisa({ imprimeTodo:'listo' }); addEventListener('pagehide', () => View.libera());
  self.JUEGO = { get G() { return G; }, get run() { return run; }, go, begin, aim:(x, z) => { tx = x; tz = z; }, start() { intro = false; started = true; $('#intro').hidden = true; } }; requestAnimationFrame(frame);
}
const fonts = document.fonts ? Promise.race([document.fonts.load('20px "Lilita One"'), new Promise(r => setTimeout(r, 1200))]).catch(() => {}) : null;
Promise.resolve(fonts).then(() => { if (self.claude?.hot?.ready) self.claude.hot.ready(boot); else boot(); });
}
