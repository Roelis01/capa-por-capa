// Respaldo de la partida: un código corto para pasarla a mano y, si la persona tiene sesión, una copia privada en su cuenta.
{
const lim = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('tiempo')), ms))]), HECHO = 'capaporcapa.nube';
const tubo = async (b, T) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(T)).arrayBuffer());
const a64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const de64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
let doc = null, visto = 0, turno = Promise.resolve();
const Nube = self.Nube = {
  estado:'buscando', // buscando, no (sin sesión o sin permiso), listo, guardado, error
  async empacar(o) { const s = JSON.stringify(o); if (!self.CompressionStream) return btoa(unescape(encodeURIComponent(s))); return 'CPC1.' + a64(await tubo(new TextEncoder().encode(s), new CompressionStream('gzip'))); },
  async abrir(c) { c = String(c).replace(/\s+/g, ''); if (!c.startsWith('CPC1.')) return JSON.parse(decodeURIComponent(escape(atob(c)))); return JSON.parse(new TextDecoder().decode(await tubo(de64(c.slice(5)), new DecompressionStream('gzip')))); },
  // Devuelve la copia de la cuenta si viene de otro aparato y este no la ha visto
  async iniciar() {
    try { visto = +localStorage.getItem(HECHO) || 0; } catch {}
    try { const usa = self.claude && self.claude.use; if (!usa) throw 0; const [db, user] = await lim(Promise.all([usa('db'), usa('user')]), 70000), id = db && user && await lim(user.id(), 10000); if (!id) throw 0; doc = db.doc('data/users/' + id + '/partida'); } catch { doc = null; Nube.estado = 'no'; return null; }
    try { const r = await Nube.leer(); Nube.estado = r ? 'guardado' : 'listo'; return r && r.t > visto ? r : null; } catch { Nube.estado = 'error'; return null; }
  },
  async leer() { const s = await lim(doc.get(), 10000); if (s.metadata && s.metadata.fromCache) throw new Error('sin confirmar'); return s.exists ? s.data() : null; },
  marcar(t) { visto = t; try { localStorage.setItem(HECHO, t); } catch {} },
  // Antes de escribir vuelve a leer: si otro aparato guardó algo que aquí no se ha visto, no lo pisa y lo devuelve
  subir(s) { if (!doc) return Promise.resolve(null); return turno = turno.then(async () => {
    try { const r = await Nube.leer(); if (r && r.t > visto) return r; const t = Math.max(Date.now(), visto + 1); await lim(doc.set({ t, dia:s.dia, dinero:Math.round(s.dinero), codigo:await Nube.empacar(s) }), 15000); Nube.marcar(t); Nube.estado = 'guardado'; } catch { if (Nube.estado !== 'guardado') Nube.estado = 'no'; else Nube.estado = 'error'; } return null; }); },
};
}
