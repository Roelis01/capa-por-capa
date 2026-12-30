// Reglas del negocio, sin pantalla. El tiempo solo corre cuando se llama a avanzar().
{
const D = typeof module !== 'undefined' ? require('./datos.js') : self.DATOS;
const cl = (x, a, b) => Math.min(b, Math.max(a, x)), r5 = x => Math.max(5, Math.round(x / 5) * 5), num = (x, a, b, d = a) => Number.isFinite(x) ? cl(x, a, b) : d;
const MAQ = ['impresora', 'multi', 'cab'], NORMAL = { capa:.2, vel:1, par:2, rel:15, sop:false, temp:0, pos:'acostada', patron:'cuadricula', plancha:false };

class Taller {
  constructor(g, semilla) { this.ev = []; this.s = Taller.limpiar(g) || Taller.nuevo(semilla); }
  static nuevo(semilla = (Date.now() ^ Math.random() * 1e9) >>> 0) {
    const s = { v:1, rnd:semilla >>> 0 || 1, dia:1, min:7 * 60, dinero:D.inicio, deuda:D.deuda, fama:2.5, atraso:0, remates:0, nivel:'auto', armada:false,
      maq:[Taller.maquina(1, true)], rollos:[{ id:1, mat:'pla', col:0, g:420, hum:.62, marca:'usado' }], idn:2, cosas:{ alcohol:2 }, stock:[], precios:{}, socio:{}, basura:0,
      pend:[], encargos:[], salida:[], cola:0, cuaderno:{}, avisos:[], vend:{}, momv:[], libro:[], clima:[], mini:{ dia:0, hoy:0, mejor:0 }, emp:{}, cobrar:[], resurte:[], publi:null, moda:null, evento:null, evDia:3, conoce:{}, vio:[], metas:{}, rec:{}, local:null, ayuda:null, granja:null, linea:null, reto:null, consejo:null, vistos:{}, calib:{}, guia:{}, casos:[], perfil:null, fin:false };
    const t = Object.create(Taller.prototype); t.s = s; t.ev = []; for (let i = 0; i < 10; i++) t.climaNuevo(); return s;
  }
  static maquina(id, floja, multi, cab) { return { id, n:cab ? 'Colibrí Quinteto' : multi ? 'Colibrí Color' : 'Colibrí Mini', multi:!!multi || !!cab, cab:!!cab, fila:[], floja:!!floja, sucia:.12, boq:.12, cor:0, usos:0, h:0, trabajo:null, listo:null, falla:null }; }
  // Mismo material, color y calidad: se suman. La humedad queda promediada según los gramos
  static igual(L, r) { return L.find(x => x.mat === r.mat && x.col === r.col && (x.marca === 'barato') === (r.marca === 'barato')); }
  static suma(k, r) { k.hum = (k.hum * k.g + r.hum * r.g) / (k.g + r.g); k.g += r.g; if (k.marca !== 'barato') k.marca = 'bueno'; }
  static limpiar(g) {
    if (!g || g.v !== 1 || !Array.isArray(g.maq) || !g.maq.length || !Array.isArray(g.stock)) return null; const f = Taller.nuevo(1), s = { ...f, ...g };
    for (const k of ['dinero','deuda','fama','min','dia','rnd']) if (!Number.isFinite(s[k])) return null;
    for (const k of ['cosas','precios','socio','cuaderno','vend','guia','mini','emp','vistos','conoce','metas','rec','calib']) if (!s[k] || typeof s[k] !== 'object') s[k] = f[k];
    s.mini = { ...f.mini, ...s.mini };
    for (const k of ['rollos','pend','encargos','cobrar','resurte','salida','avisos','libro','clima','casos','vio']) if (!Array.isArray(s[k])) s[k] = f[k];
    for (const k of ['local','ayuda','linea','reto']) if (s[k] && typeof s[k] !== 'object') s[k] = null; if (s.reto && (!Array.isArray(s.reto.ops) || s.reto.ops.some(k => !D.retos[k]))) s.reto = null; if (s.ayuda && !D.ayudantes[s.ayuda.k]) s.ayuda = null; if (s.ayuda && !s.ayuda.sabe) s.ayuda.sabe = {}; s.granja = Taller.limpiaGranja(s.granja); if (s.linea) { for (const k of ['pub','ped','viaje']) if (!Array.isArray(s.linea[k])) s.linea[k] = []; s.linea.pub = s.linea.pub.filter(x => x && D.piezas[x.id]); s.linea.ped = s.linea.ped.filter(x => x && D.piezas[x.id]); }
    for (const q of s.maq) { if (!(q.cor >= 0)) q.cor = cl((q.h || 0) * .0018, 0, .5); q.cab = !!q.cab; q.fila = Array.isArray(q.fila) ? q.fila.filter(x => x && D.pieza(x.id)) : []; }
    s.stock = s.stock.filter(x => x && D.pieza(x.id) && x.n > 0); for (const k of s.stock) if (k.mala === undefined) k.mala = k.q < 46; s.rollos = s.rollos.filter(r => r && D.mats[r.mat] && r.g > 0);
    // Partidas de antes: junta los rollos repetidos y corrige a quién apunta cada trabajo
    for (const q of s.maq) if (q.falla && q.falla.tira === undefined) q.falla.tira = !!q.falla.enc; const era = {}; for (const r of s.rollos.splice(0)) { const k = Taller.igual(s.rollos, r); if (k) { Taller.suma(k, r); era[r.id] = k.id; } else s.rollos.push(r); }
    const va = o => { if (o && era[o.rollo]) o.rollo = era[o.rollo]; if (o && o.rollos) for (const x of o.rollos) if (era[x[0]]) x[0] = era[x[0]]; }; va(s.secando); for (const q of s.maq) { va(q.trabajo); va(q.falla); va(q.listo); q.fila.forEach(va); } return s;
  }
  rnd() { let t = this.s.rnd = (this.s.rnd + 0x6D2B79F5) >>> 0; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  climaNuevo() { const r = this.rnd(), c = r < .56 ? 'sol' : r < .78 ? 'nubes' : 'lluvia'; this.s.clima.push({ c, dice:this.rnd() < .8 ? c : ['sol','nubes','lluvia'][Math.floor(this.rnd() * 3)] }); }
  get dsem() { return (this.s.dia - 1) % 7; }
  get semana() { return Math.ceil(this.s.dia / 7); }
  enc(id) { // un encargo de persona o de empresa, con la misma forma
    const e = D.encargos.find(x => x.id === id); if (e) return e; const E = D.empresas.find(x => 'e-' + x.id === id), o = this.s.encargos.find(x => x.id === id) || {}; return E && { id, de:E.n, cara:E.cara, pieza:o.pieza || E.pieza, n:o.n || E.cant, need:{ cal:E.cal || 55 }, lec:o.credito ? 'credito' : 'volumen', pide:`${o.n} pieces for ${E.n}.`, bien:E.bien, mal:'This isn\'t what we agreed on. I can\'t take them like this.', emp:E };
  }
  cabe(id, q) { const c = D.pieza(id).cabe; return q && q.multi ? Math.ceil(c * 1.8) : c; }
  // ---- el calendario ----
  fecha(k = 0) { const [a, m, d] = D.empieza; return new Date(Date.UTC(a, m, d + this.s.dia - 1 + k)); }
  temporada(k = 0) { // la que toca ese día; r crece de 0.45 a 1 conforme se acerca la fecha
    const dia = this.s.dia + k; if (this.memoT && this.memoT[0] === dia) return this.memoT[1]; const f = this.fecha(k), a = f.getUTCFullYear(), U = (y, [m, d]) => Date.UTC(y, m - 1, d), h = 864e5; let r = null;
    for (const T of D.temporadas) for (const y of [a, a - 1]) { const i = U(y, T.de), z = U(T.a[0] < T.de[0] ? y + 1 : y, T.a); if (+f >= i && +f <= z) r = { ...T, faltan:Math.round((z - f) / h), r:.45 + .55 * Math.min(1, (+f - i) / Math.max(h, (z - i) * .7)) }; } this.memoT = [dia, r]; return r; }
  proximas(n = 2) { // las que siguen, con los días que faltan para que empiecen
    const L = [], ya = new Set(); const T = this.temporada(); if (T) ya.add(T.id); for (let k = 1; k < 366 && L.length < n; k++) { const x = this.temporada(k); if (x && !ya.has(x.id)) { ya.add(x.id); L.push({ ...x, en:k }); } } return L; }
  auge(id) { const T = this.temporada(), p = D.piezas[id], x = T && T.sube[id]; return x ? 1 + (x - 1) * T.r : p && p.temp && !(T && T.id === p.temp) ? .2 : 1; } // cuánto más, o menos, se busca hoy
  climaDe(k = 0) { while (this.s.clima.length <= this.s.dia - 1 + k) this.climaNuevo(); return this.s.clima[this.s.dia - 1 + k]; }
  sabe(k) { return !!this.s.cuaderno[k]; }
  anotar(k) { const c = this.s.cuaderno, nuevo = !c[k]; if (nuevo) { c[k] = { dia:this.s.dia, n:1 }; this.ev.push({ t:'apunte', k }); } else c[k].n++; return nuevo; }
  mover(cat, x, que, dia = this.s.dia) { // junta los movimientos iguales del mismo día
    const L = this.s.libro, R = this.s.reto; if (cat === 'material' && R && R.id === 'sinrollo') R.no = 1; x = Math.round(x); this.s.dinero += x; let i = L.length - 1; while (i >= 0 && L[i][0] >= dia && !(L[i][0] === dia && L[i][1] === cat && L[i][3] === (que || ''))) i--; if (i >= 0 && L[i][0] === dia) L[i][2] += x; else L.push([dia, cat, x, que || '']); if (L.length > 700) L.splice(0, 100); }
  suma(desde, hasta, cat) { return this.s.libro.reduce((a, l) => a + (l[0] >= desde && l[0] <= hasta && (!cat || l[1] === cat) ? l[2] : 0), 0); }
  famaMas(x) { if (x > 0) x *= cl((5.2 - this.s.fama) / 2.4, .15, 1); this.s.fama = cl(this.s.fama + x, 0, 5); } // cuanto más conocido eres, más cuesta subir

  // ---- tiempo ----
  puede(m) { return this.s.min + m <= D.tope; }
  avanzar(m) { // con ayudante, el tiempo corre de a poco para que vaya trabajando
    if (this.quieto) return; if (!this.s.ayuda) return this.corre(m); while (m > 0) { const p = Math.min(15, m); this.corre(p); m -= p; this.trabaja(); }
  }
  corre(m) {
    const s = this.s; if (s.granja) this.gAvanza(s.min, m); s.min += m;
    for (const q of s.maq) { const j = q.trabajo; if (j && j.modo === 'secar') { j.falta -= m; if (j.falta <= 0) { const r = s.rollos.find(x => x.id === j.rollo); if (r) r.hum = .06; q.trabajo = null; this.ev.push({ t:'seco', maq:q.id }); } }
      else if (j) { let u = m; if (j.pausa) { const z = Math.min(j.pausa, u); j.pausa -= z; u -= z; } j.va += u; if (j.va >= j.dura * (j.corta || 1)) this.terminar(q); } }
    if (s.secando) { s.secando.falta -= m; if (s.secando.falta <= 0) { const r = s.rollos.find(x => x.id === s.secando.rollo); if (r) r.hum = .06; s.secando = null; this.ev.push({ t:'seco' }); } }
  }
  dormir() {
    const s = this.s, hasta = 24 * 60 + D.dormir - s.min; this.mostrador(); this.avanzar(hasta); s.min = D.dormir; const llueve = this.climaDe().c === 'lluvia'; const cierre = s.dia; s.dia++; this.climaNuevo();
    for (const r of s.rollos) r.hum = cl(r.hum + (s.cosas.caja ? .006 : llueve ? .075 : .035) * D.mats[r.mat].hum, 0, 1);
    for (const k in s.vend) { s.vend[k] *= .9; if (s.vend[k] < .1) delete s.vend[k]; }
    for (const e of s.encargos.slice()) if (s.dia > e.vence) this.vencido(e);
    s.pend = s.pend.filter(p => { if (s.dia <= p.hasta) return true; this.ev.push({ t:'seFue', id:p.id }); return false; });
    this.amanece(); this.gDia();
    if (D.agenda.includes(s.dia) || s.dia > 26 && s.dia % 3 === 0) this.nuevoEncargo();
    if (s.mini.reto && s.dia > s.mini.reto.hasta) s.mini.reto = null; if (s.dia > 7 && s.dia % 7 === 3) { s.mini.reto = { n:Math.max(15, Math.round(s.mini.mejor * .9)), hasta:s.dia + 2, paga:100 }; this.ev.push({ t:'reto' }); }
    if (s.dia === 8) this.ev.push({ t:'maestra', k:'adios' });
    if (cierre % 7 === 0) this.cobros(cierre); if (cierre === 28) { s.fin = true; this.ev.push({ t:'mes' }); } this.revisaMetas();
  }
  // Metas: se anotan solas en cuanto se cumplen
  cumple(k) {
    const s = this.s, L = s.stock.filter(x => D.piezas[x.id] && !x.enc); return !!({ primera:() => s.stock.length || s.libro.some(l => l[1] === 'ventas'), causa:() => s.casos.some(c => c[2]), variado:() => new Set(L.map(x => x.id)).size >= 6, puesto:() => s.rec.tian >= 600, cumple:() => Object.values(s.conoce).reduce((a, x) => a + x, 0) >= 5, fijo:() => Object.values(s.emp).some(e => e.cliente),
      temp:() => s.rec.temp >= 15, linea:() => s.linea && s.linea.n > 0, estrellas:() => s.linea && s.linea.rep >= 4.5 && s.linea.n >= 10, retos:() => (s.rec.retos || 0) >= 5, propio:() => s.local && s.local.propio, fiel:() => Object.values(s.emp).some(e => e.ve >= 6), local:() => s.local, granja:() => s.granja && s.granja.imp.length, grande:() => s.rec.grande, equipo:() => s.ayuda && Object.keys(s.ayuda.sabe).length >= 3, seis:() => s.maq.filter(q => q.trabajo && !q.trabajo.modo).length >= 6, mes:() => s.dia > 28 && !s.remates, libre:() => s.deuda <= 0, dos:() => s.maq.length > 1, casos:() => new Set(s.casos.filter(c => c[2]).map(c => c[1])).size >= 6, fama:() => s.fama >= 4.5, colores:() => s.rec.color, cinco:() => Object.values(s.emp).filter(e => e.cliente).length >= 4, sabio:() => Object.keys(s.cuaderno).length >= 24, ahorro:() => s.dinero >= 15000 && s.deuda <= 0 }[k] || (() => 0))();
  }
  revisaMetas() { for (const m of D.metas) if (!this.s.metas[m.k] && this.cumple(m.k)) { this.s.metas[m.k] = this.s.dia; this.ev.push({ t:'meta', k:m.k }); } }
  // Fin de semana: casa y abono. Si no alcanza, primero se atrasa el abono y luego se remata. Con dos abonos seguidos sin pagar, se llevan la impresora.
  cobros(cierre) {
    const s = this.s, w = { t:'semana', n:cierre / 7, antes:s.dinero, casa:this.casa(cierre), abono:Math.min(D.abono, s.deuda), pasos:[] };
    this.mover('casa', -w.casa, 'Household expenses', cierre); if (this.casa(cierre + 1) > w.casa) w.sube = this.casa(cierre + 1);
    if (s.local && this.renta()) { if (s.dinero >= D.local.renta) { this.mover('renta', -D.local.renta, 'Shop rent', cierre); w.renta = D.local.renta; s.local.debe = 0; } else { s.local.debe++; w.pasos.push(s.local.debe < 2 ? 'There wasn\'t enough for the shop rent. If you don\'t pay next Sunday either, you lose it.' : 'You owed two weeks of rent and lost the shop. You\'re back to working in your room.'); if (s.local.debe >= 2) this.cierraLocal(w, cierre); } }
    if (s.ayuda) { const A = D.ayudantes[s.ayuda.k], x = this.sueldo(cierre); if (s.dinero >= x) { this.mover('sueldo', -x, 'Wages for ' + A.n, cierre); w.sueldo = x; w.quien = A.n; } else { s.ayuda = null; w.pasos.push(`There wasn't enough for ${A.n}'s wages, so they found another job.`); } }
    this.gCobros(w, cierre);
    if (s.dinero >= w.abono) { this.mover('deuda', -w.abono, 'Printer installment', cierre); s.deuda -= w.abono; s.atraso = 0; } else if (w.abono) { s.atraso = (s.atraso || 0) + 1; const x = Math.round(D.abono * .15); s.deuda += x; w.abono = 0; w.pasos.push(`There wasn't enough for the installment. Your debt went up $${x}.${s.atraso < 2 ? ' If you don\'t pay it next Sunday either, they take your printer.' : ''}`); }
    if (s.dinero < 0) { let x = 0, n = 0; for (const p of s.stock) if (!p.enc) { x += p.n * (D.piezas[p.id] ? D.piezas[p.id].ref : 10) * .4 * (p.q / 80); n += p.n; } x = Math.round(x); if (x > 0) { s.stock = s.stock.filter(p => p.enc); this.mover('remate', x, 'Pieces sold off', cierre); w.pasos.push(`You sold off ${n} pieces for $${x} to cover the house.`); } }
    if (s.dinero < 0 && s.granja) this.cierraGranja(w, cierre);
    if (s.dinero < 0 && s.maq.length > 1) { const q = s.maq.pop(), x = this.vale(q); this.mover('remate', x, 'Printer sale', cierre); w.pasos.push(`You sold your ${q.n} for $${x.toLocaleString('en-US')}.`); }
    const vendida = s.dinero < 0; if (vendida) { s.remates++; s.atraso = 0; this.mover('remate', 1900, 'Printer sale', cierre); s.deuda += 1500; const id = s.maq[0].id; s.maq = [Taller.maquina(id, false)]; s.maq[0].sucia = .3; s.maq[0].boq = .35; w.pasos.push('You sold your printer for $1,900. Your cousin lent you another, more worn one, and you owe him $1,500.'); }
    if (!vendida && s.atraso >= 2) { const q = s.maq.shift(), x = Math.min(s.deuda, q.multi ? this.vale(q) : 1900), sola = !s.maq.length; s.remates++; s.atraso = 0; s.deuda -= x; if (sola) { s.deuda += 1500; const m = Taller.maquina(q.id, false); m.sucia = .3; m.boq = .35; s.maq = [m]; } w.pasos.push(`You missed two installments and they took your ${q.n}. $${x.toLocaleString('en-US')} was taken off your debt.${sola ? ' Your cousin lent you another, more worn one, and you owe him $1,500.' : ''}`); }
    if (s.dinero < 0) { const x = Math.ceil(-s.dinero / 50) * 50 + 100; s.deuda += x; this.mover('prestamo', x, 'Family loan', cierre); w.pasos.push(`Your family lent you $${x} for food.`); }
    w.queda = s.dinero; w.deuda = s.deuda; this.ev.push(w);
  }
  // ---- el local y quien te ayuda ----
  vale(q) { return q.cab ? 19000 : q.multi ? 7000 : 2000; } // lo que dan por una impresora usada
  cupo() { return this.s.local ? D.local.cupo : D.local.cuarto; }
  sueldo(dia = this.s.dia + 6 - this.dsem) { const a = this.s.ayuda; return a ? Math.round(D.ayudantes[a.k].sueldo * Math.min(1, (dia - a.dia + 1) / 7)) : 0; } // la primera semana, solo los días que vino
  pago(ab = this.s.deuda) { return this.casa(this.s.dia + 6 - this.dsem) + Math.min(D.abono, ab) + this.renta() + this.sueldo() + this.gRenta() + this.gSueldos(); }
  casa(dia = this.s.dia) { const [x, d, m] = D.sube; return D.casa + Math.min(m, x * Math.floor((dia - 1) / d)); }
  renta() { const L = this.s.local; return L && !L.propio ? D.local.renta : 0; }
  comprarLocal() { const s = this.s; if (!s.local || s.local.propio) return 'You can\'t do that'; if (s.deuda > 0) return 'First pay off what you owe'; if (s.dinero < D.local.compra) return 'You can\'t afford it'; this.mover('maquina', -D.local.compra, 'Shop purchase'); s.local.propio = 1; s.local.debe = 0; return ''; }
  rentar() { const s = this.s; if (s.local) return 'You already have a shop'; if (s.deuda > 0) return 'First finish paying off your printer'; if (s.dinero < D.local.entra) return 'You can\'t afford it'; if (!this.puede(180)) return 'It\'s too late in the day to move'; this.mover('equipo', -D.local.entra, 'Shop move-in fee'); s.local = { abre:1, debe:0, dia:s.dia, vend:0 }; this.avanzar(180); return ''; }
  cierraLocal(w, dia = this.s.dia) { const s = this.s; if (!s.local) return; s.local = null; s.ayuda = null; delete s.cosas.luz; while (s.maq.length > D.local.cuarto) { const q = s.maq.pop(), x = this.vale(q); this.mover('remate', x, 'Printer sale', dia); if (w) w.pasos.push(`You sold your ${q.n} for $${x.toLocaleString('en-US')} because it no longer fits.`); } }
  venderMaq(id) { const s = this.s, q = s.maq.find(x => x.id === id); if (!q || s.maq.length < 2 || !this.libre(q)) return null; const x = this.vale(q); s.maq = s.maq.filter(m => m !== q); this.mover('remate', x, 'Printer sale'); this.avanzar(60); return x; }
  contratar(k) { const s = this.s; if (!s.local) return 'You need a shop'; if (s.ayuda) return 'You already have a helper'; s.ayuda = { k, sabe:{}, dia:s.dia, ocup:0, hizo:0 }; this.avanzar(30); return ''; }
  despedir() { const x = this.s.ayuda && Math.min(Math.max(0, this.s.dinero), this.sueldo(this.s.dia - this.dsem + 6) * Math.min(1, (this.dsem + 1) / 6)); if (x) this.mover('sueldo', -x, 'Wages for ' + D.ayudantes[this.s.ayuda.k].n); this.s.ayuda = null; } // se le paga lo que ya trabajó
  enTurno() { return this.dsem < 6 && this.s.min >= D.turno[0] * 60 && this.s.min < D.turno[1] * 60; }
  porEnsenar() { const a = this.s.ayuda; return a ? Object.keys(D.fallas).filter(k => this.sabe(k) && !a.sabe[k]) : []; }
  ensenar(k) { const a = this.s.ayuda; if (!a || !this.porEnsenar().includes(k)) return 'Learn it yourself first'; if (!this.enTurno()) return 'They\'re in Monday to Saturday, 10 to 6'; this.avanzar(30); a.sabe[k] = 1; this.anotar('delegar'); return ''; }
  trabaja() { // lo que hace por su cuenta: recoger, volver a poner, limpiar y arreglar lo que ya le enseñaste
    const s = this.s, a = s.ayuda, ya = s.dia * 1440 + s.min; if (!a || !this.enTurno() || ya < a.ocup) return; const A = D.ayudantes[a.k], di = x => this.ev.push({ t:'ayuda', ...x }); let m = 0; this.quieto = true;
    for (const q of s.maq) {
      if (q.falla && a.sabe[q.falla.causa]) { const c = q.falla.causa, k = D.fallas[c].arreglo, B = D.arreglos[k]; if (B.usa && !(s.cosas[B.usa] > 0)) continue; const r = q.falla.rollo; q.falla.tira = true; this.suelta(q); this.aplica(q, k, r); di({ k:'arreglo', causa:c }); m = B.m + 10; }
      else if (q.listo) { const o = q.listo; if (this.rnd() < A.error * (1 - Math.min(.6, a.hizo * .004))) { o.n--; di({ k:'rompe', id:o.id }); } if (o.n > 0) this.recoger(q.id); else { q.listo = null; this.sigue(q); } if (a.k === 'tono') q.sucia = cl(q.sucia + .035, 0, 1); m = A.m; a.hizo++; }
      else if (this.libre(q) && q.sucia > .3 && a.sabe.sucia && s.cosas.alcohol > 0) { this.aplica(q, 'limpiar'); m = 15; }
      else if (this.libre(q) && q.boq > .4 && a.sabe.tapada) { this.aplica(q, 'destapar'); m = 30; }
      else if (this.libre(q) && q.cor > .4 && a.sabe.corrida) { this.aplica(q, 'tensar'); m = 25; }
      else if (this.libre(q) && q.fila.length && this.sigue(q)) m = A.m;
      if (m) break; }
    if (!m && s.linea && s.linea.ped.length && s.min >= 16 * 60 && typeof this.enviar(true, true) === 'number') { di({ k:'envio' }); m = 60; }
    this.quieto = false; if (m) a.ocup = ya + m;
  }
  mostrador() { // lo que se vendió hoy en el local mientras hacías otras cosas
    const s = this.s; if (!s.local || !s.local.abre || this.dsem > 5) return; const L = D.local.L; this.v = { L, n:L.n, quedan:Math.round((11 + s.fama * 2.7) * (s.ayuda ? 1 : .45) * (this.climaDe().c === 'lluvia' ? .7 : 1) * this.gentio() * (.8 + this.rnd() * .4)), total:0, fuera:true, cat:'local', ventas:[], perdidas:{}, regateos:9, van:0, vio:{} };
    while (this.visita()); const V = this.v.ventas; this.v = null; const n = V.reduce((a, x) => a + x[1], 0), x = V.reduce((a, x) => a + x[2], 0); s.local.vend = x; if (n) this.ev.push({ t:'mostrador', n, x });
  }
  // ---- la fila: lo que sigue en cada impresora ----
  encola(maq, id, rollo, aj, n, enc) { const q = this.s.maq.find(x => x.id === maq), r = this.s.rollos.find(x => x.id === rollo); if (!q || !r) return 'You don\'t have that roll'; if (q.fila.length >= 4) return 'The queue holds four'; n = cl(Math.round(n) || 1, 1, this.cabe(id, q)); q.fila.push({ id, rollo, mat:r.mat, col:r.col, a:aj, n, enc:enc || null }); return ''; }
  sigue(q) { // empieza lo primero de la fila; si no se puede, dice por qué y espera
    const s = this.s; q.fila = q.fila.filter(f => !f.enc || s.encargos.some(o => o.id === f.enc)); const f = q.fila[0]; if (!f || !this.libre(q)) return false; const r = s.rollos.find(x => x.id === f.rollo) || s.rollos.find(x => x.mat === f.mat && x.col === f.col); if (!r) { f.no = `Out of ${D.mats[f.mat].n} ${D.colores[f.col][0].toLowerCase()}`; return false; }
    const no = this.imprimir(q.id, f.id, r.id, f.a, f.n, f.enc, true); if (no) { f.no = no; return false; } q.fila.shift(); return true; }
  quitaFila(maq, i) { const q = this.s.maq.find(x => x.id === maq); if (q) q.fila.splice(i, 1); }
  devolver(o) { if (!o.ant) return; const x = Math.min(o.ant, Math.max(0, this.s.dinero)); if (x) this.mover('encargos', -x, 'You returned the deposit'); if (o.ant > x) { this.s.deuda += o.ant - x; this.ev.push({ t:'fiado', x:o.ant - x }); } } // si no alcanza, lo que falta se suma a la deuda
  abonar(x) { x = Math.min(x, this.s.deuda, Math.floor(this.s.dinero)); if (x <= 0) return 0; this.mover('deuda', -x, 'Extra payment'); this.s.deuda -= x; return x; }

  // ---- imprimir ----
  receta(id, mat, aj) { // de cualquier nivel a ajustes completos
    const p = D.pieza(id), m = D.mats[mat], a = { ...NORMAL, sop:!!p.sop, temp:m.t[1], ...aj }; if (mat === 'tpu' && (!aj || aj.vel == null)) a.vel = .5; if (p.carga && (!aj || !aj.par)) { a.par = 4; a.rel = 40; } if (!a.temp) a.temp = a.idl || m.t[1]; if (D.depie.includes(id)) a.pos = 'acostada'; if (mat === 'tpu') a.multi = false; return a;
  }
  calcula(id, mat, aj, n = 1) {
    const p = D.pieza(id), a = this.receta(id, mat, aj), cam = a.multi && a.cab ? .07 : a.multi ? (.2 / a.capa) * (a.pos === 'parada' ? 1.6 : 1) : 0, pg = 1 + 38 * cam, ph = .12 + 1.7 * cam, // más capas, más cambios de color
      sop = a.sop ? (p.sop ? .16 : .1) : 0, re = a.patron === 'adaptable' ? a.rel * .72 : a.rel, plana = a.plancha && D.planas.includes(id);
    const g = p.g * (1 + .12 * (a.par - 2) + .9 * (re - 15) / 100) * (1 + sop), h = p.h * (.2 / a.capa) ** .8 * (.35 + .65 / a.vel) * (a.cab ? .75 : 1) * (1 + .1 * (a.par - 2) + .55 * (re - 15) / 100) * (1 + sop) * (a.patron === 'giroide' ? 1 + .005 * a.rel : 1) * (a.plancha ? plana ? 1.14 : 1.02 : 1) * (a.pos === 'parada' ? 1.15 : 1);
    const cal = cl(78 + (.2 - a.capa) * 130 * (.5 + p.det) - (a.vel > 1.5 ? 15 : a.vel > 1.1 ? 5 : a.vel < 1 ? -5 : 0) - Math.max(0, Math.abs(a.temp - (a.idl || D.mats[mat].t[1])) - 6) * .6 - (mat === 'pla' ? 0 : 4) + (plana ? 6 : 0) + (a.fino || 0), 10, 100);
    const res = cl((20 + 11 * (a.par - 1) + a.rel * (a.patron === 'giroide' ? .82 : a.patron === 'adaptable' ? .55 : .7)) * (a.pos === 'parada' ? .55 : 1) * D.mats[mat].res, 5, 100);
    // pg y ph son fijos por cama (calentar, purgar y cambiar de color): entre más piezas, menos le toca a cada una
    const costo = (g + pg / n) * D.mats[mat].kg / 1000 + (h + ph / n) * 2.3; // material más luz y desgaste, estimado
    return { a, g:g * n + pg, h:h * n + ph, cal, res, costo:costo * 1.08, g1:g + pg / n, h1:h + ph / n };
  }
  // Un pedido completo, repartido en camas llenas
  pedido(id, n, mat = 'pla', q) { const m = this.cabe(id, q), c = this.calcula(id, mat, null, m), f = n % m, u = f ? this.calcula(id, mat, null, f) : null, k = Math.floor(n / m); return { h:c.h * k + (u ? u.h : 0), g:c.g * k + (u ? u.g : 0), costo:c.costo * m * k + (u ? u.costo * f : 0) }; }
  senal(id, mat, aj, precio, n = this.cabe(id)) { const c = this.calcula(id, mat, aj, n), gana = precio - c.costo, ph = gana / c.h1; return { gana, ph, k:gana <= 0 ? 'mal' : ph < 6 ? 'apenas' : 'bien' }; }
  riesgos(q, r, id, a, n) {
    const p = D.pieza(id), m = D.mats[r.mat], x = {}; if (q.floja) x.floja = .85;
    if (p.sop && !a.sop) x.soportes = .92; x.sucia = cl((q.sucia - .32) * 1.05, 0, .9); x.humedad = cl((r.hum - .34) * 1.5 * Math.min(1.2, m.hum), 0, .95); x.tapada = cl((q.boq - .4) * 1.15, 0, .9);
    const alta = a.temp - (a.idl || m.t[1]), fino = this.notas(r), falta = (a.vel - 1) * 24 - Math.max(0, alta); x.temperatura = cl((alta - 7 - (a.vel > 1 ? 8 : 0)) / 14, 0, .95); x.velocidad = cl((r.mat === 'tpu' && a.vel > .6 ? .75 : 0) + (a.vel > 1 ? falta / 24 * .32 : 0) + 0, 0, .9); x.fria = cl((-alta - 6 + (a.vel > 1 ? 4 : 0)) / 12, 0, .9); if (alta >= 0) x.fria = 0; if (fino.temp) { x.temperatura *= .6; x.fria *= .6; } if (fino.vol) x.velocidad *= .5; x.corrida = cl((q.cor - .4) * 1.1, 0, .8); if (this.s.dia > D.tarde) { if (D.anchas.includes(id) && !this.s.guia.borde) x.esquinas = r.mat === 'petg' ? .3 : this.climaDe().c === 'lluvia' ? .22 : .12; x.nudo = (r.marca === 'barato' ? .03 : .012) * (this.sabe('nudo') ? .2 : 1); } return x;
  }
  // ---- calibrar un filamento: cada material y color tiene su punto, y se queda guardado aunque compres más ----
  clave(r) { return `${r.mat}-${r.col}-${r.marca === 'barato' ? 'b' : 'n'}`; }
  punto(r) { const k = this.clave(r), c = this.s.calib[k]; if (c) return c; const e = (a, b) => a + Math.floor(this.rnd() * (b - a + 1)); return this.s.calib[k] = { op:{ temp:e(1, 5), vol:e(9, 24), pa:e(2, 7), flujo:e(2, 7) }, r:{} }; }
  notas(r) { const c = this.s.calib[this.clave(r)]; return c ? c.r : {}; }
  afino(r) { const n = this.notas(r), c = this.s.calib[this.clave(r)]; return { fino:Object.values(n).reduce((a, x) => a + x, 0), idl:n.temp ? D.mats[r.mat].t[1] + 15 - 5 * c.sel.temp : 0 }; }
  prueba(maq, rollo, k) { // imprime la pieza de prueba; devuelve un texto si no se puede
    const q = this.s.maq.find(x => x.id === maq), r = this.s.rollos.find(x => x.id === rollo), T = D.pruebas[k]; if (!r) return 'You don\'t have that roll'; if (!q || !this.libre(q)) return 'The printer is busy'; if (this.enUso(r.id)) return 'That roll is in use'; if (this.quedan(r) < T.g + 5) return 'There isn\'t enough on that roll'; if (!this.puede(T.m)) return 'It\'s too late in the day';
    this.punto(r); r.g -= T.g; q.usos++; q.h += T.m / 60; this.avanzar(T.m); return ''; }
  lee(rollo, k, x) { // lo que el jugador leyó en la prueba: 2 exacto, 1 cerca, 0 no era
    const r = this.s.rollos.find(y => y.id === rollo); if (!r) return null; const c = this.punto(r), o = c.op[k], d = Math.abs(x - o), n = k === 'vol' ? (d <= 2 ? 2 : d <= 5 ? 1 : 0) : d === 0 ? 2 : d === 1 ? 1 : 0; if (n && n >= (c.r[k] || 0)) { c.r[k] = n; (c.sel ||= {})[k] = x; } return { n, o, x }; }
  // Rollos para imprimir a varios colores: el elegido y hasta tres más del mismo material
  usos(id) { return this.s.maq.map(q => q.trabajo).filter(j => j && (j.rollo === id || (j.rollos || []).some(y => y[0] === id))); }
  carretes(r) { return Math.ceil(r.g / 1000); } // 1,420 g son dos rollos de verdad: dos impresoras pueden usarlos a la vez
  enUso(id) { const s = this.s, r = s.rollos.find(x => x.id === id), U = this.usos(id); return !!r && (!!(s.secando && s.secando.rollo === id) || U.some(j => j.modo) || U.length >= this.carretes(r)); }
  quedan(r) { let g = r.g; for (const j of this.usos(r.id)) if (!j.modo) for (const [id, p] of j.rollos || [[j.rollo, 1]]) if (id === r.id) g -= j.g * p; return Math.max(0, g); } // lo que no está apartado por una impresión
  lleno() { return this.s.rollos.reduce((a, r) => a + this.carretes(r), 0) >= (this.s.local ? 20 : 8); }
  tirarRollo(id) { const r = this.s.rollos.find(x => x.id === id); if (!r || r.g >= 150 || this.enUso(id) || this.usos(id).length) return 'You can\'t do that'; this.s.rollos = this.s.rollos.filter(x => x !== r); this.s.basura += Math.round(r.g); return ''; }
  guardaRollo(r) { const k = Taller.igual(this.s.rollos, r); if (k) { Taller.suma(k, r); return k; } r = { id:this.s.idn++, ...r }; this.s.rollos.push(r); return r; }
  colores(id) { const r = this.s.rollos.find(x => x.id === id); if (!r) return []; const L = [r]; for (const x of this.s.rollos) if (L.length < 4 && x.mat === r.mat && !this.enUso(x.id) && !L.some(y => y.col === x.col)) L.push(x); return L; }
  reparto(id, multi) { const L = multi ? this.colores(id) : this.s.rollos.filter(x => x.id === id), k = L.length - 1; return L.map((r, i) => [r.id, i ? .2 : 1 - .2 * k, r.col]); }
  falta(id, g, multi) { // '' si alcanza
    const r = this.s.rollos.find(x => x.id === id); if (!r) return 'You don\'t have that roll'; if (multi && r.mat === 'tpu') return 'TPU doesn\'t go through the color changer'; const L = this.reparto(id, multi); if (multi && L.length < 2) return `You need another ${D.mats[r.mat].n} roll in a different color`;
    for (const [k, p, c] of L) { const x = this.s.rollos.find(y => y.id === k), f = g * p - this.quedan(x); if (f > 0) return `You're ${Math.ceil(f)} g short ${multi ? `of the ${D.colores[c][0].toLowerCase()} roll` : 'of that roll'}`; } return ''; }
  libre(q) { return !q.trabajo && !q.listo && !q.falla; }
  imprimir(maq, id, rollo, aj, n, enc, fila) { // fila = la puso la fila, sin que tengas que prepararla
    const s = this.s, q = s.maq.find(x => x.id === maq), r = s.rollos.find(x => x.id === rollo), p = D.pieza(id); if (!q || !r || !this.libre(q)) return 'The printer is busy'; if (!fila && !this.puede(15)) return 'It\'s too late in the day';
    n = cl(Math.round(n) || 1, 1, this.cabe(id, q)); if (!q.multi && aj) aj = { ...aj, multi:false }; if (q.cab || aj && aj.cab) aj = { ...aj, cab:q.cab }; aj = { ...aj, ...this.afino(r) }; const c = this.calcula(id, r.mat, aj, n); if (this.enUso(r.id)) return 'That roll is in use'; if (aj && aj.multi && r.mat === 'tpu') return this.falta(r.id, c.g, true); const no = this.falta(r.id, c.g, c.a.multi); if (no) return no; const R = this.reparto(r.id, c.a.multi);
    let causa = null; const x = this.riesgos(q, r, id, c.a, n); for (const k of ['floja','soportes','humedad','temperatura','fria','velocidad','sucia','tapada','corrida','esquinas','nudo']) if (x[k] && this.rnd() < x[k]) { causa = k; break; } if (s.guia.mis === 1 && q.usos < 2) causa = null; // con la guía puesta, las dos primeras siempre salen
    const corta = causa && D.fallas[causa].tipo === 'perdida' ? ({ floja:.12, sucia:.25, soportes:.45, nudo:.3 })[causa] + this.rnd() * .3 : 0;
    q.trabajo = { id, n, a:c.a, rollo:r.id, rollos:c.a.multi ? R.map(x => [x[0], x[1]]) : null, cols:c.a.multi ? R.map(x => x[2]) : null, mat:r.mat, col:r.col, dura:c.h * 60, va:0, causa, corta, cal:c.cal, res:c.res, g:c.g, enc:enc || null };
    if (s.local && !s.cosas.luz && s.maq.filter(m => m.trabajo && !m.trabajo.modo).length >= 4 && this.rnd() < .22) { for (const m of s.maq) if (m.trabajo && !m.trabajo.modo) m.trabajo.pausa = (m.trabajo.pausa || 0) + 120; this.anotar('luz'); this.ev.push({ t:'pastilla' }); }
    if (!fila) this.avanzar(15); return '';
  }
  cancelar(maq) { const q = this.s.maq.find(x => x.id === maq), j = q && q.trabajo; if (!j) return; if (j.modo !== 'secar') { const g = j.g * cl(j.va / j.dura, .03, 1); this.gasta(j, g); this.s.basura += g; } q.trabajo = null; }
  gasta(j, g) { for (const [id, p] of j.rollos || [[j.rollo, 1]]) { const r = this.s.rollos.find(x => x.id === id); if (r) { r.g = Math.max(0, r.g - g * p); if (r.g < 4) this.s.rollos = this.s.rollos.filter(x => x !== r); } } }
  terminar(q) {
    const j = q.trabajo, s = this.s; q.trabajo = null; q.usos++; q.h += j.dura / 60; const tipo = j.causa && D.fallas[j.causa].tipo, vivas = tipo !== 'perdida' ? (j.causa ? 0 : j.n) : j.causa === 'sucia' ? Math.floor(j.n * this.rnd() * .5) : 0, f = tipo === 'perdida' ? (vivas + (j.n - vivas) * j.corta) / j.n : 1; const r = s.rollos.find(x => x.id === j.rollo); this.gasta(j, j.g * f); // las que se salvan sí gastaron todo su material
    q.sucia = cl(q.sucia + .055 + this.rnd() * .045, 0, 1); q.boq = cl(q.boq + j.g * f / 100 * (r && r.marca === 'barato' ? .075 : .026), 0, 1); q.cor = cl(q.cor + j.dura / 60 * .0018, 0, 1);
    this.avanza('horas', j.dura / 60); if (!j.causa) { this.avanza('limpio'); q.listo = { id:j.id, n:j.n, mal:0, cal:cl(Math.round(j.cal + this.rnd() * 6 - 3), 5, 100), res:Math.round(j.res), mat:j.mat, col:j.col, enc:j.enc, sop:j.a.sop, pos:j.a.pos, multi:!!j.a.multi, cols:j.cols, rollo:j.rollo }; if (j.a.multi && j.n < 3 && D.pieza(j.id).cabe > 2) this.anotar('purga'); this.ev.push({ t:'listo', maq:q.id }); return; }
    if (tipo === 'perdida') s.basura += j.g * j.corta * (1 - vivas / j.n);
    q.falla = { id:j.id, n:j.n, causa:j.causa, a:j.a, mat:j.mat, col:j.col, rollo:j.rollo, multi:!!j.a.multi, cols:j.cols, vivas, feas:tipo === 'mala' ? j.n : 0, cal:Math.round(tipo === 'mala' ? j.cal * .45 : j.cal), res:Math.round(j.res * (tipo === 'mala' ? .7 : 1)), enc:j.enc, tira:!!j.enc, pistas:{}, intentos:0 }; this.ev.push({ t:'falla', maq:q.id });
  }
  guardar(o, n, cal, enc) { if (!n) return; const e = enc && this.s.encargos.find(x => x.id === enc), k = this.s.stock.find(x => x.id === o.id && !!x.mala === !!o.mala && x.mat === o.mat && x.col === o.col && !!x.multi === !!o.multi && String(x.cols || '') === String(o.cols || '') && (x.enc || null) === (e ? enc : null) && Math.abs(x.q - cal) < 9 && Math.abs(x.res - o.res) < 6); if (k) { k.q = Math.round((k.q * k.n + cal * n) / (k.n + n)); k.res = Math.min(k.res, o.res); k.n += n; } else this.s.stock.push({ id:o.id, n, q:cal, res:o.res, mat:o.mat, col:o.col, multi:!!o.multi, cols:o.cols || null, enc:e ? enc : null, mala:!!o.mala }); }
  recoger(maq) { const q = this.s.maq.find(x => x.id === maq), o = q && q.listo; if (!o) return null; q.listo = null; this.guardar(o, o.n, o.cal, o.enc); this.sobras(); this.avanzar(10 + (o.sop ? 5 * o.n : 0)); o.sigue = q.fila.length ? this.sigue(q) : false; return o; }

  // ---- detective ----
  pista(maq, k) {
    const q = this.s.maq.find(x => x.id === maq), f = q && q.falla; if (!f || f.pistas[k]) return f && f.pistas[k]; const r = this.s.rollos.find(x => x.id === f.rollo) || { hum:0 }, m = D.mats[f.mat], P = D.pieza(f.id); let t, señal = false;
    if (k === 'salida') { if (f.causa === 'humedad' || r.hum > .5) { t = 'It crackles softly and lets out steam. It comes out with bubbles.'; señal = true; } else if (f.causa === 'tapada' || q.boq > .62) { t = 'A thin thread comes out and curls to one side.'; señal = true; } else t = 'It comes out even and straight, with no noise.'; }
    if (k === 'tocar') { señal = q.floja; t = q.floja ? 'One corner moves. The screws aren\'t tight.' : 'Firm. Nothing moves.'; }
    if (k === 'luz') { señal = f.causa === 'sucia' || q.sucia > .55; t = señal ? 'There are fingerprints and a shiny stain.' : 'It looks matte and even. It\'s clean.'; }
    if (k === 'perfil') { const d = f.a.temp - m.t[1]; const v = f.a.vel > 1 || f.mat === 'tpu' && f.a.vel > .6; señal = d > 7 || d < -8 || v; t = `Temperature: ${f.a.temp} °C. For ${m.n} about ${m.t[1]} °C is recommended. Speed: ${Math.round(f.a.vel * 100)}%${f.mat === 'tpu' ? ', and TPU goes at 50%' : ', and 100% is normal'}.`; }
    if (k === 'abajo') { señal = f.causa === 'soportes' || f.causa === 'esquinas'; t = f.causa === 'esquinas' ? 'The base is curved. The edges don\'t touch the table.' : señal ? 'The part in the air had nothing underneath and sagged.' : P.sop ? 'The supports are in place.' : 'This piece has no parts in the air.'; }
    if (k === 'rollo') { señal = f.causa === 'nudo'; t = señal ? 'It\'s stuck. One loop slipped under another.' : 'The spool turns smoothly.'; }
    if (k === 'correa') { señal = f.causa === 'corrida' || q.cor > .6; t = señal ? 'They\'re loose and barely make a sound. The rails feel dry.' : 'Tight. They twang like a guitar string.'; }
    f.pistas[k] = { t, s:señal }; this.avanzar(D.pistas[k].m); return f.pistas[k];
  }
  arreglar(maq, k) {
    const s = this.s, q = s.maq.find(x => x.id === maq), f = q && q.falla, A = D.arreglos[k]; if (!f) return null; if (A.usa && !(s.cosas[A.usa] > 0)) return { falta:A.usa }; const X = D.fallas[f.causa], bien = X.arreglo === k || X.tambien === k; f.intentos++;
    const tiradas = this.suelta(q); this.aplica(q, k, f.rollo, bien || k !== 'secar'); if (bien) { this.anotar(f.causa); s.casos.push([s.dia, f.causa, 1]); } else { s.casos.push([s.dia, f.causa, 0]); }
    return { bien, causa:f.causa, intentos:f.intentos, tiradas };
  }
  // Quita de la cama lo que salió mal. Las que se salvaron se guardan; las feas, solo si el jugador quiso
  suelta(q) { const f = q.falla, n = f.tira ? f.feas : 0; q.falla = null; this.guardar(f, f.vivas, f.cal, f.enc); if (n) this.s.basura += D.pieza(f.id).g * n; else this.guardar({ ...f, mala:true }, f.feas, f.cal, f.enc); this.sobras(); return n; }
  descartar(maq) { const q = this.s.maq.find(x => x.id === maq), f = q && q.falla; if (!f) return null; f.tira = true; const vivas = f.vivas; this.suelta(q); this.s.casos.push([this.s.dia, f.causa, 0]); this.avanzar(5); return { n:f.n - vivas, vivas, enc:f.enc }; } // no arregla la causa
  fea(k) { return !!k.mala; } // salió de una impresión fallida. Lo que pidió el cliente se descubre preguntando, no aquí
  tirar(id) { const L = this.s.stock.filter(k => k.id === id && this.fea(k)), n = L.reduce((a, k) => a + k.n, 0); this.s.stock = this.s.stock.filter(k => !L.includes(k)); this.s.basura += D.pieza(id).g * n; return n; }
  aplica(q, k, rollo, hacer = true) {
    const s = this.s; if (k === 'limpiar') { s.cosas.alcohol--; q.sucia = .05; } if (k === 'apretar') q.floja = false; if (k === 'destapar') q.boq = Math.min(q.boq, .18); if (k === 'tensar') q.cor = 0; if (k === 'bordear') s.guia.borde = 1; if (k === 'secar' && hacer) return this.secar(rollo, q.id); this.avanzar(D.arreglos[k].m); return '';
  }
  secar(rollo, maq) { const s = this.s, r = s.rollos.find(x => x.id === rollo); if (!r) return 'That roll is used up'; if (this.enUso(rollo) || this.usos(rollo).length) return 'That roll is in use'; if (s.cosas.secador) { if (s.secando) return 'The dryer is busy'; s.secando = { rollo, falta:480 }; } else { const q = s.maq.find(x => x.id === maq && this.libre(x)); if (!q) return 'The printer is busy'; q.trabajo = { modo:'secar', rollo, falta:720, dura:720 }; } this.avanzar(5); return ''; }
  cuidar(maq, k) { const s = this.s, q = s.maq.find(x => x.id === maq); if (!this.libre(q)) return 'The printer is busy'; if (!this.puede(D.arreglos[k].m)) return 'It\'s too late in the day'; if (k === 'limpiar' && !(s.cosas.alcohol > 0)) return 'You need alcohol'; this.aplica(q, k); return ''; }
  // El cuaderno avisa de lo que ya aprendiste
  consejos(q, r, id, a) { const x = this.riesgos(q, r, id, a, 1), o = []; const di = (k, t) => { if (x[k] > .18 && this.sabe(k)) o.push({ k, t }); };
    di('floja', 'The bed is still loose.'); di('humedad', 'That roll has been open for days. It may be damp.'); di('sucia', 'The bed already has fingerprints.'); di('tapada', 'The nozzle has a lot of material behind it.'); di('soportes', 'This piece has parts in the air.'); di('temperatura', 'It\'s hotter than recommended.'); di('fria', 'It\'s colder than recommended.'); di('corrida', 'The belts have gone many hours without tightening.'); di('velocidad', 'You\'re going very fast for that temperature.'); return o; }

  // ---- cómo va el negocio ----
  semanas(n = 6) { // lo que quedó cada semana, sin contar inversiones ni préstamos
    const L = [], no = ['maquina', 'prestamo', 'remate'], pri = this.s.libro.length ? Math.ceil((this.s.libro[0][0] + (this.s.libro.length > 590 ? 6 : 0)) / 7) : this.semana; for (let w = Math.max(pri, this.semana - n + 1); w <= this.semana; w++) L.push({ w, x:this.s.libro.reduce((a, l) => a + (Math.ceil(l[0] / 7) === w && !no.includes(l[1]) && !(l[1] === 'equipo' && l[2] === -D.local.entra) && !(l[1] === 'local' && l[2] < 0) ? l[2] : 0), 0) }); return L; }
  rinde() { // cuánto deja cada pieza por hora de impresora, a su precio de hoy
    const s = this.s, ids = new Set([...s.stock.filter(k => !k.enc).map(k => k.id), ...Object.keys(s.vend)]); return [...ids].filter(id => D.piezas[id] && this.permiso(id)).map(id => ({ id, ph:this.senal(id, 'pla', null, this.precio(id)).ph })).sort((a, b) => b.ph - a.ph); }

  // ---- compras ----
  comprar(k) { const T = D.tienda[k], s = this.s; if (T.solo && s.cosas[k]) return 'You already have it'; if (s.dinero < T.p) return 'You can\'t afford it'; if (MAQ.includes(k) && s.maq.length >= this.cupo()) return s.local ? 'No room for another one in your shop' : 'No room for another one in your room'; if (T.local && !s.local) return 'That\'s for when you have a shop'; this.mover(MAQ.includes(k) ? 'maquina' : 'equipo', -T.p, T.n);
    if (MAQ.includes(k)) s.maq.push(Taller.maquina(s.idn++, false, k === 'multi', k === 'cab')); else if (k === 'boquilla') { const q = s.maq.reduce((a, b) => a.boq > b.boq ? a : b); q.boq = .02; } else s.cosas[k] = (s.cosas[k] || 0) + T.u || 1; return ''; }
  precioRollo(mat, barato) { return Math.round(D.mats[mat].kg * (barato ? .68 : 1) / 10) * 10; }
  rollo(mat, col, barato) { const s = this.s, p = this.precioRollo(mat, barato); if (s.dinero < p) return 'You can\'t afford it'; if (this.lleno()) return 'You have nowhere left to keep rolls'; this.mover('material', -p, 'Roll of ' + D.mats[mat].n); this.guardaRollo({ mat, col, g:1000, hum:barato ? .3 : .06, marca:barato ? 'barato' : 'bueno' }); return ''; }
  membresia(id) { const p = D.piezas[id]; if (this.s.dinero < p.cuota) return 'You can\'t afford it'; this.mover('licencia', -p.cuota, 'Author\'s membership'); this.s.socio[id] = this.s.dia + 30; return ''; }
  permiso(id) { const p = D.piezas[id]; return !p || p.lic === 'libre' || p.lic === 'socio' && this.s.socio[id] >= this.s.dia; }

  // ---- encargos ----
  nuevoEncargo() { const s = this.s, ya = new Set([...s.pend, ...s.encargos].map(x => x.id)); let i = s.cola; const n = D.encargos.length; let e; if (i < 8) { while (i < n && ya.has(D.encargos[i].id)) i++; e = D.encargos[i]; } else { const L = D.encargos.filter(x => !ya.has(x.id) && !s.vio.includes(x.id)); e = L[Math.floor(this.rnd() * L.length)]; } // los primeros van en orden, para aprender; después llega cualquiera que no hayas visto hace poco
    if (!e) return; s.cola = i + 1; s.vio.push(e.id); if (s.vio.length > 12) s.vio.shift(); const p = { id:e.id, hasta:s.dia + 2, preg:[] }; if (e.pieza && this.rnd() < .35) { p.dias = this.pedido(e.pieza, e.n).h > 8 ? 2 : 1; if (p.dias < e.dias) { p.prisa = true; p.hasta = s.dia; } else delete p.dias; } s.pend.push(p); this.ev.push({ t:'encargo', id:e.id }); }
  preguntar(id, i) { const p = this.s.pend.find(x => x.id === id); if (!p || p.preg.includes(i)) return; p.preg.push(i); this.avanzar(5); }
  // Lo que ya te contestó un cliente, y lo que todavía le puedes preguntar después de aceptar
  dicho(o) { const e = this.enc(o.id); return e && e.preg ? o.preg || e.preg.map((q, i) => o.sabe.includes(q[2]) ? i : -1).filter(i => i >= 0) : []; }
  porPreguntar(o) { const e = this.enc(o.id), d = this.dicho(o); return e && e.preg ? e.preg.map((q, i) => i).filter(i => !d.includes(i) && e.preg[i][2] !== 'anticipo') : []; }
  repreguntar(id, i) { const o = this.s.encargos.find(x => x.id === id); if (!o || !this.porPreguntar(o).includes(i)) return false; const k = this.enc(id).preg[i][2]; o.preg = [...this.dicho(o), i]; if (k) o.sabe.push(k); this.avanzar(5); return true; }
  // ¿Alcanza el tiempo? 'tarde' = esta cama termina después de la fecha; 'justo' = esta sí, pero las que faltan no
  llega(id, horas, n) { const s = this.s, o = s.encargos.find(x => x.id === id), l = o && this.listoPara(o); if (!l || l.hay >= l.de) return ''; const fin = (o.vence - s.dia) * 1440 + D.tope - s.min, faltan = l.de - l.hay - n; if (horas * 60 > fin) return 'tarde'; return faltan > 0 && (horas + this.pedido(this.enc(id).pieza, faltan).h) * 60 > fin && s.maq.length < 2 ? 'justo' : ''; }
  sugerido(id) { const e = D.encargos.find(x => x.id === id); const x = this.extra(this.s.pend.find(p => p.id === id), e); if (!e.pieza) return r5(e.max * .85 * x); const mat = e.need.mat ? e.need.mat[0] : 'pla', c = this.pedido(e.pieza, e.n, mat); return r5(cl(c.costo * 1.9 + c.h * 4 + 30, e.max * .8, e.max * .95) * x); } // un precio de barrio: a unos les parece bien y a otros caro
  // Lo hecho a la medida y lo urgente valen más, tanto en lo que pides como en lo que están dispuestos a pagar
  extra(p, e) { return (this.s.conoce[e.id] ? D.precios.conocido : 1) * (e.medida ? D.precios.medida * (this.s.cosas.escaner ? 1.2 : 1) : 1) * (p && p.prisa ? D.precios.prisa : 1); }
  presupuesto(p, e) { const [a, b] = D.precios.bolsa; p.bolsa ??= a + this.rnd() * (b - a); return e.max * this.extra(p, e) * p.bolsa * (.9 + this.s.fama * .04); } // cada cliente trae lo suyo, y no lo dice
  cotizar(id, precio) {
    const s = this.s, p = s.pend.find(x => x.id === id), e = D.encargos.find(x => x.id === id); if (!p) return null; this.avanzar(5); const tope = this.presupuesto(p, e);
    // Primero siempre avisa: si está cerca hace una contraoferta, si está lejos solo dice que es caro. A la segunda se va
    if (precio > tope * (p.no ? 1.05 : 1) && precio !== p.contra) { if (p.no) { s.pend = s.pend.filter(x => x !== p); return { ok:false, fin:true }; } p.no = 1; p.ult = precio; if (precio <= tope * 1.5) p.contra = Math.min(precio - 5, Math.floor(tope * .92 / 5) * 5); return { ok:false, contra:p.contra }; }
    s.pend = s.pend.filter(x => x !== p); const o = { id, precio, vence:s.dia + (p.dias || e.dias), sabe:p.preg.map(i => e.preg[i][2]).filter(Boolean), preg:p.preg.slice(), ant:0 }; if (o.sabe.includes('anticipo')) { o.ant = r5(precio / 3); this.mover('encargos', o.ant, 'Deposit from ' + e.de); } s.encargos.push(o); return { ok:true, o };
  }
  rechazar(id, motivo) { const s = this.s, e = D.encargos.find(x => x.id === id); s.pend = s.pend.filter(x => x.id !== id); this.avanzar(5); if (e.no && e.no === motivo) { this.famaMas(.3); this.anotar(e.lec); return { bien:true, txt:e.bien, lec:e.lec }; } return { bien:false }; }
  listoPara(o) { const e = this.enc(o.id); if (!e.pieza) return { hay:1, de:1, feas:0 }; const c = f => this.s.stock.filter(x => x.id === e.pieza && this.fea(x) === f).reduce((a, x) => a + x.n, 0); return { hay:c(false), de:e.n, feas:c(true) }; }
  // Avisar que no llegas: cuesta menos fama que dejarlo vencer, y menos todavía si avisas antes del último día
  cancelarEncargo(id) { const s = this.s, o = s.encargos.find(x => x.id === id); if (!o) return null; const e = this.enc(id), hoy = o.vence <= s.dia; s.encargos = s.encargos.filter(x => x !== o); this.sobras(); this.espera(e); this.devolver(o); this.famaMas(hoy ? -.35 : -.2); this.avanzar(5); return { hoy, ant:o.ant }; }
  espera(e) { if (!e.emp) return; const E = this.s.emp[e.emp.id] ||= {}; if (E.cliente) E.sig = this.s.dia + 10; else { E.seg = true; E.vuelve = this.s.dia + 6; } } // el negocio no se pierde, pero tarda en volver a confiar
  parte(o) { const l = this.listoPara(o); return this.enc(o.id).pieza && l.hay > 0 && l.hay < l.de ? { n:l.hay, de:l.de, x:Math.round(o.precio * l.hay / l.de) } : null; }
  entregar(id, asi, parte) { // asi = el jugador aceptó completar con piezas feas; parte = entrega solo las que ya tiene
    const s = this.s, o = s.encargos.find(x => x.id === id), e = this.enc(id), L = this.listoPara(o), pa = parte ? this.parte(o) : null; if (parte ? !pa : L.hay + (asi ? L.feas : 0) < L.de) return null; this.avanzar(s.cosas.moto ? 15 : 30); let falla = null, cal = 100, res = 100, mats = new Set();
    if (e.pieza) { let falta = pa ? pa.n : e.n; const N0 = e.need || {}, va = k => !this.fea(k) * 2 + ((!N0.mat || N0.mat.includes(k.mat)) && k.res >= (N0.res || 0) && k.q >= (N0.cal || 35)); for (const k of s.stock.filter(x => x.id === e.pieza && (asi || !this.fea(x))).sort((a, b) => va(b) - va(a) || b.q - a.q)) { // primero las que cumplen lo que pidió
      const u = Math.min(falta, k.n); if (!u) break; k.n -= u; falta -= u; cal = Math.min(cal, k.q); res = Math.min(res, k.res); mats.add(k.mat); } s.stock = s.stock.filter(x => x.n > 0);
      const N = e.need || {}; if (N.mat && [...mats].some(m => !N.mat.includes(m))) falla = 'mat'; else if (N.medir && !o.sabe.includes('medir')) falla = 'medir'; else if (N.saber && !o.sabe.includes(N.saber)) falla = 'saber'; else if (N.res && res < N.res) falla = 'res'; else if (cal < (N.cal || 35)) falla = 'cal'; } else falla = 'no';
    s.encargos = s.encargos.filter(x => x !== o); this.sobras(); const lec = falla === 'medir' ? 'medidas' : falla === 'res' ? 'capas' : e.lec, resto = o.precio - o.ant;
    if (pa && (!falla || falla === 'cal')) { // paga lo que recibió; si el anticipo era más, se regresa la diferencia
      const vale = Math.round(pa.x * (falla ? .5 : 1)), paga = Math.max(0, vale - o.ant), sobra = Math.max(0, o.ant - vale); if (sobra) this.devolver({ ant:sobra }); this.espera(e); this.famaMas((falla ? -.2 : 0) - .05 - .15 * (1 - pa.n / pa.de));
      const r = { bien:!falla, parte:pa.n, de:pa.de, sobra, txt:falla ? 'They\'re incomplete and they look ugly too. I\'ll give you half for these.' : 'Some are missing, but these are useful. I\'ll pay you for them.' };
      if (o.credito && paga) { s.cobrar.push({ de:e.de, x:paga, dia:s.dia + o.credito }); return { ...r, paga:0, luego:paga, dia:s.dia + o.credito }; } if (paga) this.mover(e.emp ? 'empresas' : 'encargos', paga, e.de); return { ...r, paga }; }
    if (!falla && e.emp) { const E = s.emp[e.emp.id] ||= {}; E.cliente = true; E.trato = { n:o.n, precio:o.precio, pieza:e.pieza, credito:o.credito }; E.ve = (E.ve || 0) + 1; E.sig = s.dia + 7 + Math.min(5, E.ve - 1) * 5 + Math.floor(this.rnd() * 5); this.famaMas(.25); this.anotar(e.lec); if (o.credito) { s.cobrar.push({ de:e.de, x:resto, dia:s.dia + o.credito }); return { bien:true, paga:0, luego:resto, dia:s.dia + o.credito, txt:e.bien, lec:e.lec }; } this.mover('empresas', resto, e.de); return { bien:true, paga:resto, txt:e.bien, lec:e.lec }; }
    if (!falla) { s.conoce[id] = (s.conoce[id] || 0) + 1; this.mover('encargos', resto, e.de); this.famaMas(.35); this.anotar(e.lec); this.avanza('palabra'); return { bien:true, paga:resto, txt:e.bien, lec:e.lec }; }
    if (falla === 'cal') { const paga = Math.round(resto * .5); this.mover('encargos', paga, e.de); this.famaMas(-.2); return { bien:false, paga, txt:'It works, but it looks really ugly. I\'ll give you half.', falla }; }
    this.devolver(o); this.famaMas(-.45); this.anotar(lec); return { bien:false, paga:0, txt:e.mal, lec, falla };
  }
  sobras() { // lo apartado de un pedido que ya no existe vuelve a la venta
    const s = this.s, a = new Set(s.encargos.map(o => this.enc(o.id).pieza)); for (const k in s.emp) if (s.emp[k].cliente) a.add(D.empresas.find(e => e.id === k).pieza); for (const k of s.stock) if (k.enc && !s.encargos.some(o => o.id === k.enc)) k.enc = null;
    this.s.stock = this.s.stock.filter(k => D.piezas[k.id] || a.has(k.id)); }
  vencido(o) { const s = this.s, e = this.enc(o.id); s.encargos = s.encargos.filter(x => x !== o); this.sobras(); if (e.emp) this.s.emp[e.emp.id] = { ...this.s.emp[e.emp.id], cliente:false, vuelve:s.dia + 12 }; this.devolver(o); this.famaMas(-.5); this.anotar('cupo'); this.ev.push({ t:'vencido', id:o.id, txt:e.pieza === 'escuela' ? e.mal : 'It got too late and I sorted it out with someone else.' }); }

  // ---- vender ----
  lugarHoy(k = 0) { return D.lugares.find(l => l.dia === (this.dsem + k) % 7 && (!l.cada || (this.s.dia + k) % l.cada === l.resto % l.cada)); }
  puedeIr() { return !!this.lugarHoy() && this.s.min <= 9 * 60 && this.s.stock.some(x => D.piezas[x.id]); }
  precio(id) { return this.s.precios[id] || D.piezas[id].ref; }
  precioDe(id, multi) { return multi ? r5(this.precio(id) * 1.4) : this.precio(id); }
  poner(id, p) { this.s.precios[id] = cl(Math.round(p), 5, 999); }
  gentio() { const T = this.temporada(); return T ? 1 + (T.gente - 1) * T.r : 1; }
  // Abre el puesto y devuelve la lista de visitas. Los regateos se resuelven con decide().
  abrir(sitio, fuera) { // fuera = dejar en casa lo que no tienes permiso de vender
    const s = this.s, L = this.lugarHoy(), [n, fee, gente] = L.sitios[sitio]; if (s.dinero < fee) return null; this.mover('lugar', -fee, L.n); const c = this.climaDe().c, f = c === 'lluvia' ? (s.cosas.lona ? .72 : .38) : c === 'nubes' ? .9 : 1; if (c === 'lluvia') this.anotar('lluvia');
    const v = { L, n, fee, clima:c, quedan:Math.round(gente * f * (.9 + this.rnd() * .2) * (.86 + s.fama * .055) * this.gentio()), total:0, fuera:!!fuera, ventas:[], perdidas:{}, regateos:0, van:0, vio:{}, ini:s.min, nm:0, m:null, frente:null, otros:0, mas:0 }; v.total = v.quedan; return this.v = v;
  }
  // Hablarle a alguien que ya se iba: seis veces por día, y no siempre funciona
  llamar() { const v = this.v; if (!v || (v.voz ||= 0) >= 6) return null; v.voz++; if (this.rnd() > .5) return { t:'pasa' }; v.quedan++; v.van--; return this.visita(true) || { t:'pasa' }; }
  tramo() { const v = this.v; return D.tramos[Math.min(2, Math.floor(v.van / Math.max(1, v.total) * 3))]; }
  reloj() { const v = this.v; return v.ini + (900 - v.ini) * Math.min(1, v.van / Math.max(1, v.total)) + (v.van > v.total ? 30 : 0); }
  // Lo que hay sobre la mesa, junto por modelo
  mesa() { const M = {}; for (const k of this.s.stock) if (D.piezas[k.id] && !k.enc && this.enMesa(k)) { const m = M[k.id + !!k.multi] ||= { id:k.id, multi:!!k.multi, q:0, n:0, c:0 }; if (k.multi) m.c += k.n; m.q += k.q * k.n; m.n += k.n; } const L = Object.values(M); for (const m of L) m.q /= m.n; return L; }
  // Una situación que pide decidir. No se repite hasta que pasaron otras ocho
  momento() {
    const s = this.s, v = this.v; if (!v || v.quedan <= 0) return null; if (v.m) return v.m; const U = v.total < 40 ? [.25, .8] : [.18, .4, .78]; if (v.nm >= U.length || v.van < v.total * U[v.nm]) return null; v.nm++;
    if (!Array.isArray(s.momv)) s.momv = []; const L = this.mesa(), va = m => L.filter(k => k.n >= (m.n || 1) && (!m.tag || m.tag.includes(D.piezas[k.id].tag))), M = D.momentos.filter(m => !s.momv.includes(m.id) && va(m).length); if (!M.length) return null;
    const m = M[Math.floor(this.rnd() * M.length)], K = va(m), k = K[Math.floor(this.rnd() * K.length)]; s.momv = [...s.momv, m.id].slice(-8); return v.m = { id:m.id, pieza:k.id, multi:k.multi, q:k.q, precio:this.precioDe(k.id, k.multi) };
  }
  resuelve(i) {
    const s = this.s, v = this.v, m = v && v.m, M = m && D.momentos.find(x => x.id === m.id), o = M && M.ops[i]; if (!o) return null; v.m = null; const bien = this.rnd() < (o[1] === 'q' ? cl(m.q / 100, .1, .95) : o[1]), e = bien || !o[3] ? o[2] : o[3]; let x = 0;
    const hay = () => this.mesa().reduce((a, k) => a + (k.id === m.pieza && k.multi === m.multi ? k.n : 0), 0);
    if (e.vende) { const n = Math.min(e.vende[0], hay()); if (n) { x = Math.max(5, r5(m.precio * n * e.vende[1])); this.vende(m.pieza, n, x, m.multi); } }
    if (e.pierde) { let f = e.pierde; for (const k of s.stock) if (f && k.id === m.pieza && !k.enc && !!k.multi === m.multi) { const u = Math.min(f, k.n); k.n -= u; f -= u; } s.stock = s.stock.filter(k => k.n > 0); }
    if (e.paga) { const p = Math.min(e.paga, s.dinero); this.mover('imprevistos', -p, 'Market fee'); v.otros += p; x -= p; } if (e.gente) v.quedan = Math.max(1, Math.round(v.quedan * e.gente)); if (e.fama) this.famaMas(e.fama); if (e.voz) v.voz = (v.voz || 0) - e.voz;
    if (e.frente) { const L = this.mesa().filter(k => k.id !== m.pieza); if (L.length) v.frente = L[0].id; } return { t:e.t, mal:!!e.mal, x, pieza:m.pieza };
  }
  puedeSeguir() { const v = this.v; return !!v && !v.mas && v.quedan <= 0 && this.mesa().length > 0; }
  seguir() { const v = this.v; if (!this.puedeSeguir()) return false; v.mas = 60; v.quedan = Math.max(6, Math.round(v.total * .2)); return true; }
  // A media venta da hambre. Comer cuesta; aguantarse también: se detiene menos gente y llegas a casa sin fuerzas
  hambre() { const v = this.v; if (!v || v.comio !== undefined || v.van < v.total / 2 && v.quedan > 0) return null; return v.L.fino ? D.antojosBazar : D.antojos[this.s.dia % D.antojos.length]; }
  come(k) { const v = this.v, A = this.hambre(), a = A && A[k]; if (!A || a && this.s.dinero < a[1]) return false; if (a) { this.mover('comida', -a[1], a[0]); v.comida = a[1]; v.comio = a[0]; v.voz = (v.voz || 0) - a[2]; } else { v.comio = ''; v.quedan = Math.round(v.quedan * .8); } return true; }
  costoPuesto() { let x = 0; for (const [id, n] of this.v.ventas) x += this.calcula(id, 'pla', null, this.cabe(id)).costo * n; return r5(x); } // material y luz de lo vendido, a ojo
  enMesa(k) { return !(this.v && this.v.fuera) || this.permiso(k.id); }
  visita(llamado) {
    const s = this.s, v = this.v; if (!v || v.quedan <= 0) return null; v.quedan--; const T = this.tramo(); v.van++; const L = this.mesa(); if (!L.length) { v.quedan = 0; return null; }
    let W = 0; for (const m of L) { const p = D.piezas[m.id]; m.w = p.gusto * T.gusta[p.tag] * (v.frente === m.id ? 1.8 : 1) * this.auge(m.id) * (s.moda && s.moda.id === m.id ? 2.2 : 1) * (1 + .5 * m.c / m.n) * (v.L.fino && m.q < 74 ? .35 : 1) * v.L.gusta[p.tag] / (1 + (s.vend[m.id] || 0) / 14) * (.55 + m.q / 170) * Math.min(1, .6 + m.n * .1); W += m.w; }
    if (!llamado && this.rnd() > 1 - Math.exp(-W / 5.2)) return { t:'pasa' }; let r = this.rnd() * W, m = L[0]; for (const x of L) { if ((r -= x.w) <= 0) { m = x; break; } m = x; }
    const p = D.piezas[m.id], multi = m.multi, precio = this.precioDe(m.id, multi), au = this.auge(m.id), vale = p.ref * T.paga * (v.L.paga || 1) * (au > 1 ? 1 + Math.min(.22, (au - 1) * .14) : au < 1 ? .75 : 1) * ((this.temporada() || {}).paga || 1) * (1 + .4 * m.c / m.n) * (s.guia.rival >= s.dia && m.id === 'llavero' ? .82 : 1) * (.68 + .72 * this.rnd()) * (.5 + .64 * m.q / 100) * (.92 + s.fama * .032); v.vio[m.id] = (v.vio[m.id] || 0) + 1;
    if (vale >= precio) { const n = p.tag !== 'hogar' && precio <= 25 && vale > precio * 1.18 && m.n > 1 ? 2 : 1; this.vende(m.id, n, precio * n, multi); return { t:'compra', id:m.id, n, x:precio * n }; }
    if (vale * 1.45 >= precio && precio >= 15) { const of = Math.min(precio - 5, r5(vale * .97)); if (of >= 10) { const quien = Math.floor(this.rnd() * D.regateo.length); if (v.regateos < 5) { v.regateos++; return { t:'regateo', id:m.id, multi, of, precio, quien, hay:m.n }; } if (of >= precio * .85) { this.vende(m.id, 1, of, multi); return { t:'compra', id:m.id, n:1, x:of }; } } }
    v.perdidas[m.id] = (v.perdidas[m.id] || 0) + 1; return { t:'caro', id:m.id };
  }
  decide(r, k) {
    const Q = D.regateo[r.quien], v = this.v, si = (x, n = 1) => { this.vende(r.id, n, x, r.multi); return { si:true, x, n }; }; const no = () => { v.perdidas[r.id] = (v.perdidas[r.id] || 0) + 1; return { si:false }; };
    if (k === 'acepta') return si(r.of); if (k === 'medio') { const x = Math.round((r.of + r.precio) / 2); return this.rnd() < Q.medio ? si(x) : no(); } if (k === 'dos') return r.hay > 1 && this.rnd() < Q.medio * .75 ? si(r5(r.of * 1.85), 2) : no(); return this.rnd() < Q.firme ? si(r.precio) : no();
  }
  vende(id, n, x, multi) { const s = this.s; let f = n; this.avanza('surtido', 1, id); this.avanza('sinrollo', x); if (x / n >= D.piezas[id].ref * 1.15) this.avanza('caro', n); for (const k of s.stock.filter(y => y.id === id && !y.enc && (multi === undefined || !!y.multi === !!multi)).sort((a, b) => b.q - a.q)) { const u = Math.min(f, k.n); if (k.q > 82) this.avanza('fino', u); k.n -= u; f -= u; if (!f) break; } s.stock = s.stock.filter(y => y.n > 0); this.mover(this.v.cat || 'ventas', x, D.piezas[id].n); s.vend[id] = (s.vend[id] || 0) + n; if (this.auge(id) > 1) s.rec.temp = (s.rec.temp || 0) + n; this.v.ventas.push([id, n, x]); if (multi) s.rec.color = 1; }
  cerrar() {
    const s = this.s, v = this.v, hizo = this.costoPuesto(), gasto = v.fee + (v.comida || 0) + v.otros; this.v = null; const tot = v.ventas.reduce((a, x) => a + x[2], 0); this.avanzar(Math.max(0, 15 * 60 - s.min) + v.mas + (v.comio === '' ? 60 : 0)); const por = {}; for (const [id, n, x] of v.ventas) { const p = por[id] ||= { id, n:0, x:0 }; p.n += n; p.x += x; }
    let castigo = null; for (const id in por) if (!this.permiso(id) && this.rnd() < .45) { const k = s.stock.filter(y => y.id === id && !y.enc).reduce((a, y) => a + y.n, 0); s.stock = s.stock.filter(y => y.id !== id || y.enc); this.famaMas(-.4); this.anotar('licencia'); castigo = { id, n:k }; break; }
    for (const p of Object.values(por)) { const c = this.calcula(p.id, 'pla', null, this.cabe(p.id)); if (p.x / p.n - c.costo < 12 && c.h1 > 5) this.anotar('costo'); } s.rec.tian = Math.max(s.rec.tian || 0, tot); if (tot > v.fee) this.famaMas(.06); return { ...v, tot, gasto, hizo, neto:tot - gasto, por:Object.values(por).sort((a, b) => b.x - a.x), castigo };
  }
  // ---- un consejo por momento: primero lo urgente, luego lo que conviene, y al final uno general que no se haya visto ----
  consejo(otro) {
    const s = this.s, C = [], di = (k, x, urge) => C.push({ k, x, urge }), pago = this.pago(), venta = s.stock.filter(k => D.piezas[k.id] && !k.enc), nv = venta.reduce((a, k) => a + k.n, 0), man = this.lugarHoy(1), emp = Object.values(s.emp), E = k => D.empresas.find(e => e.id === k).n;
    if (s.dinero < pago && this.dsem >= 3) di('faltaPago', '$' + Math.ceil(pago - s.dinero).toLocaleString('en-US'), 1); const v = s.encargos.find(o => { const l = this.listoPara(o); return o.vence - s.dia <= 1 && l.hay < l.de; }); if (v) di('vence', this.enc(v.id).de, 1); if (s.resurte.length) di('resurte', E(s.resurte[0].id), 1);
    const g = s.rollos.reduce((a, r) => a + r.g, 0); if (g < 220) di('pocoRollo', Math.round(g), 1); if (s.maq.some(q => q.sucia > .34)) di('cama'); if (s.maq.some(q => q.boq > .42)) di('boquilla'); if (this.sabe('humedad') && !s.cosas.caja && s.rollos.some(r => r.hum > .42)) di('humedo');
    if (man && this.climaDe(1).dice === 'lluvia' && !s.cosas.lona) di('lluvia', man.n); if (man && new Set(venta.map(k => k.id)).size < 3) di('variedad', man.n); const vv = Object.keys(s.emp).find(k => s.emp[k].seg && !s.emp[k].cliente && s.emp[k].vuelve <= s.dia); if (vv && this.dsem < 6) di('volver', E(vv));
    if (s.dia >= 3 && this.dsem < 6 && !emp.some(e => e.vis) && nv) di('calle'); if (s.moda) di('moda', D.piezas[s.moda.id].n); const h = Object.keys(s.vend).find(k => s.vend[k] > 11 && D.piezas[k]); if (h) di('harto', D.piezas[h].n); const b = venta.find(k => this.senal(k.id, k.mat, null, this.precio(k.id)).k !== 'bien'); if (b) di('barato', D.piezas[b.id].n);
    if (nv >= 6 && !s.publi) di('vecinos'); if (!this.nube && s.dia >= 6 && s.dia - (s.guia.copia || -9) >= 14) di('respaldo'); if ([1, 2, 3].some(k => (this.lugarHoy(k) || {}).id === 'baz')) di('bazar'); if (s.dinero > 12500 && !s.maq.some(q => q.multi)) di('color'); else if (s.dinero > 5200 && s.maq.length < 2) di('otra'); if (s.deuda && s.dinero > pago * 2.6) di('abono'); if (!s.local && !s.deuda && s.dia > 21 && s.dinero > 9000) di('local'); if (s.local && !s.ayuda && s.dinero > 4000) di('ayuda'); const px = !this.temporada() && this.proximas(1)[0]; if (px && px.en <= 9 && px.id !== 'cuesta') di('temporada', px.n); if (s.linea && s.linea.ped.length) di('packages', s.linea.ped.length === 1 ? 'one package' : s.linea.ped.length + ' packages', 1); if (!s.linea && s.dia > 16 && nv > 5) di('linea'); const en = this.porEnsenar()[0]; if (en) di('ensena', D.fallas[en].n); if (s.maq.length > 1 && s.maq.some(q => q.trabajo && !q.fila.length) && !s.vistos['c-fila']) di('fila');
    for (let i = 1; i <= 10; i++) di('g' + i); const a = s.consejo, sigue = a && a.dia === s.dia && C.find(c => c.k === a.k); if (!otro && a && a.dia === s.dia && a.fuera) return null; if (!otro && sigue) return sigue;
    const dias = k => s.dia - (s.vistos['c-' + k] ?? -99); let n = C.find(c => dias(c.k) >= (c.urge ? 1 : 6)); if (!n) n = C.slice().sort((p, q) => dias(q.k) - dias(p.k))[0]; s.consejo = { dia:s.dia, k:n.k }; s.vistos['c-' + n.k] = s.dia; return n;
  }
  // ---- lo que cambia cada mañana ----
  amanece() {
    const s = this.s, P = Object.keys(D.piezas).filter(k => D.piezas[k].lic !== 'personal' && !D.piezas[k].temp); this.vaTemporada(); this.enLinea(); if (this.dsem === 0) this.lunes(); if (s.dia > 4 && (!s.moda || s.dia > s.moda.hasta)) { const L = P.filter(k => !s.moda || k !== s.moda.id); s.moda = { id:L[Math.floor(this.rnd() * L.length)], hasta:s.dia + 5 }; this.ev.push({ t:'moda', id:s.moda.id }); }
    for (const c of s.cobrar.slice()) if (s.dia >= c.dia) { s.cobrar = s.cobrar.filter(x => x !== c); this.mover('empresas', c.x, 'Payment from ' + c.de); this.ev.push({ t:'pago', de:c.de, x:c.x }); }
    s.resurte = s.resurte.filter(r => { if (s.dia <= r.hasta) return true; this.ev.push({ t:'seFue', id:'e-' + r.id }); return false; }); for (const k in s.emp) { const E = s.emp[k]; if (E.cliente && !E.sig && !s.resurte.some(r => r.id === k) && !s.encargos.some(o => o.id === 'e-' + k)) E.sig = s.dia + 8; /* no se le contestó: vuelve a escribir después */ if (E.cliente && E.sig && s.dia >= E.sig && !s.encargos.some(o => o.id === 'e-' + k)) { E.sig = 0; const r = { id:k, ...E.trato, hasta:s.dia + 3 }; if (E.ve > 2 && !E.firme && this.rnd() < (s.cosas.marca ? .2 : .4)) r.baja = r5(r.precio * (.78 + this.rnd() * .1)); s.resurte.push(r); this.ev.push({ t:'resurte', id:k }); } }
    if (s.publi) { const p = s.publi, k = s.stock.filter(x => x.id === p.id && !x.enc), hay = k.reduce((a, x) => a + x.n, 0), f = D.piezas[p.id]; s.publi = null; if (f && hay) { const q = k.reduce((a, x) => a + x.q * x.n, 0) / hay, mu = k.reduce((a, x) => a + (x.multi ? x.n : 0), 0) / hay, base = this.precio(p.id), pr = Math.round(base * (1 - mu) + this.precioDe(p.id, true) * mu), g = 3.4 * f.gusto * this.auge(p.id) * (s.moda && s.moda.id === p.id ? 1.7 : 1) * (.4 + q / 130) * (.7 + s.fama * .1) * cl(1.75 - base / f.ref * .85, 0, 1.4) / (1 + (s.vend[p.id] || 0) / 10) / (1 + (s.guia.pub || 0) * .25), n = Math.min(hay, Math.floor(g + this.rnd())); s.guia.pub = Math.min(4, (s.guia.pub || 0) + 1); if (n > 0) { this.v = { ventas:[] }; this.vende(p.id, n, n * pr); this.v = null; } this.ev.push({ t:'vecinos', id:p.id, n, x:n * pr }); } } else if (s.guia.pub) s.guia.pub = Math.max(0, s.guia.pub - .5);
    if (!s.evento && s.dia >= s.evDia + 3 && this.rnd() < .45) { const L = Object.keys(D.eventos).filter(k => !(s.vistos['ev-' + k] > s.dia - 18) && (k !== 'apagon' || s.maq.some(q => q.trabajo)) && (k !== 'rival' || (s.vend.llavero || 0) > 6) && (!['video', 'kermes', 'cumple'].includes(k) || s.stock.filter(x => !x.enc && D.piezas[x.id] && (k !== 'cumple' || !this.fea(x) && this.permiso(x.id))).reduce((a, x) => a + x.n, 0) >= (k === 'cumple' ? 8 : 5))); if (L.length) { const k = L[Math.floor(this.rnd() * L.length)]; s.evento = k; s.evDia = s.dia; s.vistos['ev-' + k] = s.dia; this.ev.push({ t:'evento', k }); } }
  }
  vaTemporada() { const s = this.s, T = this.temporada(), a = this.temporada(-1); if (T && (!a || a.id !== T.id)) this.ev.push({ t:'temporada', id:T.id }); if (a && (!T || a.id !== T.id)) { const n = s.stock.filter(x => !x.enc && D.piezas[x.id] && D.piezas[x.id].temp === a.id).reduce((q, x) => q + x.n, 0); if (n >= 3) { this.anotar('temporada'); this.ev.push({ t:'sobro', n, id:a.id }); } } }

  // ---- el reto de la semana ----
  lunes() { const s = this.s, R = s.reto; if (R && R.id && !R.ok) { const X = D.retos[R.id]; if (X.fin && R.va >= X.meta && (R.id !== 'limpio' || s.basura - R.base < 40) && !R.no) this.premia(); else this.ev.push({ t:'retono', id:R.id, va:Math.floor(R.va) }); } if (s.dia < 8) return;
    const L = Object.keys(D.retos).filter(k => !(R && R.ops.includes(k)) && (k !== 'palabra' || s.encargos.length + s.pend.length > 0)), a = L.splice(Math.floor(this.rnd() * L.length), 1)[0], b = L.filter(k => D.retos[k].da !== D.retos[a].da); s.reto = { dia:s.dia, ops:[a, b[Math.floor(this.rnd() * b.length)]], id:null, va:0, base:0, vio:[], ok:0, no:0 }; this.ev.push({ t:'retos' }); }
  elige(id) { const R = this.s.reto; if (!R || R.id || !R.ops.includes(id)) return 'You can\'t do that'; R.id = id; R.base = this.s.basura; return ''; }
  avanza(id, n = 1, que) { const R = this.s.reto; if (!R || R.id !== id || R.ok) return; if (que != null) { if (R.vio.includes(que)) return; R.vio.push(que); } R.va += n; if (!D.retos[id].fin && R.va >= D.retos[id].meta) this.premia(); }
  premia() { const s = this.s, R = s.reto, da = D.retos[R.id].da; R.ok = 1; s.rec.retos = (s.rec.retos || 0) + 1; if (da === 'fama') this.famaMas(.3); if (da === 'dinero') this.mover('premio', 180, 'Weekly challenge'); if (da === 'rollo') this.guardaRollo({ mat:'pla', col:Math.floor(this.rnd() * 6), g:1000, hum:.06, marca:'bueno' }); this.ev.push({ t:'reto-ok', id:R.id, da }); }

  // ---- la tienda en línea ----
  abrirLinea() { if (this.s.linea) return ''; this.s.linea = { dia:this.s.dia, rep:2, n:0, pub:[], ped:[], viaje:[] }; this.avanzar(30); return ''; }
  paquete(id, n) { return r5(D.piezas[id].ref * n * (1 - .07 * Math.log2(n)) * 1.25); } // lo que suele costar en línea
  subir(id) { const s = this.s, L = s.linea; if (!L || !D.piezas[id]) return 'You can\'t do that'; if (!this.permiso(id)) return 'You don\'t have permission to sell that piece'; if (L.pub.some(p => p.id === id)) return 'It\'s already listed'; if (L.pub.length >= D.linea.max) return `You can have ${D.linea.max} listings`; const n = D.piezas[id].ref < 60 ? 3 : 1; L.pub.push({ id, paq:n, p:this.paquete(id, n) }); this.avanzar(15); return ''; }
  bajar(id) { this.s.linea.pub = this.s.linea.pub.filter(p => p.id !== id); }
  cobraLinea(x) { return Math.round(x * D.linea.por + (x < D.linea.desde ? D.linea.fijo : 0)); }
  queda(p) { const c = this.calcula(p.id, 'pla', null, this.cabe(p.id)), g = c.costo * p.paq + D.linea.caja[0]; return { com:this.cobraLinea(p.p), gasto:Math.round(g), x:Math.round(p.p - this.cobraLinea(p.p) - g) }; } // después de comisión, material y caja
  busca(p) { const s = this.s, d = D.piezas[p.id], k = s.stock.filter(x => x.id === p.id && !x.enc && !this.fea(x)), n = k.reduce((a, x) => a + x.n, 0), q = n ? k.reduce((a, x) => a + x.q * x.n, 0) / n : 0; if (n < p.paq) return 0; const base = this.paquete(p.id, p.paq); return .42 * d.gusto * this.auge(p.id) * (.3 + s.linea.rep * .26) * cl(2.15 - p.p / base * 1.15, 0, 1.45) * (.45 + q / 145) / p.paq ** .3 / (1 + (p.v || 0) / D.linea.cansa); } // ventas al día, en promedio
  enLinea() { // cada mañana: entregas, devoluciones, plazos y pedidos nuevos
    const s = this.s, L = s.linea; if (!L) return;
    for (const v of L.viaje.slice()) if (s.dia >= v.dia) { L.viaje = L.viaje.filter(x => x !== v); if (v.mal) { L.rep = cl(L.rep - .45, .5, 5); const x = Math.min(D.linea.vuelve, Math.max(0, s.dinero)); if (x) this.mover('linea', -x, 'Refund'); if (v.mal === 'roto') this.anotar('empaque'); this.ev.push({ t:'devuelve', id:v.id, por:v.mal, x }); } else { L.n++; L.rep = cl(L.rep + (5 - L.rep) * .075, 0, 5); this.mover('linea', v.x, D.piezas[v.id].n); this.ev.push({ t:'cobraLinea', x:v.x, id:v.id }); if (v.com > v.x * .45) this.anotar('comision'); } }
    for (const o of L.ped.slice()) if (s.dia > o.hasta) { L.ped = L.ped.filter(x => x !== o); L.rep = cl(L.rep - .6, .5, 5); for (const k of o.pz) this.guardar({ ...k, id:o.id }, k.n, k.q, null); this.ev.push({ t:'cancelaLinea', id:o.id }); }
    for (const p of L.pub) { p.v = (p.v || 0) * .95; if (p.v < .1) p.v = 0; if (!this.permiso(p.id)) continue; let n = Math.min(4, Math.floor(this.busca(p) + this.rnd())); while (n-- > 0) { const pz = []; let f = p.paq; const K = s.stock.filter(x => x.id === p.id && !x.enc && !this.fea(x)).sort((a, b) => b.q - a.q); if (K.reduce((a, x) => a + x.n, 0) < f) break; for (const k of K) { const u = Math.min(f, k.n); if (!u) break; k.n -= u; f -= u; const { id, enc, ...r } = k; pz.push({ ...r, n:u }); } s.stock = s.stock.filter(x => x.n > 0); L.ped.push({ id:p.id, n:p.paq, x:p.p, hasta:s.dia + D.linea.plazo - 1, pz }); p.v += p.paq; this.ev.push({ t:'pideLinea', id:p.id, n:p.paq, x:p.p }); } }
  }
  tardaEnvio() { return Math.round((40 + 8 * this.s.linea.ped.length) * (this.s.cosas.moto ? .5 : 1)); }
  enviar(caja, solo) { // solo = lo hizo quien te ayuda, sin gastar tu tiempo
    const s = this.s, L = s.linea, P = L && L.ped; if (!P || !P.length) return 'There\'s nothing to ship'; const [c, riesgo] = caja ? D.linea.caja : D.linea.sobre, m = this.tardaEnvio(); if (s.dinero < c * P.length) return 'You can\'t afford the packing'; if (!solo && s.min + m > 19 * 60) return 'The courier closes at 7'; this.mover('envio', -c * P.length, 'Packing');
    for (const o of P) { const q = o.pz.reduce((a, k) => a + k.q * k.n, 0) / o.n, r = riesgo * (.6 + D.piezas[o.id].det * (caja ? 1 : 1.5)), z = this.rnd(), com = this.cobraLinea(o.x); L.viaje.push({ id:o.id, n:o.n, x:o.x - com, com, dia:s.dia + D.linea.tarda, mal:z < r ? 'roto' : q < 62 && this.rnd() < (62 - q) / 26 ? 'feo' : '' }); } const n = P.length; L.ped = []; if (!solo) this.avanzar(m); return n; }

  quitaPiezas(n) { let f = n; for (const k of this.s.stock.filter(x => !x.enc && D.piezas[x.id]).sort((a, b) => D.piezas[a.id].ref - D.piezas[b.id].ref)) { const u = Math.min(f, k.n); k.n -= u; f -= u; } this.s.stock = this.s.stock.filter(x => x.n > 0); return n - f; }
  resolver(k, op) { // imprevistos
    const s = this.s; if (s.evento !== k) return ''; const paga = x => { if (s.dinero < x) return false; this.mover('imprevistos', -x, D.eventos[k].n); return true; }; const a = op === 'a'; let r = '';
    if (k === 'apagon') { if (a) { if (!paga(90)) return null; r = 'The printer never stopped.'; } else { for (const q of s.maq) if (q.trabajo) { if (q.trabajo.modo) q.trabajo.falta += 240; else q.trabajo.pausa = 240; } if (s.secando) s.secando.falta += 240; this.avanzar(240); r = 'Power\'s back. The print picked up where it left off, but you lost the morning.'; } }
    if (k === 'oferta') { if (a) { if (s.dinero < 250 || this.lleno()) return null; this.mover('material', -250, 'Clearance roll'); const n = this.guardaRollo({ mat:'pla', col:Math.floor(this.rnd() * 6), g:1000, hum:.12, marca:'bueno' }); r = `You have a new ${D.colores[n.col][0].toLowerCase()} roll on the shelf.`; } else r = 'You also need the money for the week.'; }
    if (k === 'rival') { if (a) { this.poner('llavero', this.precio('llavero') * .8); r = 'You sell as much as the other stall, but each keychain earns you less.'; } else { s.guia.rival = s.dia + 7; r = 'People will compare you for a week. What he doesn\'t have is your variety.'; } }
    if (k === 'video') { if (a) { this.quitaPiezas(1); this.avanzar(60); if (this.rnd() < .65) { this.famaMas(.6); r = 'Lots of people in the neighborhood liked the video. Your reputation went up.'; } else { this.famaMas(.1); r = 'Almost nobody saw it. It happens.'; } } else r = 'She went to film at the bakery.'; }
    if (k === 'apren') { if (a) { this.avanzar(120); for (const q of s.maq) { q.sucia = Math.min(q.sucia, .08); q.boq = Math.min(q.boq, .2); } this.famaMas(.15); r = 'Between the two of you, the machine is clean and checked.'; } else r = 'He said he\'d come back another day.'; }
    if (k === 'casa') { if (a) { if (!paga(280)) return null; r = 'Hot water again.'; } else { this.avanzar(240); r = 'Fixed. It took half the morning, but you spent nothing.'; } }
    if (k === 'kermes') { if (a) { this.quitaPiezas(5); this.famaMas(.45); r = 'Your name was mentioned at the raffle. Your reputation went up.'; } else r = 'Maybe another time.'; }
    if (k === 'ruido') { if (a) { this.avanzar(60); this.famaMas(.15); r = 'With a foam pad you can\'t hear it anymore. Doña Chela brought you bread.'; } else { this.famaMas(-.2); r = 'She complained to the whole block. Your reputation dropped a little.'; } }
    if (k === 'cumple') { if (a) { let f = 8, x = 0; for (const p of s.stock.filter(x => !x.enc && D.piezas[x.id] && !this.fea(x) && this.permiso(x.id)).sort((q, w) => D.piezas[q.id].ref - D.piezas[w.id].ref)) { const u = Math.min(f, p.n); p.n -= u; f -= u; x += u * this.precioDe(p.id, p.multi) * .8; } s.stock = s.stock.filter(p => p.n > 0); x = Math.round(Math.min(x, 700)); if (x) this.mover('ventas', x, 'Party'); r = x ? `She paid you $${x} in cash and ran off to the party.` : 'By the time she arrived you had no pieces left.'; } else r = 'She went to look at the candy store.'; }
    if (k === 'ventila') { if (a) { if (!paga(140)) return null; r = 'It sounds like new.'; } else { this.avanzar(180); r = 'Fixed. With patience you saved the cost of the part.'; } }
    if (k === 'curso') { if (a) { this.avanzar(240); this.mover('imprevistos', 200, 'Talk at the library'); this.famaMas(.4); r = 'Thirty people came. Two parents asked for your number. Your reputation went up.'; } else r = 'They invited someone else.'; }
    s.evento = null; return r;
  }
  publicar(id) { const s = this.s; if (s.publi) return 'You already posted today'; if (!this.permiso(id)) return 'You don\'t have permission to sell that piece'; if (!this.puede(20)) return 'It\'s too late in the day'; s.publi = { id }; this.avanzar(20); return ''; }

  // ---- visitar empresas ----
  empAbierta(E, viaje = 40) { const h = (this.s.min + viaje) / 60; // cuenta la hora a la que llegas
    return this.dsem < 6 && h >= E.hora[0] && h < E.hora[1] - .3 && (this.dsem < 5 || h < 13.7); }
  empEstado(E) { const s = this.s, e = s.emp[E.id] || {}; if (s.encargos.some(o => o.id === 'e-' + E.id)) return 'pedido'; if (e.cliente) return 'cliente'; if (e.vuelve > s.dia) return 'espera'; return this.empAbierta(E) ? 'abierta' : 'cerrada'; }
  visitar(id, muestra) { // muestra = índice en stock, o null
    const s = this.s, E = D.empresas.find(x => x.id === id), k = s.stock[muestra], e = s.emp[id] ||= {}; if (this.empEstado(E) !== 'abierta') return null; if (!this.puede(60)) return null; this.avanza('puertas'); this.avanzar(s.cosas.moto ? 20 : 40); let i = 14 + (s.cosas.marca ? 10 : 0) + s.fama * 5 + (e.seg ? 14 : 0), eco = 'You showed up with nothing to show.';
    if (k) { const bien = E.muestra.includes(k.id) || k.id === E.pieza; if (k.q < 55) { i -= 8; eco = 'They looked the sample over, front and back. They didn\'t like the finish.'; } else if (bien) { i += 24 + (k.q > 84 ? 6 : 0) + (k.multi ? 6 : 0); eco = 'They picked up the sample and wouldn\'t let go.'; } else { i += 9; eco = 'They thought the sample was cute, though it\'s not for their business.'; } }
    return this.pl = { E, i, eco, paso:0, sabe:[], preg:0, hab:[] };
  }
  hablar(n) { const p = this.pl, o = p.E.abre[n]; p.i += o[1]; p.paso = 1; p.hab.push([o[0], o[2]]); this.avanzar(5); return p; }
  indagar(n) { const p = this.pl, q = p.E.preg[n]; if (p.preg >= 2 || p.hab.some(h => h[0] === q[0])) return p; p.preg++; p.i += 5; p.sabe.push(q[2]); p.hab.push([q[0], q[1]]); this.avanzar(5); if (p.preg >= 2) p.paso = 2; return p; }
  proponer(pieza, n, precio, antic) {
    const s = this.s, p = this.pl, E = p.E, e = s.emp[E.id], por = []; let x = p.i; const okP = pieza === E.pieza; x += okP ? 18 : -26; if (!okP) por.push('That doesn\'t really solve my problem.'); const rn = n / E.cant; x -= rn > 1.3 ? 26 : rn < .4 ? 8 : 0; if (rn > 1.3) por.push('That\'s too many for me.');
    const tope = E.tope * (n >= E.cant ? 1 : 1.06), rp = precio / tope; x += rp <= .8 ? 8 : rp <= 1 ? 0 : -(rp - 1) * 170; if (rp > 1) por.push('It\'s over my budget.'); if (antic) x -= 6; if (p.i < 40) por.push('I barely know you. Bring me a sample I can use.'); e.vis = (e.vis || 0) + 1; this.avanzar(10); this.pl = null; this.anotar('empresas');
    if (x >= 58 && rp <= 1.05) { const total = Math.round(n * precio), dias = this.plazo(pieza, n), o = { id:'e-' + E.id, pieza, n, precio:total, vence:s.dia + dias, sabe:[], ant:antic ? r5(total * .4) : 0, credito:E.paga || 0 }; if (o.ant) this.mover('empresas', o.ant, 'Deposit from ' + E.n); s.encargos.push(o); return { t:'si', o, x }; }
    if (rp > 1 && rp < 1.6 && okP && x + (rp - 1) * 170 >= 56) { this.pl = p; p.contra = { pieza, n:Math.min(n, E.cant), precio:Math.max(5, Math.floor(tope * .95)), antic }; return { t:'contra', c:p.contra }; }
    if (x >= 38) { e.vuelve = s.dia + 2; e.seg = true; return { t:'piensa', por:por[0] || 'Let me check with someone.', dia:e.vuelve }; } e.vuelve = s.dia + 5; return { t:'no', por:por[0] || 'Not right now, thanks.', dia:e.vuelve };
  }
  contra(si) { const p = this.pl, c = p.contra, E = p.E; p.contra = null; if (!si) { this.pl = null; const e = this.s.emp[E.id]; e.vuelve = this.s.dia + 3; e.seg = true; return { t:'piensa', por:'Well, if you change your mind, I\'m here.', dia:e.vuelve }; } p.i += 40; return this.proponer(c.pieza, c.n, c.precio, c.antic); }
  plazo(id, n) { return Math.max(4, Math.ceil(this.pedido(id, n).h / 9) + 2); }
  // Un cliente viejo puede pedir rebaja. si = 'firme' sostiene el precio: casi siempre se queda, si has quedado bien
  resurtir(id, si) { const s = this.s, r = s.resurte.find(x => x.id === id), e = s.emp[id]; if (r.baja && si === 'firme') { if (this.rnd() > .3 + s.fama * .09 + (s.cosas.marca ? .12 : 0)) { s.resurte = s.resurte.filter(x => x !== r); e.cliente = false; e.ve = 1; e.vuelve = s.dia + 14; this.sobras(); return 'fue'; } e.firme = true; } else if (r.baja && si) { r.precio = r.baja; e.trato = { ...e.trato, precio:r.baja }; } s.resurte = s.resurte.filter(x => x !== r); if (!si) { e.sig = s.dia + 8; return; } s.encargos.push({ id:'e-' + id, pieza:r.pieza, n:r.n, precio:r.precio, vence:s.dia + this.plazo(r.pieza, r.n), sabe:[], ant:0, credito:r.credito }); }
  // ---- minijuego ----
  miniPuede() { const m = this.s.mini; return Math.max(0, D.mini.tope - (m.dia === this.s.dia ? m.hoy : 0)); }
  miniFin(piezas) { const m = this.s.mini; if (m.dia !== this.s.dia) { m.dia = this.s.dia; m.hoy = 0; if (this.puede(D.mini.min)) this.avanzar(D.mini.min); } const x = Math.min(this.miniPuede(), Math.max(0, Math.round(Math.min(400, +piezas || 0) * D.mini.porPieza))); m.hoy += x; m.mejor = Math.max(m.mejor, Math.min(1e5, Math.floor(+piezas || 0))); if (x) this.mover('mini', x, 'Print Everything'); let reto = 0; if (m.reto && piezas >= m.reto.n) { reto = m.reto.paga; m.reto = null; this.mover('mini', reto, 'Flash order'); this.famaMas(.1); } return { x, reto }; }
  valorStock() { return this.s.stock.reduce((a, k) => a + (D.piezas[k.id] ? D.piezas[k.id].ref * k.n * Math.min(1, k.q / 78) * (k.multi ? 1.4 : 1) : 0), 0); }
}
if (typeof module !== 'undefined') { require('./granja.js')(Taller); module.exports = { Taller, NORMAL, r5 }; } else Object.assign(self, { Taller, NORMAL, r5 });
}
