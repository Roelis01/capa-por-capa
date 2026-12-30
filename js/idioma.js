// Elige el idioma antes de que cargue el juego. La guarda en capaporcapa.idioma. Lo arma idiomas/poner.js: no editar la copia que queda en js/.
self.IDIOMA = (() => {
  const LUGAR = 'capaporcapa.idioma', HAY = {"es":"Español","en":"English","pt":"Português"}, DE = {"en":["js/datos.js","js/motor.js","js/granja.js","js/escena.js","js/nube.js","js/laminador.js","js/pantallas.js","js/guia.js","js/pro.js","js/banco.js","js/stl.js","js/pgranja.js","js/web.js","js/mide.js","js/app.js"],"pt":["js/datos.js","js/motor.js","js/granja.js","js/escena.js","js/nube.js","js/laminador.js","js/pantallas.js","js/guia.js","js/pro.js","js/banco.js","js/stl.js","js/pgranja.js","js/web.js","js/mide.js","js/app.js"]}, FIJO = {"en":{"Capa por capa: tu negocio de impresión 3D":"Capa por capa: your 3D printing business","Maqueta en 3D. Arrastra para girarla":"3D model. Drag to turn it","Cómo se juega":"How to play","Preparando tu cuarto…":"Getting your room ready…"},"pt":{"Capa por capa: tu negocio de impresión 3D":"Capa por capa: seu negócio de impressão 3D","Maqueta en 3D. Arrastra para girarla":"Maquete em 3D. Arraste para girar","Cómo se juega":"Como se joga","Preparando tu cuarto…":"Preparando seu quarto…"}}, VUELVE = {"en":{"Yes":"Sí","Maybe":"Tal vez","No":"No","Very easy":"Muy fácil","Just right":"Bien","Very hard":"Muy difícil"},"pt":{"Sim":"Sí","Talvez":"Tal vez","Não":"No","Muito fácil":"Muy fácil","Bom":"Bien","Muito difícil":"Muy difícil"}};
  const lee = k => { try { return localStorage.getItem(k); } catch { return null; } }, pon = v => { try { localStorage.setItem(LUGAR, v); } catch {} };
  let l = null; const pide = ((location.search + location.hash).match(/[?&#](?:idioma|lang)=([a-z]{2})/i) || [])[1];
  if (pide && HAY[pide.toLowerCase()]) pon(l = pide.toLowerCase());
  if (!l) { l = lee(LUGAR); if (!HAY[l]) l = null; }
  if (!l) { const m = /^idioma=([a-z]{2})$/.exec(self.name || ''); if (m && HAY[m[1]]) l = m[1]; } // donde no se puede guardar, sobrevive a la recarga
  // Quien ya jugaba sigue en español aunque su teléfono esté en otro idioma
  if (!l && lee('capaporcapa.v1')) l = 'es';
  if (!l) { const L = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'es']; l = L.map(x => String(x).slice(0, 2).toLowerCase()).find(x => HAY[x]) || 'en'; }
  if (lee(LUGAR) !== l) pon(l); // se guarda desde el principio, para que no cambie solo la próxima vez
  document.documentElement.lang = l === 'pt' ? 'pt-BR' : l;
  const T = FIJO[l]; if (T) { if (T[document.title]) document.title = T[document.title]; // los textos que vienen escritos en la página
    const A = ['aria-label', 'placeholder', 'title', 'alt'], w = document.createTreeWalker(document.body, 5); let n;
    while ((n = w.nextNode())) if (n.nodeType === 3) { if (/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) continue; const x = n.data.trim(); if (T[x]) n.data = n.data.replace(x, () => T[x]); } else for (const a of A) { const x = n.getAttribute(a); if (x && T[x]) n.setAttribute(a, T[x]); } }
  return { cual:l, hay:HAY,
    es:x => (VUELVE[l] || {})[x] || x, // respuestas de la encuesta, siempre en español para quien recibe
    carga(f) { document.write('<script src="' + (l !== 'es' && (DE[l] || []).includes(f) ? f.replace('js/', 'js/' + l + '/') : f) + '"><\/script>'); },
    cambia(x) { if (!HAY[x] || x === l) return; pon(x); if (lee(LUGAR) !== x) self.name = 'idioma=' + x; const u = new URL(location.href); u.searchParams.delete('idioma'); u.searchParams.delete('lang'); if (u.href !== location.href) location.replace(u.href); else location.reload(); } };
})();
