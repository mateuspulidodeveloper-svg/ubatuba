'use strict';
/* ===== Conteúdo: NATUREZA e GEOGRAFIA ===== */
var F_PESM = 'Fundação Florestal de SP — Parque Estadual da Serra do Mar, Núcleo Picinguaba (plano de manejo)';
var F_ICMBIO = 'ICMBio — Livro Vermelho da Fauna Brasileira Ameaçada de Extinção';

paginaConteudo('n_mata', {
  cat: 'natureza', tit: 'Mata Atlântica e Serra do Mar', sub: 'A floresta que desce até o mar', arte: 'serra',
  intro: 'Em Ubatuba, a Serra do Mar chega quase na areia. A floresta que cobre as montanhas é a Mata Atlântica, uma das mais ricas e ameaçadas do planeta.',
  blocos: [
    ['p', 'A **Mata Atlântica** já cobriu boa parte do litoral brasileiro. Hoje restam poucos pedaços dela — e um dos maiores e mais bem conservados está justamente na **Serra do Mar**, entre São Paulo e Rio de Janeiro.'],
    ['p', 'A maior parte do território de Ubatuba está dentro do **Parque Estadual da Serra do Mar**. Na cidade fica o **Núcleo Picinguaba**, o único trecho do parque que vai do alto da serra até o mar.'],
    ['sec', 'Os ambientes, da serra ao mar'],
    ['cards', [
      { t: 'Floresta da encosta', arte: 'mata', d: 'Árvores altas, cipós, bromélias e orquídeas. Muita chuva e neblina o ano todo.', tags: ['serra'] },
      { t: 'Restinga', arte: 'praia', d: 'Vegetação que cresce na areia, atrás das praias: arbustos, pitangueiras, araçás, bromélias de chão.', tags: ['planície'] },
      { t: 'Manguezal', arte: 'mangue', d: 'Floresta na água salobra, onde rio encontra o mar. Berçário de peixes, camarões e caranguejos.', tags: ['foz dos rios'], link: 'n_plantas' },
      { t: 'Costão rochoso', arte: 'ilha', d: 'As pedras entre uma praia e outra, cobertas de mexilhões, cracas e algas.', tags: ['mar'] }
    ]],
    ['destaque', 'A serra funciona como um muro: o ar úmido do mar sobe, esfria e vira chuva. É por isso que Ubatuba é tão verde — e tão chuvosa.'],
    ['termos', [['Bioma', 'Grande conjunto de ambientes com clima, plantas e animais parecidos.'], ['Endêmico', 'Que só existe naquele lugar.'], ['Restinga', 'Vegetação sobre areia, perto do mar.']]]
  ],
  chaves: ['Mata Atlântica', 'Serra do Mar', 'Parque Estadual da Serra do Mar', 'Núcleo Picinguaba', 'restinga', 'manguezal', 'costão rochoso'],
  perguntas: [
    ['Qual núcleo do Parque Estadual da Serra do Mar fica em Ubatuba e vai da serra até o mar?', 'Núcleo Picinguaba', ['Núcleo Cunha', 'Núcleo Caraguatatuba', 'Núcleo Santa Virgínia']],
    ['Que ambiente é chamado de "berçário" de peixes e caranguejos?', 'Manguezal', ['Costão rochoso', 'Floresta da encosta', 'Campo de altitude']],
    ['Como se chama a vegetação que cresce sobre a areia, atrás das praias?', 'Restinga', ['Cerrado', 'Caatinga', 'Pampa']]
  ],
  vf: [['A Serra do Mar ajuda a formar as chuvas de Ubatuba.', true], ['A Mata Atlântica continua cobrindo quase todo o litoral brasileiro.', false, 'Restam poucos pedaços; a Serra do Mar guarda um dos maiores.']],
  fontes: [F_PESM, 'Fundação SOS Mata Atlântica — Atlas dos remanescentes florestais', F_ALESP]
});

paginaConteudo('n_bichos_mata', {
  cat: 'natureza', tit: 'Bichos da mata', sub: 'Aves, macacos e outros moradores da Serra do Mar', arte: 'saira',
  intro: 'A Mata Atlântica de Ubatuba é cheia de cores e sons. Veja alguns animais típicos da região — muitos só existem neste bioma.',
  blocos: [
    ['cards', [
      { t: 'Saíra-sete-cores', sci: 'Tangara seledon', arte: 'saira', d: 'Pequena ave de muitas cores: cabeça verde, nuca laranja, barriga azul-turquesa. Vive em bandos e come frutinhas. É endêmica da Mata Atlântica.', tags: ['ave', 'endêmica'] },
      { t: 'Tucano-de-bico-verde', sci: 'Ramphastos dicolorus', arte: 'tucano', d: 'Tucano da Mata Atlântica, de peito amarelo e vermelho e bico verde-claro. Come frutas, como as da palmeira juçara, e espalha sementes.', tags: ['ave'] },
      { t: 'Araponga', sci: 'Procnias nudicollis', arte: 'araponga', d: 'O macho é todo branco e tem um canto metálico, como martelo batendo em bigorna — por isso também é chamada de "ferreiro". Ameaçada pela captura ilegal.', tags: ['ave', 'ameaçada'] },
      { t: 'Bugio-ruivo', sci: 'Alouatta guariba clamitans', arte: 'bugio', d: 'Macaco de pelo avermelhado famoso pelo ronco forte, ouvido de longe na mata. É muito sensível à febre amarela.', tags: ['mamífero', 'ameaçado'] },
      { t: 'Quati', sci: 'Nasua nasua', arte: 'quati', d: 'Focinho comprido e cauda listrada. Anda em grupos e come frutas, insetos e pequenos animais.', tags: ['mamífero'] },
      { t: 'Jaguatirica', sci: 'Leopardus pardalis', arte: 'jaguatirica', d: 'Felino de pintas escuras, caçador noturno. Precisa de mata contínua para sobreviver.', tags: ['mamífero', 'felino'] },
      { t: 'Sapinhos-pingo-de-ouro', sci: 'Brachycephalus', arte: 'sapo', d: 'Sapinhos alaranjados com cerca de 1 cm que vivem no chão úmido da mata da Serra do Mar.', tags: ['anfíbio'] }
    ]],
    ['destaque', 'Nunca dê comida a animais silvestres, como os quatis: isso faz mal a eles e os torna agressivos. E pássaro bonito é pássaro livre — capturar aves é crime.']
  ],
  chaves: ['Saíra-sete-cores', 'Tucano-de-bico-verde', 'Araponga', 'Bugio-ruivo', 'Quati', 'Jaguatirica', 'ferreiro', 'febre amarela', 'Mata Atlântica'],
  perguntas: [
    ['Que ave tem canto metálico e é chamada de "ferreiro"?', 'Araponga', ['Saíra-sete-cores', 'Tucano-de-bico-verde', 'Gaivotão']],
    ['Qual macaco da Serra do Mar é famoso pelo ronco forte?', 'Bugio-ruivo', ['Mico-leão-dourado', 'Macaco-aranha', 'Sagui-de-tufo-preto']],
    ['Qual destes animais é um felino?', 'Jaguatirica', ['Quati', 'Bugio-ruivo', 'Araponga']],
    ['A saíra-sete-cores é endêmica de qual bioma?', 'Mata Atlântica', ['Amazônia', 'Cerrado', 'Pantanal']]
  ],
  vf: [['A araponga macho é toda branca.', true], ['Dar comida aos quatis faz bem a eles.', false, 'Faz mal e os torna agressivos.'], ['O bugio-ruivo é muito sensível à febre amarela.', true]],
  quem: [['Saíra-sete-cores', ['Sou uma ave pequena e muito colorida.', 'Tenho a barriga azul-turquesa.', 'Meu nome fala de sete cores.'], 'saira'], ['Araponga', ['Sou uma ave branca da Mata Atlântica.', 'Meu canto parece martelo na bigorna.', 'Também me chamam de ferreiro.'], 'araponga'], ['Bugio-ruivo', ['Tenho pelo avermelhado.', 'Meu ronco é ouvido de longe.', 'A febre amarela é um perigo para mim.'], 'bugio']],
  fontes: [F_PESM, F_ICMBIO, 'WikiAves — fichas de espécies (saíra-sete-cores, tucano-de-bico-verde, araponga)', 'iNaturalist — registros de Ubatuba (ponto de partida)']
});

paginaConteudo('n_bichos_mar', {
  cat: 'natureza', tit: 'Bichos do mar', sub: 'Tartarugas, golfinhos, baleias e peixes', arte: 'tartaruga',
  intro: 'O mar de Ubatuba é raso, quente e cheio de comida. Por isso recebe tartarugas, golfinhos, aves marinhas e até baleias.',
  blocos: [
    ['cards', [
      { t: 'Tartaruga-verde', sci: 'Chelonia mydas', arte: 'tartaruga', d: 'A tartaruga mais vista em Ubatuba. Os jovens vêm comer algas nos costões e crescer — por isso o TAMAR tem base aqui.', tags: ['réptil', 'TAMAR'], link: 'h_hoje' },
      { t: 'Boto-cinza', sci: 'Sotalia guianensis', arte: 'boto', d: 'Golfinho pequeno e cinzento que vive perto da costa, em baías e estuários.', tags: ['mamífero'] },
      { t: 'Baleias', sci: 'Megaptera novaeangliae e outras', arte: 'baleia', d: 'A baleia-jubarte passa pelo litoral paulista em suas viagens. A baleia-de-bryde também aparece com frequência na costa de São Paulo.', tags: ['mamífero', 'migração'] },
      { t: 'Gaivotão', sci: 'Larus dominicanus', arte: 'gaivota', d: 'A gaivota grande de costas escuras que acompanha os barcos de pesca.', tags: ['ave'] },
      { t: 'Fragata', sci: 'Fregata magnificens', arte: 'fragata', d: 'Ave de asas enormes e cauda em tesoura, por isso chamada de tesourão. Plana sem bater as asas.', tags: ['ave'] },
      { t: 'Tainha', sci: 'Mugil liza', arte: 'peixe', d: 'No outono e inverno, cardumes de tainha sobem a costa vindos do sul. É tempo de pesca de arrasto de praia.', tags: ['peixe', 'pesca'] },
      { t: 'Camarão-sete-barbas', sci: 'Xiphopenaeus kroyeri', arte: 'camarao', d: 'Um dos principais alvos da pesca em Ubatuba. Tem época de defeso, quando a pesca é proibida para ele se reproduzir.', tags: ['crustáceo', 'pesca'] },
      { t: 'Cavalo-marinho', sci: 'Hippocampus reidi', arte: 'cavalo', d: 'Peixe que nada em pé. Quem carrega os filhotes é o macho. Está ameaçado.', tags: ['peixe', 'ameaçado'] },
      { t: 'Guaiamum', sci: 'Cardisoma guanhumi', arte: 'caranguejo', d: 'Caranguejo azulado do mangue e da restinga. Está ameaçado de extinção.', tags: ['crustáceo', 'ameaçado'] }
    ]],
    ['termos', [['Defeso', 'Período em que a pesca de uma espécie é proibida para ela se reproduzir.'], ['Estuário', 'Lugar onde o rio encontra o mar.'], ['Área de alimentação', 'Lugar onde os animais vêm comer e crescer, mas não se reproduzem.']]]
  ],
  chaves: ['Tartaruga-verde', 'Boto-cinza', 'baleia-jubarte', 'Gaivotão', 'Fragata', 'Tainha', 'Camarão-sete-barbas', 'Cavalo-marinho', 'Guaiamum', 'defeso', 'algas'],
  perguntas: [
    ['Qual é a tartaruga mais vista em Ubatuba?', 'Tartaruga-verde', ['Tartaruga-de-couro', 'Tartaruga-oliva', 'Cágado-de-barbicha']],
    ['O que é o defeso?', 'Época em que a pesca de uma espécie é proibida', ['Uma festa de pescadores', 'Um tipo de rede', 'A temporada de surfe']],
    ['No cavalo-marinho, quem carrega os filhotes?', 'O macho', ['A fêmea', 'Os dois juntos', 'Nenhum: os ovos ficam na areia']],
    ['Que ave tem cauda em forma de tesoura?', 'Fragata', ['Gaivotão', 'Atobá', 'Biguá']],
    ['Qual peixe sobe a costa em cardumes no outono e inverno?', 'Tainha', ['Tucunaré', 'Pirarucu', 'Dourado']]
  ],
  vf: [['As tartarugas-verdes jovens comem algas nos costões de Ubatuba.', true], ['O boto-cinza vive em alto-mar, longe da costa.', false, 'Ele vive perto da costa, em baías e estuários.'], ['O guaiamum está ameaçado de extinção.', true]],
  quem: [['Tartaruga-verde', ['Sou um réptil do mar.', 'Venho a Ubatuba comer algas e crescer.', 'O TAMAR cuida de mim.'], 'tartaruga'], ['Cavalo-marinho', ['Sou um peixe que nada em pé.', 'Na minha espécie, o macho carrega os filhotes.', 'Estou ameaçado.'], 'cavalo'], ['Tainha', ['Sou um peixe que chega em cardumes no inverno.', 'Os pescadores me esperam na praia com redes.', 'Venho do sul.'], 'peixe']],
  fontes: ['Projeto TAMAR — base de Ubatuba', F_ICMBIO, 'Instituto Argonauta para a Conservação Costeira e Marinha (Ubatuba)', 'Instituto de Pesca de SP — estatística pesqueira e defeso do camarão']
});

paginaConteudo('n_plantas', {
  cat: 'natureza', tit: 'Plantas de Ubatuba', sub: 'Da palmeira juçara ao mangue', arte: 'jucara',
  intro: 'A flora da Mata Atlântica é uma das mais ricas do mundo. Conheça plantas típicas da serra, da restinga e do mangue de Ubatuba.',
  blocos: [
    ['cards', [
      { t: 'Palmito-juçara', sci: 'Euterpe edulis', arte: 'jucara', d: 'Palmeira de tronco único: para tirar o palmito, a planta morre. Por isso foi muito cortada ilegalmente e está ameaçada. Seus frutos roxos alimentam aves e viram uma polpa parecida com o açaí.', tags: ['palmeira', 'ameaçada'] },
      { t: 'Guapuruvu', sci: 'Schizolobium parahyba', arte: 'guapuruvu', d: 'Árvore que cresce muito rápido e se cobre de flores amarelas. Sua madeira leve foi usada tradicionalmente para fazer canoas.', tags: ['árvore'] },
      { t: 'Quaresmeira', sci: 'Pleroma granulosum', arte: 'quaresmeira', d: 'Pinta a serra de roxo. O nome vem da Quaresma, época em que costuma florir.', tags: ['árvore', 'flores'] },
      { t: 'Manacá-da-serra', sci: 'Pleroma mutabile', arte: 'manaca', d: 'As flores mudam de cor: nascem brancas, ficam rosa e depois roxas. Parece que a árvore tem três cores ao mesmo tempo.', tags: ['árvore', 'flores'] },
      { t: 'Bromélias', arte: 'bromelia', d: 'Guardam água entre as folhas, formando pequenas piscinas onde vivem sapos, insetos e larvas.', tags: ['epífita'] },
      { t: 'Orquídeas', arte: 'orquidea', d: 'Muitas vivem sobre os galhos das árvores. A Mata Atlântica tem centenas de espécies.', tags: ['epífita', 'flores'] },
      { t: 'Embaúba', sci: 'Cecropia', arte: 'embauba', d: 'Árvore pioneira, uma das primeiras a crescer em clareiras. Suas folhas e frutos alimentam muitos animais.', tags: ['pioneira'] },
      { t: 'Mangue-vermelho', sci: 'Rhizophora mangle', arte: 'mangue', d: 'Árvore do manguezal com raízes em arco, como pernas, que seguram a planta na lama.', tags: ['manguezal'] },
      { t: 'Mandioca', sci: 'Manihot esculenta', arte: 'mandioca', d: 'Planta cultivada pelos indígenas e pelos caiçaras. Da raiz se faz a farinha, base da comida tradicional.', tags: ['roça'], link: 'c_culinaria' }
    ]],
    ['termos', [['Epífita', 'Planta que vive apoiada em outra, sem tirar dela o alimento.'], ['Pioneira', 'Planta que cresce primeiro em áreas abertas e prepara o terreno para outras.']]]
  ],
  chaves: ['Palmito-juçara', 'Guapuruvu', 'Quaresmeira', 'Manacá-da-serra', 'Bromélias', 'Orquídeas', 'Embaúba', 'Mangue-vermelho', 'Mandioca', 'canoas', 'açaí'],
  perguntas: [
    ['Por que a palmeira juçara está ameaçada?', 'Porque a planta morre quando se tira o palmito', ['Porque só cresce no deserto', 'Porque as aves comem as folhas', 'Porque floresce só a cada 100 anos']],
    ['Qual árvore tem madeira leve usada tradicionalmente em canoas?', 'Guapuruvu', ['Quaresmeira', 'Mangue-vermelho', 'Embaúba']],
    ['Qual árvore tem flores que mudam de branco para rosa e roxo?', 'Manacá-da-serra', ['Guapuruvu', 'Ipê-amarelo', 'Figueira']],
    ['O que as bromélias guardam entre as folhas?', 'Água', ['Areia', 'Sal', 'Mel']]
  ],
  vf: [['A quaresmeira tem esse nome porque costuma florir na Quaresma.', true], ['O mangue-vermelho cresce no alto da serra.', false, 'Ele vive no manguezal, na foz dos rios.']],
  quem: [['Palmito-juçara', ['Sou uma palmeira de tronco único.', 'Meus frutos roxos lembram o açaí.', 'Quando tiram meu palmito, eu morro.'], 'jucara'], ['Guapuruvu', ['Cresço muito rápido.', 'Fico coberto de flores amarelas.', 'Minha madeira leve já virou canoa.'], 'guapuruvu']],
  fontes: [F_PESM, 'Flora e Funga do Brasil (Jardim Botânico do Rio de Janeiro) — fichas de espécies', 'Ministério do Meio Ambiente — Lista oficial da flora ameaçada (Euterpe edulis)']
});

/* ---------------- GEOGRAFIA ---------------- */
var PRAIAS_NS = [
  ['Camburi', 'Na divisa com Paraty (RJ). Comunidade quilombola.'],
  ['Picinguaba', 'Vila de pescadores dentro do Núcleo Picinguaba.'],
  ['Ubatumirim', 'Praia longa, de comunidade caiçara.'],
  ['Puruba', 'Onde o rio Puruba encontra o mar.'],
  ['Itamambuca', 'Famosa pelo surfe e pelos campeonatos.'],
  ['Vermelha do Norte', 'Ondas fortes, procurada por surfistas.'],
  ['Perequê-Açu', 'Perto do Centro, com rio e manguezal.'],
  ['Cruzeiro (Iperoig)', 'A praia do Centro histórico.'],
  ['Itaguá', 'Orla com o TAMAR e o Aquário.'],
  ['Grande', 'Uma das praias mais movimentadas do sul.'],
  ['Toninhas', 'Mar calmo, ao sul da Praia Grande.'],
  ['Enseada', 'Baía abrigada, de mar tranquilo.'],
  ['Lázaro', 'Praia de águas calmas, perto do Saco da Ribeira.'],
  ['Maranduba', 'Grande praia do sul do município.'],
  ['Caçandoca', 'Território quilombola.'],
  ['Tabatinga', 'Na divisa com Caraguatatuba.']
];
paginaConteudo('g_praias', {
  cat: 'geografia', tit: 'As praias', sub: '102 praias de norte a sul', arte: 'praia',
  intro: 'Ubatuba divulga ter 102 praias, espalhadas por cerca de 100 km de costa recortada, entre Paraty (RJ) e Caraguatatuba.',
  blocos: [
    ['p', 'A costa de Ubatuba é cheia de **enseadas**, pontas e costões. Por isso há tantas praias: algumas enormes, outras escondidas, que só se alcançam por trilha ou de barco.'],
    ['p', 'A Prefeitura e o Projeto TAMAR citam **102 praias**. Reportagens falam em 80 a 106 km de litoral, conforme o jeito de medir.'],
    ['sec', 'Principais praias, de norte a sul'],
    ['tabela', { cab: ['Praia', 'Destaque'], lin: PRAIAS_NS }],
    ['destaque', 'Esta lista é simplificada: entre essas praias existem dezenas de outras. Use-a como guia para a Torre "Praias de norte a sul".'],
    ['termos', [['Enseada', 'Pequena baía, parte do mar que entra na terra.'], ['Costão', 'Paredão de rochas na beira do mar.']]]
  ],
  chaves: ['102 praias', 'Camburi', 'Picinguaba', 'Itamambuca', 'Itaguá', 'Maranduba', 'Tabatinga', 'Paraty', 'Caraguatatuba', 'enseadas'],
  perguntas: [
    ['Quantas praias Ubatuba divulga ter?', '102', ['52', '365', '20']],
    ['Qual praia fica na divisa com Paraty (RJ)?', 'Camburi', ['Tabatinga', 'Itaguá', 'Enseada']],
    ['Qual praia fica na divisa com Caraguatatuba?', 'Tabatinga', ['Camburi', 'Picinguaba', 'Puruba']],
    ['Em qual orla ficam o TAMAR e o Aquário?', 'Itaguá', ['Maranduba', 'Camburi', 'Lázaro']]
  ],
  vf: [['Algumas praias de Ubatuba só são alcançadas por trilha ou barco.', true], ['Ubatuba faz divisa com Santos.', false, 'Faz divisa com Paraty (RJ) ao norte e Caraguatatuba ao sul.']],
  fontes: ['Prefeitura Municipal de Ubatuba — praias', 'Projeto TAMAR — dados de Ubatuba citados pela imprensa', 'Correio Braziliense / O Antagonista / Diário do Litoral — reportagens sobre as 102 praias (2025–2026)']
});

paginaConteudo('g_ilhas_clima', {
  cat: 'geografia', tit: 'Ilhas, trópico e chuva', sub: 'Ilhas, o Trópico de Capricórnio e a fama de "Ubachuva"', arte: 'chuva',
  intro: 'Ubatuba tem cerca de 20 ilhas, fica bem em cima do Trópico de Capricórnio e é uma das cidades mais chuvosas do litoral paulista.',
  blocos: [
    ['sec', 'Ilhas'],
    ['cards', [
      { t: 'Ilha Anchieta', arte: 'presidio', d: 'A maior ilha do município. Foi presídio e hoje é parque estadual.', link: 'h_ilha_anchieta', tags: ['parque'] },
      { t: 'Ilha do Mar Virado', arte: 'ilha', d: 'No sul, em frente à região da Lagoinha e Maranduba. Ponto de mergulho e pesca.', tags: ['sul'] },
      { t: 'Ilha das Couves', arte: 'ilha', d: 'No norte, perto de Picinguaba e Almada. Água clara e visitação controlada.', tags: ['norte'] },
      { t: 'Ilha do Prumirim', arte: 'ilha', d: 'Em frente à praia do Prumirim, no norte.', tags: ['norte'] }
    ]],
    ['sec', 'O Trópico de Capricórnio'],
    ['p', 'A linha imaginária do **Trópico de Capricórnio**, a cerca de **23° 26′ de latitude sul**, passa por Ubatuba. No dia do solstício de verão, perto de 21 de dezembro, o Sol do meio-dia fica exatamente a pino sobre essa linha.'],
    ['sec', '"Ubachuva"'],
    ['p', 'O apelido **"Ubachuva"** é brincadeira com a quantidade de chuva. O ar quente e úmido do oceano bate na **Serra do Mar**, sobe, esfria e forma nuvens — é a chamada **chuva orográfica**. Chove bem mais no verão.'],
    ['barras', { t: 'Quando chove mais (tendência típica do litoral norte)', itens: [['Verão', 100, 'muita'], ['Outono', 60, 'média'], ['Inverno', 30, 'menos'], ['Primavera', 55, 'média']], nota: 'Valores ilustrativos de tendência, não medições.' }],
    ['termos', [['Trópico de Capricórnio', 'Linha imaginária mais ao sul onde o Sol pode ficar a pino.'], ['Chuva orográfica', 'Chuva formada quando o ar úmido sobe uma montanha e esfria.']]]
  ],
  chaves: ['Ilha Anchieta', 'Ilha do Mar Virado', 'Ilha das Couves', 'Trópico de Capricórnio', 'Ubachuva', 'chuva orográfica', 'Serra do Mar', 'solstício de verão'],
  perguntas: [
    ['Qual linha imaginária passa por Ubatuba?', 'Trópico de Capricórnio', ['Linha do Equador', 'Trópico de Câncer', 'Meridiano de Greenwich']],
    ['Qual é a maior ilha de Ubatuba?', 'Ilha Anchieta', ['Ilha das Couves', 'Ilha do Mar Virado', 'Ilhabela']],
    ['Por que chove tanto em Ubatuba?', 'O ar úmido do mar sobe a serra, esfria e vira chuva', ['Porque fica na Amazônia', 'Por causa dos rios', 'Por causa do Trópico de Câncer']],
    ['Mais ou menos quantas ilhas tem Ubatuba?', 'Cerca de 20', ['Cerca de 100', 'Apenas 2', 'Cerca de 500']]
  ],
  vf: [['Em Ubatuba chove mais no verão.', true], ['A Ilha das Couves fica no sul de Ubatuba.', false, 'Fica no norte, perto de Picinguaba.']],
  fontes: ['IBGE — coordenadas de Ubatuba', 'Prefeitura de Ubatuba — ilhas e turismo', 'CEPAGRI/Unicamp e INMET — clima do litoral norte paulista', F_PESM]
});
