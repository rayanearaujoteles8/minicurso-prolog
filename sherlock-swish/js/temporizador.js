/* Temporizador dos desafios. Fica no próprio slide (opção `tempo: segundos` em folha(...)).
   T ou clique inicia e pausa; R zera; − e + mudam o tempo de 15 em 15 segundos. Conta pelo
   relógio (não por quadros), para não atrasar; ao sair do slide, para e volta ao tempo cheio.
   No fim toca um sino (síntese local, sem arquivo), que dá para silenciar no próprio relógio. */
(function () {
  'use strict';
  var palco = document.getElementById('palco'), E = {}, idNaTela = null, relogio = null, audio = null;
  var mudo = false;
  try { mudo = localStorage.getItem('flashclip-sino') === '0'; } catch (e) { /* sem armazenamento */ }

  function caixa(id) { return palco.querySelector('.slide[data-id="' + id + '"] .crono'); }
  function est(id) {
    var c = caixa(id);
    if (!c) return null;
    if (!E[id]) E[id] = { total: +c.dataset.seg, resta: +c.dataset.seg * 1000, ate: 0, on: false, fim: false };
    return E[id];
  }
  function agora(s) { return s.on ? Math.max(0, s.ate - Date.now()) : s.resta; }
  function mmss(ms) { var t = Math.ceil(ms / 1000); return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); }

  function pintar(id) {
    var c = caixa(id), s = est(id);
    if (!s) return;
    var ms = agora(s), texto = mmss(ms);
    var d = c.querySelector('.crono__t');
    if (d.textContent !== texto) d.textContent = texto;
    c.style.setProperty('--f', Math.min(1, ms / (s.total * 1000)).toFixed(4));
    var r = s.fim ? 'tempo esgotado' : s.on ? 'pausar' : ms < s.total * 1000 ? 'continuar' : 'iniciar';
    c.querySelector('.crono__r').textContent = r;
    c.classList.toggle('crono--on', s.on);
    c.classList.toggle('crono--perto', !s.fim && ms <= 10000 && ms < s.total * 1000);
    c.classList.toggle('crono--fim', s.fim);
    c.classList.toggle('crono--mudo', mudo);
    c.querySelector('[data-c="som"]').textContent = mudo ? 'sino desligado' : 'sino ligado';
  }
  function avisar() { if (window.DECK && window.DECK.aoMudar) window.DECK.aoMudar(); }

  function prepararAudio() {
    var A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    try { if (!audio) audio = new A(); if (audio.state === 'suspended') audio.resume(); } catch (e) { audio = null; }
  }
  /* duas badaladas de sino: parciais inarmônicas com queda longa */
  function sino() {
    if (mudo || !audio) return;
    [0, .9].forEach(function (atraso, n) {
      var base = n ? 392 : 494, t0 = audio.currentTime + .02 + atraso;
      [[1, .34], [2.01, .18], [2.74, .12], [4.1, .06]].forEach(function (p) {
        var o = audio.createOscillator(), g = audio.createGain();
        o.frequency.value = base * p[0];
        g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(p[1], t0 + .008);
        g.gain.exponentialRampToValueAtTime(.0005, t0 + 2.4 / Math.sqrt(p[0]));
        o.connect(g); g.connect(audio.destination); o.start(t0); o.stop(t0 + 2.5);
      });
    });
  }

  function bater() {
    var s = idNaTela && est(idNaTela);
    if (!s || !s.on) { clearInterval(relogio); relogio = null; return; }
    if (agora(s) <= 0) { s.on = false; s.resta = 0; s.fim = true; sino(); pintar(idNaTela); avisar(); return; }
    pintar(idNaTela);
  }
  function alternar() {
    var s = idNaTela && est(idNaTela);
    if (!s) return false;
    prepararAudio();
    if (s.on) { s.resta = agora(s); s.on = false; }
    else {
      if (s.fim) { s.fim = false; s.resta = s.total * 1000; }
      s.ate = Date.now() + s.resta; s.on = true;
      if (!relogio) relogio = setInterval(bater, 100);
    }
    pintar(idNaTela); avisar();
    return true;
  }
  function zerar(id, quieto) {
    var s = est(id || idNaTela);
    if (!s) return false;
    s.on = false; s.fim = false; s.resta = s.total * 1000;
    pintar(id || idNaTela); if (!quieto) avisar();
    return true;
  }
  function somar(seg) {
    var s = idNaTela && est(idNaTela);
    if (!s) return false;
    var ms = Math.max(15000, Math.min(1800000, agora(s) + seg * 1000));
    if (!s.on && s.resta === s.total * 1000) s.total = Math.round(ms / 1000);   /* parado e cheio: muda o tempo do desafio */
    s.fim = false; s.resta = ms;
    if (s.on) s.ate = Date.now() + ms;
    s.total = Math.max(s.total, Math.ceil(ms / 1000));
    pintar(idNaTela); avisar();
    return true;
  }

  palco.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.crono button') : null;
    if (!b) return;
    var c = b.dataset.c;
    if (c === 'ir') alternar();
    else if (c === 'zerar') zerar();
    else if (c === 'mais') somar(15);
    else if (c === 'menos') somar(-15);
    else if (c === 'som') { mudo = !mudo; try { localStorage.setItem('flashclip-sino', mudo ? '0' : '1'); } catch (x) { /* vale só agora */ } pintar(idNaTela); }
    if (e.detail) b.blur();                     /* clique de mouse: o Espaço continua passando slide */
  });
  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    if (window.DECK.organizando() || (window.LONDRES && window.LONDRES.naPorta())) return;
    if (!document.getElementById('ajuda').hidden || !document.getElementById('controle').hidden) return;
    if (e.target && e.target.closest && e.target.closest('input, textarea, select')) return;
    var k = e.key.toLowerCase(), feito = k === 't' ? alternar() : k === 'r' ? zerar() : k === '+' || k === '=' ? somar(15) : k === '-' ? somar(-15) : false;
    if (feito) e.preventDefault();
  });

  function aoTrocar() {
    var id = document.body.dataset.slide;
    if (id === idNaTela) return;
    if (idNaTela && est(idNaTela)) zerar(idNaTela, true);
    idNaTela = id;
    if (est(id)) pintar(id);
  }
  new MutationObserver(aoTrocar).observe(document.body, { attributes: true, attributeFilter: ['data-slide'] });
  aoTrocar();

  window.TEMPO = {
    alternar: alternar, zerar: function () { return zerar(); }, somar: somar,
    estado: function () {
      var id = document.body.dataset.slide, s = est(id);
      return s ? { r: Math.ceil(agora(s) / 1000), on: s.on, fim: s.fim, total: s.total } : null;
    }
  };
})();
