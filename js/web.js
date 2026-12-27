// Solo para la versión pública: compartir, instalar, jugar sin internet y avisar si el navegador de una red social puede perder la partida.
{
const URL_JUEGO = 'https://roelis01.github.io/capa-por-capa/', P = Pantallas, $ = s => document.querySelector(s), ua = navigator.userAgent;
const ios = /iPhone|iPad|iPod/.test(ua) || /Macintosh/.test(ua) && navigator.maxTouchPoints > 1, android = /Android/.test(ua);
const dentro = /FBAN|FBAV|FB_IAB|Instagram|Messenger|musical_ly|TikTok|BytedanceWebview/i.test(ua), marco = self !== top;
const instalado = matchMedia('(display-mode:standalone)').matches || navigator.standalone === true;
let instalar = null, texto = '';
const INVITA = 'Estoy jugando Capa por capa: pones tu negocio de impresión 3D en tu cuarto y vendes en el tianguis. Es gratis y se juega en el celular.';

// Botones nuevos en pantallas que ya existen, sin tocar el código del juego
const cuentas = P.cuentas, mes = P.mes;
P.cuentas = t => cuentas.call(P, t).replace('<details>', `<button class="bt" data-web="compartir">Compartir el juego</button>${!instalado && !marco && !dentro && (instalar || ios) ? '<button class="bt tres" data-web="instalar">Ponerlo en mi pantalla de inicio</button>' : ''}<details>`);
P.mes = t => mes.call(P, t).replace('<button class="bt gde" data-a="opinion">', '<button class="bt dos" data-web="logro">Presumir mi primer mes</button><button class="bt gde" data-a="opinion">');

const cierra = () => { const c = $('#comparte'); if (c) c.remove(); };
const abre = h => { cierra(); const d = document.createElement('div'); d.id = 'comparte'; d.innerHTML = `<div class="caja" role="dialog" aria-modal="true">${h}<button class="bt cerrar" data-web="cerrar">Cerrar</button></div>`; $('#app').append(d); d.querySelector('a,button').focus(); };
function menu() { const u = encodeURIComponent(URL_JUEGO), x = encodeURIComponent(`${texto} ${URL_JUEGO}`);
  abre(`<h2>Compartir el juego</h2><p>${P.esc(texto)}</p><a class="bt wa gde" target="_blank" rel="noopener" href="https://wa.me/?text=${x}">WhatsApp</a><a class="bt fb gde" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${u}">Facebook</a><button class="bt tres" data-web="copiar">Copiar el enlace</button>`); }
async function compartir(x) { texto = x; if (navigator.share && (ios || android)) { try { await navigator.share({ title:'Capa por capa', text:texto, url:URL_JUEGO }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } menu(); }
async function copiar(b) { let si = false; try { await navigator.clipboard.writeText(URL_JUEGO); si = true; } catch { const c = document.createElement('textarea'); c.value = URL_JUEGO; document.body.append(c); c.select(); try { si = document.execCommand('copy'); } catch {} c.remove(); } b.textContent = si ? 'Enlace copiado' : URL_JUEGO; }

const HACE = {
  cerrar:cierra, copiar, compartir:() => compartir(INVITA),
  logro:() => { const s = JUEGO.t.s; compartir(`Terminé mi primer mes en Capa por capa con ${P.$$(s.dinero)}${s.deuda ? ` y todavía debo ${P.$$(s.deuda)}` : ' y sin deudas'}. ¿Tú cuánto sacas con tu negocio de impresión 3D?`); },
  instalar:async () => { if (instalar) { const i = instalar; instalar = null; i.prompt(); await i.userChoice; JUEGO.pinta(); return; } abre('<h2>Ponerlo en tu pantalla</h2><p>1. Toca el botón <b>Compartir</b> del navegador, el cuadro con una flecha hacia arriba.</p><p>2. Elige <b>Agregar a inicio</b>.</p><p>Antes copia tu código en «Guardar o pasar a otro celular», porque el ícono puede empezar una partida nueva.</p>'); },
  sigue:() => { try { sessionStorage.setItem('capaporcapa.aviso', '1'); } catch {} $('#fuera').remove(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-web]'); if (b) return HACE[b.dataset.web](b); if (e.target.id === 'comparte') cierra(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') cierra(); });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); instalar = e; });

// Dentro de Facebook, Instagram o TikTok la partida queda guardada aparte y se puede perder
let visto = false; try { visto = !!sessionStorage.getItem('capaporcapa.aviso'); } catch {}
if (dentro && !visto) { const d = document.createElement('div'), sin = URL_JUEGO.replace(/^https:\/\//, ''); d.id = 'fuera';
  d.innerHTML = `<p><b>Para no perder tu partida</b>, juega en ${ios ? 'Safari' : 'Chrome'} y no dentro de esta aplicación.${ios ? ' Toca los tres puntos y elige abrir en el navegador.' : ''}</p><div class="fila">${android ? `<a class="bt" style="text-decoration:none" href="intent://${sin}#Intent;scheme=https;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(URL_JUEGO)};end">Abrir en Chrome</a>` : '<button class="bt" data-web="copiar">Copiar el enlace</button>'}<button class="bt tres" data-web="sigue">Seguir aquí</button></div>`; $('#app').append(d); }

// Pide al navegador que no borre la partida cuando le falte espacio
addEventListener('pointerup', () => { try { navigator.storage?.persist?.().catch(() => {}); } catch {} }, { once:true });
if ('serviceWorker' in navigator && !marco && location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker?.register('sw.js').catch(() => {});
}
