// Botones para cambiar de idioma: en la primera lámina y en Cuentas. No toca el código del juego.
{
const P = Pantallas, intro = P.intro, cuentas = P.cuentas;
const fila = () => `<div class="seg idi" role="group" aria-label="Idioma / Language">${Object.entries(IDIOMA.hay).map(([k, n]) => `<button lang="${k}" data-idioma="${k}" aria-pressed="${k === IDIOMA.cual}">${n}</button>`).join('')}</div>`;
P.intro = (t, k, sola) => { const h = intro.call(P, t, k, sola); return k || sola ? h : h.replace('<div class="caja">', () => '<div class="caja">' + fila()); };
P.cuentas = t => cuentas.call(P, t).replace('<details>', () => `<h3>Idioma · Language</h3>${fila()}<details>`);
document.addEventListener('click', e => { const b = e.target.closest('[data-idioma]'); if (!b || b.dataset.idioma === IDIOMA.cual) return; if (!JUEGO.t.s.armada && !document.querySelector('#velo').hidden) try { sessionStorage.setItem('capaporcapa.lamina', '1'); } catch {} IDIOMA.cambia(b.dataset.idioma); });
document.head.insertAdjacentHTML('beforeend', '<style>.idi{justify-content:center;flex-wrap:wrap}</style>');
// El minijuego va en un marco aparte: se le dice el idioma en su dirección
new MutationObserver(L => { for (const m of L) for (const n of m.addedNodes) { const f = n.nodeName === 'IFRAME' ? n : n.querySelector && n.querySelector('iframe'); if (f && !f.src.includes('#')) f.src += '#lang=' + IDIOMA.cual; } }).observe(document.body, { childList:true, subtree:true });
// Al cambiar en la primera lámina se vuelve a esa lámina
let v = null; try { v = sessionStorage.getItem('capaporcapa.lamina'); sessionStorage.removeItem('capaporcapa.lamina'); } catch {}
if (v) { let n = 0; const z = setInterval(() => { if (++n > 60) return clearInterval(z); if (!self.JUEGO || !document.querySelector('#velo')) return; clearInterval(z); setTimeout(() => { const e = document.querySelector('#velo'); if (!e.hidden) return; const b = document.createElement('button'); b.dataset.a = 'intro'; b.dataset.k = 0; b.hidden = true; document.querySelector('#app').append(b); b.click(); b.remove(); }, 400); }, 100); }
}
