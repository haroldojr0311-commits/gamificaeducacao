/* Leitor dos livros digitais: zoom com pinça, toque duplo e tela cheia.
   O index.html embute este arquivo em TODO item cujo id começa com "livro-" (atuais e futuros).
   Precisa carregar no <head>, antes do código do leitor. */
(function(){
  'use strict';
  var MIN = .5, MAX = 5, escala = 1, palco, folha, cv, botao;
  var pai = null; try{ if(window.parent !== window && window.parent.document) pai = window.parent; }catch(e){}

  /* ---------- Tela de proteção: só quando a pessoa sai mesmo do site ----------
     Tocar na barra do portal (ex.: tela cheia) tira o foco do livro, mas não é sair da janela. */
  var trocandoTela = 0;
  function emUso(){ try{ return document.hasFocus() || !!(pai && pai.document.hasFocus()); }catch(e){ return document.hasFocus(); } }
  function escudo(on){ var e = document.getElementById('escudo'); if(e) e.classList.toggle('on', on); }
  function conferirFoco(){
    setTimeout(function(){
      if(document.hidden){ escudo(true); return; }
      if(!emUso() && Date.now() - trocandoTela > 1500) escudo(true);
    }, 60);
  }
  window.addEventListener('blur', function(e){ if(e.target !== window) return; e.stopImmediatePropagation(); conferirFoco(); }, true);
  if(pai){
    var aoFocar = function(){ setTimeout(function(){ if(emUso() && !document.hidden) escudo(false); }, 300); };
    pai.addEventListener('blur', conferirFoco); pai.addEventListener('focus', aoFocar);
    window.addEventListener('pagehide', function(){ pai.removeEventListener('blur', conferirFoco); pai.removeEventListener('focus', aoFocar); });
  }

  /* ---------- Nitidez: limita o tamanho do desenho (o iPhone não aceita telas muito grandes) ---------- */
  var dprReal = Object.getOwnPropertyDescriptor(window, 'devicePixelRatio');
  function dpr(){ return (dprReal && dprReal.get ? dprReal.get.call(window) : 0) || 1; }
  try{ Object.defineProperty(window, 'devicePixelRatio', {configurable: true, get: function(){ return palco ? Math.min(Math.max(dpr(), 1.5), 2200 / largura()) : dpr(); }}); }catch(e){}

  /* ---------- Zoom ---------- */
  function base(){
    var w = palco.clientWidth - 20, h = palco.clientHeight - 90;
    return window.innerWidth < 700 ? w : Math.max(200, Math.min(w, h / 1.414));
  }
  function largura(){ return Math.round(base() * escala); }
  function limitar(z){ return Math.max(MIN, Math.min(MAX, z)); }
  function tamanho(){
    var W = largura(), H = Math.round(W * 1.414);
    /* Sem zoom, o gesto para o lado é só do livro (não deixa o navegador voltar de página) */
    palco.style.touchAction = escala <= 1.02 ? 'pan-y' : 'pan-x pan-y';
    folha.style.width = cv.style.width = W + 'px'; folha.style.height = cv.style.height = H + 'px';
  }
  /* Ponto da folha (0 a 1) que está sob x,y da tela; depois mantém esse ponto sob os dedos */
  function ponto(x, y){ var r = folha.getBoundingClientRect(); return {x: (x - r.left) / r.width, y: (y - r.top) / r.height}; }
  function manter(p, x, y){
    var r = folha.getBoundingClientRect();
    palco.scrollLeft += r.left + p.x * r.width - x; palco.scrollTop += r.top + p.y * r.height - y;
  }
  function redesenhar(){ if(window.__LIVRO) window.__LIVRO.redesenhar(); }
  function zoomEm(z, x, y){
    if(x === undefined){ var r = palco.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
    var p = ponto(x, y); escala = limitar(z); tamanho(); manter(p, x, y); redesenhar(); rotulo();
  }
  function rotulo(){
    var a = document.getElementById('aviso'); if(!a) return;
    a.textContent = 'Zoom ' + Math.round(escala * 100) + '%'; a.classList.add('on');
    clearTimeout(rotulo.t); rotulo.t = setTimeout(function(){ a.classList.remove('on'); }, 900);
  }

  /* ---------- Tela cheia ---------- */
  function telaCheia(){ trocandoTela = Date.now(); if(pai && pai.__livroTelaCheia) pai.__livroTelaCheia(); }
  window.__livroMudouTela = function(on){
    trocandoTela = Date.now(); escudo(false);
    if(botao){ botao.textContent = on ? '✕' : '⛶'; botao.title = on ? 'Sair da tela cheia' : 'Tela cheia'; botao.setAttribute('aria-label', botao.title); }
    try{ window.focus(); }catch(e){}
  };

  document.addEventListener('DOMContentLoaded', function(){
    palco = document.getElementById('palco'); folha = document.getElementById('folha'); cv = document.getElementById('cv');
    if(!palco || !folha || !cv || !window.__LIVRO){ palco = null; return; }
    window.__LARGURA = largura;
    var st = document.createElement('style');
    st.textContent = '#palco{justify-content:flex-start!important;overscroll-behavior:contain}html,body{overscroll-behavior:none}#folha{flex:none;margin:0 auto}#barra #btela{flex:none}' +
      '@media (max-width:640px){#barra{gap:5px;padding:0 6px}#barra button{min-width:33px;padding:0 5px}#pag{gap:4px;font-size:12px;white-space:nowrap}#pag input{width:44px}#zoom{gap:4px!important}#zf{display:none}}';
    document.head.appendChild(st);

    if(pai && pai.__livroTelaCheia){
      botao = document.createElement('button'); botao.id = 'btela'; botao.type = 'button'; botao.textContent = '⛶';
      botao.title = 'Tela cheia'; botao.setAttribute('aria-label', 'Tela cheia'); botao.onclick = telaCheia;
      document.getElementById('barra').appendChild(botao);
    }
    var b = function(id, fn){ var e = document.getElementById(id); if(e) e.onclick = fn; };
    b('zp', function(){ zoomEm(escala * 1.25); });
    b('zm', function(){ zoomEm(escala / 1.25); });
    b('zf', function(){ zoomEm(1); });

    /* Dois dedos: pinça. Um dedo: arrasta para o lado e troca de página (sem zoom). Toque duplo: aproxima ou volta. */
    var pinca = null, um = null, toque = null;
    function meio(t){ return {x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2, d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) || 1}; }
    palco.addEventListener('touchstart', function(e){
      e.stopImmediatePropagation();
      if(e.touches.length === 2){
        e.preventDefault(); var m = meio(e.touches);
        pinca = {d: m.d, z: escala, p: ponto(m.x, m.y)}; um = null; toque = null;
      } else if(e.touches.length === 1 && !pinca){ um = {x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now()}; }
    }, {capture: true, passive: false});
    palco.addEventListener('touchmove', function(e){
      if(!pinca) return;
      e.preventDefault(); if(e.touches.length < 2) return;
      var m = meio(e.touches); escala = limitar(pinca.z * m.d / pinca.d);
      tamanho(); manter(pinca.p, m.x, m.y); rotulo();
    }, {capture: true, passive: false});
    function fim(e){
      e.stopImmediatePropagation();
      if(pinca){ if(e.touches.length < 2 && !pinca.fim){ pinca.fim = 1; if(Math.abs(escala - 1) < .06) escala = 1; tamanho(); redesenhar(); } if(!e.touches.length) pinca = null; return; }
      if(!um || e.type === 'touchcancel'){ um = null; return; }
      var c = e.changedTouches[0], dx = c.clientX - um.x, dy = c.clientY - um.y, agora = Date.now(), curto = agora - um.t < 280; um = null;
      if(Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3 && escala <= 1.02){ window.__LIVRO.passar(dx < 0 ? 1 : -1); toque = null; return; }
      if(curto && Math.abs(dx) < 12 && Math.abs(dy) < 12){
        if(toque && agora - toque.t < 320 && Math.hypot(c.clientX - toque.x, c.clientY - toque.y) < 40){
          e.preventDefault(); toque = null; zoomEm(escala > 1.02 ? 1 : 2.2, c.clientX, c.clientY);
        } else toque = {t: agora, x: c.clientX, y: c.clientY};
      }
    }
    palco.addEventListener('touchend', fim, {capture: true, passive: false});
    palco.addEventListener('touchcancel', fim, {capture: true, passive: false});
    ['gesturestart', 'gesturechange'].forEach(function(n){ document.addEventListener(n, function(e){ e.preventDefault(); }, {passive: false}); });

    /* Computador: pinça no touchpad ou Ctrl + rodinha */
    var tw; palco.addEventListener('wheel', function(e){
      if(!e.ctrlKey && !e.metaKey) return;
      e.preventDefault(); var p = ponto(e.clientX, e.clientY);
      escala = limitar(escala * Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * .006)); tamanho(); manter(p, e.clientX, e.clientY); rotulo();
      clearTimeout(tw); tw = setTimeout(redesenhar, 140);
    }, {passive: false});
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && pai && pai.document.querySelector('.player.livro-cheio')) telaCheia(); });
    tamanho(); redesenhar();
  });
})();
