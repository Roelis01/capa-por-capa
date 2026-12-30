// La granja: una bodega con anaqueles de impresoras, gente por turnos y pedidos grandes. Solo reglas, sin pantalla.
// Aquí el problema ya no es imprimir, sino repartir manos, horas y material.
(() => {
const NODO = typeof module !== 'undefined', D = NODO ? require('./datos.js') : self.DATOS;
const cl = (x, a, b) => Math.min(b, Math.max(a, x)), PASO = 15, lleva = (a, b) => Object.assign(a, b);
D.granja = {
  entra:9000, renta:1500, foco:35, anaquel:1500, impresora:3500, seis:19800, max:4, porAnaquel:6, turno:[10, 18],
  paga:1.35, mant:60, avisa:70, minMant:40, caja:360, corta:.14,
  mejoras:{
    camas:{ n:'Spare beds', p:1800, x:'You take off the full bed, put on a clean one and go. The swap drops from 10 to 4 minutes.' },
    circuito:{ n:'Another electrical circuit', p:6500, x:'Each circuit handles about 10 printers. With more, the breaker keeps tripping.', max:3 },
    seco:{ n:'Dehumidifier', p:2600, x:'On rainy days filament gets damp even if you don\'t touch it. With this, the weather stops mattering.' },
    camaras:{ n:'Cameras with alerts', p:3200, x:'If a piece comes loose at night, the printer stops by itself instead of dumping plastic until morning.' },
    cambia:{ n:'Bed changer', p:9000, x:'For one rack. When it finishes, it pushes the pieces onto a tray and starts another batch with nobody there.', anaquel:true },
  },
  gente:{
    lupita:{ n:'Lupita', cara:'#d9447c', i:1, sueldo:1900, cama:.9, acaba:1.5, mant:.8, txt:'Used to pack at a candy factory. Nobody finishes and packs faster.' },
    regina:{ n:'Regina', cara:'#2467e8', i:1, sueldo:2000, cama:1.5, acaba:.9, mant:.9, txt:'Has an eye for empty printers. Swaps beds without wasting a minute.' },
    chuy:{ n:'Chuy', cara:'#1fa35c', i:0, sueldo:2100, cama:1, acaba:.7, mant:2, txt:'Used to repair washing machines. Services a printer in half the time.' },
    chema:{ n:'Don Chema', cara:'#6a5674', i:0, sueldo:2300, cama:.9, acaba:.8, mant:.8, noche:true, txt:'Comes in at 6 in the evening and leaves at midnight. Slower, but there when everyone else has gone.' },
    memo:{ n:'Memo', cara:'#ff7a1c', i:0, sueldo:1450, cama:.75, acaba:.75, mant:.6, txt:'It\'s their first job. They\'re slow, and what a new farm can afford.' },
  },
  puestos:{ todo:['Everything', 'Does whatever is needed, but jumping from one thing to another costs time.'], cama:['Swap beds', 'So no printer waits around empty.'], acaba:['Finish and pack', 'Removes burrs, checks and packs.'], mant:['Maintenance', 'Cleans and adjusts the ones with many hours on them.'] },
  // Quién pide en grande. v = cuánto paga por hora de impresora
  clientes:[
    { id:'expo', de:'Expo Hogar', cara:'#2467e8', p:['llavero', 'iman', 'clip'], v:[13, 17], prisa:1, x:'They\'re giveaways for the entrance. If they arrive a day late, they\'re useless to me.' },
    { id:'papel', de:'El Lápiz Stationery', cara:'#dc126b', p:['lapicero', 'clip', 'girador'], v:[10, 13], cred:15, x:'We have eleven branches. We pay in fifteen days, like with all our suppliers.' },
    { id:'hotel', de:'Bugambilia Hotels', cara:'#0c7f77', p:['celular', 'florero', 'puerta'], v:[12, 16], tono:1, x:'They go in the rooms. I want them all in the same shade, with no differences.' },
    { id:'ferre', de:'Del Norte Hardware', cara:'#9a5b00', p:['manguera', 'perilla', 'engrane'], v:[13, 17], mat:'petg', muestra:1, x:'It\'s a replacement part. It has to fit the piece we already have.' },
    { id:'fiesta', de:'Tamborazo Parties', cara:'#ff7a1c', p:['trompo', 'girador', 'patito', 'pulpo'], v:[11, 15], prisa:1, x:'They\'re favors for several parties. Saturday can\'t be moved.' },
    { id:'vivero', de:'La Jacaranda Nursery', cara:'#1fa35c', p:['cactus', 'florero'], v:[10, 13], mat:'petg', x:'They\'ll be outdoors, in the sun and with water.' },
    { id:'museo', de:'Museum Shop', cara:'#8a5bd0', p:['calavera', 'iman', 'marco'], v:[14, 18], tono:1, cred:15, x:'Our visitors look closely. They should all look the same.' },
    { id:'optica', de:'Reséndiz Industrial', cara:'#4b4a55', p:['cajita', 'coche', 'perilla'], v:[14, 19], mat:'petg', muestra:1, cred:15, x:'There\'s a circuit inside. One millimeter too much and it won\'t close.' },
  ],
  // Problemas que alcanzan a varias impresoras. ver = con qué dato se descubre
  males:{
    lote:{ n:'A bad batch of filament', ver:'lote', fix:'Set that batch aside and complain to the supplier', p:0, m:60, bien:'All the failing ones used the same batch. The supplier replaced it for free. That\'s why you write down which roll each printer uses.' },
    calor:{ n:'Heat builds up at the top', ver:'piso', fix:'Put in a fan for the upper levels', p:650, m:60, bien:'Only the top ones were failing. Heat from the lower ones rises, softens the filament too soon and jams it.' },
    horas:{ n:'They need maintenance', ver:'horas', fix:'Service the ones that have worked the most', p:200, m:120, bien:'The ones with the most hours without cleaning or adjusting were failing. Do it by hours of use, not once it has already failed.' },
    archivo:{ n:'A badly set up file', ver:'pieza', fix:'Fix that piece\'s settings', p:0, m:45, bien:'Every time that piece came up, it failed on any printer. The problem was in the file, not the machines.' },
    luz:{ n:'Power dips before dawn', ver:'hora', fix:'Install a voltage regulator', p:1700, m:60, bien:'They all stopped at almost the same time. The neighborhood\'s voltage dropped before dawn.' },
  },
  filtros:{ lote:'Batch', piso:'Place', horas:'Hours', pieza:'Piece', hora:'At what time' },
};
for (const [k, n, x] of [['granja', 'Your own farm', 'Open the warehouse and get your first rack working.'], ['grande', 'A big order', 'Deliver a complete order of 200 pieces or more.']]) if (!D.metas.some(m => m.k === k)) D.metas.push({ k, n, x });

const G = D.granja, min = p => cl(.35 + D.pieza(p).g * .022, .4, 2.2), falta = (g, o) => o.n - o.hechas - o.sin - g.imp.reduce((a, q) => a + (q.o === o.id ? q.guar + (q.est === 'imprime' && q.mala === null || q.est === 'listo' ? q.n : 0) : 0), 0), clv = o => o.mat + '-' + o.col, vivo = o => !o.propio || o.hechas < o.n;

// Un paso de quince minutos. azar = null para el pronóstico: ahí nada falla y nada depende de la suerte
function paso(g, c) {
  const { hora, dsem, azar, calc, lluvia, di } = c, dia = dsem < 6, abre = dia && hora >= G.turno[0] && hora < G.turno[1], tarde = dia && hora >= 18 && hora < 24, U = g.uso;
  const hay = g.yo > 0 || g.gente.some(p => G.gente[p.k].noche ? tarde : abre); let arranca = 0; const orden = id => g.ped.find(o => o.id === id);
  if (g.apag > 0 && hay) g.apag = Math.max(0, g.apag - PASO);
  const elige = q => { const A = g.cel[q.c], o = A.o && orden(A.o); if (o && falta(g, o) > 0 && (!o.muestra || o.mu !== 1)) return o; return A.o && !A.solo ? g.ped.filter(x => !x.propio && falta(g, x) > 0 && x.mu !== 1).sort((a, b) => a.vence - b.vence)[0] || null : null; };
  const empieza = (q, solo) => {
    const o = elige(q); if (!o) { q.no = 'orden'; return false; } if (arranca >= g.luz * 2 && g.esc && !solo) { q.no = 'turno'; return false; } const A = g.cel[q.c], mia = o.id === A.o, tope = D.pieza(o.pieza).cabe, noche = !dia || hora >= g.corte || hora < G.turno[0];
    let n = Math.min(mia ? cl(noche ? A.noche : A.dia, 1, tope) : tope, falta(g, o)); const M = g.mat[clv(o)]; while (n > 0 && (!M || calc(o, n).g > M.g)) n--; if (!n) { q.no = 'material'; return false; }
    const x = calc(o, n); M.g -= x.g; o.lt = o.lt || {}; o.lt[M.lote] = 1; lleva(q, { est:'imprime', o:o.id, n, va:0, dura:x.h * 60, g:x.g, mala:null, no:'' }); arranca++;
    if (azar) { const m = g.mal, h = x.h, p = (.02 + .006 * h) * (1 + Math.max(0, q.hm - G.avisa) / 40) + (lluvia && !g.seco ? .035 : 0); let a = false; if (m) a = m.k === 'lote' ? q.lote === m.v : m.k === 'calor' ? q.f === 2 : m.k === 'horas' ? q.hm > G.avisa : m.k === 'archivo' ? o.pieza === m.v : false; if (azar() < p + (a ? .42 : 0)) q.mala = q.dura * (.1 + azar() * .8); if (m && m.k === 'luz') { const f = ((27 - hora) % 24) * 60; if (f < q.dura && azar() < .38) q.mala = f; } }
    return true; };
  for (const q of g.imp) {
    if (q.est === 'imprime' && !g.apag) { q.va += PASO; q.hm += PASO / 60; q.h += PASO / 60; U[q.mala !== null && q.va >= q.mala ? 'f' : 'i'] += PASO; if (q.mala !== null && q.va >= q.mala && (hay || g.camaras || q.va >= q.dura)) { q.est = 'falla'; g.fallas++; U.g += q.g * Math.min(1, q.va / q.dura); q.uf = Math.floor(hora); di && di({ t:'gfalla', i:q.i }); } else if (q.va >= q.dura) { q.est = 'listo'; } }
    else if (q.est === 'mant') U.t += PASO; else if (g.apag && q.est === 'imprime') U.f += PASO; else if (q.est === 'libre' && (q.no === 'material' || !elige(q))) U.s += PASO; else U.m += PASO;
    if (q.est === 'listo' && !hay && g.cel[q.c].cambia && q.tan < 3) { q.guar += q.n; q.est = 'libre'; if (empieza(q, true)) q.tan++; else { q.est = 'listo'; q.guar -= q.n; } }
  }
  // La gente: cada quien junta minutos según su velocidad y los gasta en lo suyo
  const T = g.gente.filter(p => G.gente[p.k].noche ? tarde : abre).map(p => { const X = G.gente[p.k], u = p.p === 'todo' ? .8 : 1; return { p, v:{ cama:X.cama * u, acaba:X.acaba * u, mant:X.mant * u } }; }); if (g.yo > 0) { T.push({ p:g.jefe ||= { k:'yo', p:'todo', t:0 }, v:{ cama:1.1, acaba:1.1, mant:1 } }); g.yo -= PASO; }
  const conMant = T.some(x => x.p.p === 'mant'), cede = q => conMant && q.hm > G.mant && g.imp.filter(z => z.est === 'mant').length < 1;
  for (const { p, v } of T) { p.t = Math.min(PASO, p.t + PASO); let ya = 0;
    while (p.t > 0 && ya++ < 60) { const hace = p.p === 'todo' ? ['cama', 'acaba', 'mant'] : [p.p]; let hizo = false;
      for (const k of hace) {
        if (k === 'cama') { const q = g.imp.find(z => z.est === 'falla') || g.imp.find(z => z.est === 'listo') || g.imp.find(z => z.est === 'libre' && !cede(z) && elige(z) && z.no !== 'material') || g.imp.find(z => z.est === 'libre' && z.no === 'material' && elige(z) && !cede(z) && (g.mat[clv(elige(z))] || { g:0 }).g >= calc(elige(z), 1).g); if (!q) continue;
          const cu = q.est === 'falla' ? 14 : q.est === 'listo' ? g.camas ? 4 : 10 : 3; if (q.est !== 'libre') { const o = orden(q.o); if (o) o.sin += q.guar + (q.est === 'listo' ? q.n : 0); q.guar = 0; q.tan = 0; } q.est = 'libre'; q.o = null; p.t -= cu / v.cama; hizo = true; if (!cede(q)) { if (!empieza(q) && q.no === 'turno') p.t = Math.min(p.t, 0); } break; }
        if (k === 'acaba') { const o = g.ped.filter(x => x.sin > 0).sort((a, b) => a.vence - b.vence)[0]; if (!o) continue; o.sin--; o.hechas++; p.t -= min(o.pieza) / v.acaba; hizo = true; if (o.hechas === o.n) di && di({ t:'gcompleto', id:o.id }); break; }
        if (k === 'mant') { let q = g.imp.find(z => z.est === 'mant'); if (!q) { q = g.imp.filter(z => z.est === 'libre' && z.hm > (p.p === 'mant' ? G.mant : G.avisa)).sort((a, b) => b.hm - a.hm)[0]; if (q) { q.est = 'mant'; q.mt = G.minMant; } } if (!q) continue; const x = Math.min(q.mt, p.t * v.mant); q.mt -= x; p.t -= x / v.mant; if (q.mt <= .01) { q.est = 'libre'; q.hm = 0; } hizo = true; break; }
      } if (!hizo) { p.t = 0; break; } } }
  // La luz: muchas calentando al mismo tiempo, o más impresoras de las que aguanta la instalación
  if (azar && !g.apag) { const N = g.imp.filter(q => q.est === 'imprime').length; if (arranca > g.luz * 2 && !g.esc && azar() < .3 || N > g.luz * 10 && azar() < .035 * (N - g.luz * 10)) { g.apag = 60; di && di({ t:'gluz', N, junto:arranca > g.luz * 2 && !g.esc }); for (const q of g.imp) if (q.est === 'imprime' && q.mala === null && azar() < .25) q.mala = q.va; } }
}

const mete = Taller => { lleva(Taller, {
  limpiaGranja(g) { if (!g || typeof g !== 'object' || !Array.isArray(g.cel) || !Array.isArray(g.imp)) return null; const b = Taller.granjaNueva(g.dia || 1); for (const k in b) if (g[k] === undefined || g[k] === null && b[k] !== null || Array.isArray(b[k]) !== Array.isArray(g[k])) g[k] = b[k]; g.gente = g.gente.filter(p => p && G.gente[p.k]); g.ped = g.ped.filter(o => o && D.pieza(o.pieza)); g.ofer = g.ofer.filter(o => o && D.pieza(o.pieza) && G.clientes.some(c => c.id === o.c)); g.imp = g.imp.filter(q => q && g.cel[q.c]); if (g.mal && !G.males[g.mal.k]) g.mal = null; g.uso = { ...b.uso, ...g.uso }; return g; },
  granjaNueva:dia => ({ dia, debe:0, luz:1, esc:0, corte:16, camas:0, seco:0, camaras:0, aire:0, reg:0, cel:[], imp:[], gente:[], jefe:null, mat:{}, viene:[], ped:[], ofer:[], mal:null, apag:0, yo:0, fallas:0, idn:1, ult:0, sig:9, uso:{ i:0, m:0, f:0, t:0, s:0, g:0 }, hist:[], hechos:0 }),
});
Object.defineProperties(Taller.prototype, Object.getOwnPropertyDescriptors({
  // ---- abrir, comprar, contratar ----
  granjaPide() { const s = this.s, n = Object.values(s.emp).filter(e => e.cliente).length; return [['Have your own shop', !!s.local], ['Owe nothing', s.deuda <= 0], [`${G.clientes_} businesses as regular clients (you have ${n})`, n >= G.clientes_], [`Save $${G.entra.toLocaleString('en-US')} to move in`, s.dinero >= G.entra]]; },
  abrirGranja() { const s = this.s; if (s.granja) return 'You already have a farm'; const x = this.granjaPide().find(p => !p[1]); if (x) return 'Still missing: ' + x[0].toLowerCase(); if (!this.puede(120)) return 'It\'s too late in the day to move'; this.mover('equipo', -G.entra, 'Warehouse move-in fee'); const g = s.granja = Taller.granjaNueva(s.dia); g.cel.push({ o:null, dia:99, noche:99, cambia:0, solo:0 }); this.avanzar(120); this.ofrece(true); this.ofrece(true); return ''; },
  cierraGranja(w, dia = this.s.dia) { const s = this.s, g = s.granja; if (!g) return 0; const x = g.imp.length * 2000 + g.cel.length * 600; for (const o of g.ped.slice()) if (!o.propio) { this.devolver(o); this.famaMas(-.2); } s.granja = null; if (x) this.mover('remate', x, 'Farm sale', dia); if (w) w.pasos.push(`You gave up the warehouse and sold its printers for $${x.toLocaleString('en-US')}.`); return x; },
  gCabe() { const g = this.s.granja; return g.cel.length * G.porAnaquel - g.imp.length; },
  gCompra(k, n) { const s = this.s, g = s.granja; if (!g) return 'You don\'t have a farm'; const paga = (p, q) => { if (s.dinero < p) return 'You can\'t afford it'; this.mover(k === 'una' || k === 'seis' ? 'maquina' : 'equipo', -p, q); return ''; };
    if (k === 'anaquel') { if (g.cel.length >= G.max) return 'There\'s no room for another rack'; const x = paga(G.anaquel, 'Farm rack'); if (!x) g.cel.push({ o:null, dia:99, noche:99, cambia:0, solo:0 }); return x; }
    if (k === 'una' || k === 'seis' || k === 'local') { const c = k === 'seis' ? 6 : 1; if (this.gCabe() < c) return 'They don\'t fit. You need another rack'; if (k === 'local') { const q = s.maq.find(m => !m.multi && this.libre(m)); if (!q || s.maq.length < 2) return 'There\'s no free Mini to move'; s.maq = s.maq.filter(m => m !== q); this.gPone(1, Math.min(90, (q.h || 0) * .3)); this.avanzar(45); return ''; } const x = paga(c === 6 ? G.seis : G.impresora, c === 6 ? 'Six printers for the farm' : 'Printer for the farm'); if (!x) this.gPone(c); return x; }
    const M = G.mejoras[k]; if (!M) return 'It doesn\'t exist'; if (k === 'circuito') { if (g.luz >= M.max) return 'Not needed anymore'; const x = paga(M.p, M.n); if (!x) g.luz++; return x; } if (k === 'cambia') { const A = g.cel[n]; if (!A || A.cambia) return 'That rack already has one'; const x = paga(M.p, M.n); if (!x) A.cambia = 1; return x; } if (g[k]) return 'You already have it'; const x = paga(M.p, M.n); if (!x) g[k] = 1; return x; },
  gPone(n, hm = 0) { const g = this.s.granja; for (let i = 0; i < n; i++) for (let k = 0; k < g.cel.length * 6; k++) { const c = Math.floor(k / 6), f = Math.floor(k % 6 / 2), l = k % 2; if (g.imp.some(q => q.c === c && q.f === f && q.l === l)) continue; g.imp.push({ i:g.idn++, c, f, l, est:'libre', o:null, n:0, va:0, dura:0, g:0, mala:null, h:hm, hm, lote:'ABC'[(k * 2 + c) % 3], guar:0, tan:0, no:'', uf:-1 }); break; } g.imp.sort((a, b) => a.c - b.c || a.f - b.f || a.l - b.l); },
  gContrata(k) { const g = this.s.granja; if (!g || !G.gente[k] || g.gente.some(p => p.k === k)) return 'They already work with you'; if (g.gente.length >= 4) return 'With four people they already get in each other\'s way'; g.gente.push({ k, p:'todo', t:0, dia:this.s.dia }); this.avanzar(20); return ''; },
  gDespide(k) { const g = this.s.granja, p = g.gente.find(x => x.k === k); if (!p) return; const x = Math.min(Math.max(0, this.s.dinero), Math.round(this.gSueldoDe(p) * Math.min(1, (this.dsem + 1) / 6))); if (x) this.mover('sueldo', -x, 'Wages for ' + G.gente[k].n); g.gente = g.gente.filter(y => y !== p); },
  gSueldoDe(p, dia = this.s.dia + 6 - this.dsem) { return Math.round(G.gente[p.k].sueldo * Math.min(1, (dia - p.dia + 1) / 7)); },
  gSueldos(dia) { const g = this.s.granja; return g ? g.gente.reduce((a, p) => a + this.gSueldoDe(p, dia), 0) : 0; },
  gRenta() { const g = this.s.granja; return g ? G.renta + G.foco * g.imp.length : 0; },
  gAyudo(h) { const g = this.s.granja; if (!g) return 'You don\'t have a farm'; if (!this.puede(h * 60)) return 'It\'s too late in the day for that'; g.yo = h * 60; this.avanzar(h * 60); g.yo = 0; return ''; },

  // ---- pedidos grandes ----
  gCalc(o, n) { const k = o.pieza + o.mat + n, M = this.memoG ||= {}; return M[k] ||= (({ g, h }) => ({ g, h }))(this.calcula(o.pieza, o.mat, null, n)); },
  gCosto(o) { const c = D.pieza(o.pieza).cabe, x = this.gCalc(o, c); return (x.g * D.mats[o.mat].kg / 1000 * .9 + x.h * .6) / c; }, // material y luz de una pieza
  ofrece(primera) { const s = this.s, g = s.granja, R = () => this.rnd(); if (!g || g.ofer.length >= 3) return null; const ya = new Set([...g.ofer, ...g.ped].map(o => o.c)), L = G.clientes.filter(c => !ya.has(c.id) && (!primera || !c.cred && !c.muestra)); if (!L.length) return null;
    const c = L[Math.floor(R() * L.length)], pz = c.p[Math.floor(R() * c.p.length)], mat = c.mat || 'pla', col = Math.floor(R() * 6), P = D.pieza(pz), o = { id:'g' + g.idn++, c:c.id, pieza:pz, mat, col }, x = this.gCalc(o, P.cabe), N = Math.max(6, g.imp.length || 6), dias = primera ? 6 + Math.floor(R() * 3) : c.prisa ? 4 + Math.floor(R() * 3) : 6 + Math.floor(R() * 6);
    const da = N * dias * 8.5 / (x.h / P.cabe), f = primera ? .35 + R() * .2 : R() < .2 ? 1.25 + R() * .5 : .35 + R() * .6; let n = da * f; n = Math.max(20, n > 200 ? Math.round(n / 50) * 50 : Math.round(n / 10) * 10); const v = (c.v[0] + R() * (c.v[1] - c.v[0])) * G.paga * Math.max(.6, (6 / N) ** .32);
    lleva(o, { n, dias, tono:!!c.tono, muestra:!!c.muestra, cred:c.cred || 0, ref:Math.max(1, Math.round((this.gCosto(o) + x.h / P.cabe * v + min(pz)) * 2) / 2), hasta:s.dia + 2 + (primera ? 2 : 0) }); o.bolsa = o.ref * (.94 + R() * .3) * (.92 + s.fama * .03); g.ofer.push(o); this.ev.push({ t:'goferta', id:o.id }); return o; },
  gCita(id, precio, plazo) { // plazo: 0 el que pidió, 1 con más calma, -1 antes
    const s = this.s, g = s.granja, o = g.ofer.find(x => x.id === id); if (!o) return null; const T = o.bolsa * (plazo > 0 ? .9 : plazo < 0 ? 1.14 : 1); this.avanzar(10); if (precio > T && precio !== o.contra) { if (o.no) { g.ofer = g.ofer.filter(x => x !== o); return { ok:false, fin:true }; } o.no = 1; if (precio < T * 1.45) o.contra = Math.floor(T * .95 * 2) / 2; o.cp = plazo; return { ok:false, contra:o.contra }; }
    g.ofer = g.ofer.filter(x => x !== o); const dias = Math.max(2, o.dias + (plazo > 0 ? 3 : plazo < 0 ? -2 : 0)), q = { id:o.id, c:o.c, pieza:o.pieza, mat:o.mat, col:o.col, n:o.n, tono:o.tono, muestra:o.muestra, cred:o.cred, precio:Math.round(precio * o.n), vence:s.dia + dias, hechas:0, sin:0, ant:0, lt:{}, mu:0, def:o.muestra && this.rnd() < .4 }; if (!q.cred) { q.ant = Math.round(q.precio * .4); this.mover('granja', q.ant, 'Deposit from ' + this.gCliente(q).de); }
    g.ped.push(q); const A = g.cel.find(x => !x.o); if (A && !q.muestra) A.o = q.id; return { ok:true, o:q }; },
  gRechaza(id) { const g = this.s.granja, o = g.ofer.find(x => x.id === id); g.ofer = g.ofer.filter(x => x !== o); this.avanzar(5); return !!o; },
  gCliente(o) { return G.clientes.find(c => c.id === o.c) || { de:'Your shelf', cara:'#0c7f77', x:'' }; },
  gPropio(pieza, col, n) { const g = this.s.granja; if (!D.piezas[pieza] || !this.permiso(pieza)) return 'You don\'t have permission to sell that piece'; if (g.ped.some(o => o.propio)) return 'First finish what you already ordered for your shelf'; const o = { id:'g' + g.idn++, c:'', propio:1, pieza, mat:'pla', col, n:cl(n, 1, 60), vence:this.s.dia + 99, hechas:0, sin:0, precio:0, ant:0, lt:{}, mu:0 }; g.ped.push(o); const A = g.cel.find(x => !x.o); if (A) A.o = o.id; return ''; },
  gQuita(id) { const g = this.s.granja, o = g.ped.find(x => x.id === id); if (!o) return; g.ped = g.ped.filter(x => x !== o); for (const A of g.cel) if (A.o === id) A.o = null; for (const q of g.imp) if (q.o === id) { q.o = null; q.guar = 0; if (q.est === 'imprime' || q.est === 'listo') q.est = 'libre'; } if (o.propio && o.hechas) { this.guardar({ id:o.pieza, res:46, mat:o.mat, col:o.col, multi:false }, o.hechas, 78); } return o; },
  gFalta(o) { return falta(this.s.granja, o); },
  gMaterial(o) { // gramos que faltan por comprar para lo que resta del pedido, sin contar errores
    const g = this.s.granja, c = D.pieza(o.pieza).cabe, n = Math.max(0, falta(g, o)), M = g.mat[clv(o)], v = g.viene.filter(x => x.k === clv(o)).reduce((a, x) => a + x.kg * 1000, 0); return { pide:this.gCalc(o, c).g * Math.floor(n / c) + (n % c ? this.gCalc(o, n % c).g : 0), hay:(M ? M.g : 0), viene:v }; },
  gPideMat(id, kg) { const s = this.s, g = s.granja, o = g.ped.find(x => x.id === id); if (!o || !(kg > 0)) return 'Choose how much'; const p = Math.round(kg * G.caja * D.mats[o.mat].kg / 400); if (s.dinero < p) return 'You can\'t afford it'; this.mover('granja', -p, 'Filament for the farm'); g.viene.push({ k:clv(o), kg, dia:s.dia + 1 }); return ''; },
  gMuestra(id) { const s = this.s, o = s.granja.ped.find(x => x.id === id); if (!o || o.mu) return 'You already sent it'; if (!this.puede(60)) return 'It\'s too late in the day'; if (Object.keys(o.lt).length) return 'You\'ve already started producing it'; o.mu = 1; o.dm = s.dia + 1; this.avanzar(60); return ''; },
  gEntrega(id, parte) { const s = this.s, g = s.granja, o = g.ped.find(x => x.id === id); if (!o || o.propio || !parte && o.hechas < o.n || !o.hechas) return null; if (!this.puede(30)) return { tarde:true }; const C = this.gCliente(o), lt = Object.keys(o.lt).length, r = { o, C, bien:true, notas:[] }; let x = o.precio * Math.min(1, o.hechas / o.n);
    this.avanzar(s.cosas.moto ? 30 : 60); if (o.def) { x *= .35; r.bien = false; r.notas.push('They didn\'t fit. A sample piece would have caught it before making them all.'); } if (o.tono && lt > 1) { x *= .85; r.notas.push('You can tell they\'re from two batches: some are lighter. They took off 15%.'); } const t = Math.max(0, s.dia - o.vence); if (t) { x *= 1 - .1 * t; r.notas.push(`It arrived ${t === 1 ? 'a day' : t + ' days'} late: they took off ${t * 10}%.`); } if (o.hechas < o.n) { x *= .85; r.notas.push(`You delivered ${o.hechas} of ${o.n}. They pay you less for them.`); }
    x = Math.round(x); const resto = x - o.ant; r.total = x; const comp = o.hechas >= o.n; this.gQuita(id); if (resto > 0 && o.cred) { s.cobrar.push({ de:C.de, x:resto, dia:s.dia + o.cred }); r.luego = resto; r.dia = s.dia + o.cred; } else if (resto > 0) { this.mover('granja', resto, C.de); r.paga = resto; } else if (resto < 0) { this.devolver({ ant:-resto }); r.sobra = -resto; }
    if (r.bien && !t && comp) { g.hechos++; this.famaMas(.15); if (o.n >= 200) s.rec.grande = 1; } else this.famaMas(r.bien ? comp ? -.05 : -.15 : -.35); this.revisaMetas(); return r; },
  gCancela(id) { const o = this.gQuita(id); if (o && !o.propio) { this.devolver(o); this.famaMas(-.35); } return o; },

  // ---- el plan ----
  gPlan(c, x) { const g = this.s.granja, A = g.cel[c]; if (!A) return; lleva(A, x); const o = g.ped.find(y => y.id === A.o); if (o) { const m = D.pieza(o.pieza).cabe; A.dia = cl(A.dia, 1, m); A.noche = cl(A.noche, 1, m); } for (const q of g.imp) if (q.est === 'libre') q.no = ''; },
  gPronostico(dias = 14) { // juega el plan hacia delante, sin fallas ni suerte
    const s = this.s, g = JSON.parse(JSON.stringify(s.granja)), fin = {}, calc = (o, n) => this.gCalc(o, n); g.uso = { i:0, m:0, f:0, t:0, s:0, g:0 }; g.apag = 0; g.yo = 0; for (const o of g.ped) { if (o.hechas >= o.n) fin[o.id] = { dia:s.dia, min:s.min }; if (o.mu === 1) { o.esp = o.dm; } } let d = s.dia, m = Math.ceil(s.min / PASO) * PASO; const tot = dias * 96; let u1 = null;
    for (let k = 0; k < tot; k++) { if (m >= 1440) { m -= 1440; d++; } if (m === 600) { for (const v of g.viene.filter(v => v.dia <= d)) llega(g, v); g.viene = g.viene.filter(v => v.dia > d); for (const o of g.ped) if (o.esp && o.esp <= d) { o.mu = 2; o.esp = 0; } for (const q of g.imp) if (q.no === 'material') q.no = ''; } paso(g, { hora:m / 60, dsem:(d - 1) % 7, azar:null, calc, di:null }); m += PASO; for (const o of g.ped) if (!fin[o.id] && o.hechas >= o.n) fin[o.id] = { dia:d + (m >= 1440 ? 1 : 0), min:m % 1440 }; if (k === 95 * 2) u1 = { ...g.uso }; if (g.ped.every(o => fin[o.id])) break; }
    const mats = {}; for (const o of g.ped) if (!fin[o.id]) mats[o.id] = g.imp.some(q => q.no === 'material' && g.cel[q.c].o === o.id) ? 'material' : !g.cel.some(A => A.o === o.id) && falta(g, o) === o.n ? 'nadie' : 'tiempo'; return { fin, no:mats, uso:u1 || g.uso }; },
  gFreno(u = this.s.granja.uso) { // qué detiene a la granja: la respuesta casi nunca es “faltan impresoras”
    const t = u.i + u.m + u.f + u.t + u.s; if (t < 600) return null; const p = k => u[k] / t, r = { i:p('i'), m:p('m'), f:p('f'), t:p('t'), s:p('s') }; r.k = r.i > .72 ? 'bien' : ['m', 'f', 's', 't'].sort((a, b) => r[b] - r[a])[0]; return r; },

  // ---- el tiempo ----
  gAvanza(ini, m) { const s = this.s, g = s.granja, calc = (o, n) => this.gCalc(o, n), lluvia = this.climaDe().c === 'lluvia'; let a = Math.floor(ini / PASO), z = Math.floor((ini + m) / PASO); const di = e => { if (e.t !== 'gfalla') this.ev.push(e); };
    for (; a < z; a++) { const h = a * PASO, d = Math.floor(h / 1440); if (h % 1440 === 600) this.gLlega(s.dia + d); paso(g, { hora:h % 1440 / 60, dsem:(this.dsem + d) % 7, azar:() => this.rnd(), calc, lluvia, di }); }
    for (const o of g.ped.filter(x => x.propio && x.hechas >= x.n)) { this.gQuita(o.id); this.ev.push({ t:'grepisa', id:o.pieza, n:o.n }); } },
  gLlega(dia) { const g = this.s.granja; for (const v of g.viene.filter(x => x.dia <= dia)) { llega(g, v); this.ev.push({ t:'gmaterial', kg:v.kg }); } g.viene = g.viene.filter(x => x.dia > dia); for (const q of g.imp) if (q.no === 'material') q.no = '';
    for (const o of g.ped) if (o.mu === 1 && o.dm <= dia) { o.mu = 2; this.ev.push({ t:'gmuestra', id:o.id, def:o.def }); o.def = false; } },
  gDia() { // al empezar el día
    const s = this.s, g = s.granja; if (!g) { if (s.local && !s.vistos.granja && s.dinero > G.entra * 1.5 && this.granjaPide().every(p => p[1])) { s.vistos.granja = s.dia; this.ev.push({ t:'gpuede' }); } return; } g.ofer = g.ofer.filter(o => o.hasta >= s.dia);
    for (const o of g.ped.slice()) if (!o.propio && s.dia > o.vence + 3) { this.gQuita(o.id); this.devolver(o); this.famaMas(-.6); this.ev.push({ t:'gvencio', id:o.id, de:this.gCliente(o).de, n:o.n }); }
    if (s.dia - g.ult >= 1 && g.ofer.length + g.ped.filter(o => !o.propio).length < 2 + g.cel.length && this.rnd() < (g.ped.filter(o => !o.propio).length ? .38 : .75)) { if (this.ofrece()) g.ult = s.dia; }
    if (g.mal) g.mal.d++; else if (g.imp.length >= 5 && s.dia - g.dia >= g.sig && g.imp.filter(q => q.est === 'imprime' || q.h > 5).length >= 4) this.gEnferma(); },
  gEnferma(k) { const s = this.s, g = s.granja, R = () => this.rnd(), act = [...new Set(g.imp.map(q => this.gPiezaDe(q)).filter(Boolean))], viejas = g.imp.filter(q => q.hm > G.avisa).length;
    if (!k) { const L = ['lote', 'lote']; if (!g.aire && g.imp.some(q => q.f === 2) && g.imp.some(q => q.f < 2)) L.push('calor', 'calor'); if (!g.reg) L.push('luz', 'luz'); if (viejas >= 2 && viejas < g.imp.length * .7) L.push('horas', 'horas', 'horas'); if (act.length >= 2) L.push('archivo', 'archivo'); k = L[Math.floor(R() * L.length)]; if (k === g.ulm && new Set(L).size > 1) k = L.find(x => x !== k); }
    // Se reparten los lotes y las fallas hasta que un solo dato explique lo que pasa: si no, sería adivinar
    const n = g.imp.length, d = Math.floor(R() * 3), lotes = g.imp.map((q, i) => 'ABC'[(i * 2 + Math.floor(i / 3) + d) % 3]); let mejor = null;
    for (let vez = 0; vez < 40 && !(mejor && mejor.x > .3); vez++) { if (vez) for (let i = n - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [lotes[i], lotes[j]] = [lotes[j], lotes[i]]; } const v = k === 'lote' ? lotes[Math.floor(R() * n)] : k === 'archivo' ? act[Math.floor(R() * act.length)] : 0, dat = {}; let ruido = n > 5 && vez < 30 ? Math.floor(R() * n) : -1;
      g.imp.forEach((q, i) => { let f = 0, h = 10 + Math.floor(R() * 14); const a = k === 'lote' ? lotes[i] === v : k === 'calor' ? q.f === 2 : k === 'horas' ? q.hm > G.avisa : k === 'archivo' ? this.gPiezaDe(q) === v : R() < .5; if (a) { f = (k === 'luz' ? 1 : 2) + Math.floor(R() * 2); if (k === 'luz') h = 3; } else if (i === ruido) f = 1; dat[q.i] = { f, h:f ? h : -1, p:this.gPiezaDe(q), hm:Math.round(q.hm), l:lotes[i] }; });
      const S = separa(g.imp, dat), ver = G.males[k].ver, x = S[ver] - Math.max(...Object.keys(S).filter(z => z !== ver).map(z => S[z])); if (!mejor || x > mejor.x) mejor = { x, v, dat, l:lotes.slice() }; }
    g.imp.forEach((q, i) => { q.lote = mejor.l[i]; }); g.mal = { k, v:mejor.v, d:0, dat:mejor.dat, no:[] }; this.ev.push({ t:'gmal' }); return g.mal; },
  gPiezaDe(q) { const g = this.s.granja, o = g.ped.find(x => x.id === (q.o || g.cel[q.c].o)); return o ? o.pieza : ''; },
  gCura(k) { const s = this.s, g = s.granja, m = g.mal, M = G.males[k]; if (!m || !M) return null; if (s.dinero < M.p) return { falta:M.p }; if (!this.puede(M.m)) return { tarde:true }; if (M.p) this.mover('equipo', -M.p, M.n); this.avanzar(M.m); if (k === 'calor') g.aire = 1; if (k === 'luz') g.reg = 1; if (k === 'horas') for (const q of g.imp) if (q.hm > G.avisa) q.hm = 0; const bien = m.k === k; if (bien) { g.mal = null; g.ulm = k; g.sig = s.dia - g.dia + 10 + Math.floor(this.rnd() * 7); s.rec.males = (s.rec.males || 0) + 1; if (k === 'lote') for (const q of g.imp) if (q.lote === m.v) q.lote = 'D'; } else m.no.push(k); return { bien, k, real:m.k }; },
  gCobros(w, cierre) { // domingo: renta con luz, luego sueldos
    const s = this.s, g = s.granja; if (!g) return; const r = this.gRenta(); if (s.dinero >= r) { this.mover('renta', -r, 'Warehouse rent and power', cierre); w.grenta = r; g.debe = 0; } else { g.debe++; w.pasos.push(g.debe < 2 ? 'There wasn\'t enough for the warehouse rent. One more unpaid Sunday and you lose it.' : 'You owed two weeks of warehouse rent.'); if (g.debe >= 2) return this.cierraGranja(w, cierre); }
    for (const p of g.gente.slice()) { const x = this.gSueldoDe(p, cierre); if (s.dinero >= x) { this.mover('sueldo', -x, 'Wages for ' + G.gente[p.k].n, cierre); w.gsueldo = (w.gsueldo || 0) + x; } else { g.gente = g.gente.filter(y => y !== p); w.pasos.push(`There wasn't enough for ${G.gente[p.k].n}'s wages, so they found another job.`); } }
    const f = this.gFreno(); if (f) { this.ev.push({ t:'gsemana', f, basura:Math.round(g.uso.g), fallas:g.fallas }); g.hist.push(Math.round(f.i * 100)); if (g.hist.length > 12) g.hist.shift(); } g.uso = { i:0, m:0, f:0, t:0, s:0, g:0 }; g.fallas = 0; },
})); };
// Qué tan bien explica cada dato las fallas: 1 es que fallan todas las de un grupo y ninguna de las demás
function separa(L, dat) { const V = { lote:q => dat[q.i].l, piso:q => q.f, horas:q => dat[q.i].hm < 30 ? 0 : dat[q.i].hm <= G.avisa ? 1 : 2, pieza:q => dat[q.i].p }, F = L.filter(q => dat[q.i].f), r = {}; for (const k in V) { let b = 0; for (const v of new Set(L.map(V[k]))) { const A = L.filter(q => V[k](q) === v), Z = L.filter(q => V[k](q) !== v), p = X => X.filter(q => dat[q.i].f).length / X.length; if (Z.length) b = Math.max(b, p(A) - p(Z)); } r[k] = b; } const tres = F.filter(q => dat[q.i].h === 3).length; r.hora = tres > 1 && tres >= F.length * .8 ? 1.4 : 0; return r; }
function llega(g, v) { const M = g.mat[v.k]; g.mat[v.k] = { g:(M ? M.g : 0) + v.kg * 1000, lote:(M ? M.lote : 0) + 1 }; }
G.clientes_ = 3; G.min = min;
if (NODO) module.exports = mete; else mete(self.Taller);
})();
