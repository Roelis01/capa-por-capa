// Solo para la versión pública: estadísticas anónimas y botón para enviar la opinión.
// Manda un número al azar, el día del juego, los minutos, el avance y el tipo de aparato. Nunca la partida, el nombre, el cotizador ni los archivos STL.
{
const SITIO = 'https://capa-por-capa-datos.capaporcapa.workers.dev', LUGAR = 'capaporcapa.datos', P = Pantallas, $ = s => document.querySelector(s), ua = navigator.userAgent;
const lee = () => { try { return JSON.parse(localStorage.getItem(LUGAR)) || {}; } catch { return {}; } }, pon = o => { try { localStorage.setItem(LUGAR, JSON.stringify(o)); return true; } catch { return false; } };
let previo = 0; try { previo = localStorage.getItem('capaporcapa.v1') ? 1 : 0; } catch {}
const robot = navigator.webdriver && !self.PRUEBA_DATOS, pideNo = navigator.globalPrivacyControl === true;
// Encendidas salvo que la persona las apague o su navegador pida no ser medido
const encendidas = () => { const c = lee(); return c.si === undefined ? !pideNo : !!c.si; };
const aparato = /Android/.test(ua) ? 'android' : /iPhone|iPad|iPod/.test(ua) || /Macintosh/.test(ua) && navigator.maxTouchPoints > 1 ? 'iphone' : 'compu';
const correo = (ruta, o) => fetch(SITIO + ruta, { method:'POST', body:JSON.stringify(o), keepalive:true, credentials:'omit', referrerPolicy:'no-referrer' }); // texto simple: sin permisos previos

let ultimo = '', cuando = 0;
function resumen(t) { const s = t.s, g = s.guia, m = P.mision(t);
  const hechos = [1, s.armada, s.maq.some(q => q.usos > 0 || q.trabajo), s.stock.length || g.repisa || g.vd, g.vd || s.rec.tian, s.dia > 7, s.fin];
  return { dia:s.dia, min:Math.round((g.seg || 0) / 60), etapa:hechos.reduce((a, x, i) => a + (x ? 1 << i : 0), 0), paso:m ? m.n : 0, remates:s.remates, aparato }; }
function manda(forzar) { try {
  if (robot || !encendidas() || !self.JUEGO || !navigator.onLine) return; const c = lee(); if (!c.visto) return; // primero se enseña el aviso
  if (!c.id) { c.id = [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''); c.previo = previo; if (!pon(c)) return; }
  const o = resumen(JUEGO.t), k = JSON.stringify(o) + new Date().toDateString(); if (k === ultimo || !forzar && Date.now() - cuando < 12e4) return; const antes = ultimo; ultimo = k; cuando = Date.now();
  correo('/d', { id:c.id, previo:c.previo, ...o }).then(r => { if (!r.ok) ultimo = antes; }).catch(() => { ultimo = antes; });
} catch {} }
setInterval(manda, 15e3); document.addEventListener('visibilitychange', () => { if (document.hidden) manda(true); }); addEventListener('pagehide', () => manda(true));

// ---- aviso y botón para apagarlo ----
const visto = () => { const c = lee(); if (!c.visto) { c.visto = 1; pon(c); setTimeout(manda, 8e3); } const a = $('#avisodatos'); if (a) a.remove(); };
const caja = h => { const v = $('#comparte'); if (v) v.remove(); const d = document.createElement('div'); d.id = 'comparte'; d.innerHTML = `<div class="caja" role="dialog" aria-modal="true" aria-label="Estadísticas anónimas">${h}<button class="bt cerrar" data-web="cerrar">Cerrar</button></div>`; $('#app').append(d); d.querySelector('button').focus(); };
const detalle = dice => { const si = encendidas(); caja(`<h2>Estadísticas anónimas</h2><p>Están <b>${si ? 'encendidas' : 'apagadas'}</b>.${dice ? ' ' + dice : !si && pideNo && lee().si === undefined ? ' Tu navegador pide que no te midan.' : ''}</p><p>Sirven para saber en qué parte se atora la gente y mejorar el juego.</p><p><b>Se manda:</b> qué días juegas, a qué día y paso del juego llegaste, cuántos minutos llevas, si perdiste la impresora y si usas Android, iPhone o computadora. Va con un número al azar, no con tu nombre.</p><p><b>No se manda:</b> tu nombre, teléfono, ubicación, tus archivos STL ni lo que pongas en el cotizador.</p><button class="bt gde ${si ? 'dos' : ''}" data-mide="${si ? 'apaga' : 'prende'}">${si ? 'Apagar y borrar lo mandado' : 'Encender'}</button>`); };
const HACE = {
  detalle:() => { visto(); detalle(); },
  bien:visto,
  prende:() => { const c = lee(); c.si = 1; c.visto = 1; pon(c); ultimo = ''; manda(true); detalle(); JUEGO.pinta(); },
  apaga:async b => { b.disabled = true; const c = lee(), id = c.id; pon({ ...c, si:0, visto:1 }); let bien = !id; if (id) try { bien = (await correo('/d', { id, borra:true })).ok; } catch {}
    if (bien) { pon({ si:0, visto:1 }); previo = 1; } if ($('#comparte')) detalle(id ? bien ? 'También se borró lo que ya se había mandado.' : 'No hubo conexión para borrar lo anterior; se intentará la próxima vez que abras el juego.' : ''); JUEGO.pinta(); },
  opinion:async b => { const o = OP || {}, r = $('#respuesta'); if (!['sigue', 'nivel', 'antes', 'aburre', 'confuso', 'gusto'].some(k => String(o[k] || '').trim())) { r.textContent = 'Contesta al menos una pregunta.'; return; }
    b.disabled = true; r.textContent = 'Enviando…'; const s = JUEGO.t.s, c = lee(), es = v => self.IDIOMA ? IDIOMA.es(v) : v, x = { sigue:es(o.sigue), nivel:es(o.nivel), antes:es(o.antes), aburre:o.aburre, confuso:o.confuso, gusto:o.gusto, dia:s.dia, min:Math.round((s.guia.seg || 0) / 60), id:encendidas() ? c.id : undefined };
    let bien = false; try { bien = !robot && (await correo('/o', x)).ok; } catch {}
    const q = $('#respuesta'); if (bien) for (const k of Object.keys(o)) delete o[k]; if (!q) return; if (bien) { b.textContent = 'Enviada'; q.textContent = '¡Gracias! Tu opinión ya llegó.'; } else { b.disabled = false; q.textContent = 'No se pudo enviar. Revisa tu internet y vuelve a intentar; lo que escribiste sigue aquí.'; } },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-mide]'); if (b) HACE[b.dataset.mide](b); });

// A quien empieza se le avisa en la primera lámina; a quien ya jugaba, en una tira
const intro = P.intro, cuentas = P.cuentas, opinion = P.opinion; let OP = null;
P.intro = (t, k, sola) => { const h = intro.call(P, t, k, sola); if (k || sola) return h; setTimeout(() => { if ($('#velo [data-mide]')) visto(); }, 50); const i = h.lastIndexOf('</div>'); return h.slice(0, i) + `<p class="avisa">El juego manda estadísticas anónimas para mejorar. <button class="lk" data-mide="detalle">Ver o apagar</button></p>` + h.slice(i); };
P.cuentas = t => cuentas.call(P, t).replace('<details>', () => `<button class="bt tres" data-mide="detalle">Estadísticas anónimas: ${encendidas() ? 'encendidas' : 'apagadas'}</button><details>`);
P.opinion = (t, O) => { OP = O; return opinion.call(P, t, O).replace('Al final tú mandas el mensaje a quien te pasó el juego. Nada se envía solo.', 'Se manda sin tu nombre, junto con tu día y minutos de juego, solo cuando tocas Enviar. No escribas datos personales.').replace('<div class="pie"><button class="bt gde" data-a="mandar">Preparar y copiar mi mensaje</button>', '<div class="pie"><p id="respuesta" role="status"></p><button class="bt gde" data-mide="opinion">Enviar mi opinión</button>'); };
const tira = setInterval(() => { if (!self.JUEGO) return; const c = lee(); if (c.visto || !encendidas()) return clearInterval(tira); if (!$('#velo').hidden || $('#fuera') || $('#comparte') || $('#avisodatos') || JUEGO.hoja || JUEGO.V || $('#velo [data-mide]')) return;
  const d = document.createElement('div'); d.id = 'avisodatos'; d.innerHTML = '<p>El juego ahora manda <b>estadísticas anónimas</b> para mejorar. Sin tu nombre ni tu teléfono.</p><div class="fila"><button class="bt" data-mide="bien">Está bien</button><button class="bt tres" data-mide="detalle">Ver o apagar</button></div>'; $('#app').append(d); clearInterval(tira); }, 700);
// Si al apagar no hubo conexión, el borrado queda pendiente
{ const c = lee(); if (c.si === 0 && c.id && !robot) correo('/d', { id:c.id, borra:true }).then(r => { if (r.ok) { const n = lee(); if (n.si === 0) pon({ si:0, visto:1 }); } }).catch(() => {}); }
}
