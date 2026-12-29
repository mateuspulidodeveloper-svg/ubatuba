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

/* ---------- paletas, modelos e formatos ---------- */
var PALETAS = {
  mar: { n: 'Mar', bg: '#0f4c5c', bg2: '#0a2f3a', ac: '#ffd86b', tx: '#ffffff', sub: '#cfe6ea' },
  mata: { n: 'Mata', bg: '#1f4d2b', bg2: '#11301a', ac: '#f2c14e', tx: '#ffffff', sub: '#d6ead9' },
  sol: { n: 'Pôr do sol', bg: '#6b2d2a', bg2: '#3b1614', ac: '#ffb347', tx: '#ffffff', sub: '#f3d9cf' },
  areia: { n: 'Areia', bg: '#f4ead5', bg2: '#e3d3b0', ac: '#0f4c5c', tx: '#1b2a2f', sub: '#55666b' }
};
var MODELOS = {
  sabia: { n: 'Você sabia?', d: 'Foto com zoom lento e o fato palavra por palavra', dur: 9 },
  numero: { n: 'Número que conta', d: 'O número sobe até o valor', dur: 7 },
  linha: { n: 'Linha do tempo', d: 'Datas confirmadas em sequência', dur: 10 },
  especie: { n: 'Bicho ou planta do dia', d: 'Foto, nome e uma curiosidade', dur: 8 },
  praia: { n: 'Praia no mapa', d: 'O ponto da praia aparece na costa', dur: 8 },
  vf: { n: 'Verdadeiro ou falso?', d: 'Pergunta, suspense e resposta', dur: 9 },
  quiz3: { n: 'Quiz de 3 perguntas', d: 'Três afirmações seguidas, com placar', dur: 16 },
  ontem: { n: 'Ontem e hoje', d: 'Da gravura antiga à foto de hoje', dur: 8 },
  lado: { n: 'Antes e depois', d: 'As duas imagens lado a lado', dur: 7 },
  trilha: { n: 'Mapa da trilha', d: 'O percurso desenhado, parada por parada', dur: 10 }
};
var FORMATOS = { story: { n: 'Stories 9:16', w: 720, h: 1280 }, quadrado: { n: 'Feed 1:1', w: 720, h: 720 }, paisagem: { n: 'Aula 16:9', w: 1280, h: 720 } };
var VELOCIDADES = { curta: { n: 'Curta', f: .7 }, normal: { n: 'Normal', f: 1 }, longa: { n: 'Longa', f: 1.6 } };
var SONS = { nenhum: 'Sem som', ondas: 'Ondas do mar', tema: 'Tema instrumental' };
var CW = 720, CH = 1280;
/* zonas seguras dos stories: apps cobrem o topo (nome, barra) e a base (campo de resposta) */
var SEG_T = 170, SEG_B = 1110, CONT_B = 985;
var TRILHAS_OK = [
  { id: 'sete', tit: 'Trilha das Sete Praias', paradas: ['Lagoinha', 'Oeste', 'Peres', 'Bonete', 'Grande do Bonete', 'Cedro', 'Fortaleza'],
    info: ['Cerca de 10 km', 'Nível moderado', 'Só de ida: planeje a volta'], foto: 'fortaleza', pg: 'g_trilhas',
    fonte: 'Gazeta SP e Secretaria de Turismo (páginas de cada praia)', nota: 'Esquema fora de escala' }
];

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
/* palavras a destacar: números e nomes próprios que estão nas palavras-chave da página */
function chavesDe(D) {
  var S = {};
  var C = D && D.pg && CONTEUDOS[D.pg] && CONTEUDOS[D.pg].chaves;
  if (C) Object.keys(C).forEach(function (k) { [].concat(C[k] || []).forEach(function (fr) { String(fr).split(/\s+/).forEach(function (w) { w = norm(w.replace(/[^\wÀ-ú-]/g, '')); if (w.length > 3) S[w] = 1; }); }); });
  return S;
}
function destacar(p, K) {
  if (/\d/.test(p)) return true;
  var w = p.replace(/[^\wÀ-ú-]/g, '');
  return w.length > 3 && /^[A-ZÁÉÍÓÚÂÊÔÃÕÇ]/.test(w) && !!K[norm(w)];
}
function linhaRica(g, s, x, y, cor, ac, alinhar, K) {
  var ps = s.split(/(\s+)/), al = g.textAlign; g.textAlign = 'left';
  var w = g.measureText(s).width, cx = alinhar === 'center' ? x - w / 2 : x;
  ps.forEach(function (p) { g.fillStyle = destacar(p, K || {}) ? ac : cor; g.fillText(p, cx, y); cx += g.measureText(p).width; });
  g.textAlign = al;
}
function fundoGradiente(g, P, w, h) {
  var gr = g.createLinearGradient(0, 0, 0, h || CH); gr.addColorStop(0, P.bg); gr.addColorStop(1, P.bg2);
  g.fillStyle = gr; g.fillRect(0, 0, w || CW, h || CH);
}
function veu(g, de, ate, a0, a1) {
  var gr = g.createLinearGradient(0, de, 0, ate); gr.addColorStop(0, 'rgba(0,0,0,' + a0 + ')'); gr.addColorStop(1, 'rgba(0,0,0,' + a1 + ')');
  g.fillStyle = gr; g.fillRect(0, de, CW, ate - de);
}
function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function chip(g, txt, x, y, P, a) {
  g.save(); g.globalAlpha = a; g.font = '800 30px Inter, sans-serif';
  var w = g.measureText(txt).width + 44; g.fillStyle = P.ac; roundRect(g, x, y - 36, w, 52, 26); g.fill();
  g.fillStyle = P.tx === '#ffffff' ? '#1b2a2f' : '#ffffff'; g.fillText(txt, x + 22, y); g.restore();
}
/* tarja escura atrás de um bloco de texto, para ler sobre qualquer foto */
function tarja(g, x, y, w, h, a) { g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(8,20,24,.58)'; roundRect(g, x, y, w, h, 24); g.fill(); g.restore(); }
/* selo do app: círculo com âncora estilizada */
function logoApp(g, cx, cy, r, P) {
  g.save(); g.fillStyle = P.ac; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
  g.strokeStyle = P.tx === '#ffffff' ? '#0f4c5c' : '#ffffff'; g.lineWidth = r * .16; g.lineCap = 'round';
  g.beginPath(); g.moveTo(cx, cy - r * .55); g.lineTo(cx, cy + r * .5); g.moveTo(cx - r * .35, cy - r * .2); g.lineTo(cx + r * .35, cy - r * .2);
  g.moveTo(cx - r * .55, cy + r * .1); g.quadraticCurveTo(cx - r * .45, cy + r * .58, cx, cy + r * .5); g.quadraticCurveTo(cx + r * .45, cy + r * .58, cx + r * .55, cy + r * .1); g.stroke();
  g.beginPath(); g.arc(cx, cy - r * .62, r * .14, 0, 7); g.stroke(); g.restore();
}
/* faixa de rodapé dentro da zona segura: marca, fonte e crédito da foto */
function rodape(g, P, fonte, fotos, a) {
  if (a <= 0) return;
  g.save(); g.globalAlpha = a;
  var y = CONT_B + 10, h = SEG_B - y - 4;
  g.fillStyle = 'rgba(8,20,24,.72)'; roundRect(g, 24, y, CW - 48, h, 22); g.fill();
  logoApp(g, 66, y + 40, 24, P);
  g.font = '800 27px "Playfair Display", Georgia, serif'; g.fillStyle = '#fff'; g.fillText('Ubatuba: História', 102, y + 49);
  g.font = '500 21px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,.9)';
  var linhas = fonte ? quebrar(g, 'Fonte: ' + fonte, CW - 96).slice(0, 2) : [];
  linhas.forEach(function (l, i) { g.fillText(l, 46, y + 82 + i * 26); });
  var cred = (fotos || []).filter(function (k) { return k && FOTOS[k]; }).map(function (k) { return FOTOS[k].a + ' · ' + FOTOS[k].l; }).join(' | ');
  if (cred) { g.font = '400 17px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,.72)'; g.fillText(('Foto: ' + cred).slice(0, 80), 46, y + 82 + linhas.length * 26); }
  g.restore();
}
/* vinheta final de 1 segundo */
function vinheta(g, P, a) {
  if (a <= 0) return;
  g.save(); g.globalAlpha = a; fundoGradiente(g, P);
  logoApp(g, CW / 2, 520, 70, P);
  g.textAlign = 'center'; g.fillStyle = P.tx; g.font = '800 56px "Playfair Display", Georgia, serif'; g.fillText('Ubatuba: História', CW / 2, 680);
  g.font = '500 30px Inter, sans-serif'; g.fillStyle = P.sub; g.fillText('Fatos com fonte · app de estudo', CW / 2, 735);
  g.restore();
}
var COSTA_UBA = [[-23.3703, -44.7854], [-23.3763, -44.8389], [-23.3611, -44.8887], [-23.3360, -44.8975], [-23.3551, -44.9365], [-23.3796, -44.9571], [-23.3889, -44.9708], [-23.4019, -45.0023], [-23.4170, -45.0362], [-23.4216, -45.0623], [-23.4325, -45.0690], [-23.4727, -45.0665], [-23.4926, -45.0905], [-23.5028, -45.1363], [-23.5293, -45.1658], [-23.5199, -45.1993], [-23.5419, -45.2292], [-23.5621, -45.2183], [-23.5819, -45.2769]];
var ILHAS_UBA = [['Ilha Anchieta', -23.540, -45.064, 26, 16], ['Ilha das Couves', -23.422, -44.855, 9, 6], ['Mar Virado', -23.552, -45.150, 9, 6], ['Ilha do Prumirim', -23.381, -44.955, 7, 5]];

/* ---------- os 10 modelos: desenhar(g, t, D, P, imgs, K) ---------- */
var DESENHO = {
  sabia: function (g, t, D, P, I, K) {
    var tem = cobrir(g, I[0], 0, 0, CW, CH, 1 + .12 * Math.min(1, t / 9), .5, .4);
    if (!tem) fundoGradiente(g, P);
    veu(g, 300, CH, 0, tem ? .75 : .25);
    g.font = '700 46px Inter, sans-serif'; var L = quebrar(g, D.t, CW - 130);
    var y0 = CONT_B - 40 - (L.length - 1) * 60, alto = L.length * 60 + 50;
    chip(g, 'VOCÊ SABIA?', 40, y0 - 96 - 30 * (1 - ease(t / .7)), P, fadeIn(t, 0, .6));
    tarja(g, 30, y0 - 58, CW - 60, alto, tem ? fadeIn(t, .5, .5) : 0);
    /* palavra por palavra */
    var k = 0;
    L.forEach(function (l, i) {
      var cx = 60;
      l.split(' ').forEach(function (w) {
        var a = fadeIn(t, .9 + k * .09, .35); k++;
        if (a > 0) { g.save(); g.globalAlpha = a; g.fillStyle = destacar(w, K) ? '#ffd86b' : '#fff'; g.fillText(w, cx, y0 + i * 60 + 10 * (1 - a)); g.restore(); }
        cx += g.measureText(w + ' ').width;
      });
    });
    rodape(g, P, D.fonte, [D.foto], fadeIn(t, 1.4 + k * .09, .6));
  },
  numero: function (g, t, D, P, I, K) {
    var tem = cobrir(g, I[0], 0, 0, CW, CH, 1.05 + .05 * t / 7);
    if (tem) { g.fillStyle = 'rgba(0,0,0,.58)'; g.fillRect(0, 0, CW, CH); } else fundoGradiente(g, P);
    var de = D.ano ? D.n - 60 : 0, v = t < .4 ? de : Math.round(de + (D.n - de) * ease((t - .4) / 2.6));
    var pulso = t > 3 && t < 3.4 ? 1 + .06 * Math.sin((t - 3) / .4 * Math.PI) : 1;
    g.save(); g.translate(CW / 2, 500); g.scale(pulso, pulso); g.textAlign = 'center';
    g.font = '800 230px "Playfair Display", Georgia, serif'; g.fillStyle = '#ffd86b'; g.fillText(String(v), 0, 0); g.restore();
    g.textAlign = 'center'; g.font = '700 46px Inter, sans-serif'; g.fillStyle = '#fff';
    quebrar(g, D.rot, CW - 120).forEach(function (l, i) { g.globalAlpha = fadeIn(t, 2.8 + i * .3); g.fillText(l, CW / 2, 610 + i * 58); });
    g.font = '500 30px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,.88)';
    quebrar(g, D.t, CW - 140).slice(0, 4).forEach(function (l, i) { g.globalAlpha = fadeIn(t, 3.8 + i * .25); linhaRica(g, l, CW / 2, 790 + i * 42, 'rgba(255,255,255,.88)', '#ffd86b', 'center', K); });
    g.globalAlpha = 1; g.textAlign = 'left';
    rodape(g, P, D.fonte, [D.foto], fadeIn(t, 4.6));
  },
  linha: function (g, t, D, P) {
    fundoGradiente(g, P);
    g.fillStyle = P.tx; g.font = '800 58px "Playfair Display", Georgia, serif'; g.globalAlpha = fadeIn(t, 0, .6);
    quebrar(g, D.tit, CW - 80).forEach(function (l, i) { g.fillText(l, 40, SEG_T + 70 + i * 64); });
    g.globalAlpha = 1;
    var n = D.itens.length, passo = Math.min(1.4, 7.2 / n), topo = SEG_T + 150, esp = Math.min(150, (CONT_B - topo - 60) / Math.max(1, n - 1));
    g.strokeStyle = P.ac; g.lineWidth = 6; g.beginPath(); g.moveTo(90, topo - 20); g.lineTo(90, topo - 20 + ((n - 1) * esp + 60) * ease(t / (n * passo + .5))); g.stroke();
    D.itens.forEach(function (it, i) {
      var a = fadeIn(t, .6 + i * passo, .5), y = topo + i * esp;
      if (a <= 0) return;
      g.save(); g.globalAlpha = a; g.translate(14 * (1 - a), 0);
      g.fillStyle = P.ac; g.beginPath(); g.arc(90, y, 16, 0, 7); g.fill();
      g.font = '800 50px "Playfair Display", Georgia, serif'; g.fillText(it.rotAno || String(it.ano), 130, y + 16);
      g.fillStyle = P.tx; g.font = '500 29px Inter, sans-serif';
      quebrar(g, it.curto || it.t, CW - 180).slice(0, 2).forEach(function (l, j) { g.fillText(l, 130, y + 56 + j * 34); });
      g.restore();
    });
    rodape(g, P, D.fonte, [], fadeIn(t, n * passo + .6));
  },
  especie: function (g, t, D, P, I, K) {
    g.fillStyle = P.bg; g.fillRect(0, 0, CW, CH);
    if (!cobrir(g, I[0], 0, 0, CW, 640, 1.02 + .1 * t / 8)) fundoGradiente(g, P, CW, 640);
    veu(g, 0, 320, .45, 0); veu(g, 480, 640, 0, .35);
    chip(g, D.planta ? 'PLANTA DO DIA' : 'BICHO DO DIA', 40, SEG_T + 60, P, fadeIn(t, .2));
    var a = ease((t - .6) / .7);
    g.save(); g.translate(0, 50 * (1 - a)); g.globalAlpha = a;
    g.fillStyle = P.tx; g.font = '800 60px "Playfair Display", Georgia, serif';
    var L = quebrar(g, D.nome, CW - 80); L.slice(0, 2).forEach(function (l, i) { g.fillText(l, 40, 712 + i * 64); });
    var y = 712 + Math.min(2, L.length) * 64 - 10;
    g.font = 'italic 400 32px Inter, sans-serif'; g.fillStyle = P.ac; g.fillText(D.sci, 40, y);
    g.restore();
    g.font = '500 29px Inter, sans-serif';
    quebrar(g, D.t, CW - 80).slice(0, Math.max(1, Math.floor((CONT_B - y - 40) / 38))).forEach(function (l, i) { g.globalAlpha = fadeIn(t, 1.6 + i * .35); linhaRica(g, l, 40, y + 52 + i * 38, P.sub, P.ac, 'left', K); });
    g.globalAlpha = 1;
    rodape(g, P, D.fonte, [D.foto], fadeIn(t, 3));
  },
  praia: function (g, t, D, P, I) {
    var gr = g.createLinearGradient(0, 0, 0, CH); gr.addColorStop(0, '#1683a8'); gr.addColorStop(1, '#0b4f66'); g.fillStyle = gr; g.fillRect(0, 0, CW, CH);
    var C = COSTA_UBA, la0 = -23.30, la1 = -23.62, lo0 = -45.30, lo1 = -44.74, Y0 = SEG_T + 30, HH = 470;
    function px(ll) { return [40 + (ll[1] - lo0) / (lo1 - lo0) * (CW - 80), Y0 + (ll[0] - la0) / (la1 - la0) * HH]; }
    var k = ease(t / 1.6);
    /* terra (ao norte e a oeste da costa) */
    g.save(); g.globalAlpha = k;
    g.fillStyle = '#3f8a55'; g.beginPath();
    var p0 = px(C[0]); g.moveTo(p0[0], p0[1]);
    C.forEach(function (ll) { var q = px(ll); g.lineTo(q[0], q[1]); });
    var sw = px([C[C.length - 1][0], lo0 - .05]), nw = px([la0 - .05, lo0 - .05]), ne = px([la0 - .05, lo1 + .05]), e = px([C[0][0], lo1 + .05]);
    g.lineTo(sw[0], sw[1]); g.lineTo(nw[0], nw[1]); g.lineTo(ne[0], ne[1]); g.lineTo(e[0], e[1]); g.closePath(); g.fill();
    g.strokeStyle = '#e8cf98'; g.lineWidth = 9; g.lineJoin = 'round'; g.beginPath(); C.forEach(function (ll, i) { var q = px(ll); if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke();
    g.fillStyle = '#4f9a62';
    ILHAS_UBA.forEach(function (il) { var q = px([il[1], il[2]]); g.beginPath(); g.ellipse(q[0], q[1], il[3], il[4], -.4, 0, 7); g.fill(); });
    g.restore();
    g.fillStyle = 'rgba(255,255,255,' + (.6 * ease((t - 1.2) / .6)) + ')';
    PRAIAS_TODAS.forEach(function (pr) { if (!pr.ll) return; var q2 = px(pr.ll); g.beginPath(); g.arc(q2[0], q2[1], 3.5, 0, 7); g.fill(); });
    g.fillStyle = 'rgba(255,255,255,.85)'; g.font = '700 24px Inter, sans-serif'; g.fillText('N ↑', CW - 90, Y0 + 30);
    g.font = 'italic 500 22px Inter, sans-serif'; g.fillText('Oceano Atlântico', CW - 260, Y0 + HH - 10);
    g.fillText('Serra do Mar', 70, Y0 + 50);
    if (D.ll) {
      var p = px(D.ll), q = ease((t - 2) / .6), queda = (1 - q) * -120, b = t > 2.6 ? Math.sin((t - 2.6) * 3) * 4 * Math.max(0, 1 - (t - 2.6)) : 0;
      /* nomes de duas praias vizinhas */
      var viz = PRAIAS_TODAS.filter(function (pr) { return pr.ll && pr.n !== D.n; }).map(function (pr) { return [pr, Math.hypot(pr.ll[0] - D.ll[0], pr.ll[1] - D.ll[1])]; }).filter(function (x) { return x[1] > .015; }).sort(function (a2, b2) { return a2[1] - b2[1]; }).slice(0, 2);
      g.font = '600 20px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,' + (.85 * fadeIn(t, 3, .5)) + ')';
      viz.forEach(function (v, i) { var q3 = px(v[0].ll); g.fillText(v[0].n.replace(/^Praia (do|da|de|das|dos) /, ''), q3[0] + 8, q3[1] + (i ? 24 : -10)); });
      if (t > 2) {
        var r = ((t - 2.6) % 1.4) / 1.4; if (t > 2.6) { g.strokeStyle = 'rgba(255,216,107,' + (1 - r) + ')'; g.lineWidth = 4; g.beginPath(); g.arc(p[0], p[1], 16 + r * 60, 0, 7); g.stroke(); }
        g.fillStyle = '#d8402a'; g.beginPath(); g.arc(p[0], p[1] + queda + b - 34, 22, 0, 7); g.fill();
        g.beginPath(); g.moveTo(p[0] - 14, p[1] + queda + b - 24); g.lineTo(p[0] + 14, p[1] + queda + b - 24); g.lineTo(p[0], p[1] + queda + b); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(p[0], p[1] + queda + b - 34, 8, 0, 7); g.fill();
      }
    }
    var a = ease((t - 2.8) / .7); g.save(); g.translate(0, 100 * (1 - a)); g.globalAlpha = a;
    var cy = Y0 + HH + 40, ch = CONT_B - cy - 10;
    g.fillStyle = 'rgba(255,255,255,.96)'; roundRect(g, 30, cy, CW - 60, ch, 28); g.fill();
    var tx = 60;
    if (I[0]) { g.save(); roundRect(g, 50, cy + 20, 220, ch - 40, 20); g.clip(); cobrir(g, I[0], 50, cy + 20, 220, ch - 40); g.restore(); tx = 296; }
    g.fillStyle = '#0f4c5c'; g.font = '800 42px "Playfair Display", Georgia, serif';
    var L = quebrar(g, D.n, CW - tx - 60); L.slice(0, 2).forEach(function (l, i) { g.fillText(l, tx, cy + 62 + i * 46); });
    var yy = cy + 62 + Math.min(2, L.length) * 46;
    g.font = '600 25px Inter, sans-serif'; g.fillStyle = '#1b2a2f';
    [D.r ? 'Região: ' + D.r : '', D.mar, D.ac].filter(Boolean).forEach(function (l) { quebrar(g, l, CW - tx - 60).slice(0, 3).forEach(function (s2) { if (yy < cy + ch - 16) g.fillText(s2, tx, yy); yy += 31; }); yy += 8; });
    g.restore();
    rodape(g, P, 'Secretaria Municipal de Turismo de Ubatuba', [D.foto], fadeIn(t, 3.6));
  },
  vf: function (g, t, D, P, I) {
    var tem = cobrir(g, I[0], 0, 0, CW, CH, 1.08);
    if (tem) { g.fillStyle = 'rgba(0,0,0,.66)'; g.fillRect(0, 0, CW, CH); } else fundoGradiente(g, P);
    desenharVF(g, t, D, 0, null);
    rodape(g, P, D.fonte, [D.foto], fadeIn(t, 6));
  },
  quiz3: function (g, t, D, P, I) {
    var i = Math.min(2, Math.floor(t / 5)), tl = t - i * 5, it = D.itens[i];
    var tem = cobrir(g, I[i], 0, 0, CW, CH, 1.08);
    if (tem) { g.fillStyle = 'rgba(0,0,0,.68)'; g.fillRect(0, 0, CW, CH); } else fundoGradiente(g, P);
    if (tl < .35 && i > 0) { g.fillStyle = 'rgba(0,0,0,' + (1 - tl / .35) + ')'; g.fillRect(0, 0, CW, CH); }
    var acertos = 0; for (var k = 0; k < i; k++) acertos++;
    /* placar: bolinhas de 1 a 3 */
    for (var j = 0; j < 3; j++) { g.fillStyle = j < i || (j === i && tl >= 3.2) ? '#ffd86b' : 'rgba(255,255,255,.3)'; g.beginPath(); g.arc(CW / 2 - 50 + j * 50, SEG_T + 30, 14, 0, 7); g.fill(); }
    g.textAlign = 'center'; g.font = '700 26px Inter, sans-serif'; g.fillStyle = '#fff'; g.fillText('Pergunta ' + (i + 1) + ' de 3', CW / 2, SEG_T + 80); g.textAlign = 'left';
    desenharVF(g, tl, it, 0, { cont: [1.2, 3.2], rev: 3.2 });
    rodape(g, P, D.fonte, [D.fotos[i]], fadeIn(t, 14.6));
  },
  ontem: function (g, t, D, P, I) {
    var A = I[0], B = I[1], cx = CW * (1 - ease((t - 2.4) / 2.2));
    if (!cobrir(g, B, 0, 0, CW, CH, 1.04)) fundoGradiente(g, P);
    g.save(); g.beginPath(); g.rect(0, 0, cx, CH); g.clip();
    if (A) { cobrir(g, A, 0, 0, CW, CH, 1.04 + .04 * Math.min(1, t / 2.4)); } g.restore();
    if (t > 2.4 && t < 4.8) { g.fillStyle = '#fff'; g.fillRect(cx - 3, 0, 6, CH); }
    veu(g, 560, CH, 0, .7);
    chip(g, t < 3.5 ? 'ONTEM' : 'HOJE', 40, SEG_T + 60, P, 1);
    g.font = '800 48px "Playfair Display", Georgia, serif';
    var L = quebrar(g, D.tit, CW - 120), g2 = g; g2.font = '500 29px Inter, sans-serif'; var L2 = quebrar(g2, D.t, CW - 120).slice(0, 4);
    var y0 = CONT_B - 30 - L2.length * 38 - L.length * 56;
    tarja(g, 30, y0 - 56, CW - 60, L.length * 56 + L2.length * 38 + 50, fadeIn(t, .2));
    g.font = '800 48px "Playfair Display", Georgia, serif'; g.fillStyle = '#fff';
    L.forEach(function (l, i) { g.globalAlpha = fadeIn(t, .3); g.fillText(l, 60, y0 + i * 56); });
    g.font = '500 29px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,.92)';
    L2.forEach(function (l, i) { g.globalAlpha = fadeIn(t, 4.6 + i * .25); g.fillText(l, 60, y0 + L.length * 56 + 6 + i * 38); });
    g.globalAlpha = 1;
    rodape(g, P, D.fonte, [D.fa, D.fb], fadeIn(t, 5));
  },
  lado: function (g, t, D, P, I) {
    fundoGradiente(g, P);
    var meio = (SEG_T + CONT_B) / 2 + 20, h1 = meio - SEG_T - 70;
    var a = ease(t / .8), b = ease((t - 1.2) / .8);
    g.save(); g.globalAlpha = a; g.translate(-60 * (1 - a), 0); roundRect(g, 30, SEG_T + 60, CW - 60, h1, 24); g.clip(); cobrir(g, I[0], 30, SEG_T + 60, CW - 60, h1); g.restore();
    g.save(); g.globalAlpha = b; g.translate(60 * (1 - b), 0); roundRect(g, 30, meio + 10, CW - 60, h1, 24); g.clip(); cobrir(g, I[1], 30, meio + 10, CW - 60, h1); g.restore();
    chip(g, 'ANTES', 50, SEG_T + 120, P, a); chip(g, 'HOJE', 50, meio + 70, P, b);
    g.font = '800 40px "Playfair Display", Georgia, serif'; g.fillStyle = P.tx; g.globalAlpha = fadeIn(t, 2);
    quebrar(g, D.tit, CW - 80).slice(0, 1).forEach(function (l) { g.fillText(l, 40, SEG_T + 40); });
    g.globalAlpha = 1;
    rodape(g, P, D.fonte, [D.fa, D.fb], fadeIn(t, 2.6));
  },
  trilha: function (g, t, D, P, I) {
    var tem = cobrir(g, I[0], 0, 0, CW, CH, 1.06);
    if (tem) { g.fillStyle = 'rgba(6,30,22,.72)'; g.fillRect(0, 0, CW, CH); } else fundoGradiente(g, P);
    g.fillStyle = '#fff'; g.font = '800 54px "Playfair Display", Georgia, serif';
    quebrar(g, D.tit, CW - 80).forEach(function (l, i) { g.globalAlpha = fadeIn(t, 0); g.fillText(l, 40, SEG_T + 60 + i * 60); });
    g.globalAlpha = 1;
    var n = D.paradas.length, topo = SEG_T + 160, base = CONT_B - 170;
    var pts = D.paradas.map(function (nm, i) { var f = i / (n - 1); return [CW / 2 + Math.sin(f * Math.PI * 2.2) * 170, topo + f * (base - topo)]; });
    var prog = ease(t / 6.5) * (n - 1), ate = Math.floor(prog);
    g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 8; g.setLineDash([2, 14]); g.lineCap = 'round';
    g.beginPath(); pts.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke(); g.setLineDash([]);
    g.strokeStyle = '#ffd86b'; g.lineWidth = 8; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i <= ate; i++) g.lineTo(pts[i][0], pts[i][1]);
    var fr = prog - ate, cur = ate < n - 1 ? [pts[ate][0] + (pts[ate + 1][0] - pts[ate][0]) * fr, pts[ate][1] + (pts[ate + 1][1] - pts[ate][1]) * fr] : pts[n - 1];
    g.lineTo(cur[0], cur[1]); g.stroke();
    pts.forEach(function (q, i) {
      var on = i <= prog + .01;
      g.fillStyle = on ? '#ffd86b' : 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(q[0], q[1], i === 0 || i === n - 1 ? 14 : 10, 0, 7); g.fill();
      g.globalAlpha = on ? 1 : .45; g.font = (i === 0 || i === n - 1 ? '800 ' : '600 ') + '26px Inter, sans-serif'; g.fillStyle = '#fff';
      var dir = q[0] > CW / 2 ? -1 : 1; g.textAlign = dir < 0 ? 'right' : 'left'; g.fillText(D.paradas[i], q[0] + dir * 24, q[1] + 9); g.textAlign = 'left'; g.globalAlpha = 1;
    });
    g.fillStyle = '#fff'; g.beginPath(); g.arc(cur[0], cur[1], 9, 0, 7); g.fill();
    var a = fadeIn(t, 6.6, .6);
    g.save(); g.globalAlpha = a; tarja(g, 30, base + 30, CW - 60, 135, 1);
    g.font = '700 27px Inter, sans-serif'; g.fillStyle = '#ffd86b';
    quebrar(g, D.info.join(' · '), CW - 110).slice(0, 2).forEach(function (l, i) { g.fillText(l, 56, base + 74 + i * 34); });
    g.font = '500 20px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,.75)'; g.fillText(D.nota, 56, base + 146); g.restore();
    rodape(g, P, D.fonte, [D.foto], fadeIn(t, 7));
  }
};
/* verdadeiro ou falso (usado também no quiz de 3) */
function desenharVF(g, t, D, dy, tempos) {
  var tc = tempos ? tempos.cont : [2, 5], tr = tempos ? tempos.rev : 5;
  g.textAlign = 'center';
  g.globalAlpha = fadeIn(t, 0); g.font = '800 50px "Playfair Display", Georgia, serif'; g.fillStyle = '#ffd86b'; g.fillText('Verdadeiro ou falso?', CW / 2, SEG_T + 150);
  g.font = '700 46px Inter, sans-serif'; g.fillStyle = '#fff';
  quebrar(g, D.p, CW - 120).forEach(function (l, i) { g.globalAlpha = fadeIn(t, .3 + i * .15); g.fillText(l, CW / 2, SEG_T + 260 + i * 60); });
  g.globalAlpha = 1;
  if (t > tc[0] && t < tr) {
    var tot = tc[1] - tc[0], s = Math.ceil((tr - t) / tot * 3), f = ((tr - t) / tot * 3) % 1;
    g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 12; g.beginPath(); g.arc(CW / 2, 680, 84, 0, 7); g.stroke();
    g.strokeStyle = '#ffd86b'; g.beginPath(); g.arc(CW / 2, 680, 84, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * f); g.stroke();
    g.font = '800 96px Inter, sans-serif'; g.fillStyle = '#fff'; g.fillText(String(Math.max(1, s)), CW / 2, 714);
  }
  if (t >= tr) {
    var q = ease((t - tr) / .4), esc2 = .6 + .4 * q + (t < tr + .6 ? .08 * Math.sin((t - tr) / .6 * Math.PI) : 0);
    g.save(); g.translate(CW / 2, 690); g.scale(esc2, esc2); g.globalAlpha = q;
    g.fillStyle = D.r ? '#2a9d5c' : '#d8402a'; roundRect(g, -250, -78, 500, 124, 62); g.fill();
    g.fillStyle = '#fff'; g.font = '800 60px Inter, sans-serif'; g.fillText(D.r ? 'VERDADEIRO' : 'FALSO', 0, 6); g.restore();
    g.font = '500 33px Inter, sans-serif'; g.fillStyle = '#fff';
    quebrar(g, D.x, CW - 140).slice(0, 3).forEach(function (l, i) { g.globalAlpha = fadeIn(t, tr + .6 + i * .2); g.fillText(l, CW / 2, 840 + i * 44); });
  }
  g.globalAlpha = 1; g.textAlign = 'left';
}

/* ---------- montar os dados de cada modelo ---------- */
function dadosModelo(modelo, ref) {
  if (modelo === 'linha') {
    var Lb = LINHAS_OK.filter(function (x) { return x.id === ref; })[0] || LINHAS_OK[0];
    var itens = Lb.ids.map(function (i) { return FATOS_OK.filter(function (f) { return f.id === i; })[0]; }).filter(Boolean)
      .map(function (f) { return { ano: f.ano, rotAno: f.rotAno, t: f.t, curto: f.curto || f.t }; });
    return { tit: Lb.tit, itens: itens, fonte: 'IBGE, Condephaat, Projeto TAMAR e outras (ver no app)', fotos: [], t: Lb.tit + ': ' + itens.map(function (x) { return (x.rotAno || x.ano) + ' ' + x.curto; }).join(' ') };
  }
  if (modelo === 'vf') { var v = VF_OK.filter(function (x) { return x.id === ref; })[0] || VF_OK[0]; return Object.assign({ fotos: [v.foto] }, v); }
  if (modelo === 'quiz3') {
    var lista = VF_OK.slice(), ini = Math.max(0, VF_OK.map(function (x) { return x.id; }).indexOf(ref));
    var its = [lista[ini % lista.length], lista[(ini + 2) % lista.length], lista[(ini + 4) % lista.length]];
    return { itens: its, fotos: its.map(function (x) { return x.foto; }), fonte: its.map(function (x) { return x.fonte; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).join('; '),
      p: its.map(function (x) { return x.p; }).join(' / '), quiz: true };
  }
  if (modelo === 'especie') { var E = especiesOk(), e = E.filter(function (x) { return x.id === ref; })[0] || E[0]; return Object.assign({ fotos: [e.foto] }, e); }
  if (modelo === 'praia') {
    var i = +String(ref || '').replace('praia', ''), p = PRAIAS_TODAS[isNaN(i) ? 0 : i] || PRAIAS_TODAS[0];
    var fk = window.FOTO_PRAIA && FOTO_PRAIA[p.n] && FOTOS[FOTO_PRAIA[p.n]] ? FOTO_PRAIA[p.n] : null;
    return { n: p.n, r: p.r, ll: p.ll, mar: PR_MAR[p.m], ac: PR_AC[p.a] + (p.ad ? ': ' + p.ad : ''), foto: fk, fotos: [fk], t: p.n + ' — ' + PR_MAR[p.m] + '. ' + PR_AC[p.a] + '.', fonte: 'Secretaria Municipal de Turismo de Ubatuba', praia: true };
  }
  if (modelo === 'ontem' || modelo === 'lado') {
    var o = (window.ONTEM_HOJE || []).filter(function (x) { return FOTOS[x.a] && FOTOS[x.b]; });
    var x2 = o.filter(function (x) { return x.a === ref; })[0] || o[0];
    if (!x2) return null;
    return { tit: x2.t, t: x2.d, fa: x2.a, fb: x2.b, fotos: [x2.a, x2.b], fonte: fontePg(x2.pg), pg: x2.pg };
  }
  if (modelo === 'trilha') { var T = TRILHAS_OK.filter(function (x) { return x.id === ref; })[0] || TRILHAS_OK[0]; return Object.assign({ fotos: [T.foto], t: T.tit + ': ' + T.paradas.join(' → ') + '. ' + T.info.join(', ') + '.' }, T); }
  var F = todosFatos().filter(function (f) { return f.id === ref; })[0] || FATOS_OK[0];
  if (modelo === 'numero' && !F.n) F = NUMEROS_OK[0];
  return Object.assign({ fotos: [F.foto] }, F);
}
function textoCompartilhar(D) {
  var base = D.quiz ? 'Quiz: ' + D.itens.map(function (x, i) { return (i + 1) + ') ' + x.p; }).join(' ') + ' Respostas: ' + D.itens.map(function (x) { return x.r ? 'V' : 'F'; }).join(', ') + '.'
    : D.p ? D.p + ' ' + (D.r ? 'Verdadeiro' : 'Falso') + '. ' + (D.x || '') : (D.nome ? D.nome + ' (' + D.sci + '). ' : '') + (D.t || '');
  return base + (D.fonte ? '\nFonte: ' + D.fonte : '') + '\n— app Ubatuba: História';
}
function hashtags(D) {
  var h = ['#Ubatuba', '#LitoralNorte', '#SãoPaulo'];
  if (D.nome || D.sci) h.push('#MataAtlântica', '#Natureza');
  if (D.praia || D.paradas) h.push('#Praias', '#Trilhas');
  if (D.ano || D.itens || D.fa) h.push('#História');
  if (D.p) h.push('#Quiz');
  return h.filter(function (x, i, a) { return a.indexOf(x) === i; }).join(' ');
}
function legendaPronta(D) { return textoCompartilhar(D) + '\n\n' + hashtags(D); }

/* ---------- reprodução e exportação ---------- */
function Animacao(canvas, modelo, D, paleta, op) {
  op = op || {};
  this.c = canvas; this.g = canvas.getContext('2d'); this.m = modelo; this.D = D; this.P = PALETAS[paleta] || PALETAS.mar; this.pal = paleta || 'mar';
  this.fmt = op.fmt || 'story'; this.vel = VELOCIDADES[op.vel || 'normal'].f; this.som = op.som || 'nenhum'; this.num = op.num || '';
  this.base = MODELOS[modelo].dur; this.dur = this.base * this.vel + 1; this.imgs = []; this.semFoto = false; this.K = chavesDe(D);
}
Animacao.prototype.preparar = function () {
  var s = this;
  return Promise.all([document.fonts ? document.fonts.ready : null].concat((s.D.fotos || []).map(carregarImg))).then(function (r) { s.imgs = r.slice(1); return s; });
};
Animacao.prototype.tamanho = function () { var F = FORMATOS[this.fmt]; return [F.w, F.h]; };
/* desenha o quadro do tempo t (segundos reais) no contexto g, já no formato escolhido */
Animacao.prototype.historia = function (t, g) {
  var ta = Math.min(this.base, t / this.vel), fim = this.base * this.vel;
  g.save(); g.clearRect(0, 0, CW, CH); g.textBaseline = 'alphabetic';
  DESENHO[this.m](g, ta, this.D, this.P, this.semFoto ? [] : this.imgs, this.K);
  if (t < .5 && (this.imgs[0] || this.imgs[1])) { g.globalAlpha = 1 - t / .5; g.fillStyle = this.P.bg; g.fillRect(0, 0, CW, CH); g.globalAlpha = 1; }
  if (this.num) { g.font = '800 26px Inter, sans-serif'; var w = g.measureText(this.num).width + 30; g.fillStyle = 'rgba(8,20,24,.7)'; roundRect(g, CW - w - 30, SEG_T + 4, w, 44, 22); g.fill(); g.fillStyle = '#fff'; g.fillText(this.num, CW - w - 15, SEG_T + 35); }
  vinheta(g, this.P, fadeIn(t, fim, .45));
  g.restore();
};
Animacao.prototype.quadro = function (t, g) {
  g = g || this.g;
  if (this.fmt === 'story') return this.historia(t, g);
  if (!this.off) { this.off = document.createElement('canvas'); this.off.width = CW; this.off.height = CH; }
  var o = this.off.getContext('2d'); this.historia(t, o);
  var W = FORMATOS[this.fmt].w, H = FORMATOS[this.fmt].h;
  g.save(); g.clearRect(0, 0, W, H);
  /* fundo: o próprio quadro ampliado e desfocado; à frente, o story inteiro */
  try { g.filter = 'blur(26px) brightness(.55)'; } catch (e) { }
  var s = Math.max(W / CW, H / CH); g.drawImage(this.off, (W - CW * s) / 2, (H - CH * s) / 2, CW * s, CH * s);
  try { g.filter = 'none'; } catch (e) { }
  var s2 = H / CH, w2 = CW * s2;
  if (this.fmt === 'paisagem') {
    var x = W - w2 - 60; g.drawImage(this.off, x, 0, w2, H);
    g.fillStyle = '#fff'; g.font = '800 46px "Playfair Display", Georgia, serif';
    var D = this.D, tit = D.nome || D.tit || D.n || (D.p ? 'Verdadeiro ou falso?' : 'Você sabia?');
    quebrar(g, tit, x - 120).slice(0, 3).forEach(function (l, i) { g.fillText(l, 60, 150 + i * 56); });
    g.font = '500 28px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,.9)';
    quebrar(g, D.t || D.p || '', x - 120).slice(0, 7).forEach(function (l, i) { g.fillText(l, 60, 340 + i * 38); });
    logoApp(g, 84, H - 70, 24, this.P); g.font = '800 26px "Playfair Display", Georgia, serif'; g.fillStyle = '#fff'; g.fillText('Ubatuba: História', 120, H - 61);
  } else g.drawImage(this.off, (W - w2) / 2, 0, w2, H);
  g.restore();
};
Animacao.prototype.tocar = function () {
  var s = this, t0 = performance.now(); s.ativo = true;
  (function f(agora) {
    if (!s.ativo) return;
    var t = ((agora - t0) / 1000) % (s.dur + .8);
    s.quadro(Math.min(t, s.dur));
    requestAnimationFrame(f);
  })(t0);
};
Animacao.prototype.parar = function () { this.ativo = false; };
function canvasLimpo(cv) { try { cv.getContext('2d').getImageData(0, 0, 1, 1); return true; } catch (e) { return false; } }
function novoCanvas(an, escala) { var c = document.createElement('canvas'), wh = an.tamanho(); c.width = Math.round(wh[0] * (escala || 1)); c.height = Math.round(wh[1] * (escala || 1)); return c; }

function exportarPNG(an) {
  var cv = novoCanvas(an), t = Math.max(0, an.base * an.vel - .3);
  an.quadro(t, cv.getContext('2d'));
  if (!canvasLimpo(cv)) { an.semFoto = true; cv = novoCanvas(an); an.quadro(t, cv.getContext('2d')); }
  return new Promise(function (ok) { cv.toBlob(function (b) { ok(b); }, 'image/png'); });
}
function podeVideo() { return !!(window.MediaRecorder && HTMLCanvasElement.prototype.captureStream); }
/* MP4 quando o aparelho grava (aceito por Instagram e WhatsApp); senão WebM */
function tipoVideo(comSom) {
  var L = ['video/mp4;codecs=avc1.42E01E' + (comSom ? ',mp4a.40.2' : ''), 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9' + (comSom ? ',opus' : ''), 'video/webm;codecs=vp8' + (comSom ? ',opus' : ''), 'video/webm'];
  for (var i = 0; i < L.length; i++) if (MediaRecorder.isTypeSupported(L[i])) return L[i];
  return null;
}
/* trilha sonora sintetizada no aparelho (sem música de terceiros) */
function trilhaSonora(ac, tipo, dur, saida) {
  var g = ac.createGain(); g.gain.value = 0; g.connect(saida);
  var t0 = ac.currentTime + .05;
  g.gain.linearRampToValueAtTime(.9, t0 + 1); g.gain.setValueAtTime(.9, t0 + Math.max(1.2, dur - 1.2)); g.gain.linearRampToValueAtTime(0, t0 + dur);
  if (tipo === 'ondas') {
    var n = ac.sampleRate * 2, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    var src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
    var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520;
    var amp = ac.createGain(); amp.gain.value = .25;
    var lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = .13; lg.gain.value = .2; lfo.connect(lg); lg.connect(amp.gain);
    src.connect(lp); lp.connect(amp); amp.connect(g); src.start(t0); lfo.start(t0); src.stop(t0 + dur + .1); lfo.stop(t0 + dur + .1);
  } else if (tipo === 'tema') {
    var notas = [261.6, 293.7, 329.6, 392, 440, 392, 329.6, 293.7], baixo = [130.8, 98, 110, 87.3];
    for (var k = 0, t = 0; t < dur - .3; k++, t += .45) {
      var o = ac.createOscillator(), e = ac.createGain(); o.type = 'triangle'; o.frequency.value = notas[k % notas.length] * (k % 16 > 7 ? 1.5 : 1);
      e.gain.setValueAtTime(0, t0 + t); e.gain.linearRampToValueAtTime(.12, t0 + t + .03); e.gain.exponentialRampToValueAtTime(.001, t0 + t + .42);
      o.connect(e); e.connect(g); o.start(t0 + t); o.stop(t0 + t + .45);
      if (k % 4 === 0) { var b = ac.createOscillator(), eb = ac.createGain(); b.type = 'sine'; b.frequency.value = baixo[(k / 4) % 4]; eb.gain.setValueAtTime(.18, t0 + t); eb.gain.exponentialRampToValueAtTime(.001, t0 + t + 1.7); b.connect(eb); eb.connect(g); b.start(t0 + t); b.stop(t0 + t + 1.8); }
    }
  }
  return g;
}
var _somPrev = null;
function ouvirTrilha(tipo, dur) {
  try {
    if (_somPrev) { _somPrev.close(); _somPrev = null; }
    if (tipo === 'nenhum') return;
    var ac = new (window.AudioContext || window.webkitAudioContext)(); _somPrev = ac;
    trilhaSonora(ac, tipo, Math.min(dur, 8), ac.destination);
    setTimeout(function () { if (_somPrev === ac) { ac.close(); _somPrev = null; } }, Math.min(dur, 8) * 1000 + 300);
  } catch (e) { }
}
function exportarVideo(an, progresso) {
  return new Promise(function (ok, erro) {
    var cv = novoCanvas(an), g = cv.getContext('2d');
    an.quadro(0, g); if (!canvasLimpo(cv)) an.semFoto = true;
    var comSom = an.som !== 'nenhum', tipo = tipoVideo(comSom);
    if (!tipo) return erro(new Error('sem vídeo'));
    var st = cv.captureStream(30), ac = null;
    if (comSom) {
      try {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        var dest = ac.createMediaStreamDestination(); trilhaSonora(ac, an.som, an.dur, dest);
        st = new MediaStream(st.getVideoTracks().concat(dest.stream.getAudioTracks()));
      } catch (e) { ac = null; }
    }
    var rec = new MediaRecorder(st, { mimeType: tipo, videoBitsPerSecond: 4000000 }), partes = [];
    rec.ondataavailable = function (e) { if (e.data && e.data.size) partes.push(e.data); };
    rec.onstop = function () { if (ac) try { ac.close(); } catch (e) { } ok(new Blob(partes, { type: tipo.split(';')[0] })); };
    var t0 = performance.now(), total = an.dur + .3;
    rec.start(250);
    (function f() {
      var t = (performance.now() - t0) / 1000;
      an.quadro(Math.min(t, an.dur), g); if (progresso) progresso(Math.min(1, t / total));
      if (t < total) requestAnimationFrame(f); else rec.stop();
    })();
  });
}
function exportarGIF(an, progresso) {
  return new Promise(function (ok) {
    var wh = an.tamanho(), k = 360 / Math.max(wh[0], wh[1]) * (an.fmt === 'story' ? 1.78 : 1.6), W = Math.round(wh[0] * k / 2) * 2, H = Math.round(wh[1] * k / 2) * 2;
    var fps = 8, n = Math.round((an.dur + .5) * fps), cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d'); g.scale(W / wh[0], H / wh[1]);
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

/* codificador de GIF: paleta fixa de 252 cores (6x7x6) e LZW */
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
function copiarTexto(t) {
  try { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(function () { toast('Legenda copiada'); }, function () { copiarVelho(t); }); } catch (e) { }
  copiarVelho(t);
}
function copiarVelho(t) { var a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); toast('Legenda copiada'); } catch (e) { toast('Selecione e copie a legenda'); } a.remove(); }
function extensao(blob) { return /mp4/.test(blob.type) ? '.mp4' : /webm/.test(blob.type) ? '.webm' : /gif/.test(blob.type) ? '.gif' : '.png'; }
function exportar(an, tipo, prog) {
  return (tipo === 'video' ? exportarVideo(an, prog) : tipo === 'gif' ? exportarGIF(an, prog) : exportarPNG(an).then(function (b) { if (prog) prog(1); return b; }));
}

/* ---------- histórico (só os parâmetros; o arquivo é recriado ao abrir) ---------- */
function guardarHistorico(x) {
  var H = lsGet('shHist', []).filter(function (h) { return !(h.m === x.m && h.ref === x.ref && h.fmt === x.fmt); });
  H.unshift(x); lsSet('shHist', H.slice(0, 12));
}
function tituloDe(m, ref) { var D = dadosModelo(m, ref); if (!D) return MODELOS[m].n; return D.nome || D.tit || D.n || (D.quiz ? 'Quiz: ' + D.itens[0].p : D.p) || D.t || MODELOS[m].n; }

/* ---------- tela de criação ---------- */
var _AN = null;
function opcoesSalvas() { return { pal: lsGet('shPal', 'mar'), fmt: lsGet('shFmt', 'story'), vel: lsGet('shVel', 'normal'), som: lsGet('shSom', 'nenhum'), zonas: lsGet('shZonas', 1) }; }
function abrirCriador(modelo, ref) {
  var D = dadosModelo(modelo, ref);
  if (!D) { toast('Sem fotos para este modelo neste pacote'); return; }
  var O = opcoesSalvas(), F = FORMATOS[O.fmt];
  function opts(nome, obj, atual, rot) { return '<div class="sh-lin"><span class="mut sh-rot">' + rot + '</span>' + Object.keys(obj).map(function (k) { return '<button class="chip' + (k === atual ? ' on' : '') + '" data-' + nome + '="' + k + '">' + esc(obj[k].n || obj[k]) + '</button>'; }).join('') + '</div>'; }
  var h = '<h2>' + ic('partilha') + ' ' + esc(MODELOS[modelo].n) + '</h2>' +
    '<div class="sh-prev"><div class="sh-tela sh-' + O.fmt + (O.zonas && O.fmt === 'story' ? ' zonas' : '') + '"><canvas id="shCv" width="' + F.w + '" height="' + F.h + '" aria-label="Pré-visualização da animação"></canvas><i class="z-t">área coberta pelo app</i><i class="z-b">área coberta pelo app</i></div></div>' +
    opts('fmt', FORMATOS, O.fmt, 'Formato') + opts('vel', VELOCIDADES, O.vel, 'Duração') +
    '<div class="sh-lin"><span class="mut sh-rot">Cor</span>' + Object.keys(PALETAS).map(function (k) { return '<button class="sh-cor' + (k === O.pal ? ' on' : '') + '" data-pal="' + k + '" style="--c:' + PALETAS[k].bg + '" aria-label="' + PALETAS[k].n + '"></button>'; }).join('') + '</div>' +
    (podeVideo() ? opts('som', SONS, O.som, 'Som do vídeo') : '') +
    (O.fmt === 'story' ? '<label class="sh-chk"><input type="checkbox" id="shZon"' + (O.zonas ? ' checked' : '') + '> Mostrar as áreas que Instagram e WhatsApp cobrem</label>' : '') +
    '<p class="mut" style="font-size:13px;margin:6px 0">Só fatos com fonte e sem selo de dúvida. A fonte e o crédito da foto ficam na faixa de baixo.</p>' +
    '<div class="sh-bts">' + (podeVideo() ? '<button class="btn" data-exp="video">' + ic('play') + 'Vídeo</button>' : '') +
    '<button class="btn sec2" data-exp="gif">GIF</button><button class="btn sec2" data-exp="png">Imagem</button></div><div class="sh-prog" id="shProg"><i></i></div>' +
    '<h3 style="margin:16px 0 6px">Legenda pronta</h3><textarea class="sh-leg" id="shLeg" readonly rows="5">' + esc(legendaPronta(D)) + '</textarea>' +
    '<button class="btn sec2 bloco" id="shCopiar">' + ic('lista') + 'Copiar legenda</button>';
  if (_AN) _AN.parar();
  abrirSheet(h, function () { if (_AN) _AN.parar(); if (_somPrev) { try { _somPrev.close(); } catch (e) { } _somPrev = null; } });
  var an = _AN = new Animacao($('#shCv'), modelo, D, O.pal, O);
  an.preparar().then(function () { an.tocar(); });
  function reabrir() { abrirCriador(modelo, ref); }
  $$('[data-pal]').forEach(function (b) { b.onclick = function () { lsSet('shPal', b.getAttribute('data-pal')); an.P = PALETAS[b.getAttribute('data-pal')]; an.pal = b.getAttribute('data-pal'); $$('[data-pal]').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
  $$('[data-fmt]').forEach(function (b) { b.onclick = function () { lsSet('shFmt', b.getAttribute('data-fmt')); reabrir(); }; });
  $$('[data-vel]').forEach(function (b) { b.onclick = function () { lsSet('shVel', b.getAttribute('data-vel')); reabrir(); }; });
  $$('[data-som]').forEach(function (b) { b.onclick = function () { var s = b.getAttribute('data-som'); lsSet('shSom', s); an.som = s; $$('[data-som]').forEach(function (x) { x.classList.toggle('on', x === b); }); ouvirTrilha(s, an.dur); }; });
  var z = $('#shZon'); if (z) z.onchange = function () { lsSet('shZonas', z.checked ? 1 : 0); $('.sh-tela').classList.toggle('zonas', z.checked); };
  $('#shCopiar').onclick = function () { copiarTexto($('#shLeg').value); };
  $$('[data-exp]').forEach(function (b) {
    b.onclick = function () {
      var tipo = b.getAttribute('data-exp'), pr = $('#shProg');
      $$('[data-exp]').forEach(function (x) { x.disabled = true; }); pr.classList.add('on');
      var prog = function (f) { pr.firstChild.style.width = Math.round(f * 100) + '%'; };
      var exp = new Animacao(document.createElement('canvas'), modelo, D, an.pal, { fmt: an.fmt, vel: lsGet('shVel', 'normal'), som: an.som });
      exp.imgs = an.imgs;
      exportar(exp, tipo, prog).then(function (bl) {
        lsSet('shFeitos', lsGet('shFeitos', 0) + 1);
        guardarHistorico({ m: modelo, ref: ref, fmt: an.fmt, tipo: tipo, d: Date.now() });
        return entregarArquivos([{ blob: bl, nome: 'ubatuba-' + modelo + '-' + Date.now() + extensao(bl) }], legendaPronta(D));
      }).catch(function () { toast('Não foi possível gerar o arquivo neste aparelho'); })
        .then(function () { $$('[data-exp]').forEach(function (x) { x.disabled = false; }); pr.classList.remove('on'); prog(0); });
    };
  });
}

/* ---------- sequências: 3 a 5 stories numerados de um tema ---------- */
function temasSequencia() {
  var T = [{ id: 'numeros', t: 'Números de Ubatuba', itens: NUMEROS_OK.map(function (f) { return ['numero', f.id]; }) },
  { id: 'quiz', t: 'Verdadeiro ou falso (5)', itens: VF_OK.slice(0, 5).map(function (v) { return ['vf', v.id]; }) },
  { id: 'datas', t: '5 datas da história', itens: LINHAS_OK[0].ids.map(function (i) { return ['sabia', i]; }) }];
  ORDEM.forEach(function (id) { var L = itensDaPagina(id); if (L.length >= 3) T.push({ id: 'pg:' + id, t: L.length > 5 ? '5 fatos: ' + CONTEUDOS[id].tit : L.length + ' fatos: ' + CONTEUDOS[id].tit, itens: L.slice(0, 5) }); });
  return T;
}
function abrirSequencia(tid) {
  var T = temasSequencia().filter(function (x) { return x.id === tid; })[0]; if (!T) return;
  var n = T.itens.length;
  abrirSheet('<h2>' + ic('partilha') + ' ' + esc(T.t) + '</h2><p class="mut">' + n + ' stories numerados (1/' + n + ' a ' + n + '/' + n + '), para postar em sequência.</p>' +
    '<div class="sh-bts">' + (podeVideo() ? '<button class="btn" data-seq="video">' + ic('play') + 'Vídeos</button>' : '') + '<button class="btn sec2" data-seq="png">Imagens</button></div>' +
    '<div class="sh-pac" id="shPac"></div><div class="sh-prog" id="shProg"><i></i></div><button class="btn bloco" id="shSeqOk" disabled>' + ic('partilha') + 'Compartilhar os ' + n + '</button>');
  $$('[data-seq]').forEach(function (b) {
    b.onclick = function () {
      var tipo = b.getAttribute('data-seq'), O = opcoesSalvas(), arqs = [], i = 0;
      $$('[data-seq]').forEach(function (x) { x.disabled = true; }); $('#shProg').classList.add('on'); $('#shPac').innerHTML = '';
      (function proximo() {
        if (i >= n) {
          $('#shProg').classList.remove('on'); var ok = $('#shSeqOk'); ok.disabled = false;
          ok.onclick = function () { entregarArquivos(arqs, T.t + ' — app Ubatuba: História\n' + hashtags({})); };
          guardarHistorico({ m: T.itens[0][0], ref: T.itens[0][1], fmt: O.fmt, tipo: tipo, seq: T.id, d: Date.now() }); return;
        }
        var it = T.itens[i], D = dadosModelo(it[0], it[1]), an = new Animacao(document.createElement('canvas'), it[0], D, O.pal, { fmt: O.fmt, vel: O.vel, som: O.som, num: (i + 1) + '/' + n });
        an.preparar().then(function () { return exportar(an, tipo, function (f) { $('#shProg').firstChild.style.width = Math.round((i + f) / n * 100) + '%'; }); }).then(function (bl) {
          arqs.push({ blob: bl, nome: 'ubatuba-' + T.id.replace(':', '-') + '-' + (i + 1) + extensao(bl) });
          var th = document.createElement(tipo === 'video' ? 'video' : 'img'); th.src = URL.createObjectURL(bl); if (tipo === 'video') { th.muted = true; th.loop = true; th.autoplay = true; th.playsInline = true; }
          $('#shPac').appendChild(th); i++; setTimeout(proximo, 0);
        });
      })();
    };
  });
}

/* ---------- página "Compartilhar" ---------- */
PAGINAS.compartilhar = {
  tit: 'Compartilhar', sub: 'Stories curtos com fatos confirmados',
  html: function () {
    var F = fatoDoDia(), E = especiesOk(), praias = PRAIAS_TODAS.map(function (p, i) { return [p, i]; }).filter(function (x) { return window.FOTO_PRAIA && FOTO_PRAIA[x[0].n] && FOTOS[FOTO_PRAIA[x[0].n]]; });
    function img(foto) { return foto && FOTOS[foto] ? '<img class="arte foto-arte" style="background:' + (FOTOS[foto].c || '') + '" src="' + foto + '_m.jpg" alt="" loading="lazy">' : '<span class="sh-ic">' + ic('partilha') + '</span>'; }
    function bt(m, ref, t, s, foto) { return '<button class="item sh-it" data-sh="' + m + '|' + esc(ref) + '">' + img(foto) + '<div class="item-t"><b>' + esc(t) + '</b><span>' + esc(s) + '</span></div>' + ic('seta') + '</button>'; }
    var H = lsGet('shHist', []).filter(function (x) { return MODELOS[x.m] && dadosModelo(x.m, x.ref); });
    var h = '<div class="destaque">Escolha um fato e gere um <b>vídeo</b> (MP4 quando o aparelho permite), um <b>GIF</b> ou uma <b>imagem</b>, em stories, feed ou formato de aula. Só entram fatos com fonte e sem selo de dúvida.</div>';
    if (H.length) h += sec('Criados recentemente') + '<div class="lst">' + H.slice(0, 6).map(function (x) { return x.seq ? '<button class="item sh-it" data-seqh="' + esc(x.seq) + '"><span class="sh-ic">' + ic('repetir') + '</span><div class="item-t"><b>Sequência</b><span>' + esc((temasSequencia().filter(function (t) { return t.id === x.seq; })[0] || {}).t || '') + '</span></div>' + ic('seta') + '</button>' : bt(x.m, x.ref, tituloDe(x.m, x.ref), MODELOS[x.m].n + ' · ' + FORMATOS[x.fmt || 'story'].n, (dadosModelo(x.m, x.ref).fotos || [])[0]); }).join('') + '</div>';
    h += sec('Card do dia') + bt('sabia', F.id, F.t.slice(0, 70) + (F.t.length > 70 ? '…' : ''), 'Você sabia? · ' + (F.fonte || ''), F.foto);
    h += sec('Postar em sequência') + '<div class="lst">' + temasSequencia().slice(0, 12).map(function (T) { return '<button class="item sh-it" data-seq-t="' + esc(T.id) + '"><span class="sh-ic sh-n">' + T.itens.length + '</span><div class="item-t"><b>' + esc(T.t) + '</b><span>' + T.itens.length + ' stories numerados</span></div>' + ic('seta') + '</button>'; }).join('') + '</div>';
    h += sec('Números') + '<div class="lst">' + NUMEROS_OK.map(function (f) { return bt('numero', f.id, f.n + ' ' + f.rot, 'Número que conta', f.foto); }).join('') + '</div>';
    h += sec('Quiz') + '<div class="lst">' + bt('quiz3', VF_OK[0].id, 'Quiz de 3 perguntas', 'Com placar e respostas', VF_OK[0].foto) + VF_OK.map(function (v) { return bt('vf', v.id, v.p, 'Verdadeiro ou falso?', v.foto); }).join('') + '</div>';
    h += sec('Linhas do tempo') + '<div class="lst">' + LINHAS_OK.map(function (l) { return bt('linha', l.id, l.tit, l.ids.length + ' datas confirmadas'); }).join('') + '</div>';
    h += sec('Trilhas') + '<div class="lst">' + TRILHAS_OK.map(function (x) { return bt('trilha', x.id, x.tit, x.info.join(' · '), x.foto); }).join('') + '</div>';
    h += sec('Bichos e plantas') + '<div class="lst">' + E.slice(0, 40).map(function (e) { return bt('especie', e.id, e.nome, e.sci, e.foto); }).join('') + '</div>';
    if (praias.length) h += sec('Praias no mapa') + '<div class="lst">' + praias.map(function (x) { return bt('praia', 'praia' + x[1], x[0].n, x[0].r + ' · ' + PR_MAR[x[0].m], FOTO_PRAIA[x[0].n]); }).join('') + '</div>';
    var o = (window.ONTEM_HOJE || []).filter(function (x) { return FOTOS[x.a] && FOTOS[x.b]; });
    if (o.length) h += sec('Ontem e hoje') + '<div class="lst">' + o.map(function (x) { return bt('ontem', x.a, x.t, 'Transição da imagem antiga à de hoje', x.b) + bt('lado', x.a, x.t, 'Antes e depois, lado a lado', x.a); }).join('') + '</div>';
    h += sec('Todos os fatos confirmados') + '<div class="lst">' + todosFatos().map(function (f) { return bt('sabia', f.id, f.t.slice(0, 80) + (f.t.length > 80 ? '…' : ''), f.fonte || 'Você sabia?', f.foto); }).join('') + '</div>';
    return h;
  },
  init: function (pg) {
    $$('[data-sh]', pg).forEach(function (b) { b.onclick = function () { var x = b.getAttribute('data-sh').split('|'); abrirCriador(x[0], x[1]); }; });
    $$('[data-seq-t]', pg).forEach(function (b) { b.onclick = function () { abrirSequencia(b.getAttribute('data-seq-t')); }; });
    $$('[data-seqh]', pg).forEach(function (b) { b.onclick = function () { abrirSequencia(b.getAttribute('data-seqh')); }; });
  }
};

/* ---------- pacote para aula: até 10 imagens de uma página ---------- */
function itensDaPagina(id) {
  var L = [];
  FATOS_OK.filter(function (f) { return f.pg === id; }).forEach(function (f) { L.push(['sabia', f.id]); });
  var anos = function (t) { return (String(t).match(/\b1[5-9]\d\d\b|\b20\d\d\b/g) || []).join(','); };
  var ja = FATOS_OK.filter(function (f) { return f.pg === id; }).map(function (f) { return anos(f.t); });
  confirmadosDaPagina(id).forEach(function (f) { var a = anos(f.t); if (!a || ja.indexOf(a) < 0 && !ja.some(function (x) { return x && a.indexOf(x.split(',')[0]) >= 0; })) L.push(['sabia', f.id]); });
  VF_OK.filter(function (v) { return v.pg === id; }).forEach(function (v) { L.push(['vf', v.id]); });
  especiesOk().filter(function (e) { return e.pg === id; }).forEach(function (e) { L.push(['especie', e.id]); });
  TRILHAS_OK.filter(function (x) { return x.pg === id; }).forEach(function (x) { L.push(['trilha', x.id]); });
  return L.slice(0, 10);
}
function pacoteAula(id) {
  var L = itensDaPagina(id);
  if (!L.length) { toast('Esta página ainda não tem fatos confirmados para compartilhar'); return; }
  var O = opcoesSalvas(), fmt = O.fmt === 'story' ? 'paisagem' : O.fmt;
  abrirSheet('<h2>' + ic('partilha') + ' Cards para aula</h2><p class="mut">' + L.length + ' imagens da página "' + esc(CONTEUDOS[id].tit) + '", com fonte e crédito.</p>' +
    '<div class="sh-lin"><span class="mut sh-rot">Formato</span>' + Object.keys(FORMATOS).map(function (k) { return '<button class="chip' + (k === fmt ? ' on' : '') + '" data-pfmt="' + k + '">' + FORMATOS[k].n + '</button>'; }).join('') + '</div>' +
    '<div class="sh-pac" id="shPac"></div><div class="sh-prog on" id="shProg"><i></i></div><button class="btn bloco" id="shPacOk" disabled>' + ic('partilha') + 'Compartilhar todas</button>');
  var vez = {};
  function gerar(fm) {
    var arqs = [], i = 0, meu = vez.n = (vez.n || 0) + 1; $('#shPac').innerHTML = ''; $('#shPacOk').disabled = true; $('#shProg').classList.add('on');
    (function proximo() {
      if (meu !== vez.n) return;
      if (i >= L.length) { $('#shProg').classList.remove('on'); var b = $('#shPacOk'); b.disabled = false; b.onclick = function () { entregarArquivos(arqs, 'Cards sobre "' + CONTEUDOS[id].tit + '" — app Ubatuba: História'); }; return; }
      var D = dadosModelo(L[i][0], L[i][1]), an = new Animacao(document.createElement('canvas'), L[i][0], D, O.pal, { fmt: fm, num: (i + 1) + '/' + L.length });
      an.preparar().then(function () { return exportarPNG(an); }).then(function (bl) {
        if (meu !== vez.n) return;
        arqs.push({ blob: bl, nome: 'ubatuba-' + id + '-' + (i + 1) + '.png' });
        var im = document.createElement('img'); im.src = URL.createObjectURL(bl); im.alt = 'Card ' + (i + 1); im.className = 'pac-' + fm; $('#shPac').appendChild(im);
        i++; $('#shProg').firstChild.style.width = Math.round(i / L.length * 100) + '%'; setTimeout(proximo, 0);
      });
    })();
  }
  $$('[data-pfmt]').forEach(function (b) { b.onclick = function () { $$('[data-pfmt]').forEach(function (x) { x.classList.toggle('on', x === b); }); gerar(b.getAttribute('data-pfmt')); }; });
  gerar(fmt);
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
