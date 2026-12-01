'use strict';
/* ===== Mapa-jogo 2.5D do litoral de Ubatuba =====
   Técnica: a parte parada do mapa vira UMA imagem (SVG -> Blob -> <img>); por cima, um SVG leve com nomes
   e áreas de toque; o que se mexe fica em elementos separados com will-change: transform.
   Câmera = um único translate3d()+scale() aplicado em requestAnimationFrame. */
var ARQ_W = 6000, ARQ_H = 4400, ARQ_VERSAO = 'v1';
var ARQ_CACHE = null;

var ILHAS = [
  { id: 'porto', n: 'Porto do Centro', tema: 'Centro histórico: ponto de partida', x: 3000, y: 1000, r: 500, cor: '#7fb069',
    pr: [['igreja', 'Igreja Matriz', 'h_fundacao', 'Igreja Matriz da Exaltação da Santa Cruz, no Centro'], ['sobrado', 'Sobradão do Porto', 'h_cafe', 'Sobradão do Porto (séc. XIX), sede da Fundart'], ['camara', 'Câmara Municipal', 'p_municipio', 'Câmara Municipal de Ubatuba e casas de câmara das vilas coloniais'], ['estaleiro', 'Estaleiro', '#estaleiro', 'Estaleiros artesanais de canoas e barcos de pesca']] },
  { id: 'historia', n: 'Baía da História', tema: 'Iperoig, Tamoios e Hans Staden', x: 1250, y: 1950, r: 540, cor: '#8cbf6e',
    pr: [['oca', 'Oca tupinambá', 'h_origens', 'Casas coletivas dos Tupinambá descritas no séc. XVI'], ['cruz', 'Cruz de Iperoig', 'h_iperoig', 'Paz de Iperoig (1563) e a praia do Cruzeiro'], ['estela', 'Marco de Hans Staden', 'h_staden', 'Relato de Hans Staden (Marburg, 1557)'], ['maloca', 'Grande casa tamoia', 'h_tamoios', 'Aldeias da Confederação dos Tamoios']] },
  { id: 'desafios', n: 'Ilha dos Desafios', tema: 'Torre da Memória, quiz e jogos', x: 2750, y: 2050, r: 400, cor: '#9cc77a',
    pr: [['torreJ', 'Torre da Memória', 'torre', 'Jogo de memorizar sequências'], ['arena', 'Arena do Quiz', 'quiz', 'Quiz com três modos'], ['coreto', 'Coreto dos Dois Lados', 'p_debates', 'Coretos das praças, lugar de conversa e debate']] },
  { id: 'cafe', n: 'Baía do Café', tema: 'O porto, as tropas e o trem', x: 4300, y: 2000, r: 590, cor: '#a3c16a',
    pr: [['ruinaEngenho', 'Ruínas da Lagoinha', 'h_escravidao', 'Engenho da Fazenda Bom Retiro, na Praia da Lagoinha (tombado em 1985)'], ['armazem', 'Armazém do porto', 'h_cafe', 'Armazéns do porto do café (séc. XIX)'], ['estacao', 'Estação de trem', 'h_isolamento', 'Ferrovias Santos–Jundiaí (1867) e Dom Pedro II (1875)'], ['placa', 'Marco da Rio–Santos', 'h_estradas', 'Rodovia BR-101, aberta nos anos 1970']] },
  { id: 'anchieta', n: 'Ilha Anchieta', tema: 'Presídio, parque e clima', x: 2350, y: 3250, r: 560, cor: '#6fae5f',
    pr: [['ruina', 'Ruínas do presídio', 'h_ilha_anchieta', 'Instituto Correcional da Ilha Anchieta (rebelião de 1952)'], ['tempo', 'Estação do tempo', 'g_ilhas_clima', 'Trópico de Capricórnio e as chuvas da serra'], ['quiosque', 'Quiosque das praias', 'g_praias', 'As 102 praias de Ubatuba']] },
  { id: 'verde', n: 'Ilha Verde', tema: 'Mata Atlântica, bichos e TAMAR', x: 850, y: 3450, r: 540, cor: '#5fa36a',
    pr: [['tamar', 'Base do TAMAR', 'h_hoje', 'Base do Projeto TAMAR em Ubatuba (desde 1991)'], ['aquario', 'Aquário', 'n_bichos_mar', 'Aquário de Ubatuba'], ['centroVis', 'Centro de visitantes', 'n_mata', 'Núcleo Picinguaba do Parque Estadual da Serra do Mar'], ['viveiro', 'Viveiro de mudas', 'n_plantas', 'Viveiros de mudas nativas da Mata Atlântica'], ['mirante', 'Mirante das aves', 'n_bichos_mata', 'Observação de aves na Serra do Mar']] },
  { id: 'cultura', n: 'Ilha da Cultura', tema: 'Festas, fandango e os Guarani', x: 3900, y: 3600, r: 500, cor: '#94c26f',
    pr: [['palco', 'Palco do fandango', 'c_festas', 'Bailes de fandango e ciranda caiçara'], ['opy', 'Opy guarani', 'c_guarani', 'Casa de reza da TI Boa Vista do Sertão do Promirim'], ['capela', 'Capela de São Pedro', 'c_festas', 'Festa de São Pedro Pescador (29 de junho)']] },
  { id: 'conservacao', n: 'Ilha da Conservação', tema: 'Ciência, resgate, manguezal e áreas protegidas', x: 5330, y: 1180, r: 410, cor: '#6fb07a',
    pr: [['ioUsp', 'Base de pesquisa', 'h_ciencia', 'Base Clarimundo de Jesus, do Instituto Oceanográfico da USP'], ['resgate', 'Centro de resgate', 'n_aves_migracao', 'Resgate e reabilitação de animais marinhos (Instituto Argonauta)'], ['passarela', 'Passarela do mangue', 'n_manguezal', 'Manguezais dos rios de Ubatuba protegidos pela APA Marinha'], ['postoApa', 'Posto da APA Marinha', 'n_mar_protegido', 'Conselho Gestor da APA Marinha do Litoral Norte']] },
  { id: 'cidadania', n: 'Praça da Cidadania', tema: 'Leis, participação e memória política', x: 600, y: 1180, r: 390, cor: '#a6c47a',
    pr: [['paco', 'Paço da Nóbrega', 'p_leis', 'Paço da Nóbrega, antiga Câmara Municipal (a partir de 1864)'], ['auditorio', 'Auditório público', 'p_participar', 'Audiências públicas e conselhos municipais'], ['biblioteca', 'Biblioteca', 'glossario', 'Bibliotecas e o glossário do app']] },
  { id: 'picinguaba', n: 'Picinguaba', tema: 'Caiçaras e quilombos', x: 5300, y: 2950, r: 490, cor: '#7db766',
    pr: [['casaCaicara', 'Casa caiçara', 'c_caicara', 'Vila caiçara da Picinguaba'], ['casaFarinha', 'Casa de farinha', 'c_culinaria', 'Casas de farinha das comunidades tradicionais'], ['quilomboC', 'Casa quilombola', 'c_quilombos', 'Quilombos da Fazenda e do Cambury'], ['rancho', 'Rancho de canoas', 'c_pesca', 'Ranchos de canoa da pesca artesanal']] }
];

/* ---------- desenhos 2.5D dos prédios (origem = centro da base) ---------- */
function _bx(x, y, w, h, d, c1, c2) {
  return '<rect x="' + (x - w / 2) + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" fill="' + c1 + '"/>' +
    '<path d="M' + (x + w / 2) + ' ' + y + 'l' + d + ' ' + (-d * .5) + 'v' + (-h) + 'l' + (-d) + ' ' + (d * .5) + 'z" fill="' + c2 + '"/>';
}
function _tel(x, y, w, d, alt, c1, c2) {
  var a = x - w / 2 - 5, b = x + w / 2 + 5;
  return '<path d="M' + a + ' ' + y + 'L' + x + ' ' + (y - alt) + 'L' + b + ' ' + y + 'z" fill="' + c1 + '"/>' +
    '<path d="M' + x + ' ' + (y - alt) + 'L' + b + ' ' + y + 'l' + d + ' ' + (-d * .5) + 'L' + (x + d) + ' ' + (y - alt - d * .5) + 'z" fill="' + c2 + '"/>';
}
function _jan(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="1.5" fill="' + (c || '#2c6e86') + '"/>'; }
function _barcoCanoa(x, y, s, c) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M-30 0h60q-6 8-16 9h-28q-10-1-16-9z" fill="' + (c || '#7a4a22') + '"/>'; }
var PREDIOS = {
  igreja: function () { return _bx(0, 0, 120, 70, 44, '#f7f1e2', '#ddd3bd') + _tel(0, -70, 120, 44, 34, '#c0613d', '#9a4a2d') + _bx(0, 0, 40, 128, 22, '#fbf6ea', '#e0d6c0') + '<path d="M-24-128L0-160L24-128z" fill="#c0613d"/><path d="M0-160v-18M-7-171h14" stroke="#6b4a2b" stroke-width="3"/><rect x="-10" y="-36" width="20" height="36" rx="10" fill="#6b4a2b"/><circle cx="0" cy="-104" r="8" fill="#6e9aa6"/>' + _jan(-50, -50, 12, 20, '#6e9aa6') + _jan(38, -50, 12, 20, '#6e9aa6'); },
  sobrado: function () { var h = _bx(0, 0, 176, 86, 50, '#f6efe0', '#ddd2bb') + _tel(0, -86, 176, 50, 30, '#b5532f', '#8e3f23') + '<path d="M-88-44h176" stroke="#d1c3a4" stroke-width="3"/>'; for (var i = 0; i < 5; i++) { h += _jan(-78 + i * 34, -78, 16, 24) + _jan(-78 + i * 34, -38, 16, 38); } return h + '<path d="M-84-52h168" stroke="#6b4a2b" stroke-width="3"/>'; },
  camara: function () { var h = _bx(0, 0, 140, 80, 44, '#efe3c8', '#d5c6a6') + _tel(0, -80, 140, 44, 30, '#9a5a3a', '#7a442a'); for (var i = 0; i < 4; i++) { h += _jan(-60 + i * 34, -70, 16, 22, '#6b4a2b'); if (i !== 1) h += '<g stroke="#333" stroke-width="2.5"><path d="M' + (-58 + i * 34) + ' -34v28M' + (-52 + i * 34) + ' -34v28M' + (-46 + i * 34) + ' -34v28"/></g>'; } return h + '<rect x="-28" y="-36" width="16" height="36" fill="#6b4a2b"/><path d="M0-110v-34" stroke="#555" stroke-width="2.5"/><path d="M0-144h24v14H0z" fill="#0b5f7a"/>'; },
  estaleiro: function () { return '<path d="M-90 0v-60M90 0v-60M-60-60v60M60-60v60" stroke="#6b4a2b" stroke-width="6"/><path d="M-100-56L0-96L100-56z" fill="#a5703a"/><path d="M0-96L100-56l30-15L30-111z" fill="#8a5a2a"/>' + _barcoCanoa(0, -14, 1.9, '#2a7ac0') + '<path d="M-40-4l10-10M40-4l-10-10" stroke="#555" stroke-width="4"/>'; },
  oca: function () { return '<path d="M-70 0Q-70-90 0-90Q70-90 70 0z" fill="#c9a45a"/><path d="M70 0Q70-90 0-90q26 4 40 24 34 30 46 66z" fill="#a8843f"/><g stroke="#9a7a38" stroke-width="2.5" fill="none"><path d="M-62-24q62-14 124 0M-50-52q50-12 100 0M-30-76q30-8 60 0"/></g><path d="M-14 0v-30q14-12 28 0v30z" fill="#4a3420"/>'; },
  maloca: function () { return '<path d="M-100 0Q-100-70-60-70H60Q100-70 100 0z" fill="#c9a45a"/><path d="M100 0Q100-70 60-70l26-13q40 6 40 70z" fill="#a8843f"/><g stroke="#9a7a38" stroke-width="2.5" fill="none"><path d="M-92-24h184M-80-48h160"/></g><path d="M-12 0v-26h24v26z" fill="#4a3420"/>'; },
  cruz: function () { return _bx(0, 0, 54, 22, 24, '#d8cfbc', '#bfb39b') + _bx(0, -22, 34, 16, 16, '#e3dac6', '#c8bca4') + '<rect x="-7" y="-150" width="14" height="112" fill="#7a5a3a"/><rect x="-36" y="-124" width="72" height="13" fill="#7a5a3a"/><path d="M7-150l8-4v112l-8 4z" fill="#5a4028"/>'; },
  estela: function () { return _bx(0, 0, 70, 24, 26, '#cfc6b4', '#b3a991') + _bx(0, -24, 46, 84, 18, '#dcd4c2', '#beb49e') + '<path d="M-16-80q8-4 16 0v34q-8-4-16 0zM16-80q-8-4-16 0v34q8-4 16 0z" fill="#fbf4e2" stroke="#8a6a3a" stroke-width="1.5"/>'; },
  torreJ: function () { var h = '', c = ['#b5532f', '#d39b1f', '#2f7d4f', '#0b5f7a', '#7b3fa0', '#c2577a']; for (var i = 0; i < 6; i++) h += _bx((i % 2) * 6 - 3, -i * 26, 64, 24, 22, c[i], 'rgba(0,0,0,.25)'); return '<path d="M-40 0h80l22-11H-18z" fill="#8a7a5a"/>' + h + '<path d="M0-156v-30" stroke="#6b4a2b" stroke-width="3"/><path d="M0-186h26l-6 7 6 7H0z" fill="#d39b1f"/>'; },
  arena: function () { return '<ellipse cx="0" cy="-20" rx="100" ry="44" fill="#d9c48d"/><ellipse cx="0" cy="-26" rx="80" ry="32" fill="#c2a76a"/><ellipse cx="0" cy="-30" rx="58" ry="20" fill="#e8d9ad"/><path d="M-100-20v14q100 50 200 0v-14q-100 50-200 0z" fill="#a88d55"/><rect x="-6" y="-110" width="12" height="80" fill="#6b4a2b"/><circle cx="0" cy="-120" r="26" fill="#0b5f7a"/><text x="0" y="-110" text-anchor="middle" font-family="Georgia" font-weight="700" font-size="32" fill="#fff">?</text>'; },
  coreto: function () { return '<path d="M-70 0h140l20-10v-12H-50l-20 12z" fill="#d8ccb2"/>' + [-50, -18, 18, 50].map(function (x) { return '<rect x="' + (x - 3) + '" y="-86" width="6" height="72" fill="#f7f1e2"/>'; }).join('') + '<path d="M-82-84L0-124L82-84z" fill="#2f7d4f"/><path d="M0-124L82-84l20-10L14-130z" fill="#1f5a39"/><path d="M-60-30h120" stroke="#f7f1e2" stroke-width="3"/>'; },
  armazem: function () { return _bx(0, 0, 176, 66, 52, '#d9c9a8', '#bfae8a') + _tel(0, -66, 176, 52, 26, '#8a6a4a', '#6e5238') + '<rect x="-60" y="-50" width="40" height="50" fill="#6b4a2b"/><rect x="20" y="-50" width="40" height="50" fill="#6b4a2b"/>' + [-80, -70, 70, 80].map(function (x, i) { return '<ellipse cx="' + x + '" cy="' + (-8 - (i % 2) * 8) + '" rx="10" ry="8" fill="#c8a978"/>'; }).join(''); },
  estacao: function () { return '<path d="M-110 6h240" stroke="#555" stroke-width="5"/><path d="M-110 14h240" stroke="#555" stroke-width="5"/>' + _bx(0, 0, 150, 52, 40, '#e8d6b0', '#ccb88f') + _tel(0, -52, 170, 40, 22, '#7a4a2a', '#5e381f') + _jan(-56, -40, 14, 22, '#5a4028') + _jan(-20, -40, 14, 22, '#5a4028') + _jan(16, -40, 14, 22, '#5a4028') + _jan(48, -40, 14, 22, '#5a4028') + '<circle cx="0" cy="-66" r="7" fill="#fff" stroke="#333" stroke-width="2"/>'; },
  placa: function () { return '<rect x="-46" y="-118" width="10" height="118" fill="#888"/><rect x="36" y="-118" width="10" height="118" fill="#888"/><rect x="-74" y="-150" width="148" height="56" rx="6" fill="#2a7ac0"/><rect x="-68" y="-144" width="136" height="44" rx="4" fill="none" stroke="#fff" stroke-width="2"/><text x="0" y="-114" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#fff">BR-101</text>'; },
  ruina: function () { return '<path d="M-96 0v-52l14-8 10 12 12-20 14 14v-6h40l10 10 8-16 16 12 14-6 8 8v52z" fill="#d8cfbc"/><path d="M96 0l40-20v-36l-12 4-8-8-20 8v52z" fill="#bdb39e"/>' + [-80, -48, -16, 16, 48].map(function (x) { return _jan(x, -38, 16, 20, '#4a4a4a'); }).join('') + '<g fill="#a89e88"><rect x="-120" y="-10" width="16" height="10"/><rect x="-136" y="-6" width="12" height="6"/><rect x="108" y="-8" width="14" height="8"/></g>'; },
  tempo: function () { return _bx(0, 0, 40, 36, 20, '#f2f2f2', '#d4d4d4') + '<rect x="-3" y="-140" width="6" height="104" fill="#777"/><path d="M0-140h-34M0-140h34M0-140v-0" stroke="#777" stroke-width="3"/>' + [-34, 34].map(function (x) { return '<path d="M' + (x - 9) + ' -140a9 9 0 0118 0z" fill="#d8402a"/>'; }).join('') + '<path d="M0-118l26 8-26 8z" fill="#f2c230"/>'; },
  quiosque: function () { return _bx(0, 0, 70, 40, 30, '#f0e2c0', '#d6c49e') + '<path d="M-56-40L0-84L56-40z" fill="#c9a45a"/><path d="M0-84L56-40l18-9L18-93z" fill="#a8843f"/><rect x="70" y="-60" width="4" height="60" fill="#666"/><path d="M42-60q30-24 60 0z" fill="#e2462e"/>'; },
  tamar: function () { return _bx(0, 0, 160, 58, 46, '#f6efe0', '#dcd2bb') + _tel(0, -58, 160, 46, 24, '#2a7ac0', '#1f5f99') + '<rect x="-60" y="-50" width="80" height="22" rx="4" fill="#fff" stroke="#2a7ac0" stroke-width="2"/><text x="-20" y="-34" text-anchor="middle" font-family="Inter" font-weight="800" font-size="15" fill="#2a7ac0">TAMAR</text><ellipse cx="-120" cy="-6" rx="36" ry="14" fill="#4fb3d1" stroke="#d8ccb2" stroke-width="4"/><ellipse cx="-118" cy="-7" rx="8" ry="6" fill="#4f7a3a"/>'; },
  aquario: function () { return _bx(0, 0, 150, 64, 46, 'rgba(120,200,230,.85)', 'rgba(80,160,200,.9)') + '<path d="M-75-64h150l46-23H-29z" fill="#0b5f7a"/>' + '<g fill="#f2b43a"><path d="M-40-30q10-10 22-4-10 8-22 4zM-40-30l-8-6v12z"/></g><g fill="#e2462e"><path d="M20-44q10-8 20-3-9 7-20 3zM20-44l-7-5v10z"/></g><path d="M-75-20h150" stroke="#e8f8fc" stroke-width="2" opacity=".7"/>'; },
  centroVis: function () { return _bx(0, 0, 150, 56, 44, '#b98b5a', '#9a7046') + _tel(0, -56, 150, 44, 28, '#2f7d4f', '#1f5a39') + _jan(-54, -42, 22, 26, '#f6efe0') + _jan(-12, -42, 22, 26, '#f6efe0') + _jan(30, -42, 22, 26, '#f6efe0'); },
  viveiro: function () { var h = '<path d="M-80 0v-50M80 0v-50M-80-50h160" stroke="#555" stroke-width="4"/><path d="M-84-52h168l30-14H-54z" fill="rgba(40,60,40,.55)"/>'; for (var i = 0; i < 7; i++) h += '<rect x="' + (-70 + i * 21) + '" y="-12" width="14" height="12" fill="#6b4a2b"/><path d="M' + (-63 + i * 21) + ' -12v-14" stroke="#2f7d4f" stroke-width="3"/><circle cx="' + (-63 + i * 21) + '" cy="-28" r="7" fill="#3f9a5a"/>'; return h; },
  mirante: function () { return '<path d="M-30 0l10-120M30 0l-10-120M-26-40h52M-22-80h44" stroke="#7a5a3a" stroke-width="7" stroke-linecap="round"/><rect x="-36" y="-130" width="72" height="12" fill="#8a6a4a"/><path d="M-44-130L0-164L44-130z" fill="#2f7d4f"/>'; },
  palco: function () { return _bx(0, 0, 160, 26, 40, '#8a6a4a', '#6e5238') + '<path d="M-74-26v-80M74-26v-80" stroke="#6b4a2b" stroke-width="6"/><path d="M-88-104L0-140L88-104z" fill="#d8402a"/><path d="M0-140L88-104l20-10L20-150z" fill="#a8301e"/><path d="M-74-100q37 14 74 0t74 0" stroke="#f2c230" stroke-width="3" fill="none"/>' + [-56, -28, 0, 28, 56].map(function (x, i) { return '<path d="M' + x + ' -98l-6 12h12z" fill="' + ['#2fb6a3', '#f2c230', '#e7a6d8', '#64d0e8', '#8ee05a'][i] + '"/>'; }).join(''); },
  opy: function () { return _bx(0, 0, 120, 44, 40, '#c49a6a', '#a57c4e') + '<path d="M-70-44L0-104L70-44z" fill="#c9a45a"/><path d="M0-104L70-44l40-20L40-124z" fill="#a8843f"/><g stroke="#9a7a38" stroke-width="2" fill="none"><path d="M-50-60h100M-30-78h60"/></g><rect x="-12" y="-32" width="24" height="32" fill="#4a3420"/>'; },
  capela: function () { return _bx(0, 0, 76, 56, 34, '#fbf6ea', '#e0d6c0') + _tel(0, -56, 76, 34, 30, '#c0613d', '#9a4a2d') + '<rect x="-10" y="-112" width="20" height="26" fill="#fbf6ea"/><circle cx="0" cy="-100" r="5" fill="#d39b1f"/><path d="M0-112v-16M-6-122h12" stroke="#6b4a2b" stroke-width="3"/><rect x="-10" y="-30" width="20" height="30" rx="10" fill="#6b4a2b"/>'; },
  casaCaicara: function () { return _bx(0, 0, 96, 48, 36, '#f6f2ea', '#dcd6c8') + _tel(0, -48, 96, 36, 30, '#b5532f', '#8e3f23') + '<rect x="-34" y="-36" width="18" height="36" fill="#2a7ac0"/>' + _jan(4, -36, 18, 16, '#2a7ac0') + _barcoCanoa(-10, 14, 1.3); },
  casaFarinha: function () { return '<path d="M-80 0v-56M80 0v-56M0 0v-56" stroke="#6b4a2b" stroke-width="6"/><path d="M-94-54L0-96L94-54z" fill="#c9a45a"/><path d="M0-96L94-54l26-13L26-109z" fill="#a8843f"/><ellipse cx="-30" cy="-14" rx="34" ry="12" fill="#5a4028"/><ellipse cx="-30" cy="-17" rx="28" ry="8" fill="#efe6cc"/><circle cx="46" cy="-24" r="22" fill="none" stroke="#7a5a3a" stroke-width="5"/><path d="M46-46v44M24-24h44" stroke="#7a5a3a" stroke-width="3"/>'; },
  quilomboC: function () { return _bx(0, 0, 100, 50, 38, '#b88a5a', '#9a7046') + '<g stroke="#8a6a3a" stroke-width="2"><path d="M-50-16h100M-50-32h100M-26-50v50M0-50v50M26-50v50"/></g><path d="M-62-50L0-98L62-50z" fill="#c9a45a"/><path d="M0-98L62-50l38-19L38-117z" fill="#a8843f"/><rect x="-12" y="-34" width="22" height="34" fill="#4a3420"/>'; },
  ruinaEngenho: function () { return '<path d="M-90 0v-46l12-6 6 10 10-18 12 8v-10h30l8 12 10-16 14 8v-8h28l8 10v56z" fill="#c9bfa8"/><path d="M90 0l34-17v-34l-10 4-8-10-16 6v51z" fill="#aaa08a"/>' + [-70, -36, 0, 36].map(function (x) { return '<path d="M' + x + ' 0v-26a10 10 0 0120 0v26z" fill="#5a5040"/>'; }).join('') + '<rect x="96" y="-84" width="16" height="70" fill="#b8ae98"/><g fill="#4f9a62"><circle cx="-84" cy="-50" r="8"/><circle cx="60" cy="-44" r="7"/><circle cx="104" cy="-86" r="6"/></g>'; },
  paco: function () { var h = _bx(0, 0, 150, 84, 46, '#f4ead2', '#d9cba8') + _tel(0, -84, 150, 46, 26, '#a85a3a', '#86452c'); for (var i = 0; i < 4; i++) h += _jan(-62 + i * 34, -76, 16, 24, '#2c6e86') + _jan(-62 + i * 34, -36, 16, 36, '#6b4a2b'); return h + '<path d="M-70-46h140" stroke="#6b4a2b" stroke-width="3"/><path d="M-68-46v8M-34-46v8M0-46v8M34-46v8M68-46v8" stroke="#6b4a2b" stroke-width="2"/>'; },
  ioUsp: function () { return _bx(0, 0, 140, 54, 44, '#eef2f4', '#cfd8dc') + '<path d="M-70-54h140l44-22H-26z" fill="#9fb3c2"/>' + _jan(-56, -42, 22, 18, '#4fb3d1') + _jan(-20, -42, 22, 18, '#4fb3d1') + _jan(16, -42, 22, 18, '#4fb3d1') + '<path d="M40-54v-50" stroke="#777" stroke-width="3"/><path d="M28-104a12 12 0 0024 0z" fill="#d8402a"/><ellipse cx="-90" cy="-6" rx="26" ry="10" fill="#4fb3d1" stroke="#d8ccb2" stroke-width="3"/>'; },
  resgate: function () { return _bx(0, 0, 130, 54, 40, '#ffffff', '#dfe5e8') + _tel(0, -54, 130, 40, 24, '#2f7d4f', '#1f5a39') + '<rect x="-14" y="-46" width="28" height="28" rx="4" fill="#d8402a"/><path d="M0-42v20M-10-32h20" stroke="#fff" stroke-width="5"/><g transform="translate(-86 -6)"><ellipse cx="0" cy="0" rx="10" ry="14" fill="#1d2329"/><ellipse cx="0" cy="3" rx="6" ry="9" fill="#f6f6f2"/><circle cx="0" cy="-14" r="6" fill="#1d2329"/></g>'; },
  postoApa: function () { return _bx(0, 0, 90, 48, 34, '#f6efe0', '#dcd2bb') + _tel(0, -48, 90, 34, 22, '#0b5f7a', '#084659') + '<path d="M60 0v-110" stroke="#777" stroke-width="3"/><path d="M60-110h34l-8 9 8 9H60z" fill="#2fb6a3"/>' + _jan(-30, -38, 18, 16, '#4fb3d1') + '<rect x="6" y="-34" width="16" height="34" fill="#6b4a2b"/>'; },
  passarela: function () { var h = '<path d="M-110 0h220" stroke="#8a6a4a" stroke-width="14"/><path d="M-110 -10h220" stroke="#6b4a2b" stroke-width="3"/>'; for (var i = 0; i < 6; i++) { var x = -100 + i * 40; h += '<path d="M' + x + ' 6v18" stroke="#5a4028" stroke-width="5"/>'; } for (var j = 0; j < 3; j++) { var c = -70 + j * 70; h += '<g stroke="#5e4630" stroke-width="3" fill="none"><path d="M' + c + ' -16v-14M' + c + ' -16q-10 4-14 14M' + c + ' -16q10 4 14 14"/></g><ellipse cx="' + c + '" cy="-40" rx="24" ry="14" fill="#2f7d4f"/>'; } return h; },
  auditorio: function () { return _bx(0, 0, 150, 60, 44, '#efe3c8', '#d5c6a6') + '<path d="M-82-60q82-50 164 0z" fill="#b5532f"/><path d="M82-60l44-22q-30-24-62-28z" fill="#8e3f23"/>' + [-50, -16, 18, 52].map(function (x) { return '<rect x="' + (x - 4) + '" y="-56" width="8" height="56" fill="#f7f1e2"/>'; }).join('') + '<rect x="-14" y="-30" width="28" height="30" fill="#6b4a2b"/>'; },
  biblioteca: function () { return _bx(0, 0, 120, 64, 40, '#f2ece0', '#d8ccb2') + '<path d="M-66-64L0-96L66-64z" fill="#7b3fa0"/><path d="M0-96L66-64l40-20L40-116z" fill="#5c2f78"/>' + [-40, -12, 16, 44].map(function (x, i) { return '<rect x="' + (x - 8) + '" y="-50" width="16" height="22" fill="' + ['#d8402a', '#2a7ac0', '#f2c230', '#2f7d4f'][i] + '"/>'; }).join('') + '<rect x="-12" y="-24" width="24" height="24" fill="#6b4a2b"/>'; },
  rancho: function () { return '<path d="M-90 0v-44M90 0v-44M-30 0v-44M30 0v-44" stroke="#6b4a2b" stroke-width="5"/><path d="M-104-42L0-80L104-42z" fill="#c9a45a"/><path d="M0-80L104-42l28-14L28-94z" fill="#a8843f"/>' + _barcoCanoa(-40, -6, 1.5) + _barcoCanoa(40, -6, 1.5, '#8a5a2a'); }
};

/* ---------- barcos do jogador (estaleiro) ---------- */
var BARCOS = {
  canoa: { n: 'Canoa caiçara', preco: 0, vel: 1, d: 'Feita de um tronco só.', s: '<path d="M-34 0h68q-8 10-20 11H-14Q-26 10-34 0z" fill="#7a4a22"/><path d="M-30 0h60" stroke="#a5703a" stroke-width="2"/><circle cx="6" cy="-10" r="4" fill="#a5703a"/><path d="M6-6v6M6-4l12-8" stroke="#2a5a8a" stroke-width="3" stroke-linecap="round"/>' },
  saveiro: { n: 'Saveiro', preco: 60, vel: 1.3, d: 'Barco de madeira com vela.', s: '<path d="M-38 0h76q-8 12-22 13H-16Q-30 12-38 0z" fill="#8a5a2a"/><path d="M0 0v-46" stroke="#5a3a1a" stroke-width="3"/><path d="M2-44q22 18 0 40z" fill="#f4efe2"/><path d="M-2-40q-18 16 0 36z" fill="#e2c87a"/>' },
  traineira: { n: 'Traineira', preco: 120, vel: 1.6, d: 'Barco de pesca a motor.', s: '<path d="M-42 0h84q-8 14-24 15H-18Q-34 14-42 0z" fill="#f6f2ea"/><path d="M-42 0h84" stroke="#d8402a" stroke-width="4"/><rect x="-4" y="-22" width="26" height="22" fill="#2a7ac0"/><rect x="0" y="-18" width="8" height="8" fill="#cfeaf3"/><path d="M-24 0v-34M-24-34l30 20" stroke="#555" stroke-width="2"/>' },
  veleiro: { n: 'Veleiro', preco: 200, vel: 2, d: 'Rápido e elegante.', s: '<path d="M-40 0h80q-10 12-26 13H-14Q-30 12-40 0z" fill="#fbfbfb"/><path d="M0 0v-64" stroke="#777" stroke-width="2.5"/><path d="M2-62l30 58H2z" fill="#fff" stroke="#ccc"/><path d="M-2-56l-26 52h26z" fill="#d39b1f"/>' }
};

/* ---------- utilidades geométricas ---------- */
function pip(x, y, P) { var d = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) { var a = P[i], b = P[j]; if (((a[1] > y) !== (b[1] > y)) && (x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0])) d = !d; } return d; }
function escala(P, cx, cy, s) { return P.map(function (p) { return [cx + (p[0] - cx) * s, cy + (p[1] - cy) * s]; }); }
function caminhoD(P, fechar) { return 'M' + P.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + (fechar ? 'Z' : ''); }
function suaveD(P) { /* curva fechada suave por pontos médios */
  var n = P.length, d = 'M' + ((P[0][0] + P[1][0]) / 2).toFixed(1) + ' ' + ((P[0][1] + P[1][1]) / 2).toFixed(1);
  for (var i = 1; i <= n; i++) { var a = P[i % n], b = P[(i + 1) % n]; d += 'Q' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' ' + ((a[0] + b[0]) / 2).toFixed(1) + ' ' + ((a[1] + b[1]) / 2).toFixed(1); }
  return d + 'Z';
}
function chaikin(P, it) {
  for (var k = 0; k < it; k++) {
    var Q = [P[0]];
    for (var i = 0; i < P.length - 1; i++) { var a = P[i], b = P[i + 1]; Q.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); }
    Q.push(P[P.length - 1]); P = Q;
  }
  return P;
}
function compr(P) { var s = 0; for (var i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return s; }
function pontoEm(P, t) { /* ponto a uma fração t do comprimento */
  var L = compr(P) * t, s = 0;
  for (var i = 1; i < P.length; i++) { var d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s + d >= L) { var f = d ? (L - s) / d : 0; return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f, P[i][0] - P[i - 1][0]]; } s += d; }
  var u = P[P.length - 1]; return [u[0], u[1], 1];
}
function reduzir(P, passo) { var Q = []; for (var i = 0; i < P.length; i += passo) Q.push(P[i]); if (Q[Q.length - 1] !== P[P.length - 1]) Q.push(P[P.length - 1]); return Q; }
function retIntersecta(a, b, m) { m = m || 0; return a.x - m < b.x + b.w && a.x + a.w + m > b.x && a.y - m < b.y + b.h && a.y + a.h + m > b.y; }

/* A* numa grade (8 vizinhos). custo(i) -> número ou Infinity */
function aEstrela(gw, gh, custo, ini, fim) {
  var N = gw * gh, g = new Float64Array(N).fill(Infinity), de = new Int32Array(N).fill(-1), fechado = new Uint8Array(N);
  var heap = [], fx = fim % gw, fy = (fim / gw) | 0;
  function h(i) { var dx = Math.abs(i % gw - fx), dy = Math.abs(((i / gw) | 0) - fy); return Math.max(dx, dy) + .414 * Math.min(dx, dy); }
  function push(i, f) { heap.push([f, i]); var k = heap.length - 1; while (k) { var p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; var t = heap[p]; heap[p] = heap[k]; heap[k] = t; k = p; } }
  function pop() { var top = heap[0], u = heap.pop(); if (heap.length) { heap[0] = u; var k = 0; for (; ;) { var l = 2 * k + 1, r = l + 1, m = k; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === k) break; var t = heap[m]; heap[m] = heap[k]; heap[k] = t; k = m; } } return top; }
  g[ini] = 0; push(ini, h(ini));
  var V = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
  while (heap.length) {
    var cur = pop()[1]; if (cur === fim) break; if (fechado[cur]) continue; fechado[cur] = 1;
    var cx = cur % gw, cy = (cur / gw) | 0;
    for (var v = 0; v < 8; v++) {
      var nx = cx + V[v][0], ny = cy + V[v][1]; if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue;
      var n = ny * gw + nx, c = custo(n); if (c === Infinity || fechado[n]) continue;
      if (v >= 4 && (custo(cy * gw + nx) === Infinity || custo(ny * gw + cx) === Infinity)) continue; // sem cortar quina
      var ng = g[cur] + V[v][2] * c; if (ng < g[n]) { g[n] = ng; de[n] = cur; push(n, ng + h(n)); }
    }
  }
  if (de[fim] < 0 && ini !== fim) return null;
  var cam = [], k = fim; while (k >= 0) { cam.push(k); if (k === ini) break; k = de[k]; }
  return cam.reverse();
}

/* ---------- medição dos prédios (getBBox num SVG oculto) ---------- */
var _medidas = null;
function medirPredios() {
  if (_medidas) return _medidas;
  _medidas = {};
  try {
    var ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg');
    s.setAttribute('width', '10'); s.setAttribute('height', '10');
    s.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden';
    document.body.appendChild(s);
    Object.keys(PREDIOS).forEach(function (k) {
      var g = document.createElementNS(ns, 'g'); g.innerHTML = PREDIOS[k](); s.appendChild(g);
      var b = g.getBBox(); _medidas[k] = { x: b.x, y: b.y, w: b.width, h: b.height };
    });
    document.body.removeChild(s);
  } catch (e) { }
  Object.keys(PREDIOS).forEach(function (k) { if (!_medidas[k] || !_medidas[k].w) _medidas[k] = { x: -100, y: -170, w: 240, h: 185 }; });
  return _medidas;
}

/* ---------- geração do mundo ---------- */
function costaY(x) { return 560 + 80 * Math.sin(x / 700) + 45 * Math.sin(x / 260 + 1) + 30 * Math.sin(x / 120 + 2); }
function formaIlha(I) {
  var R = _R('ilha' + I.id), n = 56, P = [], ph = [R() * 6.28, R() * 6.28, R() * 6.28], am = [.12, .07, .04];
  for (var i = 0; i < n; i++) {
    var a = i / n * Math.PI * 2, f = 1 + am[0] * Math.sin(2 * a + ph[0]) + am[1] * Math.sin(3 * a + ph[1]) + am[2] * Math.sin(5 * a + ph[2]);
    P.push([I.x + Math.cos(a) * I.r * f, I.y + Math.sin(a) * I.r * .72 * f]);
  }
  return P;
}
function gerarMundo() {
  var M = medirPredios(), mundo = { ilhas: [], rotas: {}, deco: [], barcos: [], ilhotas: [] };
  /* 1) ilhas, cais e prédios */
  ILHAS.forEach(function (I) {
    var R = _R('pr' + I.id), P = formaIlha(I), grama = escala(P, I.x, I.y, .84);
    var alvo = I.id === 'porto' ? [I.x, I.y + 600] : [ILHAS[0].x, ILHAS[0].y];
    var ang = Math.atan2(alvo[1] - I.y, alvo[0] - I.x);
    /* o cais começa na borda da grama e a ponta fica fora da área rasa */
    var ca = Math.cos(ang), sa = Math.sin(ang), d = 0, P12 = escala(P, I.x, I.y, 1.2);
    while (d < I.r * 2 && pip(I.x + ca * d, I.y + sa * d, grama)) d += 4;
    var cais = [I.x + ca * (d - 30), I.y + sa * (d - 30)];
    while (d < I.r * 3 && pip(I.x + ca * d, I.y + sa * d, P12)) d += 4;
    var caisPonta = [I.x + ca * (d + 40), I.y + sa * (d + 40)];
    var ocup = [{ x: cais[0] - 60, y: cais[1] - 60, w: 120, h: 120 }], predios = [];
    I.pr.forEach(function (p, k) {
      var m = M[p[0]], melhor = null, mv = -1;
      for (var t = 0; t < 260; t++) {
        var px = I.x + (R() * 2 - 1) * I.r * .8, py = I.y + (R() * 2 - 1) * I.r * .62;
        var bb = { x: px + m.x, y: py + m.y, w: m.w, h: m.h + 30 }; /* +30: espaço da porta/placa */
        var cantos = [[bb.x, bb.y + m.h * .55], [bb.x + bb.w, bb.y + m.h * .55], [bb.x, bb.y + bb.h], [bb.x + bb.w, bb.y + bb.h], [px, bb.y + bb.h]];
        if (!cantos.every(function (c) { return pip(c[0], c[1], grama); })) continue;
        if (ocup.some(function (o) { return retIntersecta(o, bb, 34); })) continue;
        var dmin = Math.min.apply(null, ocup.map(function (o) { return Math.hypot(o.x + o.w / 2 - px, o.y + o.h / 2 - py); }));
        if (dmin > mv) { mv = dmin; melhor = { x: px, y: py, bb: bb }; }
      }
      if (!melhor) return;
      ocup.push(melhor.bb);
      predios.push({ t: p[0], n: p[1], pg: p[2], insp: p[3], x: melhor.x, y: melhor.y, bb: { x: melhor.x + m.x, y: melhor.y + m.y, w: m.w, h: m.h }, porta: [melhor.x, melhor.y + Math.max(16, m.y + m.h + 12)] });
    });
    mundo.ilhas.push({ id: I.id, I: I, P: P, grama: grama, cais: cais, caisPonta: caisPonta, ang: ang, predios: predios, estradas: [], rios: [], pontes: [], arvores: [] });
  });
  /* 2) rios e estradas com A* numa grade de cada ilha */
  var C = 16;
  mundo.ilhas.forEach(function (il) {
    var I = il.I, x0 = I.x - I.r * 1.25, y0 = I.y - I.r * .95, gw = Math.ceil(I.r * 2.5 / C), gh = Math.ceil(I.r * 1.9 / C);
    var bloq = new Uint8Array(gw * gh), dentro = new Uint8Array(gw * gh), rio = new Uint8Array(gw * gh);
    function cel(x, y) { return Math.max(0, Math.min(gh - 1, Math.round((y - y0) / C))) * gw + Math.max(0, Math.min(gw - 1, Math.round((x - x0) / C))); }
    function xy(i) { return [x0 + (i % gw) * C, y0 + ((i / gw) | 0) * C]; }
    for (var i = 0; i < gw * gh; i++) { var p = xy(i); dentro[i] = pip(p[0], p[1], escala(il.P, I.x, I.y, .9)) ? 1 : 0; }
    il.predios.forEach(function (pr) {
      var b = pr.bb;
      for (var i = 0; i < gw * gh; i++) { var p = xy(i); if (p[0] > b.x - 14 && p[0] < b.x + b.w + 14 && p[1] > b.y - 14 && p[1] < b.y + b.h + 8) bloq[i] = 1; }
    });
    /* rio: da parte de cima da ilha até a costa, do lado oposto ao cais (ilhas grandes) */
    if (I.r >= 500 && I.id !== 'porto') {
      var R = _R('rio' + I.id), a0 = il.ang + Math.PI + (R() - .5) * 1.2;
      var nasc = [I.x + Math.cos(il.ang + Math.PI * .5) * I.r * .15, I.y - I.r * .3], foz = [I.x + Math.cos(a0) * I.r * 1.02, I.y + Math.sin(a0) * I.r * .72 * 1.02];
      var cr = aEstrela(gw, gh, function (n) { return bloq[n] ? Infinity : (dentro[n] ? 1 + ((n * 2654435761 >>> 0) % 7) / 6 : 2.5); }, cel(nasc[0], nasc[1]), cel(foz[0], foz[1]));
      if (cr && cr.length > 6) {
        var pts = chaikin(reduzir(cr.map(xy), 3), 3);
        il.rios.push(pts); cr.forEach(function (n) { rio[n] = 1; });
      }
    }
    /* estradas: do cais até a porta de cada prédio; reaproveitar trechos sai mais barato */
    var estrada = new Uint8Array(gw * gh);
    il.predios.forEach(function (pr) {
      var ini = cel(il.cais[0], il.cais[1]), fim = cel(pr.porta[0], pr.porta[1] + 6);
      var cr = aEstrela(gw, gh, function (n) { if (n === fim || n === ini) return 1; if (bloq[n] || !dentro[n]) return Infinity; return estrada[n] ? .45 : (rio[n] ? 6 : 1); }, ini, fim);
      if (!cr) return;
      cr.forEach(function (n) { estrada[n] = 1; });
      var pts = chaikin(reduzir(cr.map(xy), 3), 3); pts[pts.length - 1] = [pr.porta[0], pr.porta[1] + 4];
      il.estradas.push(pts);
      /* ponte onde a estrada cruza o rio */
      for (var k = 1; k < cr.length; k++) if (rio[cr[k]] && !rio[cr[k - 1]]) { var p = xy(cr[k]), q = xy(cr[Math.min(cr.length - 1, k + 1)]); il.pontes.push([p[0], p[1], Math.atan2(q[1] - p[1], q[0] - p[0])]); }
    });
    /* árvores: fora das estradas, rios, prédios e cais */
    var Rt = _R('arv' + I.id), tent = Math.round(I.r * .2);
    for (var t = 0; t < tent * 3 && il.arvores.length < tent; t++) {
      var px = I.x + (Rt() * 2 - 1) * I.r, py = I.y + (Rt() * 2 - 1) * I.r * .72;
      if (!pip(px, py, il.grama)) continue;
      var c = cel(px, py), livre = true;
      for (var dy = -2; dy <= 2 && livre; dy++) for (var dx = -2; dx <= 2; dx++) { var n = c + dy * gw + dx; if (n >= 0 && n < gw * gh && (estrada[n] || rio[n])) { livre = false; break; } }
      if (!livre) continue;
      if (il.predios.some(function (pr) { var b = pr.bb; return px > b.x - 26 && px < b.x + b.w + 26 && py > b.y - 10 && py < b.y + b.h + 44; })) continue;
      if (Math.hypot(px - il.cais[0], py - il.cais[1]) < 90) continue;
      il.arvores.push([px, py, .8 + Rt() * .6, Rt() < .35 ? 'p' : 'a']);
    }
  });
  /* 3) rotas marítimas com A* numa grade grossa do mar */
  var G = 50, gw = Math.ceil(ARQ_W / G), gh = Math.ceil(ARQ_H / G), terra = new Uint8Array(gw * gh), perto = new Uint8Array(gw * gh);
  for (var i = 0; i < gw * gh; i++) {
    var x = (i % gw) * G, y = ((i / gw) | 0) * G;
    if (y < costaY(x) + 70) { terra[i] = 1; continue; }
    for (var k = 0; k < mundo.ilhas.length; k++) {
      var il = mundo.ilhas[k];
      if (Math.abs(x - il.I.x) > il.I.r * 1.6 || Math.abs(y - il.I.y) > il.I.r * 1.3) continue;
      if (pip(x, y, escala(il.P, il.I.x, il.I.y, 1.18))) { terra[i] = 1; break; }
      if (pip(x, y, escala(il.P, il.I.x, il.I.y, 1.45))) perto[i] = 1;
    }
  }
  mundo.terra = terra; mundo.G = G; mundo.gw = gw; mundo.gh = gh;
  function celM(p) { return Math.max(0, Math.min(gh - 1, Math.round(p[1] / G))) * gw + Math.max(0, Math.min(gw - 1, Math.round(p[0] / G))); }
  function xyM(i) { return [(i % gw) * G, ((i / gw) | 0) * G]; }
  for (var a = 0; a < mundo.ilhas.length; a++) for (var b = a + 1; b < mundo.ilhas.length; b++) {
    var A = mundo.ilhas[a], B = mundo.ilhas[b], ia = celM(A.caisPonta), ib = celM(B.caisPonta);
    var cr = aEstrela(gw, gh, function (n) { if (n === ia || n === ib) return 1; return terra[n] ? Infinity : (perto[n] ? 2.2 : 1); }, ia, ib);
    if (!cr) continue;
    var pts = chaikin([A.caisPonta].concat(reduzir(cr.map(xyM), 2).slice(1, -1)).concat([B.caisPonta]), 3);
    mundo.rotas[A.id + '>' + B.id] = pts;
    mundo.rotas[B.id + '>' + A.id] = pts.slice().reverse();
  }
  /* 4) mar livre: ilhotas e barcos de pesca longe das rotas e ilhas */
  var rotasPts = []; Object.keys(mundo.rotas).forEach(function (k) { if (k.split('>')[0] < k.split('>')[1]) mundo.rotas[k].forEach(function (p, i) { if (i % 3 === 0) rotasPts.push(p); }); });
  mundo.rotasPts = rotasPts;
  function livre(x, y, dr, di) {
    var c = celM([x, y]); if (terra[c] || perto[c]) return false;
    if (y < costaY(x) + 260) return false;
    if (mundo.ilhas.some(function (il) { return Math.hypot(x - il.I.x, (y - il.I.y) / .72) < il.I.r * 1.25 + di; })) return false;
    return !rotasPts.some(function (p) { return Math.hypot(p[0] - x, p[1] - y) < dr; });
  }
  var Rm = _R('mar');
  for (var t = 0; t < 4000 && mundo.ilhotas.length < 7; t++) { var x = 150 + Rm() * (ARQ_W - 300), y = 900 + Rm() * (ARQ_H - 1050); if (livre(x, y, 260, 120) && !mundo.ilhotas.some(function (o) { return Math.hypot(o[0] - x, o[1] - y) < 500; })) mundo.ilhotas.push([x, y, 60 + Rm() * 60]); }
  for (var t = 0; t < 4000 && mundo.barcos.length < 6; t++) { var x = 150 + Rm() * (ARQ_W - 300), y = 900 + Rm() * (ARQ_H - 1050); if (livre(x, y, 200, 80) && !mundo.ilhotas.some(function (o) { return Math.hypot(o[0] - x, o[1] - y) < o[2] + 140; }) && !mundo.barcos.some(function (o) { return Math.hypot(o[0] - x, o[1] - y) < 400; })) mundo.barcos.push([x, y, Rm() * 6.28]); }
  var bl = null; for (var t = 0; t < 4000 && !bl; t++) { var x = 300 + Rm() * (ARQ_W - 600), y = 1200 + Rm() * (ARQ_H - 1500); if (livre(x, y, 320, 200)) bl = [x, y]; }
  mundo.baleia = bl || [ARQ_W - 500, ARQ_H - 300];
  return mundo;
}

/* ---------- desenho da camada parada (uma única imagem) ---------- */
function fontesEmbutidas() {
  var css = '';
  try {
    for (var i = 0; i < document.styleSheets.length; i++) {
      var rs = document.styleSheets[i].cssRules || [];
      for (var j = 0; j < rs.length; j++) if (rs[j].type === 5 && /data:/.test(rs[j].cssText)) css += rs[j].cssText + '\n';
    }
  } catch (e) { }
  return css;
}
function arvoreSVG(a) {
  var x = a[0], y = a[1], s = a[2];
  if (a[3] === 'p') return '<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') scale(' + s.toFixed(2) + ')"><ellipse cx="4" cy="2" rx="16" ry="5" class="sb"/><path d="M0 0q3-28 0-56" class="tr"/><g class="pf"><path d="M0-56q-18-4-26 10M0-56q18-4 26 10M0-56q-12-14-26-12M0-56q12-14 26-12M0-56q0-12-3-20"/></g></g>';
  return '<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') scale(' + s.toFixed(2) + ')"><ellipse cx="6" cy="2" rx="22" ry="7" class="sb"/><rect x="-3" y="-20" width="6" height="22" class="tc"/><circle cx="0" cy="-34" r="20" class="f1"/><circle cx="-11" cy="-24" r="13" class="f1"/><circle cx="12" cy="-24" r="13" class="f2"/><circle cx="-5" cy="-40" r="8" class="f3"/></g>';
}
function desenharEstatico(mundo) {
  var h = [], R = _R('estatico');
  h.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + ARQ_W + '" height="' + ARQ_H + '" viewBox="0 0 ' + ARQ_W + ' ' + ARQ_H + '">');
  h.push('<style>' + fontesEmbutidas() + '.sb{fill:rgba(0,30,20,.18)}.tr{stroke:#7a5a35;stroke-width:5;fill:none}.pf path{stroke:#2f8a4f;stroke-width:5;fill:none;stroke-linecap:round}.tc{fill:#6b4a2b}.f1{fill:#2f7d4f}.f2{fill:#246a40}.f3{fill:#4f9a62}.est{fill:none;stroke-linecap:round;stroke-linejoin:round}.onda{fill:none;stroke:#bfe8f2;stroke-width:4;stroke-linecap:round;opacity:.35}.rota{fill:none;stroke:#fff;stroke-width:7;stroke-dasharray:22 20;stroke-linecap:round;opacity:.55}.txt{font-family:"Playfair Display",Georgia,serif;font-weight:800}</style>');
  h.push('<defs><linearGradient id="gMarM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a9fc0"/><stop offset=".35" stop-color="#1683a8"/><stop offset="1" stop-color="#0a4d6a"/></linearGradient><linearGradient id="gSerra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6e47"/><stop offset="1" stop-color="#3f8a55"/></linearGradient></defs>');
  h.push('<rect width="' + ARQ_W + '" height="' + ARQ_H + '" fill="url(#gMarM)"/>');
  /* ondas decorativas só no mar livre */
  for (var i = 0; i < 520; i++) {
    var x = R() * ARQ_W, y = 700 + R() * (ARQ_H - 700), c = Math.max(0, Math.min(mundo.gh - 1, Math.round(y / mundo.G))) * mundo.gw + Math.max(0, Math.min(mundo.gw - 1, Math.round(x / mundo.G)));
    if (mundo.terra[c]) continue;
    h.push('<path class="onda" d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + 'q14-9 28 0t28 0"/>');
  }
  /* continente: Serra do Mar em 2.5D */
  var costa = []; for (var x = 0; x <= ARQ_W; x += 40) costa.push([x, costaY(x)]);
  h.push('<path d="M0 0H' + ARQ_W + 'V' + costaY(ARQ_W).toFixed(0) + caminhoD(costa.slice().reverse(), false).replace('M', 'L') + 'Z" fill="#cdb98a" transform="translate(0 46)"/>');
  h.push('<path d="M0 0H' + ARQ_W + 'V' + costaY(ARQ_W).toFixed(0) + caminhoD(costa.slice().reverse(), false).replace('M', 'L') + 'Z" fill="#7a6a48" transform="translate(0 26)"/>');
  h.push('<path d="M0 0H' + ARQ_W + 'V' + costaY(ARQ_W).toFixed(0) + caminhoD(costa.slice().reverse(), false).replace('M', 'L') + 'Z" fill="#e8d6a6"/>');
  h.push('<path d="M0 0H' + ARQ_W + 'V' + (costaY(ARQ_W) - 40).toFixed(0) + caminhoD(costa.map(function (p) { return [p[0], p[1] - 40]; }).reverse(), false).replace('M', 'L') + 'Z" fill="#5f9e5c"/>');
  for (var x = -100; x < ARQ_W + 200; x += 180 + R() * 120) {
    var alt = 260 + R() * 220, base = costaY(x) - 120, larg = 260 + R() * 200;
    h.push('<path d="M' + (x - larg).toFixed(0) + ' ' + base.toFixed(0) + 'L' + x.toFixed(0) + ' ' + (base - alt).toFixed(0) + 'L' + (x + larg * .9).toFixed(0) + ' ' + base.toFixed(0) + 'Z" fill="url(#gSerra)"/><path d="M' + x.toFixed(0) + ' ' + (base - alt).toFixed(0) + 'L' + (x + larg * .9).toFixed(0) + ' ' + base.toFixed(0) + 'L' + (x + larg * .3).toFixed(0) + ' ' + base.toFixed(0) + 'Z" fill="#1f5a39" opacity=".55"/>');
  }
  for (var i = 0; i < 160; i++) { var x = R() * ARQ_W, y = costaY(x) - 70 - R() * 120; if (Math.abs(x - ILHAS[0].x) < 520 && y > 300) continue; h.push(arvoreSVG([x, y, .9 + R() * .7, R() < .2 ? 'p' : 'a'])); }
  h.push('<text class="txt" x="900" y="250" font-size="120" fill="#e9f3e4" opacity=".85">Serra do Mar</text><text class="txt" x="4200" y="230" font-size="90" fill="#e9f3e4" opacity=".75">Mata Atlântica</text>');
  /* rotas tracejadas */
  Object.keys(mundo.rotas).forEach(function (k) { var ab = k.split('>'); if (ab[0] < ab[1] && (ab[0] === 'porto' || ab[1] === 'porto')) h.push('<path class="rota" d="' + caminhoD(reduzir(mundo.rotas[k], 2)) + '"/>'); });
  /* ilhotas */
  mundo.ilhotas.forEach(function (o) { var r = o[2]; h.push('<ellipse cx="' + o[0].toFixed(0) + '" cy="' + (o[1] + 10).toFixed(0) + '" rx="' + (r * 1.35).toFixed(0) + '" ry="' + (r * .6).toFixed(0) + '" fill="#5fc4d8" opacity=".55"/><path d="M' + (o[0] - r).toFixed(0) + ' ' + o[1].toFixed(0) + 'q' + (r * .4).toFixed(0) + ' ' + (-r * .9).toFixed(0) + ' ' + r.toFixed(0) + ' ' + (-r * .7).toFixed(0) + 'q' + (r * .7).toFixed(0) + ' 0 ' + r.toFixed(0) + ' ' + (r * .7).toFixed(0) + 'z" fill="#8a8476"/><path d="M' + (o[0] - r * .3).toFixed(0) + ' ' + (o[1] - r * .55).toFixed(0) + 'q' + (r * .3).toFixed(0) + ' ' + (-r * .3).toFixed(0) + ' ' + (r * .6).toFixed(0) + ' 0" fill="#4f9a62"/>'); });
  /* ilhas */
  mundo.ilhas.forEach(function (il) {
    var I = il.I, P = il.P;
    h.push('<path d="' + suaveD(escala(P, I.x, I.y, 1.14)) + '" fill="#62c7d9" opacity=".6"/>');
    h.push('<path d="' + suaveD(P) + '" fill="#7a6a48" transform="translate(0 38)"/>');
    h.push('<path d="' + suaveD(P) + '" fill="#9a875c" transform="translate(0 20)"/>');
    h.push('<path d="' + suaveD(P) + '" fill="#ecd9a6"/>');
    h.push('<path d="' + suaveD(il.grama) + '" fill="' + I.cor + '"/>');
    h.push('<path d="' + suaveD(escala(il.grama, I.x, I.y, .7)) + '" fill="#ffffff" opacity=".06"/>');
    /* cais */
    var c = il.cais, cp = il.caisPonta;
    h.push('<path class="est" d="M' + c[0].toFixed(0) + ' ' + c[1].toFixed(0) + 'L' + cp[0].toFixed(0) + ' ' + cp[1].toFixed(0) + '" stroke="#6b4a2b" stroke-width="30"/><path class="est" d="M' + c[0].toFixed(0) + ' ' + c[1].toFixed(0) + 'L' + cp[0].toFixed(0) + ' ' + cp[1].toFixed(0) + '" stroke="#a5703a" stroke-width="22" stroke-dasharray="6 4"/>');
    il.rios.forEach(function (r) { var d = caminhoD(r); h.push('<path class="est" d="' + d + '" stroke="#3f9fc0" stroke-width="22"/><path class="est" d="' + d + '" stroke="#6cc6de" stroke-width="10"/>'); });
    il.estradas.forEach(function (e) { var d = caminhoD(e); h.push('<path class="est" d="' + d + '" stroke="#b49a62" stroke-width="22"/>'); });
    il.estradas.forEach(function (e) { var d = caminhoD(e); h.push('<path class="est" d="' + d + '" stroke="#e8d6a6" stroke-width="14"/>'); });
    il.pontes.forEach(function (p) { h.push('<g transform="translate(' + p[0].toFixed(0) + ' ' + p[1].toFixed(0) + ') rotate(' + (p[2] * 180 / Math.PI).toFixed(0) + ')"><rect x="-26" y="-13" width="52" height="26" rx="3" fill="#8a5a2a"/><path d="M-26-13h52M-26 13h52" stroke="#5a3a1a" stroke-width="4"/></g>'); });
    /* árvores e prédios em ordem de profundidade (y) */
    var itens = il.arvores.map(function (a) { return [a[1], arvoreSVG(a)]; });
    il.predios.forEach(function (p) { itens.push([p.y, '<ellipse cx="' + (p.x + 20).toFixed(0) + '" cy="' + (p.y + 2).toFixed(0) + '" rx="' + (p.bb.w * .6).toFixed(0) + '" ry="16" fill="rgba(0,30,20,.2)"/><g transform="translate(' + p.x.toFixed(0) + ' ' + p.y.toFixed(0) + ')">' + PREDIOS[p.t]() + '</g>']); });
    itens.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (x) { h.push(x[1]); });
  });
  h.push('</svg>');
  return h.join('');
}

/* ---------- camada leve: nomes, marcas e áreas de toque ---------- */
function desenharSobre(mundo) {
  var h = '<svg class="arq-sobre" width="' + ARQ_W + '" height="' + ARQ_H + '" viewBox="0 0 ' + ARQ_W + ' ' + ARQ_H + '">';
  mundo.ilhas.forEach(function (il) {
    var I = il.I;
    h += '<path d="' + suaveD(il.P) + '" fill="transparent" data-ilha="' + I.id + '"/>';
    var vis = ST.mapa.visit[I.id], band = ST.mapa.band[I.id];
    var ty = I.y - I.r * .72 - 70, w = Math.max(320, I.n.length * 30 + 80);
    h += '<g data-ilha="' + I.id + '"><rect x="' + (I.x - w / 2) + '" y="' + (ty - 46) + '" width="' + w + '" height="78" rx="39" fill="rgba(255,255,255,.92)" stroke="' + (band ? '#d39b1f' : '#0b5f7a') + '" stroke-width="' + (band ? 8 : 4) + '"/>' +
      '<text x="' + I.x + '" y="' + (ty + 8) + '" text-anchor="middle" font-family="Playfair Display,serif" font-weight="800" font-size="44" fill="#173a44">' + esc(I.n) + '</text>' +
      (vis ? '<circle cx="' + (I.x + w / 2 - 6) + '" cy="' + (ty - 40) + '" r="24" fill="#1f8a4c"/><path d="M' + (I.x + w / 2 - 18) + ' ' + (ty - 40) + 'l9 9 16-18" stroke="#fff" stroke-width="7" fill="none"/>' : '') +
      (band ? '<g transform="translate(' + (I.x - w / 2 - 10) + ' ' + (ty - 70) + ')"><path d="M0 0v90" stroke="#6b4a2b" stroke-width="6"/><path d="M3 2h56l-12 16 12 16H3z" fill="#e7b23a" stroke="#a8740c" stroke-width="3"/></g>' : '') + '</g>';
    /* placas dos prédios: só onde há espaço */
    var placas = [];
    il.predios.forEach(function (p, k) {
      var tw = p.n.length * 15 + 30, pl = { x: p.x - tw / 2, y: p.y + 22, w: tw, h: 40 };
      var ok = !il.predios.some(function (o) { return retIntersecta(o.bb, pl, 4); }) && !placas.some(function (o) { return retIntersecta(o, pl, 6); });
      h += '<rect x="' + p.bb.x.toFixed(0) + '" y="' + p.bb.y.toFixed(0) + '" width="' + p.bb.w.toFixed(0) + '" height="' + (p.bb.h + 20).toFixed(0) + '" fill="transparent" data-pr="' + I.id + ':' + k + '"/>';
      if (ok) { placas.push(pl); h += '<g data-pr="' + I.id + ':' + k + '"><rect x="' + pl.x.toFixed(0) + '" y="' + pl.y.toFixed(0) + '" width="' + tw + '" height="40" rx="10" fill="rgba(23,58,68,.86)"/><text x="' + p.x.toFixed(0) + '" y="' + (pl.y + 28).toFixed(0) + '" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="24" fill="#fff">' + esc(p.n) + '</text>' + (ST.vistos['pr:' + I.id + ':' + k] ? '<circle cx="' + (pl.x + tw).toFixed(0) + '" cy="' + pl.y.toFixed(0) + '" r="12" fill="#d39b1f"/>' : '') + '</g>'; }
    });
  });
  return h + '</svg>';
}

function obterMundo() {
  var chave = ARQ_VERSAO + ILHAS.map(function (i) { return i.id + i.x + i.y + i.r + i.pr.length; }).join('|');
  if (ARQ_CACHE && ARQ_CACHE.chave === chave) return ARQ_CACHE;
  var t0 = performance.now(), mundo = gerarMundo(), svg = desenharEstatico(mundo);
  var url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  if (ARQ_CACHE && ARQ_CACHE.url) try { URL.revokeObjectURL(ARQ_CACHE.url); } catch (e) { }
  ARQ_CACHE = { chave: chave, mundo: mundo, url: url, ms: Math.round(performance.now() - t0), tamanho: svg.length };
  window.ARQ_MUNDO = mundo;
  rasterizarMundo(ARQ_CACHE);
  return ARQ_CACHE;
}
/* O desenho vetorial gigante (6000 x 4400) é convertido UMA vez numa imagem bitmap (JPEG, metade da resolução).
   Assim o zoom e o arrasto só movem uma foto pronta: o aparelho não precisa redesenhar o vetor a cada zoom,
   o que travava celulares mais simples. Se a conversão falhar, o mapa continua com o SVG. */
var ARQ_BMP_K = 0.5;
function rasterizarMundo(cache) {
  cache.bmp = null; cache.aoBmp = [];
  try {
    var im = new Image();
    im.onload = function () {
      setTimeout(function () {
        try {
          var c = document.createElement('canvas'); c.width = Math.round(ARQ_W * ARQ_BMP_K); c.height = Math.round(ARQ_H * ARQ_BMP_K);
          var g = c.getContext('2d'); g.fillStyle = '#1683a8'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
          c.toBlob(function (bl) {
            if (!bl || ARQ_CACHE !== cache) return;
            cache.bmp = URL.createObjectURL(bl);
            cache.aoBmp.forEach(function (f) { try { f(cache.bmp); } catch (e) { } }); cache.aoBmp = [];
          }, 'image/jpeg', 0.9);
        } catch (e) { }
      }, 30);
    };
    im.src = cache.url;
  } catch (e) { }
}
function ilhaDe(id) { return ARQ_CACHE.mundo.ilhas.filter(function (i) { return i.I.id === id; })[0]; }

/* ---------- página do mapa ---------- */
var MAPA = null;
PAGINAS.mapa = {
  tit: 'Mapa-jogo', sub: 'Toque numa ilha para navegar', cheio: true,
  html: function () {
    return '<div class="arq-vp" id="arqVp"><div class="arq-cam" id="arqCam"></div>' +
      '<div class="arq-hud"><button class="arq-b" id="arqSom" aria-label="Som">' + ic(ST.cfg.som ? 'som' : 'mudo') + '</button><button class="arq-b" id="arqMais" aria-label="Aproximar">' + ic('mais') + '</button><button class="arq-b" id="arqMenos" aria-label="Afastar">' + ic('menos') + '</button><button class="arq-b" id="arqEu" aria-label="Meu barco">' + ic('barco') + '</button></div>' +
      '<button class="arq-b arq-tempo" id="arqTempo" aria-label="Tempo">' + ic('relogio') + '</button>' +
      '<div class="arq-noite" id="arqNoite"></div><div class="arq-chuva" id="arqChuva"><i></i><i></i></div>' +
      '<div class="arq-mini" id="arqMini"></div>' +
      '<div class="arq-info" id="arqInfo"></div></div>';
  },
  init: function (pg) { iniciarMapa(pg); }
};

function iniciarMapa(pg) {
  var cache = obterMundo(), mundo = cache.mundo, vp = $('#arqVp', pg), cam = $('#arqCam', pg);
  cam.style.width = ARQ_W + 'px'; cam.style.height = ARQ_H + 'px';
  cam.innerHTML = '<img class="arq-img" src="' + (cache.bmp || cache.url) + '" width="' + ARQ_W + '" height="' + ARQ_H + '" alt="" draggable="false">' + desenharSobre(mundo) + '<div id="arqMov"></div>';
  var mov = $('#arqMov', cam);
  if (!cache.bmp && cache.aoBmp) cache.aoBmp.push(function (u) { var im = $('.arq-img', cam); if (im) { var n = new Image(); n.onload = function () { im.src = u; }; n.src = u; } });
  /* objetos que se mexem: cada um num SVG pequeno próprio */
  function sv(w, h, conteudo, cls) { var d = document.createElement('div'); d.className = 'arq-mov ' + (cls || ''); d.innerHTML = '<svg width="' + w + '" height="' + h + '" viewBox="' + (-w / 2) + ' ' + (-h + 20) + ' ' + w + ' ' + h + '">' + conteudo + '</svg>'; d.style.marginLeft = (-w / 2) + 'px'; d.style.marginTop = (-h + 20) + 'px'; mov.appendChild(d); return d; }
  var pesca = mundo.barcos.map(function (b) { return { el: sv(120, 90, '<g transform="scale(1.3)">' + BARCOS.traineira.s + '</g>'), x: b[0], y: b[1], f: b[2] }; });
  var aves = [0, 1, 2, 3].map(function (i) { return { el: sv(70, 40, '<path d="M-30-4q15-14 30 0 15-14 30 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'), f: i * 1.6, cx: 1200 + i * 1100, cy: 1300 + (i % 2) * 1500, r: 260 + i * 40 }; });
  var baleia = { el: sv(240, 120, '<path d="M-100 0q20-40 90-36 50 3 76 20l26-18-6 26 8 22-28-12q-30 20-90 16-50-4-76-18z" fill="#2c3e50"/><path d="M-80 4q40 10 120 2" stroke="#e8eef2" stroke-width="7" fill="none" opacity=".8"/><path d="M-60-34q-6-22 0-32M-50-34q4-20 14-26" stroke="#cfeaf3" stroke-width="4" fill="none" class="borrifo"/>'), x: mundo.baleia[0], y: mundo.baleia[1] };
  var nosso = { el: sv(260, 230, '<g class="nb">' + BARCOS[ST.mapa.barco].s.replace(/<path/, '<path') + '</g>', 'nosso'), x: 0, y: 0, vx: 1 };
  nosso.el.querySelector('svg').innerHTML = '<g transform="scale(3)">' + BARCOS[ST.mapa.barco].s + '</g><path d="M-80 30q40 10 80 0t80 0" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>';
  var aqui = ilhaDe(ST.mapa.ilha) || mundo.ilhas[0]; nosso.x = aqui.caisPonta[0]; nosso.y = aqui.caisPonta[1];
  if (!ST.mapa.visit.porto) { ST.mapa.visit.porto = 1; salvar('mapa'); }

  /* câmera */
  var C = { x: 0, y: 0, s: .32, sujo: true }, vw = vp.clientWidth, vh = vp.clientHeight;
  function limites() { vw = vp.clientWidth; vh = vp.clientHeight; var mn = Math.max(vw / ARQ_W, vh / ARQ_H); C.s = Math.max(mn, Math.min(0.8, C.s)); C.x = Math.min(0, Math.max(vw - ARQ_W * C.s, C.x)); C.y = Math.min(0, Math.max(vh - ARQ_H * C.s, C.y)); }
  function centrar(x, y) { C.x = vw / 2 - x * C.s; C.y = vh / 2 - y * C.s; limites(); C.sujo = true; }
  function zoomEm(px, py, f) { var wx = (px - C.x) / C.s, wy = (py - C.y) / C.s; C.s *= f; limites(); C.x = px - wx * C.s; C.y = py - wy * C.s; limites(); C.sujo = true; }
  limites(); centrar(nosso.x, nosso.y - 200);

  /* minimapa: ilhas, nosso barco e a área visível */
  var MS = 120 / ARQ_W, mini = $('#arqMini', pg);
  mini.innerHTML = '<svg width="120" height="' + Math.round(ARQ_H * MS) + '" viewBox="0 0 ' + ARQ_W + ' ' + ARQ_H + '"><rect width="' + ARQ_W + '" height="' + ARQ_H + '" fill="#1683a8"/><path d="M0 0H' + ARQ_W + 'V700H0Z" fill="#3f8a55"/>' +
    mundo.ilhas.map(function (il) { return '<ellipse cx="' + il.I.x + '" cy="' + il.I.y + '" rx="' + il.I.r + '" ry="' + (il.I.r * .72) + '" fill="' + (ST.mapa.band[il.I.id] ? '#e7b23a' : ST.mapa.visit[il.I.id] ? '#9cc77a' : '#6fae5f') + '"/>'; }).join('') +
    '<rect id="miniVis" fill="none" stroke="#fff" stroke-width="60"/><circle id="miniEu" r="120" fill="#d8402a" stroke="#fff" stroke-width="40"/></svg>';
  var miniVis = $('#miniVis', mini), miniEu = $('#miniEu', mini), miniT = 0;
  function atualizarMini() {
    miniVis.setAttribute('x', (-C.x / C.s).toFixed(0)); miniVis.setAttribute('y', (-C.y / C.s).toFixed(0));
    miniVis.setAttribute('width', (vw / C.s).toFixed(0)); miniVis.setAttribute('height', (vh / C.s).toFixed(0));
    miniEu.setAttribute('cx', nosso.x.toFixed(0)); miniEu.setAttribute('cy', nosso.y.toFixed(0));
  }
  mini.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
  /* botões por cima do mapa: o toque neles não pode ser capturado pelo arrasto do mapa */
  $$('.arq-b', pg).forEach(function (b) { b.addEventListener('pointerdown', function (e) { e.stopPropagation(); }); });
  mini.addEventListener('click', function (e) { var r = mini.getBoundingClientRect(); seguir = false; centrar((e.clientX - r.left) / MS, (e.clientY - r.top) / MS); });

  /* dia, noite e chuva (camadas leves por cima do mapa) */
  var modos = ['auto', 'dia', 'noite', 'chuva'], modo = ST.cfg.tempoMapa || 'auto';
  if (modo === 'auto' && Math.random() < .2) modo = 'chuva-auto';
  function aplicarTempo() {
    var hr = new Date().getHours(), noite = modo === 'noite' || ((modo === 'auto' || modo === 'chuva-auto') && (hr >= 18 || hr < 6));
    $('#arqNoite', pg).classList.toggle('on', noite);
    $('#arqChuva', pg).classList.toggle('on', modo === 'chuva' || modo === 'chuva-auto');
  }
  $('#arqTempo', pg).onclick = function () {
    var i = modos.indexOf(modo === 'chuva-auto' ? 'auto' : modo); modo = modos[(i + 1) % modos.length];
    ST.cfg.tempoMapa = modo; salvar('cfg'); aplicarTempo();
    toast({ auto: 'Tempo: automático (pelo relógio)', dia: 'Tempo: dia', noite: 'Tempo: noite', chuva: 'Tempo: chuva ("Ubachuva")' }[modo]);
  };
  aplicarTempo();

  /* toque, arrasto e pinça */
  var ptrs = {}, arrastou = false, ini = null, pinca = null, seguir = true;
  vp.addEventListener('pointerdown', function (e) {
    vp.setPointerCapture(e.pointerId); ptrs[e.pointerId] = [e.clientX, e.clientY];
    var ks = Object.keys(ptrs);
    if (ks.length === 1) { arrastou = false; ini = [e.clientX, e.clientY, C.x, C.y]; }
    if (ks.length === 2) { var a = ptrs[ks[0]], b = ptrs[ks[1]]; pinca = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), s: C.s }; arrastou = true; }
    SOM.iniciarOndas();
  });
  vp.addEventListener('pointermove', function (e) {
    if (!ptrs[e.pointerId]) return; ptrs[e.pointerId] = [e.clientX, e.clientY];
    var ks = Object.keys(ptrs), r = vp.getBoundingClientRect();
    if (ks.length >= 2 && pinca) {
      var a = ptrs[ks[0]], b = ptrs[ks[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      zoomEm((a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top, (pinca.s * d / pinca.d) / C.s);
    } else if (ini) {
      var dx = e.clientX - ini[0], dy = e.clientY - ini[1];
      if (Math.abs(dx) + Math.abs(dy) > 8) { arrastou = true; seguir = false; }
      if (arrastou) { C.x = ini[2] + dx; C.y = ini[3] + dy; limites(); C.sujo = true; }
    }
  });
  function solta(e) {
    var eraUm = Object.keys(ptrs).length === 1;
    delete ptrs[e.pointerId];
    if (Object.keys(ptrs).length < 2) pinca = null;
    if (eraUm && !arrastou && e.type === 'pointerup') tocar(e.clientX, e.clientY);
    if (!Object.keys(ptrs).length) ini = null;
    else { var k = Object.keys(ptrs)[0]; ini = [ptrs[k][0], ptrs[k][1], C.x, C.y]; }
  }
  vp.addEventListener('pointerup', solta); vp.addEventListener('pointercancel', solta);
  vp.addEventListener('wheel', function (e) { e.preventDefault(); var r = vp.getBoundingClientRect(); zoomEm(e.clientX - r.left, e.clientY - r.top, e.deltaY < 0 ? 1.15 : 1 / 1.15); }, { passive: false });
  $('#arqMais', pg).onclick = function () { zoomEm(vw / 2, vh / 2, 1.3); };
  $('#arqMenos', pg).onclick = function () { zoomEm(vw / 2, vh / 2, 1 / 1.3); };
  $('#arqEu', pg).onclick = function () { seguir = true; centrar(nosso.x, nosso.y); };
  $('#arqSom', pg).onclick = function (e) { ST.cfg.som = ST.cfg.som ? 0 : 1; salvar('cfg'); e.currentTarget.innerHTML = ic(ST.cfg.som ? 'som' : 'mudo'); if (ST.cfg.som) SOM.iniciarOndas(); else SOM.pararOndas(); };
  var onResize = function () { limites(); C.sujo = true; }; window.addEventListener('resize', onResize);

  function tocar(cx, cy) {
    var el = document.elementFromPoint(cx, cy); if (!el) return;
    var pr = el.closest('[data-pr]'), il = el.closest('[data-ilha]');
    if (pr) { var p = pr.getAttribute('data-pr').split(':'); abrirPredio(p[0], +p[1]); }
    else if (il) abrirIlha(il.getAttribute('data-ilha'));
  }
  function info(t) { var i = $('#arqInfo', pg); if (i) { i.textContent = t; i.classList.toggle('on', !!t); } }
  info('Você está em: ' + aqui.I.n);

  /* viagem */
  var viagem = null;
  function navegar(dest) {
    var de = ST.mapa.ilha, rota = mundo.rotas[de + '>' + dest];
    if (!rota) { toast('Sem rota até lá'); return; }
    fecharSheet(); seguir = true;
    viagem = { rota: rota, L: compr(rota), t: 0, dest: dest, perguntou: false, pausa: false };
    info('Navegando até ' + ilhaDe(dest).I.n + '…'); SOM.iniciarOndas(); SOM.gaivota();
  }
  function chegar(dest) {
    var il = ilhaDe(dest), nova = !ST.mapa.visit[dest];
    ST.mapa.ilha = dest; ST.mapa.visit[dest] = 1; salvar('mapa');
    if (nova) { ganharMoedas(5); SOM.moeda(); }
    $('.arq-sobre', cam).outerHTML = desenharSobre(mundo);
    info('Você está em: ' + il.I.n); checarConq();
    abrirIlha(dest, nova);
  }
  function perguntaBordo() {
    var il = ilhaDe(viagem.dest), pgs = il.predios.map(function (p) { return p.pg; });
    var pool = PERGUNTAS.filter(function (q) { return pgs.indexOf(q.pg) >= 0; }); if (!pool.length) pool = PERGUNTAS;
    var q = sortear(pool); viagem.pausa = true;
    abrirSheet('<h2>' + ic('barco') + ' Pergunta de bordo</h2><p class="mut">No meio da viagem até ' + esc(il.I.n) + '. Acerte e ganhe 3 moedas.</p><div id="pbQ">' + perguntaHTML(q) + '</div><div id="pbX"></div>', function () { if (viagem) viagem.pausa = false; });
    ligarPergunta($('#pbQ'), q, function (ok) {
      if (ok) { ganharMoedas(3); SOM.moeda(); }
      $('#pbX').innerHTML = '<button class="btn bloco" style="margin-top:12px" id="pbS">Seguir viagem ' + ic('seta') + '</button>';
      $('#pbS').onclick = fecharSheet;
    });
  }

  /* folhas de ilha e prédio */
  function abrirIlha(id, chegou) {
    var il = ilhaDe(id); if (!il) return; var I = il.I, aquiId = ST.mapa.ilha;
    var h = '<h2>' + esc(I.n) + '</h2><p class="mut">' + esc(I.tema) + (ST.mapa.band[id] ? ' · 🚩 bandeira dourada' : '') + '</p>';
    if (chegou) h += '<div class="destaque">Você chegou! +5 moedas pela primeira visita.</div>';
    if (aquiId !== id) h += '<button class="btn bloco ouro" id="ilNav">' + ic('barco') + 'Navegar até aqui</button>';
    h += '<div class="lst" style="margin-top:12px">' + il.predios.map(function (p, k) {
      return '<button class="item" data-prk="' + k + '"><span style="width:52px;height:52px;flex:none;border-radius:12px;background:var(--mar-c);display:grid;place-items:center;overflow:hidden"><svg viewBox="' + (M2(p.t)) + '" width="50" height="50">' + PREDIOS[p.t]() + '</svg></span><div class="item-t"><b>' + esc(p.n) + '</b><span>Inspirado em: ' + esc(p.insp) + '</span></div>' + (ST.vistos['pr:' + id + ':' + k] ? '<span class="estrela">' + ic('estrela') + '</span>' : ic('seta')) + '</button>';
    }).join('') + '</div>';
    if (aquiId === id) h += '<button class="btn bloco verde" id="ilTeste" style="margin-top:12px">' + ic('bandeira') + (ST.mapa.band[id] ? 'Refazer o teste da ilha' : 'Teste da ilha: ganhe a bandeira dourada') + '</button>';
    if (id === 'porto') h += '<button class="btn bloco sec2" id="ilEst" style="margin-top:10px">' + ic('loja') + 'Estaleiro: trocar de barco</button>';
    abrirSheet(h);
    var n = $('#ilNav'); if (n) n.onclick = function () { navegar(id); };
    $$('[data-prk]').forEach(function (b) { b.onclick = function () { abrirPredio(id, +b.getAttribute('data-prk')); }; });
    var t = $('#ilTeste'); if (t) t.onclick = function () { testeIlha(id); };
    var e = $('#ilEst'); if (e) e.onclick = estaleiro;
  }
  function M2(t) { var m = medirPredios()[t]; var s = Math.max(m.w, m.h) + 10; return (m.x + m.w / 2 - s / 2).toFixed(0) + ' ' + (m.y + m.h / 2 - s / 2).toFixed(0) + ' ' + s.toFixed(0) + ' ' + s.toFixed(0); }
  function abrirPredio(id, k) {
    var il = ilhaDe(id), p = il.predios[k]; if (!p) return;
    if (p.pg === '#estaleiro') return estaleiro();
    var D = CONTEUDOS[p.pg], dest = p.pg;
    var h = '<div style="background:var(--mar-c);border-radius:16px;display:grid;place-items:center;height:170px;margin-bottom:10px"><svg viewBox="' + M2(p.t) + '" height="160" width="220">' + PREDIOS[p.t]() + '</svg></div>' +
      '<h2>' + esc(p.n) + '</h2><p class="mut"><b>Inspirado em:</b> ' + esc(p.insp) + '</p>' +
      (D ? '<p>' + esc(D.intro || '') + '</p>' : '<p>' + (p.pg === 'torre' ? 'Construa torres de memória com datas, praias e comunidades.' : p.pg === 'quiz' ? 'Teste seus conhecimentos em três modos de quiz.' : p.pg === 'glossario' ? 'Todos os termos do app, com busca.' : '') + '</p>') +
      (ST.mapa.ilha === id ? '<button class="btn bloco" id="prAbrir">' + ic('livro') + (D ? 'Abrir a página' : 'Jogar') + '</button>' : '<div class="destaque">Navegue até ' + esc(il.I.n) + ' para entrar neste lugar.</div><button class="btn bloco ouro" id="prNav">' + ic('barco') + 'Navegar até lá</button>');
    abrirSheet(h);
    var a = $('#prAbrir'); if (a) a.onclick = function () { ST.vistos['pr:' + id + ':' + k] = 1; salvar('vistos'); fecharSheet(); ir(dest, null, true); };
    var nv = $('#prNav'); if (nv) nv.onclick = function () { navegar(id); };
  }
  function testeIlha(id) {
    var il = ilhaDe(id), pgs = il.predios.map(function (p) { return p.pg; });
    var qs = embaralhar(PERGUNTAS.filter(function (q) { return pgs.indexOf(q.pg) >= 0; })).slice(0, 3);
    if (qs.length < 3) qs = qs.concat(embaralhar(PERGUNTAS).slice(0, 3 - qs.length));
    var c = abrirSheet('<h2>' + ic('bandeira') + ' Teste da ilha</h2><p class="mut">Acerte 2 de 3 para hastear a bandeira dourada em ' + esc(il.I.n) + '.</p><div id="tiQ"></div>');
    rodarQuiz($('#tiQ', c), {
      qs: qs, modo: 'ilha', fim: function (a) {
        if (a >= 2) { var nova = !ST.mapa.band[id]; ST.mapa.band[id] = 1; salvar('mapa'); if (nova) { ganharMoedas(15); setTimeout(function () { celebrar('🚩', 'Bandeira dourada!'); }, 300); } $('.arq-sobre', cam).outerHTML = desenharSobre(mundo); return '🚩 Bandeira dourada conquistada!' + (nova ? ' +15 moedas.' : ''); }
        return 'Quase! Estude os lugares desta ilha e tente de novo.';
      }
    });
  }
  function estaleiro() {
    var h = '<h2>' + ic('loja') + ' Estaleiro</h2><p class="mut">Você tem <span class="moeda"></span> <b>' + ST.moedas + '</b> moedas. Barcos melhores viajam mais rápido.</p><div class="lst">' +
      Object.keys(BARCOS).map(function (k) {
        var B = BARCOS[k], tem = ST.mapa.barcos[k], usa = ST.mapa.barco === k;
        return '<div class="item"><span style="width:64px;height:52px;flex:none;border-radius:12px;background:var(--mar-c);display:grid;place-items:center"><svg viewBox="-50 -70 100 90" width="60" height="52">' + B.s + '</svg></span><div class="item-t"><b>' + B.n + '</b><span>' + B.d + ' Velocidade ×' + B.vel + '</span></div>' +
          (usa ? '<span class="chip verde">em uso</span>' : tem ? '<button class="btn sec2" data-usar="' + k + '" style="min-height:44px;padding:0 12px">Usar</button>' : '<button class="btn ouro" data-comprar="' + k + '" style="min-height:44px;padding:0 12px"' + (ST.moedas < B.preco ? ' disabled' : '') + '><span class="moeda"></span>' + B.preco + '</button>') + '</div>';
      }).join('') + '</div>';
    abrirSheet(h);
    $$('[data-comprar]').forEach(function (b) { b.onclick = function () { var k = b.getAttribute('data-comprar'); if (ST.moedas < BARCOS[k].preco) return; ganharMoedas(-BARCOS[k].preco); ST.mapa.barcos[k] = 1; ST.mapa.barco = k; salvar('mapa'); trocarBarco(); SOM.moeda(); checarConq(); estaleiro(); celebrar('⛵', 'Novo barco: ' + BARCOS[k].n); }; });
    $$('[data-usar]').forEach(function (b) { b.onclick = function () { ST.mapa.barco = b.getAttribute('data-usar'); salvar('mapa'); trocarBarco(); estaleiro(); }; });
  }
  function trocarBarco() { nosso.el.querySelector('svg').innerHTML = '<g transform="scale(3)">' + BARCOS[ST.mapa.barco].s + '</g><path d="M-80 30q40 10 80 0t80 0" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>'; }

  /* laço de animação */
  var vivo = true, tAnt = performance.now(), mostrar = function (o, x, y, extra) { o.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)' + (extra || ''); };
  function quadro(t) {
    if (!vivo) return;
    var dt = Math.min(.05, (t - tAnt) / 1000); tAnt = t; var s = t / 1000;
    pesca.forEach(function (b, i) { mostrar(b, b.x + Math.cos(s * .15 + b.f) * 60, b.y + Math.sin(s * 1.3 + i) * 4, ' scaleX(' + (Math.sin(s * .15 + b.f) > 0 ? -1 : 1) + ')'); });
    aves.forEach(function (a) { mostrar(a, a.cx + Math.cos(s * .25 + a.f) * a.r, a.cy + Math.sin(s * .25 + a.f) * a.r * .5, ' scale(' + (1 + .15 * Math.sin(s * 6 + a.f)) + ',1)'); });
    var ciclo = (s % 24) / 24; baleia.el.style.opacity = ciclo < .3 ? Math.sin(ciclo / .3 * Math.PI).toFixed(2) : '0';
    mostrar(baleia, baleia.x + ciclo * 300, baleia.y);
    if (viagem && !viagem.pausa) {
      viagem.t += dt * 520 * BARCOS[ST.mapa.barco].vel / viagem.L;
      if (!viagem.perguntou && viagem.t >= .5) { viagem.perguntou = true; perguntaBordo(); }
      if (viagem.t >= 1) { var d = viagem.dest; viagem = null; var cp = ilhaDe(d).caisPonta; nosso.x = cp[0]; nosso.y = cp[1]; chegar(d); }
      else { var p = pontoEm(viagem.rota, viagem.t); nosso.x = p[0]; nosso.y = p[1]; if (Math.abs(p[2]) > .5) nosso.vx = p[2] > 0 ? 1 : -1; }
      if (seguir) { centrar(nosso.x, nosso.y); }
    }
    mostrar(nosso, nosso.x, nosso.y + Math.sin(s * 2.2) * 5, ' scaleX(' + nosso.vx + ')');
    if (C.sujo) { cam.style.transform = 'translate3d(' + C.x.toFixed(1) + 'px,' + C.y.toFixed(1) + 'px,0) scale(' + C.s.toFixed(4) + ')'; C.sujo = false; atualizarMini(); }
    else if (viagem && t - miniT > 250) { miniT = t; atualizarMini(); }
    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);
  MAPA = { centrar: centrar, abrirIlha: abrirIlha, navegar: navegar, C: C };
  aoSair(function () { vivo = false; window.removeEventListener('resize', onResize); SOM.pararOndas(); MAPA = null; });
}

/* prévia do mapa para o Início */
function previaMapa() {
  try {
    var c = obterMundo(), s = .2, I = ILHAS[0];
    return '<img class="arq-prev" src="' + c.url + '" alt="" style="width:' + (ARQ_W * s) + 'px;height:' + (ARQ_H * s) + 'px;left:calc(50% - ' + (I.x * s) + 'px);top:' + (-(I.y - 500) * s) + 'px">';
  } catch (e) { return arte('mapa', 'hero-img'); }
}
