'use strict';
/* ===== Compartilhar fatos confirmados em animações curtas =====
   Só entra o que tem fonte e não tem selo de dúvida ("segundo a tradição" ou "fontes divergem").
   As animações são desenhadas num <canvas> 720x1280 (formato de stories) e exportadas como
   vídeo WebM (MediaRecorder), GIF (codificador próprio, abaixo) ou imagem PNG. */

/* ---------- fatos confirmados, com fonte ---------- */
var FATOS_OK = [
  { id: 'vila1637', curto: 'Ubatuba vira vila (28 de outubro).', t: 'Ubatuba virou vila em 28 de outubro de 1637, por uma provisão do governo da capitania.', n: 1637, rot: 'o ano em que Ubatuba virou vila', ano: 1637, pg: 'h_fundacao', fonte: 'IBGE — histórico do município', foto: 'matriz' },
  { id: 'staden', curto: 'Hans Staden é capturado pelos Tupinambá.', t: 'Em 1554, o alemão Hans Staden foi capturado pelos Tupinambá e levado para a região de Ubatuba. Contou tudo num livro de 1557.', ano: 1554, pg: 'h_staden', fonte: 'Hans Staden, "Duas viagens ao Brasil" (1557)', foto: 'tupinamba' },
  { id: 'anchieta', curto: 'Anchieta fica em Iperoig como refém, na negociação de paz.', t: 'Em 1563, José de Anchieta ficou em Iperoig como refém durante a negociação de paz, até 14 de setembro.', ano: 1563, pg: 'h_iperoig', fonte: 'Estudo sobre a estadia de Anchieta em Iperoig (ULPGC)', foto: 'anchieta' },
  { id: 'cafe', curto: 'O café faz Ubatuba crescer.', t: 'Na primeira metade do século XIX, o café foi o grande responsável pelo crescimento de Ubatuba.', ano: 1830, rotAno: 'séc. XIX', pg: 'h_cafe', fonte: 'IBGE — histórico do município', foto: 'sobrado' },
  { id: 'sobrado', curto: 'É construído o Sobradão do Porto.', t: 'O Sobradão do Porto é de 1846, do tempo do café. É tombado e, desde 1987, é a sede da Fundart.', ano: 1846, pg: 'h_cafe', fonte: 'Condephaat — Sobrado do Porto', foto: 'sobrado' },
  { id: 'paco', curto: 'O Paço da Nóbrega vira Câmara Municipal.', t: 'O Paço da Nóbrega foi Câmara Municipal a partir de 1864 e é tombado desde 1985.', ano: 1864, pg: 'c_patrimonio', fonte: 'Condephaat — Edifício Paço da Nóbrega', foto: 'paco' },
  { id: 'lagoinha', t: 'As Ruínas da Lagoinha são de um engenho de 1828 e foram tombadas em 1985. Lembram o trabalho escravizado.', ano: 1828, pg: 'h_escravidao', fonte: 'Condephaat — Res. 69/1985', foto: 'lagoinha' },
  { id: 'rebeliao', curto: 'Rebelião no presídio da Ilha Anchieta (20 de junho).', t: 'Em 20 de junho de 1952, presos se rebelaram no presídio da Ilha Anchieta, num dos episódios mais marcantes da história da cidade.', ano: 1952, pg: 'h_ilha_anchieta', fonte: 'Revista de História (USP) — Rebelião da Ilha Anchieta em 1952', foto: 'presidio' },
  { id: 'parque', curto: 'A Ilha Anchieta vira Parque Estadual.', t: 'A Ilha Anchieta é Parque Estadual desde 1977.', ano: 1977, pg: 'h_ilha_anchieta', fonte: 'Decreto estadual nº 9.629/1977', foto: 'presidio' },
  { id: 'tamar', curto: 'O Projeto TAMAR começa em Ubatuba.', t: 'O Projeto TAMAR trabalha em Ubatuba desde 1991, na primeira base em área de alimentação de tartarugas.', ano: 1991, pg: 'h_ciencia', fonte: 'Projeto TAMAR — base de Ubatuba', foto: 'tartaruga' },
  { id: 'aves', t: 'Um estudo científico documentou 417 espécies de aves em Ubatuba; 60 estão ameaçadas ou quase ameaçadas no Estado.', n: 417, rot: 'espécies de aves documentadas', pg: 'n_aves_ubatuba', fonte: 'Simpson, Cavarzere e Simpson (2012), Papéis Avulsos de Zoologia', foto: 'saira' },
  { id: 'praias', t: 'A Secretaria Municipal de Turismo lista 102 praias em Ubatuba, do Camburi (norte) às Galhetas (sul).', n: 102, rot: 'praias, segundo a Prefeitura', pg: 'g_praias', fonte: 'Secretaria Municipal de Turismo de Ubatuba', foto: 'couves' },
  { id: 'cerco', t: 'O cerco flutuante chegou a Ilhabela em 1920, com imigrantes japoneses. Em Ubatuba, o primeiro registro é de 1942.', ano: 1942, pg: 'c_pesca', fonte: 'Projeto TAMAR — cercos flutuantes em Ubatuba', foto: 'canoa' },
  { id: 'guarani', curto: 'É homologada a TI Boa Vista (Guarani Mbya).', t: 'A Terra Indígena Boa Vista do Sertão do Promirim, dos Guarani Mbya, foi homologada em 14 de abril de 1987.', ano: 1987, pg: 'c_guarani', fonte: 'Decreto nº 94.220/1987', foto: 'cestaria' },
  { id: 'tpa', curto: 'Começa a cobrança da taxa ambiental.', t: 'A taxa ambiental (TPA) foi criada por lei em 2017 e começou a ser cobrada de veículos de visitantes em fevereiro de 2023.', ano: 2023, pg: 'p_tpa', fonte: 'Lei municipal nº 4.049/2017', foto: 'ubatubavista' },
  { id: 'mero', t: 'O mero, peixe gigante dos costões, tem a pesca proibida no Brasil.', pg: 'n_bichos_mar', fonte: 'ICMBio — Livro Vermelho da Fauna Ameaçada', foto: 'mero' },
  { id: 'jararaca', t: 'A jararaca é a principal causa de acidentes com cobras no Sudeste. Em caso de picada: hospital, nunca torniquete.', pg: 'n_trilha_bichos', fonte: 'Ministério da Saúde — acidentes ofídicos', foto: 'jararaca' },
  { id: 'filipe', t: 'Filipe Toledo, surfista de Ubatuba, foi campeão mundial de surfe em 2022.', ano: 2022, pg: 'h_personagens', fonte: 'Correio Braziliense — título mundial de 2022', foto: 'filipe' },
  { id: 'tropico', t: 'O Trópico de Capricórnio passa por Ubatuba, perto de 23° 26′ de latitude sul.', pg: 'g_numeros', fonte: 'IBGE Cidades@ — Ubatuba', foto: 'ubatubavista' }
];
/* verdadeiro ou falso, só com afirmações conferidas */
var VF_OK = [
  { id: 'vf1', p: 'Ubatuba virou vila em 1637.', r: true, x: 'Provisão de 28 de outubro de 1637.', fonte: 'IBGE', foto: 'matriz', pg: 'h_fundacao' },
  { id: 'vf2', p: 'A Ilha Anchieta é parque estadual desde 1977.', r: true, x: 'Decreto estadual nº 9.629/1977.', fonte: 'Decreto estadual nº 9.629/1977', foto: 'presidio', pg: 'h_ilha_anchieta' },
  { id: 'vf3', p: 'O Sobradão do Porto foi construído em 1946.', r: false, x: 'É de 1846, do tempo do café.', fonte: 'Condephaat', foto: 'sobrado', pg: 'h_cafe' },
  { id: 'vf4', p: 'Ubatuba tem menos de 50 praias.', r: false, x: 'A Prefeitura lista 102 praias.', fonte: 'Secretaria Municipal de Turismo', foto: 'praiagrande', pg: 'g_praias' },
  { id: 'vf5', p: 'É permitido pescar mero no Brasil.', r: false, x: 'A pesca do mero é proibida.', fonte: 'ICMBio', foto: 'mero', pg: 'n_bichos_mar' },
  { id: 'vf6', p: 'O TAMAR trabalha em Ubatuba desde 1991.', r: true, x: 'Primeira base em área de alimentação.', fonte: 'Projeto TAMAR', foto: 'tartaruga', pg: 'h_ciencia' },
  { id: 'vf7', p: 'Torniquete ajuda em picada de cobra.', r: false, x: 'Piora a lesão. O certo é ir rápido ao hospital.', fonte: 'Ministério da Saúde', foto: 'jararaca', pg: 'n_trilha_bichos' }
];
var LINHAS_OK = [
  { id: 'linha1', tit: 'Ubatuba em 5 datas', ids: ['staden', 'anchieta', 'vila1637', 'sobrado', 'parque'] },
  { id: 'linha2', tit: 'Do café ao turismo', ids: ['cafe', 'sobrado', 'paco', 'rebeliao', 'tpa'] },
  { id: 'linha3', tit: 'Natureza protegida', ids: ['parque', 'guarani', 'tamar', 'tpa'] }
];
var NUMEROS_OK = FATOS_OK.filter(function (f) { return f.n; });

/* fontes de uma página (primeira) */
function fontePg(pg) { var D = CONTEUDOS[pg]; var f = D && D.fontes && D.fontes[0]; return f ? (typeof f === 'string' ? f : f[0]) : ''; }

/* frases com selo "confirmado" dentro dos textos das páginas */
function confirmadosDaPagina(id) {
  var D = CONTEUDOS[id], out = [];
  if (!D) return out;
  function pega(s, prefixo) {
    /* a frase inteira que contém o selo (o selo pode estar no meio da frase) */
    var marcado = String(s).replace(/\s*\[\[ok\]\]/g, '§');
    if (marcado.indexOf('§') < 0) return;
    var frases = limpo(marcado).split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ"(])/);
    frases.forEach(function (fr, k) {
      if (fr.indexOf('§') < 0) return;
      fr = fr.replace(/§/g, '').trim();
      /* frase que depende da anterior ("Dali, ...", "É a ...", "Em 1554, foi ..."): junta a anterior */
      if (k > 0 && /^(Mas|Dali|Daí|Dessas|Desses|Disso|Isso|Essa|Esse|Ela|Ele|Lá|Ali|A área|Também|É |Em \d{4}, (foi|ficou|era|conseguiu))/.test(fr)) fr = frases[k - 1].replace(/§/g, '').trim() + ' ' + fr;
      if (prefixo) fr = prefixo + ': ' + fr;
      if (fr.length < 60 && frases[k + 1]) fr += ' ' + frases[k + 1].replace(/§/g, '').trim();
      if (!/[.!?]$/.test(fr)) fr += '.';
      if (fr.length > 40) out.push({ id: 'pg:' + id + ':' + out.length, t: fr, pg: id, fonte: fontePg(id), foto: (D.foto || (window.FOTO_PAGINA && FOTO_PAGINA[id])) });
    });
  }
  if (D.intro) pega(D.intro);
  (D.blocos || []).forEach(function (b) {
    if (typeof b[1] === 'string') pega(b[1]);
    else if (b[0] === 'cards') b[1].forEach(function (c) { if (c.d) pega(c.d, c.t); });
    else if (b[0] === 'lista' && Array.isArray(b[1])) b[1].forEach(function (x) { if (typeof x === 'string') pega(x); });
    else if (b[0] === 'linha' && Array.isArray(b[1])) b[1].forEach(function (x) { if (x && typeof x[1] === 'string') pega(x[1]); });
  });
  return out;
}
/* bichos e plantas com foto, nome científico e descrição sem selo de dúvida */
function especiesOk() {
  var L = [], vis = {};
  ORDEM.forEach(function (id) {
    var D = CONTEUDOS[id]; if (D.cat !== 'natureza' || !(D.fontes || []).length) return;
    (D.blocos || []).forEach(function (b) {
      if (b[0] !== 'cards') return;
      b[1].forEach(function (c) {
        var f = window.fotoDoCard ? fotoDoCard(c) : null;
        if (!f || !c.sci || !c.d || /\[\[(trad|div)\]\]/.test(c.d) || vis[c.t]) return;
        vis[c.t] = 1;
        var fr = limpo(c.d).split(/(?<=[.!?])\s+/).slice(0, 2).join(' ');
        L.push({ id: 'esp:' + c.t, nome: c.t, sci: c.sci, t: fr, pg: id, fonte: fontePg(id), foto: f, planta: /plant|arvore|fruta/.test(id) });
      });
    });
  });
  return L;
}
function todosFatos() {
  var L = FATOS_OK.slice();
  ORDEM.forEach(function (id) { confirmadosDaPagina(id).forEach(function (f) { L.push(f); }); });
  return L;
}
/* fato do dia: muda a cada dia, igual para todo mundo */
function fatoDoDia() {
  var L = todosFatos(), d = new Date(), n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5) + d.getFullYear() * 7;
  return L[n % L.length];
}

/* ---------- paletas ---------- */
var PALETAS = {
  mar: { n: 'Mar', bg: '#0f4c5c', bg2: '#0a2f3a', ac: '#ffd86b', tx: '#ffffff', sub: '#cfe6ea' },
  mata: { n: 'Mata', bg: '#1f4d2b', bg2: '#11301a', ac: '#f2c14e', tx: '#ffffff', sub: '#d6ead9' },
  sol: { n: 'Pôr do sol', bg: '#6b2d2a', bg2: '#3b1614', ac: '#ffb347', tx: '#ffffff', sub: '#f3d9cf' },
  areia: { n: 'Areia', bg: '#f4ead5', bg2: '#e3d3b0', ac: '#0f4c5c', tx: '#1b2a2f', sub: '#55666b' }
};
var MODELOS = {
  sabia: { n: 'Você sabia?', d: 'Foto com zoom lento e o fato frase a frase', dur: 9 },
  numero: { n: 'Número que conta', d: 'O número sobe até o valor', dur: 7 },
  linha: { n: 'Linha do tempo', d: 'Datas confirmadas em sequência', dur: 10 },
  especie: { n: 'Bicho ou planta do dia', d: 'Foto, nome e uma curiosidade', dur: 8 },
  praia: { n: 'Praia no mapa', d: 'O ponto da praia aparece na costa', dur: 8 },
  vf: { n: 'Verdadeiro ou falso?', d: 'Pergunta, suspense e resposta', dur: 9 },
  ontem: { n: 'Ontem e hoje', d: 'Da gravura antiga à foto de hoje', dur: 8 }
};
var CW = 720, CH = 1280;

/* ---------- utilidades de desenho ---------- */
var _IMGS = {};
function carregarImg(k) {
  return new Promise(function (ok) {
    if (!k || !window.FOTOS || !FOTOS[k]) return ok(null);
    if (_IMGS[k]) return ok(_IMGS[k]);
    var im = new Image(); im.onload = function () { _IMGS[k] = im; ok(im); }; im.onerror = function () { ok(null); }; im.src = k + '.jpg';
  });
}
function ease(x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); }
function fadeIn(t, ini, dur) { return Math.max(0, Math.min(1, (t - ini) / (dur || .5))); }
function cobrir(g, im, x, y, w, h, zoom, px, py) {
  if (!im) return false;
  var s = Math.max(w / im.width, h / im.height) * (zoom || 1), iw = im.width * s, ih = im.height * s;
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.drawImage(im, x + (w - iw) * (px == null ? .5 : px), y + (h - ih) * (py == null ? .5 : py), iw, ih);
  g.restore(); return true;
}
function quebrar(g, txt, larg) {
  var ps = String(txt).split(/\s+/), L = [], l = '';
  ps.forEach(function (p) { var t = l ? l + ' ' + p : p; if (g.measureText(t).width > larg && l) { L.push(l); l = p; } else l = t; });
  if (l) L.push(l); return L;
}
/* linha com números/anos destacados na cor de acento */
function linhaRica(g, s, x, y, cor, ac, alinhar) {
  var ps = s.split(/(\s+)/), w = g.measureText(s).width, cx = alinhar === 'center' ? x - w / 2 : x;
  ps.forEach(function (p) { g.fillStyle = /\d/.test(p) ? ac : cor; g.fillText(p, cx, y); cx += g.measureText(p).width; });
}
function fundoGradiente(g, P) {
  var gr = g.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, P.bg); gr.addColorStop(1, P.bg2);
  g.fillStyle = gr; g.fillRect(0, 0, CW, CH);
}
function veu(g, de, ate, a0, a1) {
  var gr = g.createLinearGradient(0, de, 0, ate); gr.addColorStop(0, 'rgba(0,0,0,' + a0 + ')'); gr.addColorStop(1, 'rgba(0,0,0,' + a1 + ')');
  g.fillStyle = gr; g.fillRect(0, de, CW, ate - de);
}
function chip(g, txt, x, y, P, a) {
  g.save(); g.globalAlpha = a; g.font = '800 30px Inter, sans-serif';
  var w = g.measureText(txt).width + 44; g.fillStyle = P.ac; roundRect(g, x, y - 36, w, 52, 26); g.fill();
  g.fillStyle = P.tx === '#ffffff' ? '#1b2a2f' : '#ffffff'; g.fillText(txt, x + 22, y); g.restore();
}
function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function rodape(g, P, fonte, fotos, a, escuro) {
  g.save(); g.globalAlpha = a;
  var cor = escuro ? 'rgba(255,255,255,.82)' : P.sub;
  g.font = '500 22px Inter, sans-serif'; g.fillStyle = cor;
  var y = CH - 92;
  if (fonte) quebrar(g, 'Fonte: ' + fonte, CW - 80).slice(0, 2).forEach(function (l, i) { g.fillText(l, 40, y + i * 28); });
  var cred = (fotos || []).filter(function (k) { return k && FOTOS[k]; }).map(function (k) { return FOTOS[k].a + ' · ' + FOTOS[k].l; }).join(' | ');
  g.font = '400 18px Inter, sans-serif';
  if (cred) g.fillText(('Foto: ' + cred).slice(0, 78), 40, CH - 34);
  g.font = '800 24px "Playfair Display", Georgia, serif'; g.fillStyle = escuro ? '#ffd86b' : P.ac; g.textAlign = 'right';
  g.fillText('Ubatuba: História', CW - 40, 70); g.textAlign = 'left'; g.restore();
}

/* ---------- os 7 modelos: desenhar(g, t, dados, P, imgs) ---------- */
var DESENHO = {
  sabia: function (g, t, D, P, I) {
    var tem = cobrir(g, I[0], 0, 0, CW, CH, 1 + .12 * Math.min(1, t / 9), .5, .4);
    if (!tem) fundoGradiente(g, P);
    veu(g, 300, CH, 0, tem ? .86 : .3);
    chip(g, 'VOCÊ SABIA?', 40, 640 - 40 * (1 - ease(t / .7)), P, fadeIn(t, 0, .6));
    g.font = '700 46px Inter, sans-serif'; var L = quebrar(g, D.t, CW - 80);
    var y0 = Math.max(700, 1100 - L.length * 60);
    L.forEach(function (l, i) { g.save(); g.globalAlpha = fadeIn(t, .9 + i * .45, .5); linhaRica(g, l, 40, y0 + i * 60 + 12 * (1 - fadeIn(t, .9 + i * .45, .5)), '#fff', '#ffd86b'); g.restore(); });
    rodape(g, P, D.fonte, [D.foto], fadeIn(t, 1.2 + L.length * .45, .6), true);
  },
  numero: function (g, t, D, P, I) {
    var tem = cobrir(g, I[0], 0, 0, CW, CH, 1.05 + .05 * t / 7);
    if (tem) { g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, 0, CW, CH); } else fundoGradiente(g, P);
    var de = D.ano ? D.n - 60 : 0, v = Math.round(de + (D.n - de) * ease((t - .4) / 2.6));
    if (t < .4) v = de;
    var pulso = t > 3 && t < 3.4 ? 1 + .06 * Math.sin((t - 3) / .4 * Math.PI) : 1;
    g.save(); g.translate(CW / 2, 600); g.scale(pulso, pulso); g.textAlign = 'center';
    g.font = '800 230px "Playfair Display", Georgia, serif'; g.fillStyle = '#ffd86b'; g.fillText(String(v), 0, 0); g.restore();
    g.textAlign = 'center'; g.font = '700 48px Inter, sans-serif'; g.fillStyle = '#fff';
    quebrar(g, D.rot, CW - 120).forEach(function (l, i) { g.globalAlpha = fadeIn(t, 2.8 + i * .3); g.fillText(l, CW / 2, 720 + i * 60); });
    g.font = '500 32px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,.85)';
    quebrar(g, D.t, CW - 140).slice(0, 4).forEach(function (l, i) { g.globalAlpha = fadeIn(t, 3.8 + i * .25); g.fillText(l, CW / 2, 900 + i * 44); });
    g.globalAlpha = 1; g.textAlign = 'left';
    rodape(g, P, D.fonte, [D.foto], fadeIn(t, 4.6), true);
  },
  linha: function (g, t, D, P) {
    fundoGradiente(g, P);
    g.fillStyle = P.tx; g.font = '800 60px "Playfair Display", Georgia, serif'; g.globalAlpha = fadeIn(t, 0, .6);
    quebrar(g, D.tit, CW - 80).forEach(function (l, i) { g.fillText(l, 40, 200 + i * 68); });
    g.globalAlpha = 1;
    var n = D.itens.length, passo = Math.min(1.5, 7.5 / n), alto = 160 + (n - 1) * 175;
    g.strokeStyle = P.ac; g.lineWidth = 6; g.beginPath(); g.moveTo(90, 330); g.lineTo(90, 330 + alto * ease(t / (n * passo + .5))); g.stroke();
    D.itens.forEach(function (it, i) {
      var a = fadeIn(t, .6 + i * passo, .5), y = 360 + i * 175;
      if (a <= 0) return;
      g.save(); g.globalAlpha = a; g.translate(14 * (1 - a), 0);
      g.fillStyle = P.ac; g.beginPath(); g.arc(90, y, 16, 0, 7); g.fill();
      g.font = '800 54px "Playfair Display", Georgia, serif'; g.fillText(it.rotAno || String(it.ano), 130, y + 18);
      g.fillStyle = P.tx; g.font = '500 30px Inter, sans-serif';
      quebrar(g, it.curto || it.t, CW - 180).slice(0, 3).forEach(function (l, j) { g.fillText(l, 130, y + 62 + j * 36); });
      g.restore();
    });
    rodape(g, P, D.fonte, [], fadeIn(t, n * passo + .6));
  },
  especie: function (g, t, D, P, I) {
    g.fillStyle = P.bg; g.fillRect(0, 0, CW, CH);
    if (!cobrir(g, I[0], 0, 0, CW, 760, 1.02 + .1 * t / 8)) fundoGradiente(g, P);
    veu(g, 560, 760, 0, .35);
    chip(g, D.planta ? 'PLANTA DO DIA' : 'BICHO DO DIA', 40, 120, P, fadeIn(t, .2));
    var a = ease((t - .6) / .7);
    g.save(); g.translate(0, 60 * (1 - a)); g.globalAlpha = a;
    g.fillStyle = P.tx; g.font = '800 64px "Playfair Display", Georgia, serif';
    var L = quebrar(g, D.nome, CW - 80); L.forEach(function (l, i) { g.fillText(l, 40, 850 + i * 70); });
    var y = 850 + L.length * 70;
    g.font = 'italic 400 34px Inter, sans-serif'; g.fillStyle = P.ac; g.fillText(D.sci, 40, y);
    g.restore();
    g.font = '500 32px Inter, sans-serif'; g.fillStyle = P.sub;
    quebrar(g, D.t, CW - 80).slice(0, 4).forEach(function (l, i) { g.globalAlpha = fadeIn(t, 1.6 + i * .35); g.fillText(l, 40, y + 60 + i * 42); });
    g.globalAlpha = 1;
    rodape(g, P, D.fonte, [D.foto], fadeIn(t, 3));
  },
  praia: function (g, t, D, P, I) {
    var gr = g.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, '#1683a8'); gr.addColorStop(1, '#0b4f66'); g.fillStyle = gr; g.fillRect(0, 0, CW, CH);
    /* costa de Ubatuba (pontos das praias, do norte ao sul) projetada no quadro */
    var C = COSTA_UBA, la0 = -23.30, la1 = -23.62, lo0 = -45.30, lo1 = -44.74;
    function px(ll) { return [40 + (ll[1] - lo0) / (lo1 - lo0) * (CW - 80), 180 + (ll[0] - la0) / (la1 - la0) * 620]; }
    var k = ease(t / 2), np = Math.max(2, Math.round(C.length * k));
    g.strokeStyle = '#e8cf98'; g.lineWidth = 14; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
    C.slice(0, np).forEach(function (ll, i) { var p = px(ll); if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke();
    g.strokeStyle = '#3f8a55'; g.lineWidth = 5; g.stroke();
    g.fillStyle = 'rgba(255,255,255,' + (.55 * ease((t - 1.4) / .6)) + ')';
    PRAIAS_TODAS.forEach(function (pr) { if (!pr.ll) return; var q2 = px(pr.ll); g.beginPath(); g.arc(q2[0], q2[1], 4, 0, 7); g.fill(); });
    g.fillStyle = 'rgba(255,255,255,.8)'; g.font = '700 26px Inter, sans-serif'; g.fillText('N ↑', CW - 100, 230);
    g.font = '600 24px Inter, sans-serif'; g.fillText('Oceano Atlântico', 60, 760);
    if (D.ll) {
      var p = px(D.ll), q = ease((t - 2) / .6), queda = (1 - q) * -120, b = t > 2.6 ? Math.sin((t - 2.6) * 3) * 4 * Math.max(0, 1 - (t - 2.6)) : 0;
      if (t > 2) {
        var r = ((t - 2.6) % 1.4) / 1.4; if (t > 2.6) { g.strokeStyle = 'rgba(255,216,107,' + (1 - r) + ')'; g.lineWidth = 4; g.beginPath(); g.arc(p[0], p[1], 16 + r * 60, 0, 7); g.stroke(); }
        g.fillStyle = '#d8402a'; g.beginPath(); g.arc(p[0], p[1] + queda + b - 34, 22, 0, 7); g.fill();
        g.beginPath(); g.moveTo(p[0] - 14, p[1] + queda + b - 24); g.lineTo(p[0] + 14, p[1] + queda + b - 24); g.lineTo(p[0], p[1] + queda + b); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(p[0], p[1] + queda + b - 34, 8, 0, 7); g.fill();
      }
    }
    var a = ease((t - 2.8) / .7); g.save(); g.translate(0, 120 * (1 - a)); g.globalAlpha = a;
    g.fillStyle = 'rgba(255,255,255,.96)'; roundRect(g, 30, 800, CW - 60, 350, 30); g.fill();
    var tx = 60;
    if (I[0]) { g.save(); roundRect(g, 54, 824, 240, 302, 20); g.clip(); cobrir(g, I[0], 54, 824, 240, 302); g.restore(); tx = 320; }
    g.fillStyle = '#0f4c5c'; g.font = '800 44px "Playfair Display", Georgia, serif';
    var L = quebrar(g, D.n, CW - tx - 60); L.slice(0, 2).forEach(function (l, i) { g.fillText(l, tx, 874 + i * 50); });
    var y = 874 + Math.min(2, L.length) * 50;
    g.font = '600 26px Inter, sans-serif'; g.fillStyle = '#1b2a2f'; var yy = y + 6;
    [D.r ? 'Região: ' + D.r : '', D.mar, D.ac].filter(Boolean).forEach(function (l) { quebrar(g, l, CW - tx - 60).slice(0, 3).forEach(function (s2) { if (yy < 1130) g.fillText(s2, tx, yy); yy += 32; }); yy += 10; });
    g.restore();
    rodape(g, P, 'Secretaria Municipal de Turismo de Ubatuba', [D.foto], fadeIn(t, 3.6), true);
  },
  vf: function (g, t, D, P, I) {
    var tem = cobrir(g, I[0], 0, 0, CW, CH, 1.08);
    if (tem) { g.fillStyle = 'rgba(0,0,0,.66)'; g.fillRect(0, 0, CW, CH); } else fundoGradiente(g, P);
    g.textAlign = 'center';
    g.globalAlpha = fadeIn(t, 0); g.font = '800 52px "Playfair Display", Georgia, serif'; g.fillStyle = '#ffd86b'; g.fillText('Verdadeiro ou falso?', CW / 2, 240);
    g.font = '700 50px Inter, sans-serif'; g.fillStyle = '#fff';
    quebrar(g, D.p, CW - 120).forEach(function (l, i) { g.globalAlpha = fadeIn(t, .5 + i * .2); g.fillText(l, CW / 2, 440 + i * 64); });
    g.globalAlpha = 1;
    if (t > 2 && t < 5) {
      var s = Math.ceil(5 - t), f = (5 - t) % 1;
      g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 12; g.beginPath(); g.arc(CW / 2, 820, 90, 0, 7); g.stroke();
      g.strokeStyle = '#ffd86b'; g.beginPath(); g.arc(CW / 2, 820, 90, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * f); g.stroke();
      g.font = '800 100px Inter, sans-serif'; g.fillStyle = '#fff'; g.fillText(String(s), CW / 2, 855);
    }
    if (t >= 5) {
      var q = ease((t - 5) / .4), esc2 = .6 + .4 * q + (t < 5.6 ? .08 * Math.sin((t - 5) / .6 * Math.PI) : 0);
      g.save(); g.translate(CW / 2, 830); g.scale(esc2, esc2); g.globalAlpha = q;
      g.fillStyle = D.r ? '#2a9d5c' : '#d8402a'; roundRect(g, -260, -80, 520, 130, 65); g.fill();
      g.fillStyle = '#fff'; g.font = '800 64px Inter, sans-serif'; g.fillText(D.r ? 'VERDADEIRO' : 'FALSO', 0, 8); g.restore();
      g.font = '500 36px Inter, sans-serif'; g.fillStyle = '#fff';
      quebrar(g, D.x, CW - 140).forEach(function (l, i) { g.globalAlpha = fadeIn(t, 5.6 + i * .2); g.fillText(l, CW / 2, 1000 + i * 48); });
    }
    g.globalAlpha = 1; g.textAlign = 'left';
    rodape(g, P, D.fonte, [D.foto], fadeIn(t, 6), true);
  },
  ontem: function (g, t, D, P, I) {
    var A = I[0], B = I[1], cx = CW * (1 - ease((t - 2.4) / 2.2));
    if (!cobrir(g, B, 0, 0, CW, CH, 1.04)) fundoGradiente(g, P);
    g.save(); g.beginPath(); g.rect(0, 0, cx, CH); g.clip();
    if (A) { cobrir(g, A, 0, 0, CW, CH, 1.04 + .04 * Math.min(1, t / 2.4)); } g.restore();
    if (t > 2.4 && t < 4.8) { g.fillStyle = '#fff'; g.fillRect(cx - 3, 0, 6, CH); }
    veu(g, 700, CH, 0, .85);
    chip(g, t < 3.5 ? 'ONTEM' : 'HOJE', 40, 140, P, 1);
    g.font = '800 52px "Playfair Display", Georgia, serif'; g.fillStyle = '#fff';
    var L = quebrar(g, D.tit, CW - 80); L.forEach(function (l, i) { g.globalAlpha = fadeIn(t, .3); g.fillText(l, 40, 900 + i * 60); });
    g.font = '500 30px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,.9)';
    quebrar(g, D.t, CW - 80).slice(0, 4).forEach(function (l, i) { g.globalAlpha = fadeIn(t, 4.6 + i * .25); g.fillText(l, 40, 920 + L.length * 60 + i * 40); });
    g.globalAlpha = 1;
    rodape(g, P, D.fonte, [D.fa, D.fb], fadeIn(t, 5), true);
  }
};
/* contorno da costa (mesmo usado no mapa real) */
var COSTA_UBA = [[-23.3703, -44.7854], [-23.3763, -44.8389], [-23.3611, -44.8887], [-23.3360, -44.8975], [-23.3551, -44.9365], [-23.3796, -44.9571], [-23.3889, -44.9708], [-23.4019, -45.0023], [-23.4170, -45.0362], [-23.4216, -45.0623], [-23.4325, -45.0690], [-23.4727, -45.0665], [-23.4926, -45.0905], [-23.5028, -45.1363], [-23.5293, -45.1658], [-23.5199, -45.1993], [-23.5419, -45.2292], [-23.5621, -45.2183], [-23.5819, -45.2769]];

/* ---------- montar os dados de cada modelo ---------- */
function dadosModelo(modelo, ref) {
  if (modelo === 'linha') {
    var Lb = LINHAS_OK.filter(function (x) { return x.id === ref; })[0] || LINHAS_OK[0];
    var itens = Lb.ids.map(function (i) { return FATOS_OK.filter(function (f) { return f.id === i; })[0]; }).filter(Boolean)
      .map(function (f) { return { ano: f.ano, rotAno: f.rotAno, t: f.t, curto: f.curto || f.t }; });
    return { tit: Lb.tit, itens: itens, fonte: 'IBGE, Condephaat, Projeto TAMAR e outras (ver no app)', fotos: [] };
  }
  if (modelo === 'vf') { var v = VF_OK.filter(function (x) { return x.id === ref; })[0] || VF_OK[0]; return Object.assign({ fotos: [v.foto] }, v); }
  if (modelo === 'especie') { var E = especiesOk(), e = E.filter(function (x) { return x.id === ref; })[0] || E[0]; return Object.assign({ fotos: [e.foto] }, e); }
  if (modelo === 'praia') {
    var i = +String(ref || '').replace('praia', ''), p = PRAIAS_TODAS[isNaN(i) ? 0 : i] || PRAIAS_TODAS[0];
    var fk = window.FOTO_PRAIA && FOTO_PRAIA[p.n] && FOTOS[FOTO_PRAIA[p.n]] ? FOTO_PRAIA[p.n] : null;
    return { n: p.n, r: p.r, ll: p.ll, mar: PR_MAR[p.m], ac: PR_AC[p.a] + (p.ad ? ': ' + p.ad : ''), foto: fk, fotos: [fk], t: p.n + ' — ' + PR_MAR[p.m] + '. ' + PR_AC[p.a] + '.', fonte: 'Secretaria Municipal de Turismo de Ubatuba' };
  }
  if (modelo === 'ontem') {
    var o = (window.ONTEM_HOJE || []).filter(function (x) { return FOTOS[x.a] && FOTOS[x.b]; });
    var x2 = o.filter(function (x) { return x.a === ref; })[0] || o[0];
    if (!x2) return null;
    return { tit: x2.t, t: x2.d, fa: x2.a, fb: x2.b, fotos: [x2.a, x2.b], fonte: fontePg(x2.pg), pg: x2.pg };
  }
  var F = todosFatos().filter(function (f) { return f.id === ref; })[0] || FATOS_OK[0];
  if (modelo === 'numero' && !F.n) F = NUMEROS_OK[0];
  return Object.assign({ fotos: [F.foto] }, F);
}
function textoCompartilhar(D) {
  return (D.p ? D.p + ' ' + (D.r ? 'Verdadeiro' : 'Falso') + '. ' + (D.x || '') : (D.nome ? D.nome + ' (' + D.sci + '). ' : '') + (D.t || '')) +
    (D.fonte ? '\nFonte: ' + D.fonte : '') + '\n— app Ubatuba: História';
}

/* ---------- reprodução e exportação ---------- */
function Animacao(canvas, modelo, D, paleta) {
  this.c = canvas; this.g = canvas.getContext('2d'); this.m = modelo; this.D = D; this.P = PALETAS[paleta] || PALETAS.mar;
  this.dur = MODELOS[modelo].dur; this.imgs = []; this.semFoto = false;
}
Animacao.prototype.preparar = function () {
  var s = this;
  return Promise.all([document.fonts ? document.fonts.ready : null].concat((s.D.fotos || []).map(carregarImg))).then(function (r) { s.imgs = r.slice(1); return s; });
};
Animacao.prototype.quadro = function (t, g) {
  g = g || this.g; g.save(); g.clearRect(0, 0, CW, CH); g.textBaseline = 'alphabetic';
  DESENHO[this.m](g, t, this.D, this.P, this.semFoto ? [] : this.imgs); g.restore();
};
Animacao.prototype.tocar = function () {
  var s = this, t0 = performance.now(); s.ativo = true;
  (function f(agora) {
    if (!s.ativo) return;
    var t = ((agora - t0) / 1000) % (s.dur + 1.2);
    s.quadro(Math.min(t, s.dur));
    requestAnimationFrame(f);
  })(t0);
};
Animacao.prototype.parar = function () { this.ativo = false; };
/* o canvas fica "sujo" se uma foto vier de outra origem; nesse caso exporta sem foto */
function canvasLimpo(cv) { try { cv.getContext('2d').getImageData(0, 0, 1, 1); return true; } catch (e) { return false; } }

function exportarPNG(an) {
  var cv = document.createElement('canvas'); cv.width = CW; cv.height = CH;
  an.quadro(an.dur - .3, cv.getContext('2d'));
  if (!canvasLimpo(cv)) { an.semFoto = true; an.quadro(an.dur - .3, cv.getContext('2d')); }
  return new Promise(function (ok) { cv.toBlob(function (b) { ok(b); }, 'image/png'); });
}
function podeVideo() { return !!(window.MediaRecorder && HTMLCanvasElement.prototype.captureStream); }
function exportarVideo(an, progresso) {
  return new Promise(function (ok, erro) {
    var cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; var g = cv.getContext('2d');
    an.quadro(0, g); if (!canvasLimpo(cv)) an.semFoto = true;
    var tipos = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'], tipo = tipos.filter(function (x) { return MediaRecorder.isTypeSupported(x); })[0];
    if (!tipo) return erro(new Error('sem webm'));
    var st = cv.captureStream(30), rec = new MediaRecorder(st, { mimeType: tipo, videoBitsPerSecond: 3500000 }), partes = [];
    rec.ondataavailable = function (e) { if (e.data && e.data.size) partes.push(e.data); };
    rec.onstop = function () { ok(new Blob(partes, { type: 'video/webm' })); };
    var t0 = performance.now(), total = an.dur + 1;
    rec.start(250);
    (function f() {
      var t = (performance.now() - t0) / 1000;
      an.quadro(Math.min(t, an.dur), g); if (progresso) progresso(Math.min(1, t / total));
      if (t < total) requestAnimationFrame(f); else rec.stop();
    })();
  });
}
/* GIF: 360x640, 8 quadros por segundo, paleta fixa de 252 cores (6x7x6) */
function exportarGIF(an, progresso) {
  return new Promise(function (ok) {
    var W = 360, H = 640, fps = 8, n = Math.round((an.dur + .8) * fps), cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d'); g.scale(W / CW, H / CH);
    an.quadro(0, g); if (!canvasLimpo(cv)) an.semFoto = true;
    var gif = new GifSimples(W, H), i = 0;
    (function passo() {
      var fim = Math.min(n, i + 4);
      for (; i < fim; i++) { an.quadro(Math.min(i / fps, an.dur), g); gif.quadro(g.getImageData(0, 0, W, H).data, i === n - 1 ? 250 : Math.round(100 / fps)); }
      if (progresso) progresso(i / n);
      if (i < n) setTimeout(passo, 0); else ok(new Blob([gif.fim()], { type: 'image/gif' }));
    })();
  });
}
function GifSimples(w, h) {
  this.w = w; this.h = h; this.b = [];
  var B = this.b, p = function (x) { B.push(x & 255); }, p2 = function (x) { p(x); p(x >> 8); };
  'GIF89a'.split('').forEach(function (c) { p(c.charCodeAt(0)); });
  p2(w); p2(h); p(0xF7); p(0); p(0);
  for (var r = 0; r < 6; r++) for (var gg = 0; gg < 7; gg++) for (var bb = 0; bb < 6; bb++) { p(Math.round(r * 51)); p(Math.round(gg * 42.5)); p(Math.round(bb * 51)); }
  for (var k = 252; k < 256; k++) { p(0); p(0); p(0); }
  p(0x21); p(0xFF); p(11); 'NETSCAPE2.0'.split('').forEach(function (c) { p(c.charCodeAt(0)); }); p(3); p(1); p2(0); p(0);
  this.p = p; this.p2 = p2;
}
GifSimples.prototype.quadro = function (px, atraso) {
  var p = this.p, p2 = this.p2, n = this.w * this.h, idx = new Uint8Array(n);
  for (var i = 0, j = 0; i < n; i++, j += 4) {
    /* pontilhado ordenado 2x2 para suavizar degradês */
    var x = i % this.w, y = (i / this.w) | 0, d = ((x & 1) * 2 + (y & 1) * 3) % 4 - 1.5;
    var r = Math.min(5, Math.max(0, Math.round((px[j] + d * 10) / 51))), gg = Math.min(6, Math.max(0, Math.round((px[j + 1] + d * 9) / 42.5))), b = Math.min(5, Math.max(0, Math.round((px[j + 2] + d * 10) / 51)));
    idx[i] = r * 42 + gg * 6 + b;
  }
  p(0x21); p(0xF9); p(4); p(0x04); p2(atraso); p(0); p(0);
  p(0x2C); p2(0); p2(0); p2(this.w); p2(this.h); p(0);
  lzwGif(idx, 8, this.b);
};
GifSimples.prototype.fim = function () { this.b.push(0x3B); return new Uint8Array(this.b); };
function lzwGif(idx, minBits, out) {
  out.push(minBits);
  var clear = 1 << minBits, eoi = clear + 1, bits = minBits + 1, prox = eoi + 1, dic = new Map(), acc = 0, nb = 0, bloco = [];
  function emit(c) { acc |= c << nb; nb += bits; while (nb >= 8) { bloco.push(acc & 255); acc >>= 8; nb -= 8; if (bloco.length === 255) { out.push(255); for (var i = 0; i < 255; i++) out.push(bloco[i]); bloco = []; } } }
  emit(clear);
  var w = idx[0];
  for (var i = 1; i < idx.length; i++) {
    var k = idx[i], ch = w * 4096 + k, v = dic.get(ch);
    if (v !== undefined) { w = v; continue; }
    emit(w);
    if (prox < 4096) { dic.set(ch, prox++); if (prox > (1 << bits) && bits < 12) bits++; }
    else { emit(clear); dic.clear(); bits = minBits + 1; prox = eoi + 1; }
    w = k;
  }
  emit(w); emit(eoi);
  if (nb > 0) bloco.push(acc & 255);
  if (bloco.length) { out.push(bloco.length); for (var j = 0; j < bloco.length; j++) out.push(bloco[j]); }
  out.push(0);
}

/* entregar o arquivo: Android (ponte), navegador com compartilhamento, ou download */
function blobBase64(b) { return new Promise(function (ok) { var r = new FileReader(); r.onload = function () { ok(String(r.result).split(',')[1]); }; r.readAsDataURL(b); }); }
function entregarArquivos(lista, texto) {
  /* lista: [{blob, nome}] */
  var p = ponte();
  if (p && p.compartilharArquivo) {
    if (lista.length === 1) return blobBase64(lista[0].blob).then(function (b) { p.compartilharArquivo(b, lista[0].blob.type, lista[0].nome, texto); });
    return Promise.all(lista.map(function (x) { return blobBase64(x.blob); })).then(function (bs) { p.compartilharVarios(JSON.stringify(bs.map(function (b, i) { return [b, lista[i].blob.type, lista[i].nome]; })), texto); });
  }
  try {
    var files = lista.map(function (x) { return new File([x.blob], x.nome, { type: x.blob.type }); });
    if (navigator.canShare && navigator.canShare({ files: files })) return navigator.share({ files: files, text: texto }).catch(function () { });
  } catch (e) { }
  lista.forEach(function (x, i) {
    setTimeout(function () { var a = document.createElement('a'); a.href = URL.createObjectURL(x.blob); a.download = x.nome; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 500); }, i * 400);
  });
  toast(lista.length > 1 ? lista.length + ' arquivos baixados' : 'Arquivo baixado');
  return Promise.resolve();
}

/* ---------- tela de criação (folha) ---------- */
var _AN = null;
function abrirCriador(modelo, ref, paleta) {
  var D = dadosModelo(modelo, ref);
  if (!D) { toast('Sem fotos para este modelo neste pacote'); return; }
  paleta = paleta || lsGet('shPal', 'mar');
  var h = '<h2>' + ic('partilha') + ' ' + esc(MODELOS[modelo].n) + '</h2><div class="sh-prev"><canvas id="shCv" width="' + CW + '" height="' + CH + '" aria-label="Pré-visualização da animação"></canvas></div>' +
    '<div class="sh-lin"><span class="mut">Cor:</span>' + Object.keys(PALETAS).map(function (k) { return '<button class="sh-cor' + (k === paleta ? ' on' : '') + '" data-pal="' + k + '" style="--c:' + PALETAS[k].bg + '" aria-label="' + PALETAS[k].n + '"></button>'; }).join('') + '</div>' +
    '<div class="sh-lin sh-mods">' + Object.keys(MODELOS).filter(function (m) { return trocaModelo(m, D); }).map(function (m) { return '<button class="chip' + (m === modelo ? ' on' : '') + '" data-mod="' + m + '">' + esc(MODELOS[m].n) + '</button>'; }).join('') + '</div>' +
    '<p class="mut" style="font-size:13px">Só fatos com fonte e sem selo de dúvida. A fonte e o crédito da foto aparecem no fim.</p>' +
    '<div class="sh-bts">' + (podeVideo() ? '<button class="btn" data-exp="video">' + ic('play') + 'Vídeo</button>' : '') +
    '<button class="btn sec2" data-exp="gif">GIF</button><button class="btn sec2" data-exp="png">Imagem</button></div><div class="sh-prog" id="shProg"><i></i></div>';
  if (_AN) _AN.parar();
  abrirSheet(h, function () { if (_AN) _AN.parar(); });
  var an = _AN = new Animacao($('#shCv'), modelo, D, paleta);
  an.preparar().then(function () { an.tocar(); });
  $$('[data-pal]').forEach(function (b) { b.onclick = function () { lsSet('shPal', b.getAttribute('data-pal')); an.P = PALETAS[b.getAttribute('data-pal')]; $$('[data-pal]').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
  $$('[data-mod]').forEach(function (b) { b.onclick = function () { var m = b.getAttribute('data-mod'); abrirCriador(m, refPara(m, D, ref), lsGet('shPal', 'mar')); }; });
  $$('[data-exp]').forEach(function (b) {
    b.onclick = function () {
      var tipo = b.getAttribute('data-exp'), pr = $('#shProg'), nome = 'ubatuba-' + modelo + '-' + Date.now();
      $$('[data-exp]').forEach(function (x) { x.disabled = true; }); pr.classList.add('on');
      var prog = function (f) { pr.firstChild.style.width = Math.round(f * 100) + '%'; };
      var exp = new Animacao(document.createElement('canvas'), modelo, D, Object.keys(PALETAS).filter(function (k) { return PALETAS[k] === an.P; })[0]);
      exp.imgs = an.imgs;
      var job = tipo === 'video' ? exportarVideo(exp, prog).then(function (bl) { return { blob: bl, nome: nome + '.webm' }; })
        : tipo === 'gif' ? exportarGIF(exp, prog).then(function (bl) { return { blob: bl, nome: nome + '.gif' }; })
          : exportarPNG(exp).then(function (bl) { prog(1); return { blob: bl, nome: nome + '.png' }; });
      job.then(function (arq) { lsSet('shFeitos', lsGet('shFeitos', 0) + 1); return entregarArquivos([arq], textoCompartilhar(D)); })
        .catch(function () { toast('Não foi possível gerar o arquivo neste aparelho'); })
        .then(function () { $$('[data-exp]').forEach(function (x) { x.disabled = false; }); pr.classList.remove('on'); prog(0); });
    };
  });
}
/* que modelos fazem sentido para o mesmo conteúdo */
function trocaModelo(m, D) {
  if (m === 'sabia') return !!D.t && !D.p;
  if (m === 'numero') return !!D.n;
  return false;
}
function refPara(m, D, ref) { return ref; }

/* ---------- página "Compartilhar" ---------- */
PAGINAS.compartilhar = {
  tit: 'Compartilhar', sub: 'Animações curtas com fatos confirmados',
  html: function () {
    var F = fatoDoDia(), E = especiesOk(), praias = PRAIAS_TODAS.map(function (p, i) { return [p, i]; }).filter(function (x) { return window.FOTO_PRAIA && FOTO_PRAIA[x[0].n] && FOTOS[FOTO_PRAIA[x[0].n]]; });
    function bt(m, ref, t, s, foto) { return '<button class="item sh-it" data-sh="' + m + '|' + esc(ref) + '">' + (foto && FOTOS[foto] ? '<img class="arte foto-arte" style="background:' + (FOTOS[foto].c || '') + '" src="' + foto + '_m.jpg" alt="" loading="lazy">' : '<span class="sh-ic">' + ic('partilha') + '</span>') + '<div class="item-t"><b>' + esc(t) + '</b><span>' + esc(s) + '</span></div>' + ic('seta') + '</button>'; }
    var h = '<div class="destaque">Escolha um fato e gere um <b>vídeo curto</b>, um <b>GIF</b> ou uma <b>imagem</b> no formato de stories. Só entram fatos com fonte e sem selo de dúvida; a fonte e o crédito da foto vão junto.</div>';
    h += sec('Card do dia') + bt('sabia', F.id, F.t.slice(0, 70) + (F.t.length > 70 ? '…' : ''), 'Você sabia? · ' + (F.fonte || ''), F.foto);
    h += sec('Números') + '<div class="lst">' + NUMEROS_OK.map(function (f) { return bt('numero', f.id, f.n + ' ' + f.rot, 'Número que conta', f.foto); }).join('') + '</div>';
    h += sec('Linhas do tempo') + '<div class="lst">' + LINHAS_OK.map(function (l) { return bt('linha', l.id, l.tit, l.ids.length + ' datas confirmadas'); }).join('') + '</div>';
    h += sec('Verdadeiro ou falso?') + '<div class="lst">' + VF_OK.map(function (v) { return bt('vf', v.id, v.p, 'Com suspense e resposta', v.foto); }).join('') + '</div>';
    h += sec('Bichos e plantas') + '<div class="lst">' + E.slice(0, 40).map(function (e) { return bt('especie', e.id, e.nome, e.sci, e.foto); }).join('') + '</div>';
    if (praias.length) h += sec('Praias no mapa') + '<div class="lst">' + praias.map(function (x) { return bt('praia', 'praia' + x[1], x[0].n, x[0].r + ' · ' + PR_MAR[x[0].m], FOTO_PRAIA[x[0].n]); }).join('') + '</div>';
    var o = (window.ONTEM_HOJE || []).filter(function (x) { return FOTOS[x.a] && FOTOS[x.b]; });
    if (o.length) h += sec('Ontem e hoje') + '<div class="lst">' + o.map(function (x) { return bt('ontem', x.a, x.t, 'Da imagem antiga à de hoje', x.b); }).join('') + '</div>';
    h += sec('Todos os fatos confirmados') + '<div class="lst">' + todosFatos().map(function (f) { return bt('sabia', f.id, f.t.slice(0, 80) + (f.t.length > 80 ? '…' : ''), f.fonte || 'Você sabia?', f.foto); }).join('') + '</div>';
    return h;
  },
  init: function (pg) { $$('[data-sh]', pg).forEach(function (b) { b.onclick = function () { var x = b.getAttribute('data-sh').split('|'); abrirCriador(x[0], x[1]); }; }); }
};

/* ---------- pacote para aula: até 10 imagens de uma página ---------- */
function itensDaPagina(id) {
  var L = [];
  FATOS_OK.filter(function (f) { return f.pg === id; }).forEach(function (f) { L.push(['sabia', f.id]); });
  /* evita repetir o mesmo fato: se já há um fato curado com os mesmos anos, pula o da página */
  var anos = function (t) { return (String(t).match(/\b1[5-9]\d\d\b|\b20\d\d\b/g) || []).join(','); };
  var ja = FATOS_OK.filter(function (f) { return f.pg === id; }).map(function (f) { return anos(f.t); });
  confirmadosDaPagina(id).forEach(function (f) { var a = anos(f.t); if (!a || ja.indexOf(a) < 0 && !ja.some(function (x) { return x && a.indexOf(x.split(',')[0]) >= 0; })) L.push(['sabia', f.id]); });
  VF_OK.filter(function (v) { return v.pg === id; }).forEach(function (v) { L.push(['vf', v.id]); });
  especiesOk().filter(function (e) { return e.pg === id; }).forEach(function (e) { L.push(['especie', e.id]); });
  return L.slice(0, 10);
}
function pacoteAula(id) {
  var L = itensDaPagina(id);
  if (!L.length) { toast('Esta página ainda não tem fatos confirmados para compartilhar'); return; }
  abrirSheet('<h2>' + ic('partilha') + ' Cards para aula</h2><p class="mut">' + L.length + ' imagens da página "' + esc(CONTEUDOS[id].tit) + '", com fonte e crédito.</p><div class="sh-pac" id="shPac"></div><div class="sh-prog on" id="shProg"><i></i></div><button class="btn bloco" id="shPacOk" disabled>' + ic('partilha') + 'Compartilhar todas</button>');
  var arqs = [], i = 0, pal = lsGet('shPal', 'mar');
  (function proximo() {
    if (i >= L.length) { $('#shProg').classList.remove('on'); var b = $('#shPacOk'); b.disabled = false; b.onclick = function () { entregarArquivos(arqs, 'Cards sobre "' + CONTEUDOS[id].tit + '" — app Ubatuba: História'); }; return; }
    var D = dadosModelo(L[i][0], L[i][1]), an = new Animacao(document.createElement('canvas'), L[i][0], D, pal);
    an.preparar().then(function () { return exportarPNG(an); }).then(function (bl) {
      arqs.push({ blob: bl, nome: 'ubatuba-' + id + '-' + (i + 1) + '.png' });
      var im = document.createElement('img'); im.src = URL.createObjectURL(bl); im.alt = 'Card ' + (i + 1); $('#shPac').appendChild(im);
      i++; $('#shProg').firstChild.style.width = Math.round(i / L.length * 100) + '%'; setTimeout(proximo, 0);
    });
  })();
}

/* ---------- selo "confirmado" vira botão de compartilhar; botões nas páginas ---------- */
document.addEventListener('click', function (e) {
  var s = e.target.closest && e.target.closest('.selo-share');
  if (s) { e.preventDefault(); abrirCriador('sabia', s.getAttribute('data-fato')); }
});
function ligarSelosConfirmados(pg, id) {
  var fatos = confirmadosDaPagina(id), k = 0;
  $$('.selo.ok', pg).forEach(function (el) {
    if (k >= fatos.length) return;
    var b = document.createElement('button'); b.className = 'selo-share'; b.setAttribute('data-fato', fatos[k].id); b.setAttribute('aria-label', 'Compartilhar este fato confirmado');
    b.innerHTML = ic('partilha'); el.insertAdjacentElement('afterend', b); k++;
  });
}
