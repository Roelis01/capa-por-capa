// Música original del juego. No usa grabaciones: aquí están las notas y los instrumentos se fabrican en el celular.
{
const FS = 32000, T2 = Math.PI * 2, hz = m => 440 * 2 ** ((m - 69) / 12), azar = (a, b) => a + Math.random() * (b - a);

// ---- instrumentos: cada uno llena un arreglo con una nota ----
const seno = (d, f, amp, cae, fase = 0) => { const w = T2 * f / FS; if (f > FS * .45) return; const r = Math.exp(-1 / FS / cae), c = r * Math.cos(w), z = r * Math.sin(w); let x = amp * Math.cos(fase), y = amp * Math.sin(fase); for (let i = 0; i < d.length; i++) { d[i] += y; const n = x * c - y * z; y = x * z + y * c; x = n; } };
const soplo = (d, amp, cae, filtro) => { let y = 0, y2 = 0; for (let i = 0; i < d.length; i++) { const x = azar(-1, 1); y += (x - y) * filtro; y2 += (y - y2) * .04; d[i] += (y - y2) * amp * Math.exp(-i / FS / cae); } };
const cuerda = (d, f, brillo, dura) => { // cuerda pulsada: un golpe de ruido que da vueltas y se va apagando
  const N = FS / f - .5, n = Math.floor(N), fr = N - n, L = new Float32Array(n + 1); let y = 0; for (let i = 0; i < L.length; i++) { y += (azar(-1, 1) - y) * brillo; L[i] = y; }
  const pua = Math.max(1, Math.round(n * .21)), E = L.slice(); for (let i = 0; i < L.length; i++) L[i] = E[i] - E[(i + pua) % L.length] * .8; let med = 0; for (const x of L) med += x / L.length;
  const g = Math.pow(.001, 1 / (f * dura)); let p = 0, ant = 0; for (let i = 0; i < L.length; i++) L[i] -= med;
  for (let i = 0; i < d.length; i++) { const a = L[p], b = L[(p + 1) % L.length], x = a + (b - a) * (1 - fr), z = (x + ant) * .5 * g; ant = x; d[i] += x; L[p] = z; p = (p + 1) % L.length; } };
const cuerpo = (d, F) => { const e = d.slice(); for (const [f, q, amp] of F) { const r = Math.exp(-Math.PI * f / q / FS), c = 2 * r * Math.cos(T2 * f / FS); let a = 0, b = 0; for (let i = 0; i < d.length; i++) { const y = e[i] * (1 - r) + c * a - r * r * b; b = a; a = y; d[i] += y * amp; } } };
const INST = {
  guitarra:{ s:2.2, pan:-.28, eco:.22, v:.78, hace:(d, f) => { cuerda(d, f, .42, 2.6); cuerpo(d, [[105, 9, 1.2], [205, 11, .9], [430, 12, .35]]); } },
  marimba:{ s:1.4, pan:.22, eco:.3, v:.42, hace:(d, f) => { const k = Math.min(1.2, 190 / f + .22); seno(d, f, 1, k); seno(d, f * 3.93, .26, k * .22); seno(d, f * 9.4, .07, k * .07); soplo(d, .5, .006, .5); } },
  piano:{ s:3.2, pan:-.12, eco:.34, v:.34, hace:(d, f) => { const w = T2 * f / FS; for (let i = 0; i < d.length; i++) { const t = i / FS, m = 1.15 * Math.exp(-t * 2.6) * Math.sin(w * i) + .22 * Math.exp(-t * 11) * Math.sin(w * 14 * i * (f < 500 ? 1 : .5)); d[i] = Math.sin(w * i * 1.0006 + m) * Math.exp(-t / 1.3) * (1 + .1 * Math.sin(T2 * 4.6 * t)); } } },
  bajo:{ s:1.6, pan:0, eco:.04, v:.47, hace:(d, f) => { seno(d, f, 1, .75); seno(d, f * 2, .42, .42); seno(d, f * 3, .18, .25); seno(d, f * 4, .07, .14); soplo(d, .35, .008, .15); } },
  contrabajo:{ s:1.8, pan:0, eco:.06, v:.5, hace:(d, f) => { cuerda(d, f, .16, 1.9); let x = 0; for (const v of d) x = Math.max(x, Math.abs(v)); for (let i = 0; i < d.length; i++) d[i] *= .55 / x; seno(d, f, .7, .6); seno(d, f * 2, .22, .35); } },
  acordeon:{ s:1.8, pan:.18, eco:.2, v:.36, larga:1, hace:(d, f) => { for (const [k, a] of [[.9972, .8], [1, 1], [1.0031, .8]]) for (let h = 1; h < 12 && f * h < 7000; h++) seno(d, f * k * h, a * (h % 2 ? 1 : .55) / Math.pow(h, 1.25), 9, h * 1.7 * k); } },
  flauta:{ s:2.4, pan:.14, eco:.4, v:.22, larga:1, hace:(d, f) => { let fa = 0, r = 0; for (let i = 0; i < d.length; i++) { const t = i / FS, vib = Math.min(1, Math.max(0, t - .25) * 3) * .0045 * Math.sin(T2 * 5.1 * t); fa += T2 * f * (1 + vib) / FS; r += (azar(-1, 1) - r) * .3; d[i] = Math.sin(fa) + .22 * Math.sin(2 * fa + .5) + .09 * Math.sin(3 * fa) + r * (.07 + .35 * Math.exp(-t * 28)); } } },
  colchon:{ s:5, pan:0, eco:.5, v:.085, larga:2, hace:(d, f) => { for (const [k, fa] of [[.996, 0], [1.0008, 2], [1.0045, 4]]) for (let h = 1; h < 5; h++) seno(d, f * k * h, 1 / (h * h), 40, fa * h); } },
  bombo:{ s:.4, fijo:1, pan:0, eco:.05, v:.6, hace:d => { let fa = 0; for (let i = 0; i < d.length; i++) { const t = i / FS; fa += T2 * (48 + 70 * Math.exp(-t * 38)) / FS; d[i] = Math.sin(fa) * Math.exp(-t * 11); } soplo(d, .25, .005, .3); } },
  aro:{ s:.12, fijo:1, pan:.3, eco:.3, v:.3, hace:d => { seno(d, 1720, .8, .012); seno(d, 830, .7, .018); soplo(d, .5, .006, .8); } },
  escobilla:{ s:.3, fijo:1, pan:.1, eco:.2, v:.22, hace:d => { soplo(d, 1, .07, .75); } },
  semillas:{ s:.12, fijo:1, pan:.4, eco:.1, v:.26, hace:d => { let a = 0; for (let i = 0; i < d.length; i++) { const x = azar(-1, 1), t = i / FS; d[i] = (x - a) * Math.min(1, t / .012) * Math.exp(-Math.max(0, t - .012) * 55); a = x; } } },
  conga:{ s:.5, fijo:1, pan:.32, eco:.2, v:.48, hace:d => { seno(d, 196, 1, .12); seno(d, 306, .4, .06); soplo(d, .5, .008, .4); } }, congab:{ s:.5, fijo:1, pan:.26, eco:.2, v:.48, hace:d => { seno(d, 147, 1, .13); seno(d, 231, .4, .07); soplo(d, .45, .008, .35); } },
};

// ---- partituras: cada nota es "nombre:tiempos" y "-" es silencio ----
const BASE = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 }, nota = x => { const m = /^([A-G])([#b]?)(\d)$/.exec(x); return BASE[m[1]] + (m[2] === '#' ? 1 : m[2] ? -1 : 0) + 12 * (+m[3] + 1); };
const TIPOS = { '':[0,4,7], m:[0,3,7], 7:[0,4,7,10], m7:[0,3,7,10], maj7:[0,4,7,11], 6:[0,4,7,9], 9:[0,4,10,14], dim7:[0,3,6,9] };
const acorde = x => { const m = /^([A-G][#b]?)(.*)$/.exec(x), r = nota(m[1] + '1') % 12; return { r, T:TIPOS[m[2]].map(k => (r + k) % 12), q:TIPOS[m[2]][2] % 12 }; };
const voces = (c, bajo) => { const L = []; for (let m = bajo; m < bajo + 12; m++) if (c.T.includes(m % 12)) L.push(m); return L; };
const parte = (ac, mel) => ({ ac:ac.split(' ').map(b => b.split('/').map(acorde)), mel:mel.trim().split('|').map(b => { let t = 0; return b.trim().split(/\s+/).map(x => { const [n, d] = x.split(':'), e = [t, n === '-' ? 0 : nota(n), +d]; t += +d; return e; }).filter(e => e[1]); }) });
const raiz = (c, piso) => { let m = c.r; while (m < piso) m += 12; return m; };
const di = (n, c) => (c.length > 1 && n >= 2 ? c[1] : c[0]); // un compás puede llevar dos acordes

const TEMAS = {
  // Taller de día: guitarra y marimba, tranquilo para poder leer y pensar
  dia:{ bpm:86, swing:.07, eco:.9, P:{
      A:parte('Gmaj7 Em7 Am7 D7 Gmaj7 B7 Cmaj7 D7', '-:.5 D5:.5 B4:.5 D5:.5 G5:1 F#5:1|E5:1.5 D5:.5 B4:2|-:.5 C5:.5 A4:.5 C5:.5 E5:1 D5:1|C5:1.5 A4:.5 F#4:2|-:.5 D5:.5 B4:.5 D5:.5 G5:1 A5:1|B5:1.5 A5:.5 F#5:1 D#5:1|E5:1 G5:1 E5:.5 D5:.5 C5:1|D5:3 -:1'),
      Z:parte('Gmaj7 Em7 Am7 D7 Gmaj7 B7 Am7/D7 G6', '-:.5 D5:.5 B4:.5 D5:.5 G5:1 F#5:1|E5:1.5 D5:.5 B4:2|-:.5 C5:.5 A4:.5 C5:.5 E5:1 D5:1|C5:1.5 A4:.5 F#4:2|-:.5 D5:.5 B4:.5 D5:.5 G5:1 A5:1|B5:1.5 A5:.5 F#5:1 D#5:1|E5:.5 G5:.5 E5:.5 C5:.5 D5:1 F#5:1|G5:3 -:1'),
      B:parte('Cmaj7 Bm7 Em7 A7 Am7 D7 Gmaj7 D7', 'E5:1 E5:.5 F#5:.5 G5:2|D5:1 D5:.5 E5:.5 F#5:2|B4:1 E5:1 G5:1 F#5:.5 E5:.5|C#5:1.5 E5:.5 A5:2|G5:1 E5:.5 C5:.5 E5:2|F#5:1 D5:.5 C5:.5 A4:2|B4:1 D5:1 F#5:1 D5:1|A4:.5 C5:.5 F#5:.5 E5:.5 D5:2') },
    forma:[['A', '', 'g'], ['A', 'marimba', 'gb'], ['Z', 'marimba', 'gbr'], ['B', 'flauta', 'gbr'], ['Z', 'marimba', 'gbrp'], ['A', '', 'gbp'], ['B', 'guitarra', 'gbrp'], ['Z', 'flauta', 'gbr'], ['A', 'piano', 'gb'], ['Z', 'marimba', 'gr']],
    compas(c, capas, on, i) { const f = [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], fig = i % 2 ? [0, 2, 1, 3, 0, 3, 2, 1] : [0, 1, 2, 3, 2, 1, 3, 2]; if (capas.includes('g')) f.forEach((b, k) => { const a = di(b, c), v = voces(a, 55); if (k === 0 || k === 4 && c.length > 1) on(b, 'guitarra', raiz(a, 43), 2, .8); if (k && !(k === 7 && i % 2)) on(b, 'guitarra', v[fig[k] % v.length], 1, k % 2 ? .42 : .55); });
      if (capas.includes('b')) { const a = c[0], z = di(2, c); on(0, 'bajo', raiz(a, 31), 1.4, .8); on(1.5, 'bajo', raiz(a, 31), .5, .4); on(2, 'bajo', c.length > 1 ? raiz(z, 31) : raiz({ r:(a.r + a.q) % 12 }, 31), 1.6, .62); }
      if (capas.includes('r')) { for (let b = 0; b < 4; b += .5) on(b, 'semillas', 0, .1, b % 1 ? .85 : .45); on(0, 'bombo', 0, .3, .5); on(2.5, 'bombo', 0, .3, .32); on(1, 'aro', 0, .1, .5); on(3, 'aro', 0, .1, .6); }
      if (capas.includes('p')) for (const m of voces(c[0], 60)) on(0, 'colchon', m, 3.9, .6); } },
  // Taller de noche: piano eléctrico y colchón, para cerrar el día
  noche:{ bpm:66, swing:.09, eco:1.25, P:{
      A:parte('Fmaj7 Em7 Dm7 Cmaj7 Fmaj7 Em7 Dm7/G7 C6', '-:1 A4:1 C5:1 E5:1|D5:2.5 B4:.5 G4:1|-:1 F4:1 A4:1 C5:1|B4:3 -:1|-:1 A4:1 C5:1 G5:1|E5:2.5 D5:.5 B4:1|C5:1 A4:1 B4:1 D5:1|C5:3 -:1'),
      B:parte('Am7 Em7 Fmaj7 Cmaj7 Am7 D9 Dm7 G7', '-:1 C5:1 E5:1 G5:1|G5:1.5 E5:.5 B4:2|-:1 A4:1 C5:1 E5:1|E5:1.5 D5:.5 G4:2|-:1 C5:1 E5:1 A5:1|F#5:1.5 E5:.5 D5:2|-:1 F5:1 E5:1 D5:1|B4:3 -:1') },
    forma:[['A', '', 'ap'], ['A', 'piano', 'apb'], ['B', 'piano', 'apbr'], ['A', 'marimba', 'apbr'], ['B', '', 'apr'], ['A', 'flauta', 'apb']],
    compas(c, capas, on, i) { if (capas.includes('a')) c.forEach((a, k) => { const b = k * 2, v = voces(a, 53); v.forEach((m, j) => on(b + j * .035, 'piano', m, c.length > 1 ? 1.9 : 3.4, .5)); if (c.length < 2) on(2.5, 'piano', v[i % 2 ? 1 : 2], 1.3, .3); });
      if (capas.includes('p')) c.forEach((a, k) => { for (const m of voces(a, 57).slice(0, 3)) on(k * 2, 'colchon', m, c.length > 1 ? 2 : 4, .75); }); if (capas.includes('b')) c.forEach((a, k) => { on(k * 2, 'bajo', raiz(a, 33), 1.8, .62); if (c.length < 2) on(2.5, 'bajo', raiz(a, 33), 1, .34); });
      if (capas.includes('r')) { on(0, 'bombo', 0, .3, .42); on(2.5, 'bombo', 0, .3, .28); on(1, 'escobilla', 0, .2, .55); on(3, 'escobilla', 0, .2, .6); for (let b = .5; b < 4; b++) on(b, 'semillas', 0, .1, .4); } } },
  // Tianguis: cumbia suave con acordeón, contrabajo, maracas y congas
  tianguis:{ bpm:94, swing:0, eco:.7, P:{
      A:parte('Am E7 E7 Am Am Dm E7 Am', 'A4:.5 C5:.5 E5:1 -:.5 E5:.5 F5:.5 E5:.5|D5:.5 B4:.5 G#4:1 -:.5 B4:.5 D5:.5 C5:.5|B4:.5 D5:.5 F5:1 -:.5 E5:.5 D5:.5 B4:.5|C5:1 A4:1 -:2|A4:.5 C5:.5 E5:1 -:.5 A5:.5 G5:.5 E5:.5|F5:1 D5:1 -:.5 F5:.5 E5:.5 D5:.5|E5:.5 D5:.5 B4:.5 G#4:.5 B4:.5 D5:.5 C5:.5 B4:.5|A4:2 -:2'),
      B:parte('F C E7 Am Dm Am E7 Am', 'C5:1 A4:.5 C5:.5 F5:1 -:1|E5:1 C5:.5 E5:.5 G5:1 -:1|G#5:1 E5:.5 D5:.5 B4:1 D5:1|C5:.5 B4:.5 A4:1 -:2|F5:1 D5:.5 F5:.5 A5:1 -:1|E5:1 C5:.5 E5:.5 A5:1 -:1|G#5:.5 A5:.5 B5:.5 G#5:.5 E5:.5 D5:.5 B4:.5 G#4:.5|A4:1 E5:1 A5:1 -:1') },
    forma:[['A', '', 'xtb'], ['A', 'acordeon', 'xtbg'], ['A', 'acordeon', 'xtbg'], ['B', 'marimba', 'xtbg'], ['A', 'acordeon', 'xtbg'], ['B', 'acordeon', 'xtbg'], ['A', 'marimba', 'xt'], ['B', 'flauta', 'xtbg']],
    compas(c, capas, on, i, sig) { const a = c[0]; if (capas.includes('x')) for (let b = 0; b < 4; b++) { on(b, 'semillas', 0, .1, b % 2 ? .75 : .5); on(b + .5, 'semillas', 0, .1, .38); on(b + .75, 'semillas', 0, .1, .25); }
      if (capas.includes('t')) { on(0, 'bombo', 0, .3, .42); on(2, 'bombo', 0, .3, .32); on(1.5, 'congab', 0, .2, .3); on(3, 'conga', 0, .2, .32); on(3.5, 'conga', 0, .2, .42); if (i % 4 === 3) on(2.5, 'congab', 0, .2, .32); }
      if (capas.includes('b')) { const r = raiz(a, 33), q = r + 7 > 45 ? r - 5 : r + 7, n = raiz(sig[0], 33); on(0, 'contrabajo', r, 1.4, .85); on(1.5, 'contrabajo', q, .5, .5); on(2, 'contrabajo', r, .9, .65); on(3, 'contrabajo', i % 2 && n !== r ? n + (n > r ? -1 : 1) : q, .9, .6); }
      if (capas.includes('g')) for (let b = .5; b < 4; b++) voces(a, 57).slice(0, 3).forEach((m, j) => on(b + j * .012, 'guitarra', m, .4, b % 2 < 1 ? .24 : .32)); } },
  // El barrio: paseo con flauta para salir a tocar puertas
  barrio:{ bpm:106, swing:.12, eco:.8, P:{
      A:parte('F6 Dm7 Gm7 C7 Am7 D7 Gm7/C7 F6', 'C5:1 A4:.5 C5:.5 F5:1 C5:1|D5:1 F5:.5 D5:.5 A4:2|Bb4:1 D5:.5 Bb4:.5 F5:1 D5:1|E5:1 D5:.5 C5:.5 G4:2|C5:1 E5:.5 C5:.5 G5:1 E5:1|F#5:1 A5:.5 F#5:.5 D5:2|Bb5:.5 A5:.5 G5:.5 F5:.5 E5:1 G5:1|F5:3 -:1'),
      B:parte('Bb6 Bdim7 F6 D7 G7 G7 Gm7 C7', 'D5:1.5 F5:.5 Bb5:2|G#5:1.5 F5:.5 D5:2|C5:1 F5:1 A5:2|F#5:1.5 A5:.5 D5:2|B4:1 D5:1 F5:1.5 E5:.5|D5:1.5 B4:.5 G4:2|Bb4:1 D5:1 F5:1 A5:1|G5:1.5 E5:.5 C5:2') },
    forma:[['A', 'flauta', 'gb'], ['A', 'flauta', 'gbr'], ['B', 'marimba', 'gbr'], ['A', 'flauta', 'gbr'], ['A', '', 'gbr'], ['B', 'flauta', 'gbr'], ['A', 'marimba', 'gbr']],
    compas(c, capas, on, i, sig) { if (capas.includes('b')) { const a = c[0], z = di(2, c), r = raiz(a, 34), q = raiz(z, 34), p = raiz(sig[0], 34); on(0, 'bajo', r, .8, .75); on(1, 'bajo', c.length > 1 ? r + 7 : r + (a.T.map(x => (x - a.r + 12) % 12)[1]), .8, .5); on(2, 'bajo', c.length > 1 ? q : r + a.q, .8, .65); on(3, 'bajo', c.length > 1 ? q + 4 : p + (i % 2 ? 1 : -1), .7, .5); }
      if (capas.includes('g')) for (const b of [1, 1.5, 3]) voces(di(b, c), 55).forEach((m, j) => on(b + j * .012, 'guitarra', m, b === 1.5 ? .3 : .45, b === 1.5 ? .24 : .38)); if (capas.includes('r')) { for (let b = 0; b < 4; b += .5) on(b, 'semillas', 0, .1, b % 1 ? .5 : .8); on(0, 'bombo', 0, .3, .4); on(2, 'bombo', 0, .3, .36); on(1, 'escobilla', 0, .2, .7); on(3, 'escobilla', 0, .2, .75); } } },
};

// ---- lo que suena: agenda las notas un poco antes de que toquen ----
function orquesta(ac, salida) {
  const M = {}, general = ac.createGain(), eco = ac.createConvolver(), tapa = ac.createBiquadFilter(), topeA = ac.createDynamicsCompressor(); let pista = null;
  topeA.threshold.value = -10; topeA.ratio.value = 6; topeA.attack.value = .004; topeA.release.value = .2; general.connect(topeA).connect(salida); eco.connect(general); tapa.type = 'lowpass'; tapa.frequency.value = 3200; tapa.connect(eco);
  { const n = Math.floor(ac.sampleRate * 1.3), b = ac.createBuffer(2, n, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = azar(-1, 1) * Math.pow(1 - i / n, 2.6) * Math.min(1, i / 300); } eco.buffer = b; }
  const sonido = (k, m) => { const I = INST[k], c = I.fijo ? 0 : Math.round(m / 3) * 3, id = k + c; if (!M[id]) { const n = Math.floor(FS * I.s), b = ac.createBuffer(1, n, FS), d = new Float32Array(n); I.hace(d, hz(c)); let x = 0; for (const v of d) x = Math.max(x, Math.abs(v)); for (let i = 0, f = FS * .03; i < n; i++) d[i] *= Math.min(1, (n - i) / f) / x; b.copyToChannel(d, 0); M[id] = b; } return [M[id], I.fijo ? 1 : 2 ** ((m - c) / 12)]; };
  function empieza(k, desde, t) { const g = ac.createGain(), S = TEMAS[k], C = {}, mel = ac.createGain(); g.connect(general); mel.connect(g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 1.2);
    const canal = (i, esMel) => { const id = i + (esMel ? '+' : ''); if (C[id]) return C[id]; const e = ac.createGain(), s = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null, d = esMel ? mel : g; s.gain.value = INST[i].eco * S.eco; if (p) { p.pan.value = INST[i].pan; e.connect(p).connect(d); } else e.connect(d); e.connect(s); s.connect(envio); return C[id] = e; }, envio = ac.createGain(); envio.connect(tapa); envio.gain.setValueAtTime(0, t); envio.gain.linearRampToValueAtTime(1, t + 1.2);
    pista = { k, S, g, mel, envio, canal, sec:desde, com:0, t }; }
  function suelta(t, dura = 1.2) { if (!pista) return; const p = pista; for (const x of [p.g, p.envio]) { x.gain.cancelScheduledValues(t); x.gain.setValueAtTime(x.gain.value, t); x.gain.linearRampToValueAtTime(0, t + dura); } setTimeout(() => { p.g.disconnect(); p.envio.disconnect(); }, (dura + 2) * 1000); pista = null; return p.sec; }
  function toca(p, t, k, m, dura, v, esMel) { const I = INST[k], [b, r] = sonido(k, m), s = ac.createBufferSource(), g = ac.createGain(), a = Math.max(ac.currentTime, t + azar(-.005, .005)), fin = a + (I.larga ? dura : Math.min(I.s, dura * 1.35 + .12)); s.buffer = b; s.playbackRate.value = r; const x = v * I.v * azar(.88, 1.08), sube = I.larga === 2 ? .7 : I.larga ? .035 : 0, baja = I.larga === 2 ? 1 : I.fijo ? 0 : .11;
    if (sube) { g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(x, a + sube); } else g.gain.setValueAtTime(x, a); if (baja) { g.gain.setValueAtTime(x, Math.max(a + sube, fin)); g.gain.linearRampToValueAtTime(0, Math.max(a + sube, fin) + baja); } s.connect(g).connect(p.canal(k, esMel)); s.start(a); s.stop(I.fijo ? a + I.s : Math.max(a + sube, fin) + baja + .02); }
  function agenda(hasta) { const p = pista; if (!p) return; if (p.t < ac.currentTime - .05) p.t = ac.currentTime + .08; const S = p.S, pulso = 60 / S.bpm;
    while (p.t < hasta) { const [n, voz, capas] = S.forma[p.sec % S.forma.length], P = S.P[n], i = p.com, cuando = b => p.t + (b + (Math.abs(b % 1 - .5) < .01 ? S.swing : 0)) * pulso;
      S.compas(P.ac[i], capas, (b, k, m, d, v) => toca(p, cuando(b), k, m, d * pulso, v), i, P.ac[(i + 1) % 8]); if (voz) for (const [b, m, d] of P.mel[i]) toca(p, cuando(b), voz, voz === 'guitarra' ? m - 12 : m, d * pulso * (INST[voz].larga ? .92 : 1), b % 2 ? .78 : .9, true);
      p.t += 4 * pulso; if (++p.com === 8) { p.com = 0; p.sec = (p.sec + 1) % S.forma.length; } } }
  return { general, empieza, suelta, agenda, get pista() { return pista; } };
}

let O = null, quiere = null, calla = false; const LUGAR = {};
const U = self.Musica = { on:true, vol:.6, TEMAS, INST, orquesta,
  // Se puede llamar en cada cuadro: solo hace algo cuando cambia el lugar
  poner(k, suave) { quiere = U.on ? k : null; const ac = self.Sonido && Sonido.ac; if (!ac || ac.state !== 'running') return; if (!O) { if (!quiere) return; O = orquesta(ac, ac.destination); O.general.gain.value = U.nivel(); setInterval(() => { if (O.pista && ac.state === 'running') O.agenda(ac.currentTime + .5); }, 120); }
    const p = O.pista, t = ac.currentTime; if ((p ? p.k : null) !== quiere) { if (p) LUGAR[p.k] = O.suelta(t); if (quiere) { O.empieza(quiere, LUGAR[quiere] || 0, t + (p ? .5 : .1)); calla = false; } } if (O.pista && !!suave !== calla) { calla = !!suave; O.pista.mel.gain.setTargetAtTime(calla ? .12 : 1, t, .25); } },
  nivel:() => U.vol * U.vol * .9, volumen(v) { U.vol = Math.max(0, Math.min(1, v)); if (O) O.general.gain.setTargetAtTime(U.nivel(), Sonido.ac.currentTime, .08); }, get suena() { return O && O.pista ? O.pista.k : null; } };
document.addEventListener('visibilitychange', () => { const ac = self.Sonido && Sonido.ac; if (!ac) return; if (document.hidden) ac.suspend(); else ac.resume(); });
}
