// Solo para la versión pública: compartir, instalar, jugar sin internet y avisar si el navegador de una red social puede perder la partida.
{
const URL_JUEGO = 'https://roelis01.github.io/capa-por-capa/', P = Pantallas, $ = s => document.querySelector(s), ua = navigator.userAgent;
const ios = /iPhone|iPad|iPod/.test(ua) || /Macintosh/.test(ua) && navigator.maxTouchPoints > 1, android = /Android/.test(ua);
const dentro = /FBAN|FBAV|FB_IAB|Instagram|Messenger|musical_ly|TikTok|BytedanceWebview/i.test(ua), marco = self !== top;
const instalado = matchMedia('(display-mode:standalone)').matches || navigator.standalone === true;
let instalar = null, texto = '';
const INVITA = 'Estou jogando Capa por capa: você monta seu negócio de impressão 3D no quarto e vende na feira. É grátis e se joga no celular.';

// Botones nuevos en pantallas que ya existen, sin tocar el código del juego
const cuentas = P.cuentas, mes = P.mes;
P.cuentas = t => cuentas.call(P, t).replace('<details>', `<button class="bt" data-web="compartir">Compartilhar o jogo</button>${!instalado && !marco && !dentro && (instalar || ios) ? '<button class="bt tres" data-web="instalar">Colocar na minha tela de início</button>' : ''}<details>`);
P.mes = t => mes.call(P, t).replace('<button class="bt gde" data-a="opinion">', '<button class="bt dos" data-web="logro">Mostrar meu primeiro mês</button><button class="bt gde" data-a="opinion">');

const cierra = () => { const c = $('#comparte'); if (c) c.remove(); };
const abre = h => { cierra(); const d = document.createElement('div'); d.id = 'comparte'; d.innerHTML = `<div class="caja" role="dialog" aria-modal="true">${h}<button class="bt cerrar" data-web="cerrar">Fechar</button></div>`; $('#app').append(d); d.querySelector('a,button').focus(); };
function menu() { const u = encodeURIComponent(URL_JUEGO), x = encodeURIComponent(`${texto} ${URL_JUEGO}`);
  abre(`<h2>Compartilhar o jogo</h2><p>${P.esc(texto)}</p><a class="bt wa gde" target="_blank" rel="noopener" href="https://wa.me/?text=${x}">WhatsApp</a><a class="bt fb gde" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${u}">Facebook</a><button class="bt tres" data-web="copiar">Copiar o link</button>`); }
async function compartir(x) { texto = x; if (navigator.share && (ios || android)) { try { await navigator.share({ title:'Capa por capa', text:texto, url:URL_JUEGO }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } menu(); }
async function copiar(b) { let si = false; try { await navigator.clipboard.writeText(URL_JUEGO); si = true; } catch { const c = document.createElement('textarea'); c.value = URL_JUEGO; document.body.append(c); c.select(); try { si = document.execCommand('copy'); } catch {} c.remove(); } b.textContent = si ? 'Link copiado' : URL_JUEGO; }

const HACE = {
  cerrar:cierra, copiar, compartir:() => compartir(INVITA),
  logro:() => { const s = JUEGO.t.s; compartir(`Terminei meu primeiro mês em Capa por capa com ${P.$$(s.dinero)}${s.deuda ? ` e ainda devo ${P.$$(s.deuda)}` : ' e sem dívidas'}. E você, quanto tira com seu negócio de impressão 3D?`); },
  instalar:async () => { if (instalar) { const i = instalar; instalar = null; i.prompt(); await i.userChoice; JUEGO.pinta(); return; } abre('<h2>Colocar na sua tela</h2><p>1. Toque no botão <b>Compartilhar</b> do navegador, o quadrado com uma seta para cima.</p><p>2. Escolha <b>Adicionar à Tela de Início</b>.</p><p>Antes copie seu código em “Salvar ou passar para outro celular”, porque o ícone pode começar um jogo novo.</p>'); },
  sigue:() => { try { sessionStorage.setItem('capaporcapa.aviso', '1'); } catch {} $('#fuera').remove(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-web]'); if (b) return HACE[b.dataset.web](b); if (e.target.id === 'comparte') cierra(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') cierra(); });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); instalar = e; });

// Dentro de Facebook, Instagram o TikTok la partida queda guardada aparte y se puede perder
let visto = false; try { visto = !!sessionStorage.getItem('capaporcapa.aviso'); } catch {}
if (dentro && !visto) { const d = document.createElement('div'), sin = URL_JUEGO.replace(/^https:\/\//, ''); d.id = 'fuera';
  d.innerHTML = `<p><b>Para não perder seu jogo</b>, jogue no ${ios ? 'Safari' : 'Chrome'} e não dentro deste aplicativo.${ios ? ' Toque nos três pontinhos e escolha abrir no navegador.' : ''}</p><div class="fila">${android ? `<a class="bt" style="text-decoration:none" href="intent://${sin}#Intent;scheme=https;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(URL_JUEGO)};end">Abrir no Chrome</a>` : '<button class="bt" data-web="copiar">Copiar o link</button>'}<button class="bt tres" data-web="sigue">Continuar aqui</button></div>`; $('#app').append(d); }

// Pide al navegador que no borre la partida cuando le falte espacio
addEventListener('pointerup', () => { try { navigator.storage?.persist?.().catch(() => {}); } catch {} }, { once:true });
if ('serviceWorker' in navigator && !marco && location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker?.register('sw.js').catch(() => {});
}
