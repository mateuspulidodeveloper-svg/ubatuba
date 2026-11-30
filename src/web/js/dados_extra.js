'use strict';
/* ===== Dados das torres, conquistas e créditos ===== */
var TORRES = [
  {
    id: 'linha', tit: 'Linha do tempo', d: 'Os grandes momentos de Ubatuba, do mais antigo ao mais recente', arte: 'torre',
    perg: 'Qual destes acontecimentos vem logo depois?',
    itens: [
      { k: '1554', n: 'Hans Staden prisioneiro', d: 'Capturado pelos Tupinambá e levado a Ubatuba.', a: 'livro', pg: 'h_staden' },
      { k: '1555', n: 'França Antártica', d: 'Franceses se instalam na Guanabara e apoiam os Tamoios.', a: 'navio', pg: 'h_tamoios' },
      { k: '1557', n: 'Livro de Staden', d: 'Publicado em Marburg, na Alemanha.', a: 'livro', pg: 'h_staden' },
      { k: '1563', n: 'Paz de Iperoig', d: 'Anchieta fica refém até 14 de setembro.', a: 'anchieta', pg: 'h_iperoig' },
      { k: '1567', n: 'Fim da Confederação', d: 'Franceses e Tamoios derrotados na Guanabara.', a: 'cacique', pg: 'h_tamoios' },
      { k: '1637', n: 'Ubatuba vira vila', d: '28 de outubro: Vila Nova da Exaltação à Santa Cruz.', a: 'vila', pg: 'h_fundacao' },
      { k: '1846', n: 'Sobradão do Porto', d: 'Por volta deste ano, no auge do café.', a: 'sobrado', pg: 'h_cafe' },
      { k: '1867', n: 'Ferrovia Santos–Jundiaí', d: 'Santos vira o grande porto do café.', a: 'trem', pg: 'h_isolamento' },
      { k: '1875', n: 'Trem no Vale do Paraíba', d: 'A Dom Pedro II desvia o café de Ubatuba.', a: 'trem', pg: 'h_isolamento' },
      { k: '1952', n: 'Rebelião na Ilha Anchieta', d: '20 de junho: presos tomam o presídio.', a: 'presidio', pg: 'h_ilha_anchieta' },
      { k: '1955', n: 'Fim do presídio', d: '3 de setembro: o presídio é desativado.', a: 'presidio', pg: 'h_ilha_anchieta' },
      { k: 'Anos 1970', n: 'Rodovia Rio–Santos', d: 'A BR-101 acaba com o isolamento.', a: 'rioSantos', pg: 'h_estradas' },
      { k: '1977', n: 'Parques estaduais', d: 'Ilha Anchieta (março) e Serra do Mar (agosto).', a: 'parque', pg: 'h_estradas' },
      { k: '1979', n: 'Picinguaba no parque', d: 'Área incorporada ao Parque da Serra do Mar.', a: 'serra', pg: 'h_estradas' },
      { k: '1987', n: 'Terra Guarani Boa Vista', d: 'Área indígena homologada.', a: 'aldeia', pg: 'c_guarani' },
      { k: '1991', n: 'TAMAR em Ubatuba', d: 'Primeira base em área de alimentação.', a: 'tamar', pg: 'h_hoje' },
      { k: '2005', n: 'Quilombo do Cambury', d: 'Comunidade reconhecida como quilombo.', a: 'quilombo', pg: 'c_quilombos' },
      { k: '2006', n: 'Quilombo da Fazenda', d: 'Reconhecido pela Fundação Palmares.', a: 'quilombo', pg: 'c_quilombos' },
      { k: '2012', n: 'Fandango é patrimônio', d: 'Registrado pelo IPHAN.', a: 'fandango', pg: 'c_festas' },
      { k: '2014', n: 'Anchieta santo', d: 'José de Anchieta é canonizado.', a: 'anchieta', pg: 'h_iperoig' }
    ]
  },
  {
    id: 'praias', tit: 'Praias de norte a sul', d: 'Da divisa com Paraty até Caraguatatuba', arte: 'praia',
    perg: 'Indo para o sul, qual praia vem a seguir?',
    itens: PRAIAS_NS.map(function (p, i) { return { k: (i + 1) + 'ª', n: p[0], d: p[1], a: i % 3 === 0 ? 'praia' : (i % 3 === 1 ? 'mar' : 'ilha'), pg: 'g_praias' }; })
  },
  {
    id: 'comunidades', tit: 'Quilombos e aldeias', d: 'Comunidades tradicionais, de norte a sul', arte: 'quilombo',
    perg: 'Indo para o sul, qual comunidade vem a seguir?',
    itens: [
      { k: 'Norte', n: 'Quilombo do Cambury', d: 'Na divisa com Paraty.', a: 'quilombo', pg: 'c_quilombos' },
      { k: 'Norte', n: 'Quilombo da Fazenda', d: 'Na Picinguaba.', a: 'quilombo', pg: 'c_quilombos' },
      { k: 'Norte', n: 'Aldeia Boa Vista (Guarani)', d: 'No Prumirim.', a: 'aldeia', pg: 'c_guarani' },
      { k: 'Centro-norte', n: 'Quilombo Sertão de Itamambuca', d: 'No sertão da Itamambuca.', a: 'quilombo', pg: 'c_quilombos' },
      { k: 'Sul', n: 'Quilombo da Caçandoca', d: 'No sul do município.', a: 'quilombo', pg: 'c_quilombos' }
    ]
  }
];

var PATENTES = [[0, 'Grumete'], [5, 'Marinheiro'], [10, 'Contramestre'], [15, 'Mestre de canoa'], [20, 'Capitão']];
function patente(n) { var p = PATENTES[0][1]; PATENTES.forEach(function (x) { if (n >= x[0]) p = x[1]; }); return p; }

var CONQUISTAS = [
  { id: 'primeira', i: '📖', n: 'Primeira página', c: function () { return Object.keys(ST.visitas).filter(function (k) { return CONTEUDOS[k]; }).length >= 1; } },
  { id: 'leitor', i: '📚', n: 'Leitor caiçara (10 páginas)', c: function () { return Object.keys(ST.visitas).filter(function (k) { return CONTEUDOS[k]; }).length >= 10; } },
  { id: 'estrela', i: '⭐', n: 'Primeira ★', c: function () { return Object.keys(ST.pgOk).length >= 1; } },
  { id: 'estrelas', i: '🌟', n: '10 páginas com ★', c: function () { return Object.keys(ST.pgOk).length >= 10; } },
  { id: 'navegante', i: '⛵', n: 'Primeira viagem', c: function () { return Object.keys(ST.mapa.visit).length >= 2; } },
  { id: 'arquipelago', i: '🗺️', n: 'Visitou todas as ilhas', c: function () { return window.ILHAS && Object.keys(ST.mapa.visit).length >= ILHAS.length; } },
  { id: 'bandeira', i: '🚩', n: 'Bandeira dourada', c: function () { return Object.keys(ST.mapa.band).length >= 1; } },
  { id: 'torre', i: '🗼', n: 'Torre completa', c: function () { return TORRES.some(function (t) { var r = ST.torres[t.id]; return r && r.rec >= t.itens.length; }); } },
  { id: 'desafio', i: '🔥', n: '3 dias de desafio', c: function () { return ST.desafio.seq >= 3; } },
  { id: 'xp', i: '🏅', n: '500 XP', c: function () { return ST.xp >= 500; } },
  { id: 'estaleiro', i: '🛥️', n: 'Novo barco', c: function () { return Object.keys(ST.mapa.barcos).length >= 2; } },
  { id: 'revisor', i: '🔁', n: 'Revisão em dia', c: function () { return ST.jogos.revisou; } }
];
function checarConq() {
  var novas = [];
  CONQUISTAS.forEach(function (c) { try { if (!ST.conq[c.id] && c.c()) { ST.conq[c.id] = hoje(); novas.push(c); } } catch (e) { } });
  if (novas.length) { salvar('conq'); toast(novas[0].i + ' Conquista: ' + novas[0].n); SOM.moeda(); }
}

var CREDITOS = [
  ['Ilustrações', 'Todas as ilustrações (animais, plantas, lugares, mapa) foram desenhadas em SVG para este app.'],
  ['Sons', 'Ondas, gaivotas e efeitos são sintetizados no próprio aparelho (Web Audio), sem arquivos de terceiros.'],
  ['Fontes tipográficas', 'Inter (Rasmus Andersson) e Playfair Display (Claus Eggers Sørensen) — SIL Open Font License 1.1, via Fontsource.'],
  ['Conteúdo', 'Textos escritos para estudo, com base nas fontes citadas no rodapé de cada página: IBGE, Alesp, Fundação Florestal, Projeto TAMAR, IPHAN, Incra, Instituto Socioambiental, Revista de História (USP), Dilemas (UFRJ), FGV, Unesp, Prefeitura de Ubatuba e Fundart, entre outras. A Wikipédia serviu apenas como ponto de partida.'],
  ['O que ainda falta', 'Fotos reais (o acesso ao Wikimedia Commons não estava liberado nesta versão) e a lista oficial de prefeitos (não foi possível conferir com fontes oficiais).']
];
