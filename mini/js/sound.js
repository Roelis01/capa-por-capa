// Sonidos y música hechos con el sintetizador del navegador: no usa archivos.
{
let ac = null, fxB, muB, next = 0, beat = 0, noise, timer, lvl = 0, scale = 0; const on = { fx:true, music:true }, last = {}, N = m => 440 * 2 ** ((m - 69) / 12), PENTA = [0,2,4,7,9];
const penta = i => 60 + 12 * Math.floor(i / 5) + PENTA[i % 5];
function start() {
  if (ac) { if (ac.state !== 'running' && !document.hidden) ac.resume(); return; } const A = self.AudioContext || self.webkitAudioContext; if (!A) return; try { ac = new A(); } catch { return; }
  const out = ac.createDynamicsCompressor(); out.threshold.value = -16; out.connect(ac.destination); fxB = ac.createGain(); muB = ac.createGain(); fxB.connect(out); muB.connect(out); apply();
  noise = ac.createBuffer(1, ac.sampleRate * .6, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; next = ac.currentTime + .1; timer = setInterval(plan, 110);
}
const apply = () => { if (ac) { fxB.gain.value = on.fx ? .5 : 0; muB.gain.value = on.music ? .2 : 0; } };
function tone(b, f, t, len, vol, type = 'triangle', to) { const q = ac.createOscillator(), g = ac.createGain(); q.type = type; q.frequency.setValueAtTime(f, t); if (to) q.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + len); q.connect(g); g.connect(b); q.start(t); q.stop(t + len + .02); }
function hiss(b, t, len, vol, f, q = 1, to) { const s = ac.createBufferSource(), k = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; k.type = 'bandpass'; k.frequency.setValueAtTime(f, t); if (to) k.frequency.exponentialRampToValueAtTime(to, t + len); k.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(k); k.connect(g); g.connect(b); s.start(t); s.stop(t + len); }
// Cada etapa cambia de tono, tempo y timbre. Al imprimir entra la batería y con el turbo, todo.
const MOOD = [{ k:0, sp:.155, w:'triangle' }, { k:-3, sp:.145, w:'square' }, { k:2, sp:.135, w:'triangle' }, { k:-5, sp:.14, w:'sawtooth' }, { k:-2, sp:.16, w:'sine' }, { k:4, sp:.15, w:'triangle' }], CH = [[0,7,12,16,19],[9-12,4,9,12,16],[5-12,5,9,12,17],[7-12,2,7,11,14]], MEL = [12,14,16,19,21,24]; let mel = 2, motif = [];
function plan() {
  if (!ac || ac.state !== 'running') return; const M = MOOD[scale]; if (next < ac.currentTime) next = ac.currentTime + .05;
  while (next < ac.currentTime + .35) { if (on.music) { const s = beat % 16, bar = Math.floor(beat / 16), c = CH[bar % 4], base = 48 + M.k, t = next + (beat % 2 ? .014 : 0);
      if (s === 0 && bar % 4 === 0) { motif = Array.from({ length:16 }, (_, i) => [0,3,6,8,11,14].includes(i) && Math.random() < .75 ? (mel = Math.max(0, Math.min(5, mel + Math.floor(Math.random() * 3) - 1))) : -1); }
      if (lvl > 0 ? [0,3,6,8,11,14].includes(s) : s === 0 || s === 10) tone(muB, N(base - 12 + c[0]), t, lvl ? .2 : .8, .5, 'triangle');
      if (s % 4 === 2) [1,2,3].forEach((k, i) => tone(muB, N(base + 12 + c[k]), t + i * .01, .32, .1, 'sine'));
      if (motif[s] >= 0 && bar % 8 < 6) tone(muB, N(base + 12 + MEL[motif[s]]), t, .3, M.w === 'square' || M.w === 'sawtooth' ? .07 : .2, M.w);
      if (lvl > 0) { if (s % 4 === 0) { tone(muB, 130, t, .16, .8, 'sine', 42); } if (s % 8 === 4) hiss(muB, t, .13, .4, 1800, .7); if (s % 2 === 0 || lvl > 1) hiss(muB, t, .035, .13, 8200); }
      if (lvl > 1) tone(muB, N(base + 24 + c[1 + beat % 4]), t, .1, .1, 'square'); }
    next += M.sp * (lvl > 1 ? .88 : 1); beat++; }
}
const FX = {
  pulse:(t, v) => { tone(fxB, 120 + 40 * (v || 0), t, .05, .09, 'sine', 70); }, big:t => { tone(fxB, 170, t, .16, .32, 'triangle', 60); hiss(fxB, t, .1, .14, 900); },
  hit:t => hiss(fxB, t, .028, .1, 2600 + Math.random() * 900, 2),
  done:(t, n) => { const m = penta(Math.min(24, 2 + n * .6 | 0)); tone(fxB, N(m), t, .13, .26, 'triangle'); tone(fxB, N(m + 12), t + .012, .09, .1, 'square'); hiss(fxB, t, .04, .13, 4200); },
  gold:t => [88,91,96].forEach((m, i) => tone(fxB, N(m), t + i * .05, .3, .15, 'sine')), boom:t => { tone(fxB, 150, t, .14, .22, 'triangle', 55); hiss(fxB, t, .11, .16, 700, .6); }, zap:t => { tone(fxB, 1900, t, .06, .07, 'sawtooth', 500); },
  tap:t => tone(fxB, 420, t, .05, .16, 'triangle', 560), buy:(t, n) => { const m = 64 + Math.min(12, (n || 0) * 2); tone(fxB, N(m), t, .12, .28); tone(fxB, N(m + 7), t + .06, .18, .24); }, no:t => tone(fxB, 160, t, .1, .16, 'triangle', 110),
  level:t => [67,72,76,79].forEach((m, i) => tone(fxB, N(m), t + i * .055, .28, .22)), card:t => { hiss(fxB, t, .1, .2, 1500, 1, 4000); tone(fxB, N(79), t + .04, .25, .2); }, fusion:t => [55,62,67,71,74,79,83,86].forEach((m, i) => { tone(fxB, N(m), t + i * .05, .6, .17, 'square'); tone(fxB, N(m + 12), t + i * .05, .8, .1, 'sine'); }),
  turbo:t => { tone(fxB, 220, t, .5, .22, 'sawtooth', 880); [72,76,79,84].forEach((m, i) => tone(fxB, N(m), t + .12 + i * .05, .35, .18, 'square')); }, boss:t => { [43,43,46,48].forEach((m, i) => tone(fxB, N(m), t + i * .15, .28, .32, 'sawtooth')); hiss(fxB, t, .6, .2, 200, .5, 900); },
  bossDone:t => { hiss(fxB, t, .59, .4, 500, .4, 90); [60,64,67,72,76,79,84,88].forEach((m, i) => tone(fxB, N(m), t + .1 + i * .08, .7, .22)); }, knot:t => { tone(fxB, 320, t, .25, .24, 'sawtooth', 90); }, snip:t => { hiss(fxB, t, .05, .3, 5200, 3); tone(fxB, 1200, t + .05, .1, .15); }, clank:t => { tone(fxB, 720, t, .1, .16, 'square', 640); hiss(fxB, t, .05, .2, 3400, 4); }, crack:t => { hiss(fxB, t, .16, .35, 1300, .8); tone(fxB, 880, t, .12, .16, 'square', 300); },
  low:t => tone(fxB, 880, t, .07, .13, 'square'), end:t => [67,64,60].forEach((m, i) => tone(fxB, N(m), t + i * .13, .35, .22)), coin:(t, n) => tone(fxB, 900 + (n || 0) * 45, t, .06, .1, 'square'), claim:t => [72,76,79,84].forEach((m, i) => tone(fxB, N(m), t + i * .06, .35, .22)), sweep:t => hiss(fxB, t, .5, .2, 300, .8, 1400),
  win:t => [60,64,67,72,76,79,84].forEach((m, i) => { tone(fxB, N(m), t + i * .11, .9, .24); tone(fxB, N(m + 7), t + i * .11 + .03, .7, .1, 'sine'); }),
};
const GAP = { hit:.05, done:.032, pulse:.09, boom:.06, zap:.07, gold:.08, coin:.045 };
self.Sound = { start, set(k, v) { on[k] = v; apply(); }, mood(s, l) { scale = s; lvl = l; }, pause(v) { if (ac) v ? ac.suspend() : ac.resume(); }, play(k, n) { if (!ac || !on.fx || ac.state !== 'running') return; const t = ac.currentTime; if (t - (last[k] ?? -1) < (GAP[k] || .03)) return; last[k] = t; FX[k](t + .001, n); } };
}
