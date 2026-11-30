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
      { k: '1828', n: 'Fazenda Bom Retiro', d: 'Fundada na Lagoinha, segundo a Fundart.', a: 'farinha', pg: 'h_escravidao' },
      { k: '1831', n: 'Lei Feijó', d: 'Proíbe o tráfico; desembarques viram clandestinos.', a: 'livro', pg: 'h_escravidao' },
      { k: '1846', n: 'Sobradão do Porto', d: 'Erguido no auge do café.', a: 'sobrado', pg: 'h_cafe' },
      { k: '1864', n: 'Câmara no Paço da Nóbrega', d: 'O prédio passa a abrigar a Câmara Municipal.', a: 'cadeia', pg: 'h_cafe' },
      { k: '1867', n: 'Ferrovia Santos–Jundiaí', d: 'Santos vira o grande porto do café.', a: 'trem', pg: 'h_isolamento' },
      { k: '1875', n: 'Trem no Vale do Paraíba', d: 'A Dom Pedro II desvia o café de Ubatuba.', a: 'trem', pg: 'h_isolamento' },
      { k: '1888', n: 'Lei Áurea', d: 'Fim da escravidão no Brasil.', a: 'quilombo', pg: 'h_escravidao' },
      { k: '1908', n: 'Chegam os japoneses', d: 'Começa a imigração japonesa para o Brasil.', a: 'navio', pg: 'h_japoneses' },
      { k: '1920', n: 'Cerco em Ilhabela', d: 'Japoneses trazem o cerco flutuante.', a: 'cerco', pg: 'h_japoneses' },
      { k: '1942', n: 'Primeiro cerco em Ubatuba', d: 'Primeiro registro de cerco flutuante na cidade.', a: 'cerco', pg: 'h_japoneses' },
      { k: '1946', n: 'Japoneses presos na ilha', d: 'Cerca de 172 imigrantes presos na Ilha Anchieta.', a: 'presidio', pg: 'h_ilha_anchieta' },
      { k: '1947', n: 'Primeira eleição direta', d: 'Ubatuba elege prefeito pelo voto direto.', a: 'camara', pg: 'p_prefeitos' },
      { k: '1948', n: 'Estância balneária', d: 'Lei estadual nº 163.', a: 'praia', pg: 'h_isolamento' },
      { k: '1952', n: 'Rebelião na Ilha Anchieta', d: '20 de junho: presos tomam o presídio.', a: 'presidio', pg: 'h_ilha_anchieta' },
      { k: '1955', n: 'Fim do presídio', d: '3 de setembro: o presídio é desativado.', a: 'presidio', pg: 'h_ilha_anchieta' },
      { k: 'Anos 1970', n: 'Rodovia Rio–Santos', d: 'A BR-101 acaba com o isolamento.', a: 'rioSantos', pg: 'h_estradas' },
      { k: '1977', n: 'Parques estaduais', d: 'Ilha Anchieta (março) e Serra do Mar (agosto).', a: 'parque', pg: 'h_estradas' },
      { k: '1979', n: 'Picinguaba no parque', d: 'Área incorporada ao Parque da Serra do Mar.', a: 'serra', pg: 'h_estradas' },
      { k: '1985', n: 'Lagoinha e Paço tombados', d: 'Condephaat protege as ruínas e o Paço da Nóbrega.', a: 'sobrado', pg: 'c_patrimonio' },
      { k: '1987', n: 'Terra Guarani Boa Vista', d: 'Área indígena homologada; no mesmo ano nasce a Estação Ecológica Tupinambás.', a: 'aldeia', pg: 'c_guarani' },
      { k: '1991', n: 'TAMAR em Ubatuba', d: 'Primeira base em área de alimentação.', a: 'tamar', pg: 'h_hoje' },
      { k: '1996', n: 'Aquário de Ubatuba', d: 'Fundado por oceanógrafos em fevereiro.', a: 'aquario', pg: 'h_hoje' },
      { k: '1999', n: 'Aldeia Renascer', d: 'Fundada ao pé do Pico do Corcovado.', a: 'aldeia', pg: 'c_guarani' },
      { k: '2005', n: 'Quilombo do Cambury', d: 'Comunidade reconhecida como quilombo.', a: 'quilombo', pg: 'c_quilombos' },
      { k: '2006', n: 'Quilombo da Fazenda', d: 'Reconhecido pela Fundação Palmares.', a: 'quilombo', pg: 'c_quilombos' },
      { k: '2007', n: 'Capital do Surfe', d: 'Lei estadual nº 12.718.', a: 'surfe', pg: 'h_hoje' },
      { k: '2008', n: 'APA Marinha do Litoral Norte', d: 'Criada pelo Decreto 53.525.', a: 'mar', pg: 'n_mar_protegido' },
      { k: '2012', n: 'Fandango é patrimônio', d: 'Registrado pelo IPHAN.', a: 'fandango', pg: 'c_festas' },
      { k: '2014', n: 'Anchieta santo', d: 'José de Anchieta é canonizado.', a: 'anchieta', pg: 'h_iperoig' },
      { k: '2018', n: 'Igreja Matriz tombada', d: 'Condephaat protege a Igreja e o Cruzeiro.', a: 'igreja', pg: 'c_patrimonio' },
      { k: '2023', n: 'Taxa ambiental', d: 'Começa a cobrança da TPA.', a: 'balanca', pg: 'p_orcamento' }
    ]
  },
  {
    id: 'praias', tit: 'Praias de norte a sul', d: 'Da divisa com Paraty até Caraguatatuba', arte: 'praia',
    perg: 'Indo para o sul, qual praia vem a seguir?',
    itens: PRAIAS_NS.map(function (p, i) { return { k: (i + 1) + 'ª · ' + p[1], n: p[0], d: p[2], a: i % 3 === 0 ? 'praia' : (i % 3 === 1 ? 'mar' : 'ilha'), pg: 'g_praias' }; })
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
  },
  {
    id: 'prefeitos', tit: 'Prefeitos em ordem', d: 'Pela data do primeiro mandato, desde 1948', arte: 'camara',
    perg: 'Quem foi o próximo prefeito a assumir pela primeira vez?',
    itens: [
      { k: '1948', n: 'José Alberto dos Santos', d: 'Primeiro prefeito eleito pelo voto direto.', a: 'camara', pg: 'p_prefeitos' },
      { k: '1952', n: 'José Fernandes', d: 'Mandato 1952–1955.', a: 'camara', pg: 'p_prefeitos' },
      { k: '1960', n: 'Wilson Abirached', d: 'Mandato 1960–1963.', a: 'camara', pg: 'p_prefeitos' },
      { k: '1964', n: 'Francisco Matarazzo Sobrinho', d: 'O Ciccillo, criador da Bienal de São Paulo.', a: 'camara', pg: 'p_prefeitos' },
      { k: '1971', n: 'Celso Teixeira Leite', d: 'Datas variam entre fontes.', a: 'camara', pg: 'p_prefeitos' },
      { k: '1973', n: 'Basílio de Moraes Cavalheiro Filho', d: 'Mandato 1973–1976.', a: 'camara', pg: 'p_prefeitos' },
      { k: '1977', n: 'José Nélio de Carvalho', d: 'Voltou em 1989–1992.', a: 'camara', pg: 'p_prefeitos' },
      { k: '1981', n: 'Benedito Rodrigues Pereira Filho', d: 'Mandato 1981–1982.', a: 'camara', pg: 'p_prefeitos' },
      { k: '1983', n: 'Pedro Paulo Teixeira Pinto', d: 'Mandato de seis anos, 1983–1988.', a: 'camara', pg: 'p_prefeitos' },
      { k: '1993', n: 'Paulo Ramos de Oliveira', d: 'Voltou em 2001–2004.', a: 'camara', pg: 'p_prefeitos' },
      { k: '1997', n: 'Euclides Luiz Vigneron', d: 'Mandato 1997–2000.', a: 'camara', pg: 'p_prefeitos' },
      { k: '2005', n: 'Eduardo de Souza César', d: 'Mandatos de 2005 a 2012.', a: 'camara', pg: 'p_prefeitos' },
      { k: '2013', n: 'Maurício Moromizato', d: 'Mandato 2013–2016.', a: 'camara', pg: 'p_prefeitos' },
      { k: '2017', n: 'Délcio José Sato', d: 'Mandato 2017–2020.', a: 'camara', pg: 'p_prefeitos' },
      { k: '2021', n: 'Flavia Pascoal', d: 'Reeleita para 2025–2028.', a: 'camara', pg: 'p_prefeitos' }
    ]
  },
  {
    id: 'festas', tit: 'Festas no calendário', d: 'Do inverno ao aniversário da cidade', arte: 'saoPedro',
    perg: 'Qual festa vem a seguir no calendário?',
    itens: [
      { k: 'Fim de junho', n: 'Festa de São Pedro Pescador', d: 'Procissão marítima e tainha assada.', a: 'saoPedro', pg: 'c_festas' },
      { k: 'Início de julho', n: 'Festa da Mandioca', d: 'No Sertão do Ubatumirim.', a: 'mandioca', pg: 'c_festas' },
      { k: 'Meados de julho', n: 'Festa do Divino Espírito Santo', d: 'Congada e Folia do Divino.', a: 'congada', pg: 'c_festas' },
      { k: 'Fim de julho', n: 'Festival do Camarão da Almada', d: 'Comida caiçara na Almada.', a: 'camarao', pg: 'c_festas' },
      { k: '14 de setembro', n: 'Dia da Santa Cruz', d: 'Padroeira de Ubatuba.', a: 'cruz', pg: 'c_festas' },
      { k: '28 de outubro', n: 'Aniversário de Ubatuba', d: 'Vila desde 1637.', a: 'vila', pg: 'h_fundacao' }
    ]
  },
  {
    id: 'patrimonio', tit: 'Patrimônios tombados', d: 'Na ordem em que foram protegidos', arte: 'sobrado',
    perg: 'Qual bem foi tombado a seguir?',
    itens: [
      { k: '1975', n: 'Sobrado do Porto', d: 'Tombado pelo Condephaat em 1975 (também pelo IPHAN).', a: 'sobrado', pg: 'c_patrimonio' },
      { k: '1983', n: 'Unidades Habitacionais de Picinguaba', d: 'Casas da vila caiçara.', a: 'vila', pg: 'c_patrimonio' },
      { k: 'Jun. 1985', n: 'Serra do Mar e Paranapiacaba', d: 'Área natural tombada.', a: 'serra', pg: 'c_patrimonio' },
      { k: 'Dez. 1985 · Res. 68', n: 'Edifício Paço da Nóbrega', d: 'Antiga Câmara Municipal.', a: 'cadeia', pg: 'c_patrimonio' },
      { k: 'Dez. 1985 · Res. 69', n: 'Ruínas da Lagoinha', d: 'Engenho da Fazenda Bom Retiro.', a: 'farinha', pg: 'c_patrimonio' },
      { k: '2018', n: 'Igreja Matriz e Cruzeiro', d: 'Resolução 104/2018.', a: 'igreja', pg: 'c_patrimonio' }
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
  ['O que ainda falta', 'Fotos reais (o acesso ao Wikimedia Commons não estava liberado). A lista de prefeitos foi montada com fontes locais e documentos da Prefeitura; as datas de 1964 a 1973 ainda precisam ser confirmadas no TRE-SP.']
];

/* ---------- perguntas extras para as páginas com menos de 8 ---------- */
[
  ['h_tamoios', 'Entre quais regiões ficavam os grupos da Confederação dos Tamoios?', 'Entre São Vicente e Cabo Frio', ['Entre Salvador e Recife', 'Entre Manaus e Belém', 'Entre Porto Alegre e Florianópolis']],
  ['h_isolamento', 'Em que ano houve uma concessão para ferrovia entre Ubatuba e Guaratinguetá?', '1874', ['1952', '1637', '1991']],
  ['h_japoneses', 'Quantos pontos de cerco o estudo do TAMAR contou em Ubatuba?', '42', ['9', '102', '3']],
  ['h_japoneses', 'Por que muitos imigrantes japoneses conheciam a pesca?', 'Vinham de regiões do Japão que viviam da agricultura e da pesca', ['Eram marinheiros da Marinha Imperial', 'Aprenderam no Brasil com os Tupinambá', 'Trabalhavam em navios de cruzeiro']],
  ['h_estradas', 'Qual regime de governo planejou a Rio–Santos?', 'O regime militar', ['O Império', 'A República Velha', 'O governo colonial']],
  ['h_hoje', 'Desde que ano o município já chamava Ubatuba de Capital do Surfe?', '1995', ['2007', '1948', '1637']],
  ['h_ciencia', 'Que órgão estuda correntes, plâncton e poluição na base de Ubatuba?', 'Instituto Oceanográfico da USP', ['Condephaat', 'Câmara Municipal', 'Fundart']],
  ['h_ciencia', 'O que é estudado com os tanques de coral-sol em Ubatuba?', 'Como a espécie se reproduz', ['Como fazer sorvete de coral', 'Como pintar corais', 'Como levar coral para casa']],
  ['n_mata', 'Entre quais estados fica o grande trecho conservado da Serra do Mar?', 'São Paulo e Rio de Janeiro', ['Bahia e Sergipe', 'Paraná e Santa Catarina', 'Minas e Goiás']],
  ['n_ameacas', 'O que fazer com o lixo produzido na praia?', 'Levar de volta e descartar corretamente', ['Enterrar na areia', 'Jogar no mar', 'Deixar para a maré levar']],
  ['n_mar_protegido', 'Quantas ilhas e lajes a APA Marinha do Litoral Norte abrange?', '61', ['6', '102', '600']],
  ['c_caicara', 'O que os africanos trouxeram para a cultura caiçara?', 'Ritmos, saberes e resistência', ['A língua alemã', 'O cerco flutuante', 'O surfe']],
  ['c_pesca', 'O que garante peixe e camarão para o futuro?', 'Respeitar o defeso', ['Pescar o ano todo', 'Usar redes cada vez menores', 'Pescar só filhotes']],
  ['c_culinaria', 'Por que se recomenda usar o fruto da juçara em vez do palmito?', 'Porque a palmeira continua viva', ['Porque o palmito é venenoso', 'Porque o fruto é mais barato que água', 'Porque a lei proíbe comer frutas']],
  ['c_lendas', 'O que é um causo?', 'Uma história contada de forma divertida, às vezes com exageros', ['Um documento oficial', 'Uma lei municipal', 'Um tipo de rede']],
  ['c_lendas', 'Quem são o curupira e o boitatá nas histórias da mata?', 'Seres guardiões da floresta', ['Prefeitos antigos', 'Navios piratas', 'Peixes do mangue']],
  ['c_artesanato', 'Que miniaturas lembram o saber dos construtores de canoa?', 'Canoas de um pau só', ['Aviões', 'Trens', 'Castelos']],
  ['c_artesanato', 'De quem é melhor comprar artesanato?', 'Dos próprios artesãos', ['De sites estrangeiros', 'De quem vende animais silvestres', 'Não se deve comprar']],
  ['c_artesanato', 'Que madeira os Guarani usam para os bichinhos esculpidos?', 'Madeira leve', ['Mármore', 'Ferro', 'Plástico']],
  ['c_guarani', 'Dentro de qual parque fica a TI Boa Vista do Sertão do Promirim?', 'Parque Estadual da Serra do Mar', ['Parque Estadual da Ilha Anchieta', 'Parque do Ibirapuera', 'Parque Nacional do Iguaçu']],
  ['g_numeros', 'Qual é o PIB per capita de Ubatuba em 2023, segundo o IBGE?', 'R$ 37.716,51', ['R$ 377,16', 'R$ 3.771.651,00', 'R$ 3,77']],
  ['g_serra_rios', 'Que tipo de importância o Pico do Corcovado tem para os Guarani?', 'Espiritual', ['Militar', 'Industrial', 'Nenhuma']],
  ['g_serra_rios', 'Qual a altura aproximada da queda da Cachoeira do Prumirim?', 'Cerca de 15 metros', ['Cerca de 150 metros', 'Cerca de 1 metro', 'Cerca de 1.000 metros']],
  ['g_balneabilidade', 'O que significa balneabilidade?', 'Qualidade da água para banho', ['Altura das ondas', 'Quantidade de areia', 'Temperatura do ar']],
  ['g_balneabilidade', 'Quais classificações anuais a CETESB dá às praias?', 'Ótima, Boa, Regular, Ruim ou Péssima', ['Ouro, prata e bronze', 'A, B e C', 'Fria, morna e quente']],
  ['p_debates', 'Qual argumento é de quem defende retirar casas de áreas de risco?', 'Salva vidas em chuvas extremas', ['A moradia é um direito', 'Muitas famílias não têm para onde ir', 'Obras de contenção resolvem tudo']]
].forEach(function (q) { var D = CONTEUDOS[q[0]]; if (D) PERGUNTAS.push({ p: q[1], r: q[2], e: q[3], pg: q[0], cat: D.cat }); });
