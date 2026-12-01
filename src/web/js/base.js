'use strict';
/* ===== Helpers gerais do app Ubatuba: História ===== */
var PFX = 'ub_';
function lsGet(k, d) { try { var v = localStorage.getItem(PFX + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
function lsSet(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) { } }
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function hashStr(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
/* aleatório com semente (mulberry32) — desenhos estáveis */
function _R(seed) {
  var s = (typeof seed === 'number' ? seed : hashStr(seed)) >>> 0 || 1;
  return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function embaralhar(a, r) { r = r || Math.random; a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function sortear(a, r) { return a[Math.floor((r || Math.random)() * a.length)]; }
function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
function hoje() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function diasEntre(a, b) { return Math.round((new Date(b) - new Date(a)) / 864e5); }
function ponte() { return window.UbatubaApp || null; }

/* ---------- estado salvo ---------- */
var ST = {
  visitas: lsGet('visitas', {}),   // páginas abertas  {id: n}
  vistos: lsGet('vistos', {}),     // páginas com argumento {"id:arg": 1}
  pgOk: lsGet('pgOk', {}),         // páginas com ★ (teste)
  xp: lsGet('xp', 0),
  moedas: lsGet('moedas', 30),
  conq: lsGet('conq', {}),
  torres: lsGet('torres', {}),     // {id: {rec, nivel}}
  leitner: lsGet('leitner', {}),   // {qid: {b, t, q}}
  desafio: lsGet('desafio', { dia: '', seq: 0, feito: '' }),
  mapa: lsGet('mapa', { ilha: 'porto', visit: {}, band: {}, barco: 'canoa', barcos: { canoa: 1 }, pr: {} }),
  cfg: lsGet('cfg', { tema: 'auto', voz: 1, som: 1 }),
  quiz: lsGet('quiz', { rec: {} }),
  jogos: lsGet('jogos', {})
};
function salvar(k) { lsSet(k, ST[k]); }
function ganharXp(n) { ST.xp += n; salvar('xp'); }
function ganharMoedas(n) { ST.moedas = Math.max(0, ST.moedas + n); salvar('moedas'); atualizarMoedas(); }
function atualizarMoedas() { var el = $('#tMoedas'); if (el) el.innerHTML = '<span class="moeda"></span>' + ST.moedas; }

/* ---------- vibração, aviso, voz ---------- */
function vibrar(ms) {
  ms = ms || 18;
  try { var p = ponte(); if (p) p.vibrar(ms); else if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { }
}
var _toastT = 0;
function toast(msg) {
  var t = $('#toast'); if (!t) return;
  t.textContent = msg; t.classList.add('on');
  clearTimeout(_toastT); _toastT = setTimeout(function () { t.classList.remove('on'); }, 2200);
}
function falar(txt) {
  try {
    var p = ponte();
    if (p) { p.vozVelocidade(ST.cfg.voz || 1); p.falar(txt); return true; }
    if (window.speechSynthesis) {
      speechSynthesis.cancel();
      var partes = String(txt).match(/[^.!?]+[.!?]*/g) || [txt];
      partes.forEach(function (pt) { var u = new SpeechSynthesisUtterance(pt); u.lang = 'pt-BR'; u.rate = ST.cfg.voz || 1; speechSynthesis.speak(u); });
      return true;
    }
  } catch (e) { }
  toast('Leitura em voz alta indisponível');
  return false;
}
function calar() { try { var p = ponte(); if (p) p.calar(); else if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { } }
function compartilhar(t) {
  try { var p = ponte(); if (p) { p.compartilhar(t); return; } if (navigator.share) { navigator.share({ text: t }).catch(function () { }); return; } } catch (e) { }
  toast('Compartilhamento indisponível aqui');
}

/* ---------- folha de baixo para cima ---------- */
var _sheetFechar = null;
function abrirSheet(html, aoFechar) {
  var c = $('#sheetC'); c.innerHTML = html; c.scrollTop = 0; _sheetT = Date.now();
  $('#sheet').classList.add('on'); $('#veu').classList.add('on');
  _sheetFechar = aoFechar || null;
  if (window.ligarEventos) ligarEventos(c);
  return c;
}
var _sheetT = 0;
function sheetAberta() { return $('#sheet').classList.contains('on'); }
function fecharSheet() {
  $('#sheet').classList.remove('on'); $('#veu').classList.remove('on');
  var f = _sheetFechar; _sheetFechar = null; if (f) f();
}

/* ---------- celebração curta (estrela, bandeira, barco novo) ---------- */
function celebrar(simbolo, texto) {
  try {
    var d = document.createElement('div'), cores = ['#e7b23a', '#2fb6a3', '#d8402a', '#7b3fa0', '#4fb3d1', '#8ee05a'], h = '';
    for (var i = 0; i < 22; i++) {
      var a = Math.PI * 2 * i / 22, r = 110 + (i % 3) * 40;
      h += '<i style="background:' + cores[i % cores.length] + ';--x:' + Math.round(Math.cos(a) * r) + 'px;--y:' + Math.round(Math.sin(a) * r) + 'px;animation-delay:' + (i % 4) * 30 + 'ms"></i>';
    }
    d.className = 'celebra'; d.innerHTML = h + '<b>' + simbolo + '</b><span>' + esc(texto || '') + '</span>';
    document.body.appendChild(d); vibrar(30);
    setTimeout(function () { d.classList.add('sai'); }, 1300);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 1700);
  } catch (e) { }
}

/* ---------- ícones SVG ---------- */
var ICONES = {
  casa: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  livro: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 21V5"/><path d="M8 7h8"/>',
  ancora: '<circle cx="12" cy="5" r="2"/><path d="M12 7v14"/><path d="M5 13a7 7 0 0014 0"/><path d="M8 10h8"/>',
  jogo: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/>',
  grafico: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  voltar: '<path d="M15 5l-7 7 7 7"/>',
  busca: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  som: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>',
  mudo: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',
  ouvir: '<path d="M3 14v-2a9 9 0 0118 0v2"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/>',
  estrela: '<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>',
  check: '<path d="M4 12l5 5L20 6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  fogo: '<path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-3 2-4 2-6 2 1 3 2 3-4z"/>',
  trofeu: '<path d="M7 4h10v5a5 5 0 01-10 0z"/><path d="M7 6H4a3 3 0 003 4M17 6h3a3 3 0 01-3 4"/><path d="M12 14v4M8 21h8"/>',
  barco: '<path d="M3 15h18l-3 5H6z"/><path d="M12 3v12"/><path d="M12 4l6 9h-6"/>',
  onda: '<path d="M2 12c3-3 5-3 7 0s4 3 7 0 4-3 6 0"/><path d="M2 18c3-3 5-3 7 0s4 3 7 0 4-3 6 0"/>',
  folha: '<path d="M5 19c0-9 6-14 15-15-1 9-6 15-15 15z"/><path d="M5 19l8-8"/>',
  pessoa: '<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
  predio: '<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6M8 11h.01M16 11h.01"/>',
  lista: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  raio: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
  partilha: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  config: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 01-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 010-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 014 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 010 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  seta: '<path d="M9 5l7 7-7 7"/>',
  mais: '<path d="M12 5v14M5 12h14"/>',
  menos: '<path d="M5 12h14"/>',
  alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  bandeira: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  torre: '<path d="M7 21V8h10v13M5 8h14M9 8V4h6v4M10 13h4M10 17h4"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  repetir: '<path d="M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5"/>',
  cartas: '<rect x="3" y="6" width="12" height="15" rx="2"/><path d="M9 3h10a2 2 0 012 2v13"/>',
  pausa: '<path d="M8 5v14M16 5v14"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  loja: '<path d="M4 9l2-5h12l2 5"/><path d="M4 9h16v11H4z"/><path d="M9 20v-6h6v6"/>',
  ampulheta: '<path d="M6 3h12M6 21h12M7 3c0 5 10 7 10 9s-10 4-10 9M17 3c0 5-10 7-10 9s10 4 10 9"/>',
  viola: '<circle cx="9" cy="15" r="5"/><circle cx="9" cy="15" r="1.5"/><path d="M12.5 11.5L20 4M18 3l3 3"/>',
  bussola: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  letra: '<path d="M4 20L10 4h1l6 16M6.5 14h8"/><path d="M18 20v-6a2 2 0 014 0v6"/>'
};
function ic(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + (ICONES[n] || '') + '</svg>'; }
function sec(t, link) {
  return '<div class="sec"><h2>' + esc(t) + '</h2>' + (link ? '<button class="sec-l" data-go="' + link[0] + '" data-push="1">' + esc(link[1]) + ' ›</button>' : '') + '</div>';
}
function barra(p) { return '<div class="barra"><i style="width:' + Math.max(0, Math.min(100, p)) + '%"></i></div>'; }
function anel(p, cor) {
  var r = 38, c = 2 * Math.PI * r, o = c * (1 - p / 100);
  return '<svg class="anel" viewBox="0 0 86 86"><circle cx="43" cy="43" r="' + r + '" fill="none" stroke="var(--linha)" stroke-width="8"/>' +
    '<circle cx="43" cy="43" r="' + r + '" fill="none" stroke="' + (cor || 'var(--mata)') + '" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + o.toFixed(1) + '" transform="rotate(-90 43 43)"/>' +
    '<text x="43" y="49" text-anchor="middle" font-family="Inter" font-weight="700" font-size="19" fill="var(--tx)">' + Math.round(p) + '%</text></svg>';
}

/* ---------- sons sintetizados (Web Audio): ondas, gaivotas, acertos ---------- */
var SOM = {
  ctx: null, ondas: null,
  ok: function () { return ST.cfg.som && (window.AudioContext || window.webkitAudioContext); },
  c: function () { if (!this.ctx) { var A = window.AudioContext || window.webkitAudioContext; this.ctx = new A(); } if (this.ctx.state === 'suspended') this.ctx.resume(); return this.ctx; },
  tom: function (f, d, tipo, vol, f2) {
    if (!this.ok()) return;
    try {
      var c = this.c(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
      o.type = tipo || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || .12, t + .02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + .05);
    } catch (e) { }
  },
  acerto: function () { this.tom(660, .12, 'triangle', .12); var s = this; setTimeout(function () { s.tom(990, .18, 'triangle', .12); }, 90); },
  erro: function () { this.tom(220, .25, 'sawtooth', .06, 140); },
  moeda: function () { this.tom(1320, .08, 'square', .05); var s = this; setTimeout(function () { s.tom(1760, .14, 'square', .05); }, 70); },
  gaivota: function () {
    if (!this.ok()) return;
    var s = this, n = 2 + Math.floor(Math.random() * 3);
    for (var i = 0; i < n; i++) (function (i) { setTimeout(function () { s.tom(1500 + Math.random() * 300, .22, 'sine', .035, 900); }, i * 260); })(i);
  },
  iniciarOndas: function () {
    if (!this.ok() || this.ondas) return;
    try {
      var c = this.c(), n = 2 * c.sampleRate, buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0), ult = 0;
      for (var i = 0; i < n; i++) { var w = Math.random() * 2 - 1; ult = (ult + .02 * w) / 1.02; d[i] = ult * 3.5; }
      var src = c.createBufferSource(); src.buffer = buf; src.loop = true;
      var f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700;
      var g = c.createGain(); g.gain.value = .0;
      var lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = .12; lg.gain.value = .12;
      lfo.connect(lg); lg.connect(g.gain);
      var base = c.createConstantSource ? c.createConstantSource() : null;
      if (base) { base.offset.value = .16; base.connect(g.gain); base.start(); }
      src.connect(f); f.connect(g); g.connect(c.destination); src.start(); lfo.start();
      this.ondas = { src: src, lfo: lfo, base: base, g: g };
      var s = this; this._gv = setInterval(function () { if (Math.random() < .35) s.gaivota(); }, 7000);
    } catch (e) { }
  },
  pararOndas: function () {
    if (!this.ondas) return;
    try { this.ondas.src.stop(); this.ondas.lfo.stop(); if (this.ondas.base) this.ondas.base.stop(); } catch (e) { }
    this.ondas = null; clearInterval(this._gv);
  }
};
