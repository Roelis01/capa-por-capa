// Dibuja la impresión en 3D. Lee el estado de Run y nunca lo cambia.
{
const G = THREE, D = self.DATA, TAU = Math.PI * 2, F = D.field;
const THEMES = [
  { sky:'#f6bd7c', env:'#efae69', bed:'#14998f', line:'#2fb8ac', tints:['#ff4f3a','#ffcf2e','#4a7dff','#ff7fb5','#a06bff'] },
  { sky:'#c3c8d6', env:'#b9bfce', bed:'#3f4fc4', line:'#5a6ae0', tints:['#ff6a2e','#ffd23e','#2fd6a4','#ff5c8f','#6fd0ff'] },
  { sky:'#8fdc84', env:'#62c463', bed:'#475069', line:'#5b6580', tints:['#ff4f3a','#ffcf2e','#38b6ff','#ff8a3d','#ff7fb5'] },
  { sky:'#ffb27a', env:'#f0875f', bed:'#6d3a74', line:'#874c8e', tints:['#ff6a4d','#ffd23e','#35d0c0','#ff8fc0','#7f9bff'] },
  { sky:'#1a1748', env:'#1a1748', bed:'#5b5791', line:'#6f6aa8', tints:['#ff5a4a','#ffcf2e','#3fd9ff','#ff86c8','#7dff9e'] },
  { sky:'#3a0f52', env:'#3a0f52', bed:'#241046', line:'#4b2480', tints:['#ff5fa8','#ffcf2e','#4fd8ff','#b58bff','#7dffc0'] },
];
const DECAL = 220, BITS = 420, CAP = 70;
let R, scene, cam, el, over, o, W = 0, H = 0, dpr = 1, themeN = -1, ground, bed, groups = {}, decals, beams, bits, props = {}, dying = [], rings = [], lines = [], texts = [], parts = [], run = null, home = { i:36, fill:0 }, mode = 'home', mix = 0, shake = 0, calm = false, clock = 0, punch = 0, roll, camRun = {}, slow = 0, nums = true, hitN = 0, nozY = .5, boxN = 0, boxT = 9, boxP = 0;
const VB = new G.Vector3(), EJE = new G.Vector3(0, 0, 1), V = new G.Vector3(), M4 = new G.Matrix4(), Q = new G.Quaternion(), E3 = new G.Euler(), S3 = new G.Vector3(), C1 = new G.Color();

const VERT = `attribute vec3 col; attribute float tint; attribute vec4 aS; attribute vec3 aT; uniform float uH; varying vec3 vN,vC,vW; varying vec4 vS; varying float vY;
void main(){ vec4 p = instanceMatrix * vec4(position,1.); vec4 w = modelMatrix * p; vW = w.xyz; vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal); vC = mix(col, col * aT, tint); vS = aS; vY = position.y / uH; gl_Position = projectionMatrix * viewMatrix * w; }`;
const SOLID = `varying vec3 vN,vC,vW; varying vec4 vS; varying float vY;
void main(){ if (vY > vS.x) discard; vec3 N = normalize(vN), Vd = normalize(cameraPosition - vW), L = normalize(vec3(.5,.85,.35)); vec3 b = vC;
 if (vS.z > .5) { float s = .5 + .5 * dot(N, normalize(vec3(-.3,.6,.7))); b = mix(vec3(.75,.3,.02), vec3(1.,.72,.12), s); }
 vec3 c; if (!gl_FrontFacing) { float g = step(.5, fract((vW.x + vW.z) * 5.)); c = b * mix(.62, .9, g); }
 else { float d = dot(N, L) * .5 + .5; c = b * mix(vec3(.42,.36,.62), vec3(1.12,1.08,1.), smoothstep(.12, .95, d)); c *= .955 + .045 * sin(vW.y * 95.); float sp = pow(max(dot(N, normalize(L + Vd)), 0.), 48.); c += sp * (vS.z > .5 ? .9 : .38); c += pow(1. - max(dot(N, Vd), 0.), 3.) * .16; }
 if (vS.x < .999) { float h = exp(-(vS.x - vY) * 16.); c = mix(c, vec3(1.,.42,.06) * 1.25, h * .85); }
 c = mix(c, vec3(1.), vS.y * .55); gl_FragColor = vec4(c, 1.);
 #include <colorspace_fragment>
}`;
const GHOST = `uniform float uT; varying vec3 vN,vC,vW; varying vec4 vS; varying float vY;
void main(){ if (vY < vS.x || !gl_FrontFacing) discard; vec3 N = normalize(vN), Vd = normalize(cameraPosition - vW); float f = pow(1. - max(dot(N, Vd), 0.), 1.6); float l = step(.72, fract(vY * 14. - uT * .35));
 float sh = .62 + .38 * smoothstep(-.2, .8, dot(N, normalize(vec3(.5,.85,.35)))); vec3 c = vS.z > .5 ? vec3(1.,.72,.12) * sh : mix(vec3(.62,.86,1.), vec3(1.), f + l * .3) * sh; float a = (.3 + f * .6 + l * .22) * vS.w; gl_FragColor = vec4(mix(c, vec3(1.), vS.y), min(1., a + vS.y * .4));
 #include <colorspace_fragment>
}`;
const solidMat = h => new G.ShaderMaterial({ vertexShader:VERT, fragmentShader:SOLID, uniforms:{ uH:{ value:h } }, side:G.DoubleSide });
const ghostMat = h => new G.ShaderMaterial({ vertexShader:VERT, fragmentShader:GHOST, uniforms:{ uH:{ value:h }, uT:{ value:0 } }, transparent:true, depthWrite:false });
const attr = (g, n, s, cap) => { const a = new G.InstancedBufferAttribute(new Float32Array(cap * s), s); a.setUsage(G.DynamicDrawUsage); g.setAttribute(n, a); return a; };

class Batch { // muchas copias de un modelo en una sola orden de dibujo
  constructor(geo, cap, ghost) { this.cap = cap; const g = geo.clone(); g.boundingSphere = new G.Sphere(V.clone(), 1e4); this.aS = attr(g, 'aS', 4, cap); this.aT = attr(g, 'aT', 3, cap); this.h = geo.userData.h; this.mesh = new G.InstancedMesh(g, solidMat(this.h), cap); this.all = [this.mesh]; if (ghost) { this.gh = new G.InstancedMesh(g, ghostMat(this.h), cap); this.gh.instanceMatrix = this.mesh.instanceMatrix; this.gh.renderOrder = 5; this.all.push(this.gh); } for (const m of this.all) { m.frustumCulled = false; scene.add(m); } this.n = 0; }
  add(x, y, z, s, ry = 0, tint = '#fff', st = [1,0,0,1], rx = 0, rz = 0, sy = s) { const i = this.n; if (i >= this.cap) return; this.n++; M4.compose(V.set(x, y, z), Q.setFromEuler(E3.set(rx, ry, rz)), S3.set(s, sy, s)); this.mesh.setMatrixAt(i, M4); this.aS.setXYZW(i, ...st); C1.set(tint); this.aT.setXYZ(i, C1.r, C1.g, C1.b); }
  flush() { for (const m of this.all) { m.count = this.n; m.visible = this.n > 0; } if (this.n) { this.mesh.instanceMatrix.needsUpdate = this.aS.needsUpdate = this.aT.needsUpdate = true; if (this.gh) this.gh.material.uniforms.uT.value = clock; } this.n = 0; }
}
class Flat { // círculos, anillos y sombras pegados a la cama
  constructor(cap) { this.cap = cap; const g = new G.PlaneGeometry(2, 2); g.rotateX(-Math.PI / 2); this.aS = attr(g, 'aS', 4, cap); this.aT = attr(g, 'aT', 3, cap);
    this.mesh = new G.InstancedMesh(g, new G.ShaderMaterial({ transparent:true, depthWrite:false, depthTest:false, vertexShader:`attribute vec4 aS; attribute vec3 aT; varying vec2 u; varying vec4 s; varying vec3 t; void main(){ u = position.xz; s = aS; t = aT; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position,1.); }`,
      fragmentShader:`varying vec2 u; varying vec4 s; varying vec3 t; void main(){ float r = length(u), a; if (s.x < .5) a = smoothstep(1., .35, r); else if (s.x < 1.5) { float w = s.z; a = smoothstep(1., .97, r) * smoothstep(1. - w - .03, 1. - w, r); a += smoothstep(1., .99, r) * s.w; } else a = smoothstep(1., .8, r) * (.75 + .25 * sin(r * 14. - s.z * 6.)); if (a <= .003) discard; gl_FragColor = vec4(t, a * s.y);
      #include <colorspace_fragment>
      }` }), cap); this.mesh.frustumCulled = false; this.mesh.renderOrder = 1; scene.add(this.mesh); this.n = 0; }
  add(x, z, r, kind, alpha, tint = '#fff', w = .05, fill = 0) { const i = this.n; if (i >= this.cap) return; this.n++; M4.makeScale(r, 1, r); M4.setPosition(x, .03, z); this.mesh.setMatrixAt(i, M4); this.aS.setXYZW(i, kind, alpha, w, fill); C1.set(tint); this.aT.setXYZ(i, C1.r, C1.g, C1.b); }
  flush() { this.mesh.count = this.n; this.mesh.instanceMatrix.needsUpdate = this.aS.needsUpdate = this.aT.needsUpdate = true; this.n = 0; }
}

// ---- modelos propios del escenario ----

const EX = {
  nozzle:({c,b}) => { c(.09,.32,.42,0,.21,0,'#f0b03a',18,[Math.PI,0,0]); c(.32,.32,.14,0,.48,0,'#d9962a',6); b(.95,.42,.75,0,.76,0,'T'); b(.98,.1,.3,0,.76,.26,'#2b2440'); for (let i = 0; i < 4; i++) c(.42,.42,.08,0,1.12+i*.16,0,'#e6e8f2',18); c(.2,.2,.7,0,1.3,0,'#8b90a5',12); },
  drone:({b,c,s}) => { s(.45,0,.35,0,'T',[1,.6,1]); s(.17,0,.32,.36,'#2b2440'); [-1,1].forEach(x => [-1,1].forEach(z => { b(.5,.07,.1,x*.42,.42,z*.42,'#2b2440',[0,x*z*-.78,0]); c(.32,.32,.03,x*.65,.52,z*.65,'#fff8ec',14); })); c(.05,.13,.2,0,.05,0,'#f0b03a',10,[Math.PI,0,0]); },
  knot:({t,s}) => { [[0,0,0],[1.57,.4,0],[.8,1.2,0],[.4,-.9,.6],[-.7,.5,1],[1.2,-.4,.3]].forEach((r,i) => t(.5-(i%3)*.07,.075,(i%2-.5)*.16,.52+(i%3)*.07,((i>>1)%2-.5)*.16,['#ff9f5a','#ffc08a','#f27d3a'][i%3],r)); [[.55,.12,.3],[-.5,.1,.4],[.2,.08,-.6]].forEach(([x,y,z],i) => t(.26,.07,x,y,z,'#ffb57a',[1.57,0,i],4)); },
  support:({b}) => { [-1,1].forEach(x => { [-.75,-.25,.25,.75].forEach(z => { b(.07,1.5,.07,x*.85,.75,z,'#fff2a8'); b(.07,1.5,.07,z,.75,x*.85,'#fff2a8'); }); [.35,.95,1.45].forEach(y => { b(.06,.06,1.7,x*.85,y,0,'#ffd23e'); b(1.7,.06,.06,0,y,x*.85,'#ffd23e'); }); }); },
  spool:({c}) => { [-1,1].forEach(q => { c(1,1,.1,0,1,q*.42,'#2b2440',28,[Math.PI/2,0,0]); c(.3,.3,.14,0,1,q*.42,'#fff8ec',18,[Math.PI/2,0,0]); }); },
  wound:({c}) => { c(1,1,.74,0,1,0,'T',28,[Math.PI/2,0,0]); },
  box:({b}) => { b(1.7,.08,1.3,0,.04,0,'#b98246'); [-1,1].forEach(q => { b(1.7,.9,.08,0,.45,q*.63,'#d9a566'); b(.08,.9,1.3,q*.83,.45,0,'#c8935a'); b(1.7,.06,.45,0,.93,q*.85,'#e8b87a',[q*-.5,0,0]); b(.45,.06,1.3,q*1.03,.93,0,'#e8b87a',[0,0,q*.5]); }); b(.5,.3,.02,0,.45,.68,'#fff8ec'); },
  packed:({b}) => { b(1.7,.95,1.3,0,.48,0,'#d9a566'); b(1.72,.04,.24,0,.95,0,'#fff2a8'); b(.24,.4,1.32,0,.76,0,'#fff2a8'); b(.5,.3,.02,.45,.35,.66,'#fff8ec'); },
};
// ---- pisos dibujados ----
const rnd = s => () => (s = Math.imul(s ^ s >>> 15, 48271) + 11 | 0, (s >>> 0) / 4294967296);
function paint(n) {
  const T = THEMES[n], c = document.createElement('canvas'); c.width = 960; c.height = 1792; const x = c.getContext('2d'), r = rnd(n * 97 + 13), w = 960, h = 1792;
  const rect = (a,b,cw,ch,f) => { x.fillStyle = f; x.fillRect(a,b,cw,ch); }, dot = (a,b,q,f) => { x.fillStyle = f; x.beginPath(); x.arc(a,b,q,0,7); x.fill(); };
  rect(0,0,w,h,T.env); const U = 64, bw = (F.x + .62) * 2 * U, bx = (w - bw) / 2, bh = (F.z1 - F.z0 + 1.25) * U, by = (h - bh) / 2;
  if (n === 0) { for (let i = 0; i < 12; i++) { rect(i*86,0,84,h,['#f2b26d','#edaa63','#f5b976'][i%3]); x.strokeStyle = 'rgba(160,90,30,.22)'; x.lineWidth = 2; for (let k = 0; k < 4; k++) { const a = i*86+12+k*18; x.beginPath(); x.moveTo(a,0); for (let y = 0; y <= h; y += 64) x.lineTo(a+Math.sin(y*.011+i*2+k)*6,y); x.stroke(); } rect(i*86+83,0,3,h,'rgba(120,60,20,.35)'); } }
  if (n === 1) { for (let i = 0; i < 420; i++) dot(r()*w,r()*h,2+r()*16,`rgba(255,255,255,${r()*.13})`); for (let i = -2; i < 30; i++) { x.fillStyle = i%2 ? '#2b2440' : '#ffd23e'; x.beginPath(); x.moveTo(i*52,by-118); x.lineTo(i*52+52,by-118); x.lineTo(i*52+22,by-72); x.lineTo(i*52-30,by-72); x.fill(); } }
  if (n === 2) { for (let i = 0; i < 900; i++) { const a = r()*w,b = r()*h; dot(a,b,3+r()*8,r()<.5 ? '#74d271' : '#57b75a'); } for (let i = 0; i < 130; i++) { const a = r()*w,b = r()*h; [0,1,2,3].forEach(k => dot(a+Math.cos(k*1.57)*5,b+Math.sin(k*1.57)*5,4,i%2 ? '#fff' : '#ffd23e')); dot(a,b,3,'#ff8a3d'); } }
  if (n === 3) { for (let a = 0; a < 10; a++) for (let b = 0; b < 19; b++) { x.fillStyle = ['#f79b73','#e97b55','#ffae80','#d96a4e'][Math.floor(r()*4)]; x.fillRect(a*100+8,b*96+8,84,80); x.fillStyle = 'rgba(90,30,60,.22)'; x.fillRect(a*100+20,b*96+20,30+r()*30,26+r()*26); } }
  if (n >= 4) { const g = x.createLinearGradient(0,0,w,h); g.addColorStop(0,n === 4 ? '#140f3a' : '#2a0b4d'); g.addColorStop(.5,n === 4 ? '#262063' : '#6b1a6e'); g.addColorStop(1,n === 4 ? '#17133f' : '#1b0a45'); x.fillStyle = g; x.fillRect(0,0,w,h); for (let i = 0; i < 700; i++) dot(r()*w,r()*h,.8+r()*2.4,`rgba(255,${230+r()*25},${220+r()*35},${.3+r()*.7})`); if (n === 5) for (let i = 0; i < 44; i++) { const a = r()*w,b = r()*h,q = 60+r()*120,k = x.createRadialGradient(a,b,0,a,b,q); k.addColorStop(0,i%2 ? 'rgba(255,90,170,.28)' : 'rgba(90,150,255,.25)'); k.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle = k; x.fillRect(a-q,b-q,q*2,q*2); } }
  // sombra y cama
   x.fillStyle = 'rgba(30,10,50,.28)'; x.beginPath(); x.roundRect(bx+6,by+18,bw,bh,46); x.fill(); x.fillStyle = 'rgba(255,255,255,.92)'; x.beginPath(); x.roundRect(bx-7,by-7,bw+14,bh+14,50); x.fill(); x.save(); x.beginPath(); x.roundRect(bx,by,bw,bh,44); x.fillStyle = T.bed; x.fill(); x.clip();
  x.strokeStyle = T.line; if (n !== 2 && n !== 4 && n !== 5) { for (let i = 0; i <= 16; i++) { x.lineWidth = i%4 ? 1.5 : 4; x.beginPath(); x.moveTo(bx+i*bw/16,by); x.lineTo(bx+i*bw/16,by+bh); x.stroke(); } for (let i = 0; i <= 26; i++) { x.lineWidth = i%4 ? 1.5 : 4; x.beginPath(); x.moveTo(bx,by+i*bw/16); x.lineTo(bx+bw,by+i*bw/16); x.stroke(); } }
  if (n === 2) { for (let i = 1; i < 5; i++) for (let k = 0; k < 11; k++) rect(bx+k*62+14,by+i*bh/5-4,34,8,'rgba(255,255,255,.55)'); for (let k = 0; k < 9; k++) rect(bx+24+k*68,by+bh-58,40,44,'rgba(255,255,255,.35)'); }
  if (n === 4) { for (let i = 0; i < 46; i++) { const a = bx+r()*bw,b = by+r()*bh,q = 8+r()*38; dot(a,b,q,'rgba(40,34,90,.28)'); dot(a+q*.12,b+q*.16,q*.82,'rgba(150,145,205,.22)'); } }
  if (n === 5) { x.lineWidth = 3; for (let i = 1; i < 9; i++) { x.beginPath(); x.arc(bx+bw/2,by+bh/2,i*52,0,7); x.stroke(); } for (let i = 0; i < 140; i++) dot(bx+r()*bw,by+r()*bh,1+r()*2,'rgba(255,255,255,.7)'); }
  x.restore(); const t = new G.CanvasTexture(c); t.colorSpace = G.SRGBColorSpace; t.anisotropy = 4; return t;
}
const floors = [];
function theme(n) { if (themeN === n) return; themeN = n; const t = floors[n] ||= paint(n); ground.material.map = t; ground.material.needsUpdate = true; scene.background = new G.Color(THEMES[n].sky); document.documentElement.style.setProperty('--sky', THEMES[n].sky); }

function group(i) { if (!groups[i]) { const id = i < 36 ? D.pieces[i].id : D.scales[i - 36].boss[0]; groups[i] = new Batch(MODELS.get(id), i < 36 ? CAP : 3, true); } return groups[i]; }
const shades = {}; let mat = '#ff4f3a'; // el plástico impreso lleva el color del carrete
const tintOf = p => { if (run) { const l = shades[mat] ||= [0, .07, -.06].map(v => '#' + new G.Color(mat).offsetHSL(v * .12, 0, v).getHexString()); return l[(p.id || 0) % 3]; } const t = THEMES[Math.floor(p.i < 36 ? p.i / 6 : p.i - 36)].tints; return t[(p.id || 0) % t.length]; };
const ease = x => 1 - (1 - x) ** 3, back = x => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2;

function fit() {
  const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; if (w !== W || h !== H || R.getPixelRatio() !== dpr) { W = w; H = h; R.setPixelRatio(dpr); R.setSize(w, h, false); const q = Math.min(2, devicePixelRatio || 1); over.width = w * q; over.height = h * q; o.setTransform(q, 0, 0, q, 0, 0); cam.aspect = w / h; cam.updateProjectionMatrix();
    // acerca la cámara todo lo posible sin cortar la cama
    const dir = new G.Vector3(0, 1, .46).normalize(), top = 1 - 2 * 96 / h, bot = -1 + 2 * 78 / h; let best = 40, off = 0; for (let d = 10; d < 46; d += .4) { let ok = false; for (let z = -4; z <= 4 && !ok; z += .25) { cam.position.copy(dir).multiplyScalar(d); cam.position.z += z; cam.lookAt(0, 0, z); cam.updateMatrixWorld(); const a = V.set(F.x + .82, 0, F.z1 + .5).project(cam).clone(), b = V.set(F.x + .82, .8, F.z0 - .3).project(cam).clone(); if (a.x < 1 && b.x < 1 && a.y > bot && b.y < top) { ok = true; best = d; off = z; } } if (ok) break; }
    camRun = { p:dir.multiplyScalar(best).add(new G.Vector3(0, 0, off)), l:new G.Vector3(0, 0, off) }; }
}
const hexes = {}; const css = h => hexes[h] ||= '#' + new G.Color(h).getHexString();
function spray(x, y, z, n, cols, pow = 1) { if (calm) n = Math.ceil(n / 4); for (let i = 0; i < n && parts.length < BITS; i++) { const a = Math.random() * TAU, v = (1 + Math.random() * 3.2) * pow; parts.push({ x, y, z, vx:Math.cos(a) * v, vz:Math.sin(a) * v, vy:2.5 + Math.random() * 5 * pow, s:.05 + Math.random() * .09, r:Math.random() * 6, w:Math.random() * 14 - 7, t:.6 + Math.random() * .5, c:cols[i % cols.length] }); } }
function text(s, x, y, z, o2 = {}) { const same = o2.p && texts.find(t => t.p === o2.p); if (same) { same.s = s; same.t = Math.min(same.t, same.life * .3); return; } if (texts.length > 46) texts.splice(0, 1); texts.push({ s, x, y, z, t:0, life:o2.life || .7, size:o2.size || 15, col:o2.col || '#fff', dx:(Math.random() - .5) * 26, hit:o2.hit, p:o2.p }); }

self.View = {
  init(canvas, overlay, reduce) {
    el = canvas; over = overlay; o = over.getContext('2d'); calm = reduce; R = new G.WebGLRenderer({ canvas, antialias:true, powerPreference:'high-performance' }); dpr = Math.min(2, self.devicePixelRatio || 1); try { const q = +localStorage.getItem('imprimetodo.nitidez'); if (q >= .7 && q < dpr) dpr = q; } catch {}
    scene = new G.Scene(); cam = new G.PerspectiveCamera(38, 1, .5, 90);
    ground = new G.Mesh(new G.PlaneGeometry(15, 28), new G.MeshBasicMaterial({ color:'#fff' })); ground.rotation.x = -Math.PI / 2; ground.position.z = (F.z0 + F.z1) / 2; ground.scale.set(1, 1, 1); ground.renderOrder = -2; scene.add(ground);
    decals = new Flat(DECAL); const bg = new G.BoxGeometry(1, 1, 1).toNonIndexed(), n = bg.attributes.position.count; bg.setAttribute('col', new G.Float32BufferAttribute(new Float32Array(n * 3).fill(1), 3)); bg.setAttribute('tint', new G.Float32BufferAttribute(new Float32Array(n).fill(1), 1)); bg.userData.h = 1; bits = new Batch(bg, BITS);
    const lg = new G.BoxGeometry(1, 1, 1); lg.translate(0, 0, .5); beams = new G.InstancedMesh(lg, new G.MeshBasicMaterial({ color:'#fff', transparent:true, opacity:.97 }), 130); beams.frustumCulled = false; beams.count = 0; beams.renderOrder = 8; scene.add(beams);
    for (const k in EX) props[k] = new Batch(MODELS.make(EX[k]), k === 'drone' || k === 'support' ? 24 : 8); theme(0); fit();
  },
  theme, tints:n => THEMES[n].tints, sky:n => THEMES[n].sky, bed:n => THEMES[n].bed, set nums(v) { nums = v; }, get dpr() { return dpr; }, slower() { if (dpr > .75) { dpr = Math.max(.75, dpr * .8); try { localStorage.setItem('imprimetodo.nitidez', dpr); } catch {} return true; } },
  libera() { try { R.dispose(); R.forceContextLoss(); } catch {} },
  start(r, col) { run = r; mat = col || '#ff4f3a'; nozY = .5; boxN = 0; boxT = 9; boxP = 0; mode = 'run'; mix = Math.min(mix, .0); dying = []; rings = []; lines = []; texts = []; parts = []; theme(r.scale); },
  stop() { run = null; mode = 'home'; mix = 1; }, home(i, fill) { home = { i, fill }; if (!run) theme(i - 36); },
  ground(px, py, lift = 0) { fit(); const x = px / W * 2 - 1, y = -(py - lift) / H * 2 + 1; V.set(x, y, .5).unproject(cam).sub(cam.position); const t = -cam.position.y / V.y; return [Math.max(-F.x - .2, Math.min(F.x + .2, cam.position.x + V.x * t)), Math.max(F.z0 - .2, Math.min(F.z1 + .4, cam.position.z + V.z * t))]; },
  screen(x, y, z) { V.set(x, y, z).project(cam); return [(V.x + 1) / 2 * W, (1 - V.y) / 2 * H]; },
  events(list, fmt) {
    for (const e of list) { const p = e.p;
      if (e.type === 'pulse') { punch = 1; rings.push({ x:run.x, z:run.z, r0:e.r * .75, r1:e.r, t:0, life:e.big ? .3 : .16, c:e.big ? '#ffcf5a' : '#ffffff', a:e.big ? .95 : .4, w:e.big ? .16 : .06 }); if (e.big) shake = Math.max(shake, .14); }
      else if (e.type === 'hit') { if (e.src === 'main' || e.crit) spray(p.x, .25 + (1 - p.hp / p.max) * p.r * 1.6, p.z, e.crit ? 5 : 1, ['#ffb03e', tintOf(p)], .45); if (nums && p.hp > p.max * 1e-6 && (hitN = texts.filter(t => t.hit).length) < 9 && (e.crit ? Math.random() < 1 - hitN / 10 : e.src === 'main' && hitN < 5)) text(Math.floor((1 - p.hp / p.max) * 100) + '%', p.x, p.r * 2 + .3, p.z, e.crit ? { p, hit:1, size:20, col:'#ffe14d' } : { p, hit:1, size:14 }); }
      else if (e.type === 'done') { const big = p.boss ? 90 : p.gold ? 22 : 8 + p.k * 2; spray(p.x, p.r, p.z, big, p.gold ? ['#ffcf2e', '#fff2a8', '#ff9a2e'] : [tintOf(p), '#fff8ec', tintOf(p)], p.boss ? 2 : 1); rings.push({ x:p.x, z:p.z, r0:p.r * .5, r1:p.r * (p.boss ? 4 : 2.3), t:0, life:p.boss ? .7 : .32, c:p.gold ? '#ffd23e' : '#ffffff', a:.9, w:.12 }); if (dying.length < 90) dying.push({ p, t:0, life:p.boss ? 1.9 : .72, sp:(Math.random() < .5 ? -1 : 1) * 7 }); if (p.k >= 2 || p.gold || p.boss || run.done % 4 === 0) text('+' + fmt(e.gain), p.x, p.r * 2.4, p.z, { size:p.boss ? 34 : p.gold ? 24 : 16 + p.k, col:p.gold ? '#ffe14d' : '#fff', life:p.boss ? 1.6 : .8 }); shake = Math.max(shake, p.boss ? .8 : p.gold ? .16 : .035 + p.k * .012); if (p.boss) slow = .9; }
      else if (e.type === 'boom') { rings.push({ x:e.x, z:e.z, r0:.2, r1:e.r, t:0, life:.26, c:'#ff7a2e', a:.85, w:.4 }); spray(e.x, .4, e.z, 4, ['#ff7a2e', '#ffcf2e'], .9); }
      else if (e.type === 'zap') { for (const q of e.to) lines.push({ a:[e.x, .7, e.z], b:[q[0], .7, q[1]], t:.15, c:mat, w:.07 }); }
      else if (e.type === 'shot') lines.push({ a:[e.x, 1.5, e.z], b:[e.p.x, .5, e.p.z], t:.09, c:mat, w:.06 });
      else if (e.type === 'clank' || e.type === 'crack') spray(p.x, p.r * 1.4, p.z, 9, ['#ffd23e', '#2b2440'], .8);
      else if (e.type === 'knot') { shake = .4; spray(e.k.x, .6, e.k.z, 20, ['#ff9f5a', '#ffc08a'], 1.1); text('−15 g', e.k.x, 1.6, e.k.z, { size:26, col:'#ff8494', life:1 }); }
      else if (e.type === 'snip') { spray(e.k.x, .6, e.k.z, 16, ['#ff9f5a', '#ffd23e'], 1.1); text('¡Corte!', e.k.x, 1.6, e.k.z, { size:22, col:'#ffe14d', life:.9 }); }
      else if (e.type === 'turbo') { shake = .35; rings.push({ x:run.x, z:run.z, r0:.5, r1:9, t:0, life:.6, c:'#ffcf2e', a:.9, w:.15 }); }
      else if (e.type === 'boss') { shake = .5; rings.push({ x:0, z:-2, r0:.5, r1:6, t:0, life:.8, c:'#ffffff', a:.9, w:.1 }); }
      else if (e.type === 'fusion') { shake = .4; spray(run.x, 1, run.z, 60, THEMES[run.scale].tints, 1.8); }
    }
  },
  timeScale(dt) { if (slow > 0) { slow -= dt; return slow > .25 ? .22 : .6; } return 1; },
  frame(dt, live) {
    fit(); clock += dt; const T = THEMES[themeN]; mix += ((mode === 'home' ? 1 : 0) - mix) * (1 - Math.exp(-dt * 6)); if (mode === 'run' && mix < .002) mix = 0;
    shake = Math.max(0, shake - dt * 1.6); punch = Math.max(0, punch - dt * 7);
    if (run) {
      for (const p of run.pieces) { const age = Math.min(1, p.age / .3), s = p.r * (p.boss ? 1.25 : 1.12) * Math.max(.02, back(age)), k = p.hit, f = Math.max(.0001, 1 - p.hp / p.max); const b = group(p.i); b.add(p.x, .04, p.z, s * (1 + k * .1), (this.face ? 0 : .5) + Math.sin(p.rot) * .7 + (p.boss ? Math.sin(clock * .5) * .5 : 0), tintOf(p), [f, k * .36, p.gold ? 1 : 0, p.shield ? .5 : 1], Math.sin(clock * 30) * k * .05, Math.cos(clock * 34) * k * .06, s * (1 - k * .07));
        decals.add(p.x + .12, p.z + .1, p.r * 1.35, 0, .34, '#120a2e'); if (p.gold) decals.add(p.x, p.z, p.r * 1.35, 1, .8, '#ffd23e', .1, .1); if (p.shield) props.support.add(p.x, .04, p.z, p.r * 1.15, .5 + Math.sin(p.rot) * .7, '#fff', [1, k * .6, 0, 1]); if (p.boss) decals.add(p.x, p.z, p.r * 1.5, 1, .9, '#fff', .05); }
      for (const u of run.puddles) decals.add(u.x, u.z, u.r * (1.1 - .3 * (1 - Math.min(1, u.t))), 2, Math.min(.75, u.t), '#ff7a2e', clock);
      const r = run.rad(), hot = run.turbo > 0; decals.add(run.x, run.z, r, 1, .95, hot ? '#ffd23e' : '#ffffff', .045, hot ? .28 : .14); if (run.combo > 0) decals.add(run.x, run.z, r * .9 * Math.max(.05, run.comboT / run.S.cw), 1, .5, '#ffffff', .03);
      // La boquilla sube con la capa que está poniendo y el puente la acompaña
      const near = run.pieces.filter(p => !p.shield && (p.x - run.x) ** 2 + (p.z - run.z) ** 2 < (r + p.r * .75) ** 2), topOf = p => .04 + group(p.i).h * p.r * (p.boss ? 1.25 : 1.12) * (1 - p.hp / p.max); let want = .3, bd = 9; for (const p of near) { const d = Math.hypot(p.x - run.x, p.z - run.z) - p.r; if (d < bd) { bd = d; want = Math.min(2.6, topOf(p) + .22); } }
      nozY += (want - nozY) * (1 - Math.exp(-dt * 14)); const ty = nozY - punch * .06, ns = .5, L = (a, b, w, c) => lines.push({ a, b, t:0, c, w }), bx = 4.42, by = ty + .72, bz = run.z - .42, ink = '#2b2440'; props.nozzle.add(run.x, ty, run.z, ns, 0, hot ? '#ffcf2e' : '#ffffff', [1, punch * .15, 0, 1], 0, 0, ns);
      if (!run.over) near.slice(0, 7).forEach((p, i) => { const a = clock * 16 + i * 2, q = p.r * .42; L([run.x, ty + .03, run.z], [p.x + Math.cos(a) * q, topOf(p), p.z + Math.sin(a) * q], .045 + punch * .03, '#ff9a3e'); });
      L([-bx, .08, F.z0 - .7], [-bx, .08, F.z1 + .7], .13, ink); L([bx, .08, F.z0 - .7], [bx, .08, F.z1 + .7], .13, ink); L([-bx, 0, bz], [-bx, by + .3, bz], .2, '#ff7a2e'); L([bx, 0, bz], [bx, by + .3, bz], .2, '#ff7a2e'); L([-bx, by, bz], [bx, by, bz], .17, ink); L([-bx, by + .1, bz + .06], [bx, by + .1, bz + .06], .035, '#8b90a5');
      const left = Math.max(0, Math.min(1, run.t / run.max)), sx = -.55, sz = F.z0 - 1.35; props.spool.add(sx, .1, sz, .78, 0, '#fff'); props.wound.add(sx, .1 + .78 * (1 - (.32 + .58 * left)), sz, .78 * (.32 + .58 * left), 0, mat, [1, 0, 0, 1], 0, -clock * (run.busy ? 3 : .6)); let pv = [sx, 1.3, sz]; for (let i = 1; i <= 9; i++) { const u = i / 9, q = [sx + (run.x - sx) * u, (1.3 + (ty + .95 - 1.3) * u) + Math.sin(u * Math.PI) * 1.5, sz + (run.z - sz) * u]; L(pv, q, .055, mat); pv = q; }
      const sn = run.c('sat'), sr = r + (run.has('ring') ? 1.5 : .75); for (let i = 0; i < sn; i++) { const a = run.sa + i * TAU / sn, x = run.x + Math.cos(a) * sr, z = run.z + Math.sin(a) * sr; props.nozzle.add(x, .55 - punch * .1, z, .36, 0, mat); decals.add(x, z, .55, 1, .8, '#8ff2ff', .1, .15); }
      for (const d of run.drones) { props.drone.add(d.x, 1.5 + Math.sin(clock * 5 + d.x) * .1, d.z, .42, clock * 1.5, mat); decals.add(d.x, d.z, .35, 0, .25, '#120a2e'); }
      for (const k of run.knots) { const s = .5 * Math.min(1, k.age * 2); if (run.S.knot) decals.add(k.x, k.z, .65, 1, .8, '#ffd23e', .1); else decals.add(k.x, k.z, .62, 1, .8, '#ff2f4f', .1, .2); props.knot.add(k.x, .1 + Math.abs(Math.sin(k.age * 5)) * .12, k.z, s, 0, '#fff', [1, 0, 0, 1], 0, Math.sin(k.age * 4) * .25); }
      if (run.sweep) { const z = run.sweep.z; L([-4.2, .06, z], [4.2, .06, z], .13, '#ff2f6a'); L([-4.2, .06, z], [4.2, .06, z], .05, '#ffffff'); for (let i = 0; i < 9; i++) L([0, 4.5, z - .6], [-4 + i, .06, z], .02, '#ff6a94'); }
      boxT += dt; boxP = Math.max(0, boxP - dt * 6); const kx = 2.75, kz = F.z1 + 1.55; if (boxN >= 14 && boxT > 1) { boxN = 0; boxT = 0; } const out = boxT < .7; if (out) props.packed.add(kx + (boxT / .7) ** 2 * 5, .03, kz, 1.02, 0, '#fff'); if (!out || boxT > .35) { const y = out ? (1 - (boxT - .35) / .35) * 3 : 0; props.box.add(kx, .03 + y, kz, 1.02, 0, '#fff', [1, boxP * .15, 0, 1], 0, 0, 1.02 * (1 - boxP * .12)); }
    }
    for (const d of dying) { d.t += dt; const u = Math.min(1, d.t / d.life), p = d.p, s0 = p.r * (p.boss ? 1.25 : 1.12), pop = p.boss ? .45 : .24; let x = p.x, y = .04, z = p.z, s = s0 * (1 + Math.sin(Math.min(1, u / pop) * Math.PI) * .22); // se despega de la cama y cae en la caja
      if (u > pop) { const v = (u - pop) / (1 - pop), e = v * v * (3 - 2 * v); x += (2.75 - x) * e; z += (F.z1 + 1.55 - z) * e; y = .04 + Math.sin(v * Math.PI) * 2.4 + e * .35; s = s0 + (Math.min(.34, s0 * .6) - s0) * e; } else y += Math.sin(u / pop * Math.PI) * .35;
      if (u >= 1) { boxP = 1; boxN += p.boss ? 14 : 1; } else group(p.i).add(x, y, z, s, .5 + Math.sin(p.rot) * .7 + Math.max(0, u - pop) * d.sp * .6, tintOf(p), [1.01, Math.max(0, .75 - u * 3), p.gold ? 1 : 0, 0]); } dying = dying.filter(d => d.t < d.life);
    if (mix > .01 && !run) { const s = 1.8, b = group(home.i); b.add(0, .1, -1, s, clock * .45, T.tints[0], [Math.max(.0001, home.fill), 0, 0, 1.6]); { const y = .12 + b.h * s * home.fill, q = home.fill < 1 ? .55 : 0, nx = Math.cos(clock * 2.2) * q, nz = -1 + Math.sin(clock * 2.2) * q; if (home.fill < 1) { props.nozzle.add(nx, y + .16, nz, .5, 0, '#fff'); lines.push({ a:[nx, y + .18, nz], b:[nx, y, nz], t:0, c:'#ff9a3e', w:.07 }); lines.push({ a:[nx, y + 1, nz], b:[nx * .5, 12, -3], t:0, c:T.tints[0], w:.05 }); } } decals.add(.2, -.9, 2.7, 0, .4, '#120a2e'); decals.add(0, -1, 2.55, 1, .9, '#fff', .03, .06); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + clock * .12; group((home.i - 36) * 6 + i).add(Math.cos(a) * 3.35, .05, -1 + Math.sin(a) * 3.1, .62, a * 2 + clock * .5, T.tints[i % 5], [1.01, 0, 0, 1]); decals.add(Math.cos(a) * 3.35 + .1, -.95 + Math.sin(a) * 3.1, .8, 0, .32, '#120a2e'); } }
    for (const q of rings) { q.t += dt; const u = Math.min(1, q.t / q.life); decals.add(q.x, q.z, q.r0 + (q.r1 - q.r0) * ease(u), 1, q.a * (1 - u), q.c, q.w, 0); } rings = rings.filter(q => q.t < q.life);
    for (const q of parts) { q.t -= dt; q.vy -= 15 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < .06) { q.y = .06; q.vy *= -.45; q.vx *= .6; q.vz *= .6; } q.r += q.w * dt; const s = q.s * Math.min(1, q.t * 4); if (s > 0) bits.add(q.x, q.y, q.z, s * 1.5, q.r, q.c, [2, 0, 0, 1], q.r * .7); } parts = parts.filter(q => q.t > 0);
    let bn = 0; for (const l of lines) { if (bn >= 130) break; V.set(l.a[0], l.a[1], l.a[2]); const len = VB.set(l.b[0], l.b[1], l.b[2]).distanceTo(V); if (len < .01) continue; Q.setFromUnitVectors(EJE, VB.sub(V).normalize()); M4.compose(V, Q, S3.set(l.w, l.w, len)); beams.setMatrixAt(bn, M4); beams.setColorAt(bn, C1.set(l.c)); bn++; l.t -= dt; } lines = lines.filter(l => l.t > 0); beams.count = bn; beams.instanceMatrix.needsUpdate = true; if (beams.instanceColor) beams.instanceColor.needsUpdate = true;
    for (const i in groups) groups[i].flush(); for (const k in props) props[k].flush(); decals.flush(); bits.flush();
    const wob = calm ? 0 : shake * shake * .9, hx = Math.sin(clock * 47) * wob, hz = Math.cos(clock * 53) * wob, asp = W / H, hd = 1 + Math.max(0, .62 - asp) * 1.1 + Math.max(0, Math.min(.35, asp - .5)) * 3, m = mix * mix * (3 - 2 * mix);
    cam.position.set(camRun.p.x * (1 - m) + hx, camRun.p.y * (1 - m) + 6.9 * hd * m, camRun.p.z * (1 - m) + (9.2 * hd) * m + hz); V.copy(camRun.l).multiplyScalar(1 - m).add(S3.set(0, (this.low ? .4 : -.35) * m, -.8 * m)); cam.lookAt(V); cam.updateMatrixWorld();
    R.render(scene, cam);
    o.clearRect(0, 0, W, H); o.textAlign = 'center'; o.lineJoin = 'round'; for (const t of texts) { t.t += dt; const u = t.t / t.life; if (u >= 1) continue; const [x, y] = this.screen(t.x, t.y, t.z), z = t.size * (u < .15 ? .6 + u * 4 : 1.2 - Math.min(.2, (u - .15) * .6)); o.globalAlpha = Math.min(1, (1 - u) * 2.4); o.font = `${z}px "Lilita One", sans-serif`; o.lineWidth = z * .26; o.strokeStyle = '#2b1f4a'; o.strokeText(t.s, x + t.dx * u, y - u * 34); o.fillStyle = t.col; o.fillText(t.s, x + t.dx * u, y - u * 34); } texts = texts.filter(t => t.t < t.life); o.globalAlpha = 1;
  },
  // ---- miniaturas para el taller y la colección ----
  thumb: (() => { const memo = {}; let r2, sc, c2; return (id, tint) => { const key = id + tint; if (memo[key]) return memo[key]; if (!r2) { r2 = new G.WebGLRenderer({ antialias:true, alpha:true, preserveDrawingBuffer:true }); r2.setSize(144, 144, false); sc = new G.Scene(); c2 = new G.PerspectiveCamera(26, 1, .1, 50); }
    const g = MODELS.get(id).clone(), a = new G.InstancedBufferAttribute(new Float32Array([1.01, 0, 0, 1]), 4), k = new G.Color(tint); g.setAttribute('aS', a); g.setAttribute('aT', new G.InstancedBufferAttribute(new Float32Array([k.r, k.g, k.b]), 3)); const m = new G.InstancedMesh(g, solidMat(g.userData.h), 1); m.setMatrixAt(0, new G.Matrix4().makeRotationY(.55)); m.frustumCulled = false; sc.add(m); const h = g.userData.h, d = Math.max(2.1, h * 1.1 + .55) * 2.25; c2.position.set(0, h / 2 + d * .42, d * .91); c2.lookAt(0, h / 2 - .02, 0); r2.render(sc, c2); memo[key] = r2.domElement.toDataURL(); sc.remove(m); g.dispose(); m.material.dispose(); return memo[key]; }; })(),
};
}
