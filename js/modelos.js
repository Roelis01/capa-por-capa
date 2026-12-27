// Geometría: piezas impresas (T = color del filamento) y muebles. Todo sale de formas simples unidas en una sola malla.
{
const G = THREE, T = 'T', W = '#fff8ec', K = '#2b2440', PI = Math.PI, _m = new G.Matrix4(), _q = new G.Quaternion(), _e = new G.Euler();
// crudo = conserva medidas; si no, la pieza cabe en radio 1 y alto 2.5, apoyada en y = 0
// tinte: un color para muebles; una lista de colores de rollo para piezas (con uno solo, los detalles salen en relieve del mismo color)
// Un color que empieza con ! marca lo que no se imprime (argolla, celular, tornillo): se quita cuando la pieza está en la cama
const lum = c => c.r * .3 + c.g * .59 + c.b * .11;
function tono(col, R) {
  const c = new G.Color(col), B = R[0]; if (R.length > 1) { let m = null, d = 9; for (const x of R.slice(1)) { const q = Math.hypot(x.r - c.r, x.g - c.g, x.b - c.b); if (q < d) { d = q; m = x; } } return m; }
  const osc = lum(c) < .12, b = lum(B); return B.clone().lerp(new G.Color(osc && b > .03 || !osc && b > .6 ? '#000000' : '#ffffff'), osc ? (b > .03 ? .62 : .14) : b > .6 ? .16 : .045);
}
function armar(fn, tinte = '#ffffff', crudo, cama) {
  const P = [], N = [], C = [], XT = [], R = Array.isArray(tinte) ? tinte.map(x => new G.Color(x)) : null; if (R) tinte = tinte[0];
  const put = (g, col, x = 0, y = 0, z = 0, r = [0, 0, 0], s = [1, 1, 1]) => {
    g = g.index ? g.toNonIndexed() : g; _m.compose(new G.Vector3(x, y, z), _q.setFromEuler(_e.set(...r)), new G.Vector3(...s)); g.applyMatrix4(_m);
    const ex = col[0] === '!'; if (ex) col = col.slice(1); const c = R && col !== T && !ex ? tono(col, R) : new G.Color(col === T ? tinte : col), p = g.attributes.position.array, n = g.attributes.normal.array; for (let i = 0; i < p.length; i += 3) { P.push(p[i], p[i+1], p[i+2]); N.push(n[i], n[i+1], n[i+2]); C.push(c.r, c.g, c.b); XT.push(ex); } g.dispose();
  };
  fn({
    b:(w,hh,d,x,y,z,col = T,r) => put(new G.BoxGeometry(w,hh,d), col, x,y,z, r),
    c:(a,b,hh,x,y,z,col = T,seg = 18,r) => put(new G.CylinderGeometry(a,b,hh,seg), col, x,y,z, r),
    s:(r,x,y,z,col = T,s,rot) => put(new G.SphereGeometry(r,18,12), col, x,y,z, rot, s),
    t:(r,tb,x,y,z,col = T,rot,arc = PI*2) => put(new G.TorusGeometry(r,tb,8,26,arc), col, x,y,z, rot),
    d:(r,x,y,z,col = T,det = 0,s,rot) => put(new G.IcosahedronGeometry(r,det), col, x,y,z, rot, s),
    e:(pts,dep,x,y,z,col = T,rot) => { const sh = new G.Shape(); pts.forEach(([a,b],i) => i ? sh.lineTo(a,b) : sh.moveTo(a,b)); const g = new G.ExtrudeGeometry(sh, { depth:dep, bevelEnabled:false }); g.translate(0,0,-dep/2); put(g, col, x,y,z, rot); },
    r:(w,hh,d,ra,x,y,z,col = T,rot) => { const a = w/2-ra, b = d/2-ra, sh = new G.Shape(); sh.absarc(a,b,ra,0,PI/2); sh.absarc(-a,b,ra,PI/2,PI); sh.absarc(-a,-b,ra,PI,PI*1.5); sh.absarc(a,-b,ra,PI*1.5,PI*2); const g = new G.ExtrudeGeometry(sh, { depth:hh, bevelEnabled:false, curveSegments:6 }); g.rotateX(-PI/2); g.translate(0,-hh/2,0); put(g, col, x,y,z, rot); },
    tubo:(pts,ra,col = T,seg = 40) => put(new G.TubeGeometry(new G.CatmullRomCurve3(pts.map(p => new G.Vector3(...p))), seg, ra, 7), col),
  });
  let k = 1, lo = 0, hi = 0; if (!crudo) { let r = 0; lo = 1e9; hi = -1e9; for (let i = 0; i < P.length; i += 3) { r = Math.max(r, Math.hypot(P[i], P[i+2])); lo = Math.min(lo, P[i+1]); hi = Math.max(hi, P[i+1]); } k = Math.min(1 / r, 2.5 / (hi - lo)); for (let i = 0; i < P.length; i += 3) { P[i] *= k; P[i+1] = (P[i+1] - lo) * k; P[i+2] *= k; } }
  if (cama) { const F = L => L.filter((_, i) => !XT[Math.floor(i / 3)]); for (const L of [P, N, C]) { const f = F(L); L.length = 0; for (const x of f) L.push(x); } }
  const g = new G.BufferGeometry(); g.setAttribute('position', new G.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new G.Float32BufferAttribute(N, 3)); g.setAttribute('color', new G.Float32BufferAttribute(C, 3)); g.userData.h = (hi - lo) * k; return g;
}
const ring = (n, f) => { for (let i = 0; i < n; i++) f(i * PI * 2 / n, i); };
const starPts = (n, a, b) => Array.from({ length:n * 2 }, (_, i) => { const q = PI / 2 + i * PI / n, r = i % 2 ? b : a; return [Math.cos(q) * r, Math.sin(q) * r]; });
const X90 = [PI/2,0,0], Z90 = [0,0,PI/2];
const M = {
  llavero:({e,t,s}) => { e(starPts(5,1,.55),.42,0,.9,0,T,[-.25,0,0]); t(.26,.08,0,2.02,-.28,'!#c9ccd8',[-.25,0,0]); s(.09,-.24,1.02,.2,K); s(.09,.24,1.02,.2,K); t(.18,.045,0,.86,.24,K,[-.25,0,PI],PI); },
  patito:({s,c,b}) => { s(.95,0,.72,0,T,[1,.76,1.2]); s(.6,0,1.62,.5,T); c(.02,.3,.42,0,1.55,1.15,'#ff7a2e',12,[PI/2,0,0]); s(.09,-.27,1.78,.98,K); s(.09,.27,1.78,.98,K); s(.5,-.85,.85,-.1,'#ffb91f',[.35,.6,1]); s(.5,.85,.85,-.1,'#ffb91f',[.35,.6,1]); c(.05,.4,.6,0,1.2,-1.1,T,12,[-.9,0,0]); },
  barco:({e,b,c}) => { e([[-1.2,.75],[1.35,.95],[1,0],[-.95,0]],1,0,0,0,T); e([[-1.2,.75],[1.35,.95],[1.3,.82],[-1.18,.62]],1.06,0,0,0,W); b(.9,.75,.75,-.2,1.1,0,W); b(1.1,.14,.9,-.2,1.53,0,T); b(.24,.3,.78,-.02,1.15,0,'#4ab8ff'); b(.24,.3,.78,-.4,1.15,0,'#4ab8ff'); c(.17,.2,.7,-.35,1.9,0,K); c(.21,.21,.16,-.35,2.2,0,T); },
  cactus:({c,s}) => { c(.78,.55,.75,0,.38,0,T); c(.86,.86,.18,0,.78,0,T); c(.7,.7,.05,0,.88,0,'#6b4436'); c(.42,.42,1.2,0,1.45,0,'#2fb36a'); s(.42,0,2.05,0,'#2fb36a'); c(.2,.2,.5,-.6,1.4,0,'#2fb36a',12,Z90); s(.2,-.82,1.4,0,'#2fb36a'); c(.2,.2,.5,-.82,1.65,0,'#2fb36a'); s(.2,-.82,1.9,0,'#2fb36a'); c(.18,.18,.4,.55,1.65,0,'#2fb36a',12,Z90); c(.18,.18,.4,.75,1.85,0,'#2fb36a'); s(.18,.75,2.05,0,'#2fb36a'); s(.2,0,2.5,0,'#ff5c9e',[1.2,.7,1.2]); },
  dado:({b,s}) => { b(1.5,1.5,1.5,0,.75,0,T); [[0,0]].forEach(() => s(.2,0,1.5,0,W,[1,.25,1])); [[-.4,-.4],[.4,.4],[-.4,.4],[.4,-.4]].forEach(([x,y]) => s(.16,x,.75+y,.75,W,[1,1,.25])); [[-.4,-.4],[0,0],[.4,.4]].forEach(([z,y]) => { s(.16,.75,.75+y,z,W,[.25,1,1]); s(.16,-.75,.75+y,z,W,[.25,1,1]); }); [-.45,.45].forEach(x => [-.45,.45].forEach(z => s(.17,x,1.5,z,W,[1,.25,1]))); },
  dragon:({s,c,b,t}) => { // articulado: segmentos que se imprimen ya unidos, acostados en la cama
    const n = 13, L = Array.from({ length:n }, (_, i) => { const u = i / (n - 1); const v = Math.pow(u, .82); return [.75 - v * 2.15, Math.sin(v * PI * 2 + .3) * (.8 - v * .35), .46 * (i < 1 ? .85 : 1) * (1 - Math.max(0, u - .4) * 1.05)]; });
    L.forEach(([x, z, q], i) => { const [a, d] = L[Math.max(0, i - 1)], [e, f] = L[Math.min(n - 1, i + 1)], g = Math.atan2(-(f - d), e - a); s(q, x, q * .8, z, T, [.8, .85, 1], [0, g, 0]); if (i) c(0, q * .42, q * .8, x, q * 1.8, z, '#ffd23e', 5); });
    const [hx, hz] = L[0]; s(.52, hx + .42, .45, hz + .1, T, [1.1, .85, .95]); b(.62, .32, .62, hx + .95, .32, hz + .12, T); [-1, 1].forEach(q => { s(.13, hx + .62, .78, hz + .1 + q * .27, W); s(.07, hx + .7, .83, hz + .1 + q * .28, K); c(0, .13, .6, hx + .08, 1, hz + .1 + q * .28, W, 8, [0, 0, .75]); s(.06, hx + 1.24, .47, hz + .12 + q * .16, K); });
    [[2, 1], [3, -1], [7, 1], [7, -1]].forEach(([i, q]) => { const [x, z, w] = L[i]; b(.3, .26, .5, x, .14, z + q * (w + .08), T); for (let k = -1; k < 2; k++) c(0, .07, .22, x + k * .1, .1, z + q * (w + .4), W, 6, [q * PI / 2, 0, 0]); }); },
  robot:({b,c,s,t}) => { b(1.5,1.3,1.1,0,1.45,0,T); b(1.15,.95,.95,0,2.65,0,W); b(.95,.6,.1,0,2.68,.5,K); s(.14,-.24,2.72,.55,'#4affd4'); s(.14,.24,2.72,.55,'#4affd4'); c(.05,.05,.4,0,3.3,0,K); s(.16,0,3.55,0,'#ff4f2e'); c(.22,.22,.24,0,2.15,0,K); [-1,1].forEach(q => { s(.32,q*.95,1.95,0,W); c(.17,.17,.9,q*1.05,1.45,0,T); s(.26,q*1.05,.95,.05,K); b(.45,.7,.5,q*.4,.5,0,W); b(.55,.28,.85,q*.4,.14,.12,K); }); b(.8,.5,.08,0,1.6,.57,W); c(.11,.11,.1,-.2,1.6,.62,'#ff4f2e',12,X90); c(.11,.11,.1,.2,1.6,.62,'#ffcf2e',12,X90); t(.12,.04,0,1.15,.57,K); },
  lampara:({c,s,b}) => { c(.65,.75,.18,0,.09,0,K); c(.07,.07,1.3,-.2,.75,0,W,10,[0,0,.3]); c(.07,.07,1.2,-.1,1.75,0,W,10,[0,0,-.75]); s(.13,-.4,1.35,0,T); c(.18,.62,.7,.5,1.95,0,T,20,[0,0,.45]); s(.28,.65,1.65,0,'!#fff2a8'); },
  heroe:({s,b,c}) => { s(.6,0,2,0,W); s(.5,0,2.02,.2,K,[1,.82,.9]); s(.42,.06,2.07,.29,'#ffd23e',[1,.75,.9]); b(.95,.95,.65,0,1.15,0,W); b(.75,.9,.35,0,1.25,-.45,T); b(.45,.28,.06,0,1.25,.35,T); [-1,1].forEach(q => { c(.19,.19,.8,q*.62,1.25,.1,W,12,[.4,0,q*.4]); s(.21,q*.78,.88,.25,T); c(.21,.21,.65,q*.25,.45,0,W,12); b(.36,.22,.55,q*.25,.11,.08,T); }); },
  clip:({b,c,t}) => { b(2,.3,1,0,.15,0); [-.62,0,.62].forEach(x => t(.26,.09,x,.52,0,T,[0,0,-.9],PI*1.55)); [-.62,0,.62].forEach(x => { t(.26,.09,x,.52,.28,T,[0,0,-.9],PI*1.55); t(.26,.09,x,.52,-.28,T,[0,0,-.9],PI*1.55); }); c(.07,.07,2.2,-.62,.5,0,'!'+K,8,X90); c(.07,.07,2.2,.62,.5,0,'!#2467e8',8,X90); },
  celular:({b,r,e}) => { r(1.5,.2,1.5,.2,0,.1,0); b(1.3,1.7,.16,0,.95,-.3,T,[-.33,0,0]); b(1.3,.34,.16,0,.3,.52); e([[-.5,0],[.5,0],[0,.9]],.3,0,.2,-.55,T,[0,PI/2,0]); b(1,2,.12,0,1.3,.02,'!'+K,[-.33,0,0]); b(.9,1.8,.02,0,1.31,.09,'!#58c4f0',[-.33,0,0]); b(.5,.5,.02,0,1.5,.055,'!'+W,[-.33,0,0]); },
  calavera:({s,c,b,t,d}) => { s(1,0,1.35,0,T,[1,.95,.95]); b(1.05,.7,.95,0,.5,.18); [-.36,.36].forEach(x => { s(.27,x,1.2,.78,K,[1,1.1,.5]); ring(7,a => s(.09,x+Math.cos(a)*.34,1.2+Math.sin(a)*.36,.84,'#ef2b83')); s(.09,x,1.2,.92,'#ffd23e'); }); s(.1,0,.88,.92,K,[.8,1.3,.6]); for (let i = -2; i < 3; i++) b(.03,.3,.05,i*.18,.42,.66,K); b(.9,.03,.05,0,.42,.665,K); ring(6,a => s(.12,Math.cos(a)*.2,1.92+Math.sin(a)*.14,.62-Math.sin(a)*.1,'#ff7a1c')); s(.1,0,1.93,.68,'#ffd23e'); },
  coche:({b,r,c,t}) => { r(1.5,.25,1,.2,0,.12,0); c(.16,.16,.9,0,.6,-.1); b(1.5,.95,.15,0,1.4,0,T,[-.2,0,0]); [-1,1].forEach(q => b(.16,.7,.4,q*.78,1.4,.12,T,[-.2,0,0])); b(1.25,.7,.1,0,1.42,.13,'!'+K,[-.2,0,0]); c(.6,.7,.12,0,.02,0,K,24); },
  gancho:({b,t,c}) => { b(.9,2.2,.3,0,1.1,0); t(.62,.2,0,.62,.75,T,[0,PI/2,0],PI*1.1); t(.62,.2,.0,.62,.75,T,[PI,PI/2,0],PI); c(.13,.13,.34,0,1.85,0,K,14,X90); c(.13,.13,.34,0,1.3,0,K,14,X90); },
  tapa:({r,b}) => { r(1.2,.18,2,.2,0,.1,0); b(.5,.14,.2,0,.12,-1.05); [-.1,.05,.2].forEach(z => b(.6,.05,.06,0,.21,z+.5,K)); [-1,1].forEach(q => b(.12,.2,.3,q*.55,.02,.2)); },
  engrane:({c,b}) => { c(.75,.75,.45,0,.23,0,T,28); ring(14,a => b(.26,.45,.2,Math.cos(a)*.86,.23,Math.sin(a)*.86,T,[0,-a,0])); c(.36,.36,.75,0,.4,0,T,20); c(.17,.17,.78,0,.4,0,K,6); },
  manguera:({t,b,c}) => { t(.7,.17,0,.9,0,T,[0,0,-.3],PI*1.9); t(.7,.17,0,.9,.25,T,[0,0,-.3],PI*1.9); b(.6,.24,.75,1,.72,.12); b(.6,.24,.75,1,1.05,.12); c(.09,.09,.7,1.05,.9,.12,'!#c9ccd8',10); },
  funda:({e,b}) => { e([[-1,0],[1,0],[1,.7],[-1,.08]],.9,0,0,0,T); for (let i = 0; i < 5; i++) b(.06,.06,.92,-.6+i*.35,.2+i*.115,0,W); },
  perilla:({c,b,r}) => { c(.85,.95,.35,0,.18,0,T,30); c(.6,.62,.6,0,.6,0,T,24); b(.22,.66,1.3,0,.66,0,T); b(.08,.03,.5,0,1,.35,W); },
};
Object.assign(M, {
  logo:({c,t,e}) => { c(1,1,.3,0,1,0,T,36,X90); c(.8,.8,.34,0,1,0,W,36,X90); e(starPts(5,.6,.27),.12,0,1,.2,T); t(.24,.07,0,2.14,0,'!#c9ccd8'); },
  placa:({c,b,s,t}) => { b(1.2,.62,.24,0,.75,0,T); [-.68,.68].forEach(x => [.5,1].forEach(y => c(.36,.36,.24,x,y,0,T,24,X90))); b(.8,.09,.05,0,.86,.13,W); b(.56,.09,.05,0,.64,.13,W); t(.2,.06,0,1.24,0,'!#c9ccd8'); },
  qr:({r,b}) => { r(1.5,.2,.9,.1,0,.1,0); b(1.5,1.7,.14,0,1.02,-.1,T,[-.2,0,0]); b(1.24,1.24,.03,0,1.1,-.01,W,[-.2,0,0]); const q = ['1101011','1000101','1011101','0010010','1101101','1000011','1110101']; q.forEach((f,i) => [...f].forEach((x,j) => x === '1' && b(.15,.15,.02,(j-3)*.16,1.1+(3-i)*.157,.02+(i-3)*.033,K,[-.2,0,0]))); },
  trofeo:({c,s,b,t,e}) => { b(1,.35,1,0,.18,0,K); b(.7,.12,.04,0,.2,.51,'#ffd23e'); c(.13,.3,.5,0,.6,0,T,18); c(.62,.2,.95,0,1.3,0,T,28); c(.66,.62,.1,0,1.8,0,T,28); [-1,1].forEach(q => t(.27,.07,q*.66,1.42,0,T,[0,0,q > 0 ? -PI/2 : PI/2],PI)); e(starPts(5,.28,.13),.1,0,1.36,.54,W); },
  puerta:({b,t,s}) => { b(.95,1.45,.16,0,.72,0,T); t(.38,.1,0,1.75,0,T,[0,0,-.9],PI*1.7); b(.62,.1,.05,0,1.05,.09,W); b(.62,.1,.05,0,.8,.09,W); s(.17,0,.38,.09,'#ffd23e',[1,1,.3]); },
});
M.escuela = M.llavero;
// Cómo queda cada pieza en la cama. Unas están dibujadas de pie y otras planas; las que no salen aquí se imprimen siempre de pie
const LEVANTADA = [PI/2,0,0], POSE = { acostada:{ llavero:[.25-PI/2,0,0], escuela:[.25-PI/2,0,0], logo:[-PI/2,0,0], placa:[-PI/2,0,0], manguera:[-PI/2,0,0], puerta:[-PI/2,0,0], qr:[.2-PI/2,0,0], celular:Z90, coche:Z90, gancho:Z90 }, parada:{ clip:LEVANTADA, tapa:LEVANTADA, engrane:LEVANTADA, funda:Z90, perilla:LEVANTADA } }, puestas = {};
const poner = (id, col, pos, base) => { const r = POSE[pos === 'parada' ? 'parada' : 'acostada'][id]; if (!r) return base; const k = id + col + pos; if (puestas[k]) return puestas[k]; const g = base.clone(); g.applyMatrix4(_m.makeRotationFromEuler(_e.set(...r))); g.computeBoundingBox(); const b = g.boundingBox; g.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2); g.userData = { h:b.max.y - b.min.y, r:Math.max(b.max.x - b.min.x, b.max.z - b.min.z) / 2 }; g.boundingBox = g.boundingSphere = null; return puestas[k] = g; };
const cache = {}; // Hacia dónde crecieron las capas, para dibujar bien las líneas de una pieza que ya está de pie
const eje = (id, pos = 'acostada') => { const r = POSE[pos][id], v = new G.Vector3(0, 1, 0); return r ? v.applyQuaternion(_q.setFromEuler(_e.set(...r)).invert()) : v; };
self.PIEZAS3D = { poner, eje, armar, T, W, K, ring, get:(id, cols = ['#ef2b83'], cama) => cache[id + cols + !!cama] ||= armar(M[id], cols, false, cama) };
}
