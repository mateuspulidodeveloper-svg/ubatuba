'use strict';
/* ===== Gráficos e diagramas em SVG (cores do tema, funcionam no modo escuro) ===== */
var GRAF = {};

/* barras verticais: {titulo, dados:[[rótulo, valor]], unidade, fonte, destaque:índice} */
GRAF.barras = function (o) {
  var W = 360, H = 230, ml = 34, mb = 30, mt = 18, n = o.dados.length, mx = Math.max.apply(null, o.dados.map(function (d) { return d[1]; }));
  var topo = Math.ceil(mx / 50) * 50, bw = (W - ml - 8) / n, h = '';
  for (var t = 0; t <= 4; t++) {
    var v = topo * t / 4, y = H - mb - (H - mb - mt) * t / 4;
    h += '<line x1="' + ml + '" x2="' + (W - 4) + '" y1="' + y + '" y2="' + y + '" stroke="var(--linha)" stroke-width="1"/><text x="' + (ml - 4) + '" y="' + (y + 4) + '" text-anchor="end" font-size="10" fill="var(--tx2)">' + Math.round(v) + '</text>';
  }
  o.dados.forEach(function (d, i) {
    var bh = (H - mb - mt) * d[1] / topo, x = ml + i * bw + bw * .15, y = H - mb - bh, cor = i === o.destaque ? 'var(--ouro)' : 'var(--mar)';
    h += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (bw * .7).toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="3" fill="' + cor + '"><title>' + esc(d[0] + ': ' + d[1] + ' ' + (o.unidade || '')) + '</title></rect>' +
      '<text x="' + (x + bw * .35).toFixed(1) + '" y="' + (y - 3).toFixed(1) + '" text-anchor="middle" font-size="9" fill="var(--tx2)">' + d[1] + '</text>' +
      '<text x="' + (x + bw * .35).toFixed(1) + '" y="' + (H - mb + 14) + '" text-anchor="middle" font-size="10" fill="var(--tx)">' + esc(d[0]) + '</text>';
  });
  return '<figure class="graf"><figcaption>' + esc(o.titulo) + '</figcaption><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.titulo) + '">' + h + '</svg>' +
    (o.fonte ? '<div class="graf-fonte">' + esc(o.fonte) + '</div>' : '') + '</figure>';
};

/* linha com anos proporcionais: {titulo, dados:[[ano, valor, rótulo]], fonte} */
GRAF.linha = function (o) {
  var W = 360, H = 220, ml = 46, mr = 16, mt = 22, mb = 28, d = o.dados;
  var x0 = d[0][0], x1 = d[d.length - 1][0], mx = Math.max.apply(null, d.map(function (p) { return p[1]; })), topo = Math.ceil(mx / 20000) * 20000;
  function X(a) { return ml + (W - ml - mr) * (a - x0) / (x1 - x0); }
  function Y(v) { return H - mb - (H - mb - mt) * v / topo; }
  var h = '';
  for (var t = 0; t <= 4; t++) { var v = topo * t / 4; h += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="var(--linha)"/><text x="' + (ml - 4) + '" y="' + (Y(v) + 4) + '" text-anchor="end" font-size="10" fill="var(--tx2)">' + (v / 1000) + ' mil</text>'; }
  h += '<path d="M' + d.map(function (p) { return X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join('L') + '" fill="none" stroke="var(--mata)" stroke-width="3" stroke-linejoin="round"/>';
  h += '<path d="M' + X(x0) + ' ' + Y(0) + 'L' + d.map(function (p) { return X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join('L') + 'L' + X(x1) + ' ' + Y(0) + 'Z" fill="var(--mata)" opacity=".12"/>';
  d.forEach(function (p, i) {
    h += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" fill="var(--card)" stroke="var(--mata)" stroke-width="3"/>' +
      '<text x="' + X(p[0]) + '" y="' + (Y(p[1]) - 10) + '" text-anchor="' + (i === d.length - 1 ? 'end' : i === 0 ? 'start' : 'middle') + '" font-size="10" font-weight="700" fill="var(--tx)">' + esc(p[2] || p[1].toLocaleString('pt-BR')) + '</text>' +
      '<text x="' + X(p[0]) + '" y="' + (H - mb + 15) + '" text-anchor="middle" font-size="10" fill="var(--tx2)">' + p[0] + '</text>';
  });
  if (o.marco) h += '<line x1="' + X(o.marco[0]) + '" x2="' + X(o.marco[0]) + '" y1="' + mt + '" y2="' + (H - mb) + '" stroke="var(--ouro)" stroke-dasharray="4 4"/><text x="' + (X(o.marco[0]) + 4) + '" y="' + (mt + 8) + '" font-size="9" fill="var(--ouro2)">' + esc(o.marco[1]) + '</text>';
  return '<figure class="graf"><figcaption>' + esc(o.titulo) + '</figcaption><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.titulo) + '">' + h + '</svg>' + (o.fonte ? '<div class="graf-fonte">' + esc(o.fonte) + '</div>' : '') + '</figure>';
};

/* mapa esquemático das praias, de norte (topo) a sul; acende conforme a torre das praias */
GRAF.praias = function () {
  var P = PRAIAS_NS, n = P.length, rec = (ST.torres.praias && ST.torres.praias.rec) || 0, W = 360, passo = 27, H = 60 + n * passo;
  var pts = P.map(function (p, i) { var y = 40 + i * passo; return [150 + 46 * Math.sin(i / 2.3) + (i < 10 ? 20 : i > 15 ? -10 : 0), y]; });
  var costa = 'M0 0H' + pts[0][0] + pts.map(function (q, i) { return (i ? 'L' : 'L') + q[0].toFixed(0) + ' ' + q[1]; }).join('') + 'L' + pts[n - 1][0] + ' ' + H + 'H0Z';
  var h = '<rect width="' + W + '" height="' + H + '" fill="var(--mar-c)"/><path d="' + costa + '" fill="var(--mata)" opacity=".85"/>' +
    '<path d="M' + pts.map(function (q) { return q[0].toFixed(0) + ' ' + q[1]; }).join('L') + '" fill="none" stroke="var(--areia2)" stroke-width="6" stroke-linejoin="round"/>' +
    '<text x="12" y="24" font-size="11" font-weight="700" fill="#fff">PARATY (RJ) ↑</text><text x="12" y="' + (H - 10) + '" font-size="11" font-weight="700" fill="#fff">↓ CARAGUATATUBA</text>' +
    '<text x="30" y="' + (H / 2) + '" font-size="13" font-weight="800" fill="#fff" opacity=".8" transform="rotate(-90 30 ' + (H / 2) + ')">SERRA DO MAR</text>';
  pts.forEach(function (q, i) {
    var aceso = i < rec, reg = P[i][1];
    h += '<circle cx="' + q[0].toFixed(0) + '" cy="' + q[1] + '" r="' + (aceso ? 7 : 5) + '" fill="' + (aceso ? 'var(--ouro)' : 'var(--card)') + '" stroke="var(--mar2)" stroke-width="2"/>' +
      '<text x="' + (q[0] + 14).toFixed(0) + '" y="' + (q[1] + 4) + '" font-size="12" font-weight="' + (aceso ? 800 : 600) + '" fill="var(--tx)">' + esc(P[i][0]) + '</text>' +
      (i === 0 || P[i - 1][1] !== reg ? '<text x="' + (W - 10) + '" y="' + (q[1] + 4) + '" text-anchor="end" font-size="10" font-weight="700" fill="var(--mar2)">' + reg.toUpperCase() + '</text>' : '');
  });
  return '<figure class="graf"><figcaption>Mapa esquemático das praias (fora de escala) · ' + rec + ' de ' + n + ' acesas na Torre</figcaption><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Mapa das praias de Ubatuba">' + h + '</svg>' +
    '<div class="graf-fonte">As praias acendem conforme você avança na Torre "Praias de norte a sul".</div></figure>';
};

/* corte da serra ao mar */
GRAF.serraMar = function () {
  var h = '<defs><linearGradient id="gCorteMar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2aa7c4"/><stop offset="1" stop-color="#0a5a78"/></linearGradient></defs>' +
    '<rect width="360" height="210" fill="var(--mar-c)"/>' +
    '<path d="M0 150L0 30Q30 18 55 40T110 80Q140 100 170 122L205 140L240 146L270 150L360 150V210H0Z" fill="#2f7d4f"/>' +
    '<path d="M0 150L0 60Q40 50 80 76T150 118L205 140L240 146L270 150V210H0Z" fill="#256b42"/>' +
    '<path d="M205 140L240 146L270 150L272 156L200 156Z" fill="#9fb7a6"/>' +
    '<path d="M240 146Q262 148 284 152L300 156L240 156Z" fill="#e8cf98"/>' +
    '<path d="M270 150L360 150V210H230Z" fill="url(#gCorteMar)"/>' +
    '<path d="M300 150q6-14 16-12 8 6 6 12z" fill="#8a8476"/><path d="M332 150q6-20 18-18 8 8 4 18z" fill="#4f9a62"/>' +
    '<path d="M110 82Q150 112 205 142" fill="none" stroke="#6cc6de" stroke-width="3"/>';
  var R = _R('corte'); for (var i = 0; i < 26; i++) { var x = 8 + i * 7.5, y = 34 + i * 4.3 + (i > 10 ? 6 : 0); if (x > 200) break; h += '<circle cx="' + x.toFixed(0) + '" cy="' + (y - 6 - R() * 6).toFixed(0) + '" r="' + (5 + R() * 3).toFixed(1) + '" fill="#3f9a5a"/>'; }
  var et = [[40, 22, 'Floresta da encosta'], [138, 84, 'Rio'], [222, 147, 'Manguezal (foz do rio)'], [258, 144, 'Restinga e jundu'], [288, 152, 'Praia'], [312, 144, 'Costão'], [342, 133, 'Ilha'], [320, 190, 'Mar']];
  et.forEach(function (e, i) { h += '<circle cx="' + e[0] + '" cy="' + e[1] + '" r="7" fill="var(--ouro)" stroke="#fff" stroke-width="1.5"/><text x="' + e[0] + '" y="' + (e[1] + 3.5) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#2e1d00">' + (i + 1) + '</text>'; });
  var leg = '<ol class="graf-leg">' + et.map(function (e) { return '<li>' + esc(e[2]) + '</li>'; }).join('') + '</ol>';
  return '<figure class="graf"><figcaption>Da serra ao mar: corte simplificado (fora de escala)</figcaption><svg viewBox="0 0 360 210" role="img" aria-label="Corte da serra ao mar">' + h + '</svg>' + leg + '</figure>';
};

/* faixas de épocas para a linha do tempo */
var EPOCAS = [
  { n: 'Indígenas e jesuítas', de: 1500, ate: 1600, cor: '#4f9a62' },
  { n: 'Vila colonial', de: 1600, ate: 1800, cor: '#b5532f' },
  { n: 'Café e escravidão', de: 1800, ate: 1880, cor: '#8a6440' },
  { n: 'Isolamento', de: 1880, ate: 1970, cor: '#6e7f8a' },
  { n: 'Estrada e turismo', de: 1970, ate: 2100, cor: '#0b5f7a' }
];
function epocaDe(k) { var a = anoNum(k); for (var i = 0; i < EPOCAS.length; i++) if (a >= EPOCAS[i].de && a < EPOCAS[i].ate) return i; return EPOCAS.length - 1; }

/* som de exemplo do fandango (sintetizado: tamancos e cordas dedilhadas) */
SOM.dedilhar = function (f, quando, vol) {
  try {
    var c = this.c(), sr = c.sampleRate, n = Math.floor(sr * 1.2), buf = c.createBuffer(1, n, sr), d = buf.getChannelData(0), per = Math.floor(sr / f), ring = new Float32Array(per);
    for (var i = 0; i < per; i++) ring[i] = Math.random() * 2 - 1;
    for (i = 0; i < n; i++) { var j = i % per, a = ring[j], b = ring[(j + 1) % per]; d[i] = a; ring[j] = (a + b) * .497; }
    var s = c.createBufferSource(), g = c.createGain(); s.buffer = buf; g.gain.value = vol || .25; s.connect(g); g.connect(c.destination); s.start(quando);
  } catch (e) { }
};
SOM.batida = function (quando, forte) {
  try {
    var c = this.c(), n = Math.floor(c.sampleRate * .09), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'lowpass'; f.frequency.value = 900; g.gain.value = forte ? .9 : .5;
    s.buffer = buf; s.connect(f); f.connect(g); g.connect(c.destination); s.start(quando);
  } catch (e) { }
};
SOM.fandango = function (tipo) {
  if (!(window.AudioContext || window.webkitAudioContext)) { toast('Som indisponível neste aparelho'); return; }
  var c = this.c(), t0 = c.currentTime + .1, notas = [196, 247, 294, 247, 220, 262, 330, 262];
  if (tipo === 'batido') {
    for (var k = 0; k < 4; k++) { for (var b = 0; b < 6; b++) { var t = t0 + k * 1.05 + b * .175; if (b === 0 || b === 3) this.batida(t, b === 0); if (b === 1 || b === 4 || b === 5) this.batida(t, false); } this.dedilhar(notas[k * 2], t0 + k * 1.05, .22); this.dedilhar(notas[k * 2 + 1], t0 + k * 1.05 + .525, .18); }
  } else {
    for (var m = 0; m < 6; m++) { var tt = t0 + m * .9; this.dedilhar(notas[m % notas.length] / 2, tt, .26); this.dedilhar(notas[(m + 2) % notas.length], tt + .3, .16); this.dedilhar(notas[(m + 4) % notas.length], tt + .6, .16); }
  }
};
