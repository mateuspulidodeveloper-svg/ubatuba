'use strict';
/* ===== Conteúdo: NATUREZA e GEOGRAFIA ===== */
var F_PESM = ['Fundação Florestal — Parque Estadual da Serra do Mar', 'https://semil.sp.gov.br/'];
var F_ICMBIO = ['ICMBio — Livro Vermelho da Fauna Brasileira Ameaçada de Extinção', 'https://www.gov.br/icmbio/pt-br'];
var F_APAMLN = ['APA Marinha do Litoral Norte — estudos do plano de manejo (SIGAM/SP)', 'https://sigam.ambiente.sp.gov.br/sigam3/Repositorio/511/Documentos/APAM_LN/APAMLN%20Sintese%20da%20caracterizacao%20Plano%20de%20Manejo.pdf'];

paginaConteudo('n_mata', {
  cat: 'natureza', tit: 'Mata Atlântica e Serra do Mar', sub: 'A floresta que desce até o mar', arte: 'serra',
  intro: 'Em Ubatuba, a Serra do Mar chega quase na areia. A floresta que cobre as montanhas é a Mata Atlântica, uma das mais ricas e ameaçadas do planeta.',
  simples: ['A floresta de Ubatuba é a **Mata Atlântica**.', 'Ela cobre a **Serra do Mar**, que chega quase até a praia.', 'Quase toda a cidade fica dentro de um **parque estadual**.', 'Da serra ao mar há vários ambientes: floresta, restinga, mangue e costão.'],
  blocos: [
    ['p', 'A **Mata Atlântica** já cobriu boa parte do litoral brasileiro. Hoje restam poucos pedaços dela — e um dos maiores e mais bem conservados está justamente na **Serra do Mar**, entre São Paulo e Rio de Janeiro.'],
    ['p', 'A maior parte do território de Ubatuba está dentro do **Parque Estadual da Serra do Mar**. Na cidade fica o **Núcleo Picinguaba**, o único trecho do parque que vai do alto da serra até o mar.'],
    ['sec', 'Os ambientes, da serra ao mar'],
    ['grafico', { tipo: 'serraMar' }],
    ['cards', [
      { t: 'Floresta da encosta', arte: 'mata', d: 'Árvores altas, cipós, bromélias e orquídeas. Muita chuva e neblina o ano todo.', tags: ['serra'] },
      { t: 'Restinga', arte: 'praia', d: 'Vegetação que cresce na areia, atrás das praias: arbustos, pitangueiras, araçás, bromélias de chão. Os caiçaras chamam a vegetação baixa da praia de **jundu**.', tags: ['planície'] },
      { t: 'Manguezal', arte: 'mangue', d: 'Floresta na água salobra, onde rio encontra o mar. Berçário de peixes, camarões e caranguejos.', tags: ['foz dos rios'], link: 'n_plantas' },
      { t: 'Costão rochoso', arte: 'ilha', d: 'As pedras entre uma praia e outra, cobertas de mexilhões, cracas e algas.', tags: ['mar'] }
    ]],
    ['destaque', 'A serra funciona como um muro: o ar úmido do mar sobe, esfria e vira chuva. É por isso que Ubatuba é tão verde — e tão chuvosa.'],
    ['termos', [['Bioma', 'Grande conjunto de ambientes com clima, plantas e animais parecidos.'], ['Endêmico', 'Que só existe naquele lugar.'], ['Restinga', 'Vegetação sobre areia, perto do mar.'], ['Jundu', 'Nome caiçara para a vegetação baixa de restinga atrás da praia.']]]
  ],
  chaves: { ambiente: ['Mata Atlântica', 'restinga', 'manguezal', 'costão rochoso', 'jundu'], lugar: ['Serra do Mar'], instituicao: ['Parque Estadual da Serra do Mar', 'Núcleo Picinguaba'] },
  perguntas: [
    ['Qual núcleo do Parque Estadual da Serra do Mar fica em Ubatuba e vai da serra até o mar?', 'Núcleo Picinguaba', ['Núcleo Cunha', 'Núcleo Caraguatatuba', 'Núcleo Santa Virgínia']],
    ['Que ambiente é chamado de "berçário" de peixes e caranguejos?', 'Manguezal', ['Costão rochoso', 'Floresta da encosta', 'Campo de altitude']],
    ['Como se chama a vegetação que cresce sobre a areia, atrás das praias?', 'Restinga', ['Cerrado', 'Caatinga', 'Pampa']],
    ['Como os caiçaras chamam a vegetação baixa da praia?', 'Jundu', ['Capoeira', 'Sertão', 'Várzea']],
    ['O que significa "endêmico"?', 'Que só existe naquele lugar', ['Que está extinto', 'Que veio de outro país', 'Que vive no mar']],
    ['O que cobre os costões rochosos?', 'Mexilhões, cracas e algas', ['Areia e coqueiros', 'Neve', 'Capim seco']],
    ['Por que a Serra do Mar ajuda a formar chuva?', 'O ar úmido sobe, esfria e vira chuva', ['Porque tem vulcões', 'Porque fica longe do mar', 'Porque é deserta']]
  ],
  vf: [['A Serra do Mar ajuda a formar as chuvas de Ubatuba.', true], ['A Mata Atlântica continua cobrindo quase todo o litoral brasileiro.', false, 'Restam poucos pedaços; a Serra do Mar guarda um dos maiores.']],
  fontes: [F_PESM, ['Fundação SOS Mata Atlântica — Atlas dos remanescentes florestais', 'https://www.sosma.org.br/'], F_ALESP]
});

paginaConteudo('n_bichos_mata', {
  cat: 'natureza', tit: 'Bichos da mata', sub: 'Aves, macacos e outros moradores da Serra do Mar', arte: 'saira',
  intro: 'A Mata Atlântica de Ubatuba é cheia de cores e sons. Veja alguns animais típicos da região — muitos só existem neste bioma.',
  simples: ['A **saíra-sete-cores** é uma ave pequena e muito colorida.', 'A **araponga** tem um canto que parece martelo.', 'O **bugio-ruivo** é um macaco que ronca alto.', 'Não alimente bichos silvestres e não prenda pássaros.'],
  blocos: [
    ['cards', [
      { t: 'Saíra-sete-cores', sci: 'Tangara seledon', arte: 'saira', onde: 'Bordas de mata e árvores com frutinhas, como no Núcleo Picinguaba.', d: 'Pequena ave de muitas cores: cabeça verde, nuca laranja, barriga azul-turquesa. Vive em bandos e come frutinhas. É endêmica da Mata Atlântica.', tags: ['ave', 'endêmica'] },
      { t: 'Tucano-de-bico-verde', sci: 'Ramphastos dicolorus', arte: 'tucano', d: 'Tucano da Mata Atlântica, de peito amarelo e vermelho e bico verde-claro. Come frutas, como as da palmeira juçara, e espalha sementes.', tags: ['ave'] },
      { t: 'Araponga', sci: 'Procnias nudicollis', arte: 'araponga', d: 'O macho é todo branco e tem um canto metálico, como martelo batendo em bigorna — por isso também é chamada de "ferreiro". Ameaçada pela captura ilegal.', tags: ['ave', 'ameaçada'] },
      { t: 'Bugio-ruivo', sci: 'Alouatta guariba clamitans', arte: 'bugio', d: 'Macaco de pelo avermelhado famoso pelo ronco forte, ouvido de longe na mata. É muito sensível à febre amarela.', tags: ['mamífero', 'ameaçado'] },
      { t: 'Quati', sci: 'Nasua nasua', arte: 'quati', d: 'Focinho comprido e cauda listrada. Anda em grupos e come frutas, insetos e pequenos animais.', tags: ['mamífero'] },
      { t: 'Jaguatirica', sci: 'Leopardus pardalis', arte: 'jaguatirica', d: 'Felino de pintas escuras, caçador noturno. Precisa de mata contínua para sobreviver.', tags: ['mamífero', 'felino'] },
      { t: 'Preguiça-comum', sci: 'Bradypus variegatus', arte: 'preguica', onde: 'Copas de embaúbas nas bordas da mata; olhe para o alto em trilhas.', d: 'Vive no alto das árvores e come folhas, como as da embaúba. Desce ao chão mais ou menos uma vez por semana.', tags: ['mamífero'] },
      { t: 'Jararaca', sci: 'Bothrops jararaca', arte: 'jararaca', onde: 'Chão da mata e trilhas: use calçado fechado e olhe onde pisa.', d: 'Cobra peçonhenta comum na Mata Atlântica. Em caso de picada, procure atendimento: existe soro antiveneno.', tags: ['réptil', 'peçonhenta'] },
      { t: 'Sapinhos-pingo-de-ouro', sci: 'Brachycephalus', arte: 'sapo', d: 'Sapinhos alaranjados com cerca de 1 cm que vivem no chão úmido da mata da Serra do Mar.', tags: ['anfíbio'] }
    ]],
    ['destaque', 'Nunca dê comida a animais silvestres, como os quatis: isso faz mal a eles e os torna agressivos. E pássaro bonito é pássaro livre — capturar aves é crime pela Lei de Crimes Ambientais (Lei nº 9.605/1998).'],
    ['termos', [['Peçonhento', 'Animal que tem veneno e um jeito de injetá-lo, como as presas da cobra.']]]
  ],
  chaves: { bicho: ['Saíra-sete-cores', 'Tucano-de-bico-verde', 'Araponga', 'Bugio-ruivo', 'Quati', 'Jaguatirica', 'Preguiça-comum', 'Jararaca'], coisa: ['ferreiro', 'febre amarela', 'embaúba'] },
  perguntas: [
    ['Que ave tem canto metálico e é chamada de "ferreiro"?', 'Araponga', ['Saíra-sete-cores', 'Tucano-de-bico-verde', 'Gaivotão']],
    ['Qual macaco da Serra do Mar é famoso pelo ronco forte?', 'Bugio-ruivo', ['Mico-leão-dourado', 'Macaco-aranha', 'Sagui-de-tufo-preto']],
    ['Qual destes animais é um felino?', 'Jaguatirica', ['Quati', 'Bugio-ruivo', 'Araponga']],
    ['A saíra-sete-cores é endêmica de qual bioma?', 'Mata Atlântica', ['Amazônia', 'Cerrado', 'Pantanal']],
    ['Qual destas cobras da Mata Atlântica é peçonhenta?', 'Jararaca', ['Jiboia', 'Caninana', 'Cobra-cipó']],
    ['De que árvore a preguiça gosta de comer folhas?', 'Embaúba', ['Guapuruvu', 'Mangue-vermelho', 'Coqueiro']],
    ['Qual lei torna crime capturar aves silvestres?', 'Lei de Crimes Ambientais (9.605/1998)', ['Lei Áurea', 'Lei Orgânica', 'Lei nº 163/1948']],
    ['Qual doença é um grande perigo para o bugio-ruivo?', 'Febre amarela', ['Gripe aviária', 'Raiva', 'Malária']],
    ['O que o tucano-de-bico-verde ajuda a fazer ao comer frutas?', 'Espalhar sementes', ['Polinizar o mar', 'Construir ninhos de barro', 'Caçar cobras']]
  ],
  vf: [['A araponga macho é toda branca.', true], ['Dar comida aos quatis faz bem a eles.', false, 'Faz mal e os torna agressivos.'], ['O bugio-ruivo é muito sensível à febre amarela.', true], ['A preguiça desce ao chão todos os dias.', false, 'Desce mais ou menos uma vez por semana.']],
  quem: [['Saíra-sete-cores', ['Sou uma ave pequena e muito colorida.', 'Tenho a barriga azul-turquesa.', 'Meu nome fala de sete cores.'], 'saira'], ['Araponga', ['Sou uma ave branca da Mata Atlântica.', 'Meu canto parece martelo na bigorna.', 'Também me chamam de ferreiro.'], 'araponga'], ['Bugio-ruivo', ['Tenho pelo avermelhado.', 'Meu ronco é ouvido de longe.', 'A febre amarela é um perigo para mim.'], 'bugio'], ['Preguiça-comum', ['Vivo no alto das árvores.', 'Como folhas de embaúba.', 'Desço ao chão uma vez por semana.'], 'embauba']],
  fontes: [F_PESM, F_ICMBIO, ['WikiAves — fichas de espécies', 'https://www.wikiaves.com.br/'], ['Lei nº 9.605/1998 — Crimes Ambientais', 'https://www.planalto.gov.br/ccivil_03/leis/l9605.htm'], ['iNaturalist — registros de Ubatuba', 'https://www.inaturalist.org/places/25370']]
});

paginaConteudo('n_bichos_mar', {
  cat: 'natureza', tit: 'Bichos do mar', sub: 'Tartarugas, golfinhos, baleias e peixes', arte: 'tartaruga',
  intro: 'O mar de Ubatuba é raso, quente e cheio de comida. Por isso recebe tartarugas, golfinhos, aves marinhas e até baleias.',
  simples: ['A **tartaruga-verde** vem a Ubatuba para comer algas.', 'O **boto-cinza** é um golfinho que vive perto da costa.', 'A **tainha** chega em cardumes no inverno.', 'O **mero**, um peixe gigante, é protegido por lei.'],
  blocos: [
    ['cards', [
      { t: 'Tartaruga-verde', sci: 'Chelonia mydas', arte: 'tartaruga', onde: 'Costões rochosos e o centro de visitantes do TAMAR, no Itaguá.', d: 'A tartaruga mais vista em Ubatuba. Os jovens vêm comer algas nos costões e crescer — por isso o TAMAR tem base aqui.', tags: ['réptil', 'TAMAR'], link: 'h_hoje' },
      { t: 'Boto-cinza', sci: 'Sotalia guianensis', arte: 'boto', d: 'Golfinho pequeno e cinzento que vive perto da costa. Estudos do litoral norte registram a espécie de Ilhabela até Ubatuba.', tags: ['mamífero'] },
      { t: 'Baleia-jubarte', sci: 'Megaptera novaeangliae', arte: 'baleia', d: 'Passa pelo litoral paulista em suas viagens de migração, no inverno e na primavera.', tags: ['mamífero', 'migração'], link: 'n_aves_migracao' },
      { t: 'Baleia-de-bryde', sci: 'Balaenoptera brydei', arte: 'bryde', d: 'Aparece com frequência na costa de São Paulo. Tem três cristas na cabeça.', tags: ['mamífero'] },
      { t: 'Gaivotão', sci: 'Larus dominicanus', arte: 'gaivota', d: 'A gaivota grande de costas escuras que acompanha os barcos de pesca.', tags: ['ave'] },
      { t: 'Fragata', sci: 'Fregata magnificens', arte: 'fragata', d: 'Ave de asas enormes e cauda em tesoura, por isso chamada de tesourão. Plana sem bater as asas.', tags: ['ave'] },
      { t: 'Atobá-pardo', sci: 'Sula leucogaster', arte: 'atoba', onde: 'Mergulhando perto de costões e ilhas.', d: 'Ave marinha que mergulha de cabeça no mar para pegar peixes.', tags: ['ave'] },
      { t: 'Tainha', sci: 'Mugil liza', arte: 'peixe', d: 'No outono e inverno, cardumes de tainha sobem a costa vindos do sul. É a estrela da Festa de São Pedro.', tags: ['peixe', 'pesca'], link: 'c_festas' },
      { t: 'Mero', sci: 'Epinephelus itajara', arte: 'mero', onde: 'Em mergulhos em parcéis e naufrágios; nunca pesque.', d: 'Um dos maiores peixes da costa brasileira: pode passar de 2 metros. Sua pesca é proibida no Brasil para evitar a extinção.', tags: ['peixe', 'ameaçado'] },
      { t: 'Camarão-sete-barbas', sci: 'Xiphopenaeus kroyeri', arte: 'camarao', d: 'Um dos principais alvos da pesca em Ubatuba. Tem época de defeso, quando a pesca é proibida para ele se reproduzir.', tags: ['crustáceo', 'pesca'] },
      { t: 'Cavalo-marinho', sci: 'Hippocampus reidi', arte: 'cavalo', onde: 'No Aquário de Ubatuba; na natureza, em águas calmas e estuários.', d: 'Peixe que nada em pé. Quem carrega os filhotes é o macho. Está ameaçado.', tags: ['peixe', 'ameaçado'] },
      { t: 'Guaiamum', sci: 'Cardisoma guanhumi', arte: 'caranguejo', d: 'Caranguejo azulado do mangue e da restinga. Está ameaçado de extinção.', tags: ['crustáceo', 'ameaçado'] }
    ]],
    ['termos', [['Defeso', 'Período em que a pesca de uma espécie é proibida para ela se reproduzir.'], ['Estuário', 'Lugar onde o rio encontra o mar.'], ['Área de alimentação', 'Lugar onde os animais vêm comer e crescer, mas não se reproduzem.']]]
  ],
  chaves: { bicho: ['Tartaruga-verde', 'Boto-cinza', 'baleia-jubarte', 'Gaivotão', 'Fragata', 'Atobá-pardo', 'Tainha', 'Mero', 'Camarão-sete-barbas', 'Cavalo-marinho', 'Guaiamum'], coisa: ['defeso', 'algas'] },
  perguntas: [
    ['Qual é a tartaruga mais vista em Ubatuba?', 'Tartaruga-verde', ['Tartaruga-de-couro', 'Tartaruga-oliva', 'Cágado-de-barbicha']],
    ['O que é o defeso?', 'Época em que a pesca de uma espécie é proibida', ['Uma festa de pescadores', 'Um tipo de rede', 'A temporada de surfe']],
    ['No cavalo-marinho, quem carrega os filhotes?', 'O macho', ['A fêmea', 'Os dois juntos', 'Nenhum: os ovos ficam na areia']],
    ['Que ave tem cauda em forma de tesoura?', 'Fragata', ['Gaivotão', 'Atobá-pardo', 'Biguá']],
    ['Qual peixe sobe a costa em cardumes no outono e inverno?', 'Tainha', ['Tucunaré', 'Pirarucu', 'Dourado']],
    ['Qual peixe gigante tem a pesca proibida no Brasil?', 'Mero', ['Tainha', 'Sardinha', 'Robalo']],
    ['Como o atobá-pardo pega peixes?', 'Mergulhando de cabeça no mar', ['Com as patas, andando na areia', 'Roubando de barcos', 'Esperando no mangue']],
    ['O que a tartaruga-verde jovem come nos costões?', 'Algas', ['Mexilhões', 'Peixes grandes', 'Areia']],
    ['Qual camarão é um dos principais alvos da pesca em Ubatuba?', 'Camarão-sete-barbas', ['Lagosta', 'Camarão-de-água-doce', 'Krill']]
  ],
  vf: [['As tartarugas-verdes jovens comem algas nos costões de Ubatuba.', true], ['O boto-cinza vive em alto-mar, longe da costa.', false, 'Ele vive perto da costa.'], ['O guaiamum está ameaçado de extinção.', true], ['O mero é um peixe pequeno, do tamanho de uma sardinha.', false, 'Pode passar de 2 metros.']],
  quem: [['Tartaruga-verde', ['Sou um réptil do mar.', 'Venho a Ubatuba comer algas e crescer.', 'O TAMAR cuida de mim.'], 'tartaruga'], ['Cavalo-marinho', ['Sou um peixe que nada em pé.', 'Na minha espécie, o macho carrega os filhotes.', 'Estou ameaçado.'], 'cavalo'], ['Tainha', ['Sou um peixe que chega em cardumes no inverno.', 'Sou a estrela da Festa de São Pedro.', 'Venho do sul.'], 'peixe'], ['Mero', ['Sou um dos maiores peixes da costa.', 'Posso passar de 2 metros.', 'Minha pesca é proibida.'], 'peixe']],
  fontes: [['Projeto TAMAR — base de Ubatuba', 'https://www.tamar.org.br/publicacoes_html/pdf/2000/2000_A_base_do_Projeto_Tamar.pdf'], ['APA Marinha do Litoral Norte — GT Cetáceos (2019)', 'https://sigam.ambiente.sp.gov.br/sigam3/Repositorio/511/Documentos/APAM_LN/GTCetaceos_out2019_Sugestoes_justificativas_para_o_zoneamento_e_programas_de_gestao_do_plano_de_manejo_APAMLN.pdf'], F_ICMBIO, ['Instituto de Pesca de SP — pesca e defeso', 'https://www.pesca.sp.gov.br/']]
});

paginaConteudo('n_plantas', {
  cat: 'natureza', tit: 'Plantas de Ubatuba', sub: 'Da palmeira juçara ao mangue', arte: 'jucara',
  intro: 'A flora da Mata Atlântica é uma das mais ricas do mundo. Conheça plantas típicas da serra, da restinga e do mangue de Ubatuba.',
  simples: ['A **juçara** é uma palmeira que morre quando tiram o palmito.', 'O **guapuruvu** cresce rápido e já virou canoa.', 'A **quaresmeira** pinta a serra de roxo.', 'As **bromélias** guardam água entre as folhas.'],
  blocos: [
    ['cards', [
      { t: 'Palmito-juçara', sci: 'Euterpe edulis', arte: 'jucara', d: 'Palmeira de tronco único: para tirar o palmito, a planta morre. Por isso foi muito cortada ilegalmente e está ameaçada. Seus frutos roxos alimentam aves e viram uma polpa parecida com o açaí.', tags: ['palmeira', 'ameaçada'] },
      { t: 'Guapuruvu', sci: 'Schizolobium parahyba', arte: 'guapuruvu', d: 'Árvore que cresce muito rápido e se cobre de flores amarelas. Seu tronco largo e leve foi muito usado para fazer canoas de um pau só; hoje é difícil achar árvores grandes.', tags: ['árvore', 'canoa'] },
      { t: 'Quaresmeira', sci: 'Pleroma granulosum', arte: 'quaresmeira', d: 'Pinta a serra de roxo. O nome vem da Quaresma, época em que costuma florir.', tags: ['árvore', 'flores'] },
      { t: 'Manacá-da-serra', sci: 'Pleroma mutabile', arte: 'manaca', d: 'As flores mudam de cor: nascem brancas, ficam rosa e depois roxas. Parece que a árvore tem três cores ao mesmo tempo.', tags: ['árvore', 'flores'] },
      { t: 'Bromélias', arte: 'bromelia', d: 'Guardam água entre as folhas, formando pequenas piscinas onde vivem sapos, insetos e larvas.', tags: ['epífita'] },
      { t: 'Orquídeas', arte: 'orquidea', d: 'Muitas vivem sobre os galhos das árvores. A Mata Atlântica tem centenas de espécies.', tags: ['epífita', 'flores'] },
      { t: 'Embaúba', sci: 'Cecropia', arte: 'embauba', d: 'Árvore pioneira, uma das primeiras a crescer em clareiras. Suas folhas alimentam a preguiça e seus frutos, muitas aves.', tags: ['pioneira'] },
      { t: 'Mangue-vermelho', sci: 'Rhizophora mangle', arte: 'mangue', d: 'Árvore do manguezal com raízes em arco, como pernas, que seguram a planta na lama.', tags: ['manguezal'] },
      { t: 'Mandioca', sci: 'Manihot esculenta', arte: 'mandioca', d: 'Planta cultivada pelos indígenas e pelos caiçaras. Da raiz se faz a farinha, base da comida tradicional.', tags: ['roça'], link: 'c_culinaria' }
    ]],
    ['termos', [['Epífita', 'Planta que vive apoiada em outra, sem tirar dela o alimento.'], ['Pioneira', 'Planta que cresce primeiro em áreas abertas e prepara o terreno para outras.']]]
  ],
  chaves: { planta: ['Palmito-juçara', 'Guapuruvu', 'Quaresmeira', 'Manacá-da-serra', 'Bromélias', 'Orquídeas', 'Embaúba', 'Mangue-vermelho', 'Mandioca'], coisa: ['canoas', 'açaí', 'Quaresma'] },
  perguntas: [
    ['Por que a palmeira juçara está ameaçada?', 'Porque a planta morre quando se tira o palmito', ['Porque só cresce no deserto', 'Porque as aves comem as folhas', 'Porque floresce só a cada 100 anos']],
    ['Qual árvore tem tronco largo e leve usado em canoas de um pau só?', 'Guapuruvu', ['Quaresmeira', 'Mangue-vermelho', 'Embaúba']],
    ['Qual árvore tem flores que mudam de branco para rosa e roxo?', 'Manacá-da-serra', ['Guapuruvu', 'Ipê-amarelo', 'Figueira']],
    ['O que as bromélias guardam entre as folhas?', 'Água', ['Areia', 'Sal', 'Mel']],
    ['De que cor são as flores da quaresmeira?', 'Roxas', ['Amarelas', 'Brancas', 'Vermelhas']],
    ['O que é uma planta epífita?', 'Planta que vive apoiada em outra sem tirar seu alimento', ['Planta que vive no mar', 'Planta venenosa', 'Planta sem folhas']],
    ['Como são as raízes do mangue-vermelho?', 'Em arco, como pernas', ['Muito finas, como fios', 'Escondidas a 10 metros de profundidade', 'Não tem raízes']],
    ['De que cor são as flores do guapuruvu?', 'Amarelas', ['Roxas', 'Azuis', 'Brancas']],
    ['O que se faz com a raiz da mandioca?', 'Farinha', ['Papel', 'Óleo de motor', 'Tinta azul']]
  ],
  vf: [['A quaresmeira tem esse nome porque costuma florir na Quaresma.', true], ['O mangue-vermelho cresce no alto da serra.', false, 'Ele vive no manguezal, na foz dos rios.']],
  quem: [['Palmito-juçara', ['Sou uma palmeira de tronco único.', 'Meus frutos roxos lembram o açaí.', 'Quando tiram meu palmito, eu morro.'], 'jucara'], ['Guapuruvu', ['Cresço muito rápido.', 'Fico coberto de flores amarelas.', 'Meu tronco leve já virou canoa.'], 'guapuruvu'], ['Manacá-da-serra', ['Sou uma árvore da serra.', 'Minhas flores nascem brancas.', 'Depois ficam rosa e roxas.'], 'manaca']],
  fontes: [F_PESM, ['Flora e Funga do Brasil (JBRJ)', 'https://floradobrasil.jbrj.gov.br/'], ['Dossiê IPHAN — canoa caiçara de um só tronco (NUPAUB/USP)', 'https://nupaub.fflch.usp.br/sites/nupaub.fflch.usp.br/files/DOSSI%C3%8A%20IPHAN%20V14.pdf']]
});

paginaConteudo('n_ameacas', {
  cat: 'natureza', tit: 'Ameaças à natureza', sub: 'Coral-sol, lixo no mar, tráfico de aves e palmito ilegal', arte: 'coralSol',
  intro: 'A natureza de Ubatuba é rica, mas sofre ameaças. Conhecê-las é o primeiro passo para proteger a mata e o mar.',
  simples: ['O **coral-sol** é um coral invasor que toma o lugar das espécies daqui.', 'O **lixo plástico** machuca tartarugas e aves.', 'Prender **pássaros** silvestres é crime.', 'Cortar **palmito-juçara** ilegal mata a palmeira.'],
  blocos: [
    ['sec', 'Coral-sol: o invasor'],
    ['cards', [{ t: 'Coral-sol', sci: 'Tubastraea spp.', arte: 'coralSol', d: 'Pólipos laranja-vivos que formam tapetes sobre as pedras.', tags: ['invasor'] }]],
    ['p', 'O **coral-sol** (gênero _Tubastraea_) é um coral de cor laranja-viva originário do **Oceano Indo-Pacífico**. No Brasil há duas espécies invasoras, que chegaram presas em plataformas e navios. Já foram registradas em mais de **3 mil km** da costa, de Santa Catarina ao Ceará.'],
    ['p', 'Ele cresce rápido e ocupa o espaço de corais, algas e esponjas nativos. Pesquisadores consideram a **erradicação impossível** no litoral norte paulista: o caminho é o **manejo contínuo**, com remoção manual usando marreta e talhadeira e testes com novos métodos.'],
    ['sec', 'Outras ameaças'],
    ['cards', [
      { t: 'Lixo no mar', arte: 'tartaruga', d: 'Sacolas e pedaços de plástico podem ser confundidos com comida por tartarugas e aves e causar a morte delas.', tags: ['plástico'] },
      { t: 'Tráfico de aves', arte: 'araponga', d: 'Aves como a araponga e a saíra são capturadas para venda ilegal. É crime pela Lei de Crimes Ambientais.', tags: ['crime'] },
      { t: 'Palmito ilegal', arte: 'jucara', d: 'O corte clandestino de juçara reduziu a palmeira e a comida de muitos animais.', tags: ['mata'] },
      { t: 'Ocupação de encostas', arte: 'serra', d: 'Construções em morros e áreas de risco aumentam o desmatamento e o perigo de deslizamentos.', tags: ['cidade'], link: 'p_debates' }
    ]],
    ['destaque', 'O que você pode fazer: levar o lixo de volta da praia, nunca comprar aves silvestres nem palmito sem procedência, e avisar a Polícia Ambiental se vir algo errado.'],
    ['termos', [['Espécie invasora', 'Espécie trazida de outro lugar que se espalha e prejudica as espécies nativas.'], ['Manejo', 'Conjunto de ações para controlar ou cuidar de uma espécie ou ambiente.']]]
  ],
  chaves: { bicho: ['coral-sol', 'araponga', 'tartarugas'], planta: ['juçara'], lugar: ['Indo-Pacífico', 'Santa Catarina', 'Ceará'], conceito: ['manejo contínuo', 'espécie invasora', 'erradicação'] },
  perguntas: [
    ['De onde vem o coral-sol?', 'Do Oceano Indo-Pacífico', ['Do Rio Amazonas', 'Da Antártida', 'Do Mar Mediterrâneo']],
    ['Como o coral-sol chegou ao Brasil?', 'Preso em plataformas e navios', ['Trazido por aves', 'Pela chuva', 'Por um rio']],
    ['Qual é a estratégia contra o coral-sol no litoral norte paulista?', 'Manejo contínuo, com remoção', ['Erradicação total em um ano', 'Não fazer nada', 'Plantar mais coral-sol']],
    ['O que é uma espécie invasora?', 'Espécie de fora que se espalha e prejudica as nativas', ['Espécie que só existe em Ubatuba', 'Espécie extinta', 'Espécie que migra todo ano']],
    ['Por que o lixo plástico é perigoso para as tartarugas?', 'Elas podem confundi-lo com comida', ['Ele esquenta a água', 'Ele assusta os golfinhos', 'Ele não é perigoso']],
    ['Que ferramentas são usadas para remover o coral-sol?', 'Marreta e talhadeira', ['Rede de cerco', 'Tarrafa', 'Arpão']],
    ['Por quantos km da costa brasileira o coral-sol já foi registrado?', 'Mais de 3 mil km', ['Menos de 10 km', 'Só em Ubatuba', 'Cerca de 100 km']]
  ],
  vf: [['O coral-sol é uma espécie invasora.', true], ['Comprar aves silvestres sem autorização é permitido.', false, 'É crime pela Lei de Crimes Ambientais.']],
  fontes: [['Agência FAPESP — coral-sol no litoral norte', 'https://agencia.fapesp.br/27769'], ['WWF-Brasil — coral-sol', 'https://wwfbr.awsassets.panda.org/downloads/coral_sol.pdf'], ['Ibama/MMA — diagnóstico do coral-sol (2018)', 'https://api.ibama.gov.br/phocadownload/consultapublica/2018/2018-01-diagnostico-coral-sol-consulta-publica_revisaoMMA.pdf'], ['Lei nº 9.605/1998 — Crimes Ambientais', 'https://www.planalto.gov.br/ccivil_03/leis/l9605.htm']]
});

paginaConteudo('n_mar_protegido', {
  cat: 'natureza', tit: 'Áreas protegidas', sub: 'Parques, Estação Ecológica e APA Marinha', arte: 'parque',
  intro: 'Ubatuba tem várias áreas protegidas, na terra e no mar. Cada tipo tem regras diferentes.',
  simples: ['O **Parque Estadual da Serra do Mar** protege a floresta.', 'O **Parque Estadual da Ilha Anchieta** protege a ilha.', 'A **Estação Ecológica Tupinambás** protege ilhas para a ciência.', 'A **APA Marinha do Litoral Norte** cuida do mar de quatro cidades.'],
  blocos: [
    ['tabela', { cab: ['Área', 'Criação', 'O que protege'], lin: [
      ['Parque Estadual da Ilha Anchieta', '1977 (Decreto 9.629)', 'A Ilha Anchieta: mata, praias e ruínas do presídio'],
      ['Parque Estadual da Serra do Mar', '1977 (Decreto 10.251); Picinguaba em 1979', 'A floresta da serra; em Ubatuba, o Núcleo Picinguaba'],
      ['Estação Ecológica Tupinambás', '1987 (Decreto federal 94.656)', 'Ilhas do arquipélago de Alcatrazes e do arquipélago da Ilha Anchieta'],
      ['APA Marinha do Litoral Norte', '2008 (Decreto 53.525)', 'O mar de Ubatuba, Caraguatatuba, Ilhabela e São Sebastião']
    ] }],
    ['p', 'Uma **Estação Ecológica** é de **proteção integral**: serve para preservar a natureza e fazer pesquisa científica, e a visitação é muito restrita.'],
    ['p', 'Já uma **APA (Área de Proteção Ambiental)** é de **uso sustentável**: permite pesca, turismo e moradia, mas com regras. A APA Marinha do Litoral Norte tem cerca de **316 mil hectares**, com **142 praias**, **61 ilhas e lajes** e **27 manguezais**. Seu plano de manejo foi aprovado em **2022** (Decreto 66.823).'],
    ['destaque', 'A APA é administrada por um **Conselho Gestor**, com metade de representantes do governo e metade da sociedade civil — pescadores, comunidades e ONGs participam.'],
    ['termos', [['Proteção integral', 'Tipo de área onde quase não se permite uso humano direto.'], ['Uso sustentável', 'Tipo de área onde as pessoas podem usar os recursos, com regras.'], ['Plano de manejo', 'Documento que define as regras e zonas de uma área protegida.']]]
  ],
  linha: [['1987', 'Criada a Estação Ecológica Tupinambás, que inclui o arquipélago da Ilha Anchieta.'], ['2008', 'Criada a APA Marinha do Litoral Norte (Decreto 53.525).'], ['2022', 'Aprovado o plano de manejo da APA Marinha do Litoral Norte.']],
  chaves: { instituicao: ['Estação Ecológica Tupinambás', 'APA Marinha do Litoral Norte', 'Parque Estadual da Ilha Anchieta', 'Parque Estadual da Serra do Mar', 'Conselho Gestor'], lugar: ['Alcatrazes', 'Caraguatatuba', 'Ilhabela', 'São Sebastião'], conceito: ['proteção integral', 'uso sustentável', 'plano de manejo'] },
  perguntas: [
    ['Em que ano foi criada a APA Marinha do Litoral Norte?', '2008', ['1977', '1987', '2022']],
    ['Que tipo de área é uma Estação Ecológica?', 'De proteção integral, para preservação e pesquisa', ['De uso livre para construção', 'Uma praia particular', 'Uma reserva de pesca industrial']],
    ['Quais cidades a APA Marinha do Litoral Norte abrange?', 'Ubatuba, Caraguatatuba, Ilhabela e São Sebastião', ['Santos e Guarujá', 'Paraty e Angra', 'Só Ubatuba']],
    ['Quais arquipélagos fazem parte da Estação Ecológica Tupinambás?', 'Alcatrazes e Ilha Anchieta', ['Abrolhos e Fernando de Noronha', 'Ilhabela e Búzios', 'Ilha Grande e Ilha das Cobras']],
    ['O que é um plano de manejo?', 'Documento com as regras e zonas de uma área protegida', ['Um mapa turístico', 'Uma lei de impostos', 'Um tipo de barco']],
    ['Quem participa do Conselho Gestor da APA Marinha?', 'Governo e sociedade civil, meio a meio', ['Só o prefeito', 'Só empresas', 'Só cientistas estrangeiros']],
    ['Em que ano foi aprovado o plano de manejo da APA Marinha do Litoral Norte?', '2022', ['2008', '1977', '1991']]
  ],
  vf: [['Numa APA de uso sustentável, a pesca pode ser permitida com regras.', true], ['A Estação Ecológica Tupinambás é estadual.', false, 'É federal (Decreto 94.656/1987).']],
  fontes: [['Decreto estadual nº 53.525/2008 — APA Marinha do Litoral Norte', 'https://www.al.sp.gov.br/repositorio/legislacao/decreto/2008/decreto-53525-08.10.2008.html'], ['Decreto estadual nº 66.823/2022 — plano de manejo da APAMLN', 'https://www.al.sp.gov.br/repositorio/legislacao/decreto/2022/decreto-66823-07.06.2022.html'], ['CNUC/MMA — Estação Ecológica Tupinambás', 'https://cnuc-backend.mma.gov.br/api/v1/report/uc/23404'], F_APAMLN]
});

/* ---------------- GEOGRAFIA ---------------- */
var PRAIAS_NS = [
  ['Camburi', 'Norte', 'Na divisa com Paraty (RJ). Comunidade quilombola.'],
  ['Picinguaba', 'Norte', 'Vila de pescadores dentro do Núcleo Picinguaba.'],
  ['Fazenda', 'Norte', 'Quilombo da Fazenda, dentro do Núcleo Picinguaba.'],
  ['Almada', 'Norte', 'Festival do Camarão; saída de barcos para a Ilha das Couves.'],
  ['Ubatumirim', 'Norte', 'Praia longa e rasa, de comunidade caiçara.'],
  ['Puruba', 'Norte', 'Onde o rio Puruba encontra o mar.'],
  ['Prumirim', 'Norte', 'Ilha em frente e cachoeira à beira da estrada.'],
  ['Félix', 'Norte', 'Enseada cercada de mata.'],
  ['Itamambuca', 'Norte', 'Famosa pelo surfe e pelos campeonatos.'],
  ['Vermelha do Norte', 'Norte', 'Ondas fortes, procurada por surfistas.'],
  ['Perequê-Açu', 'Centro', 'Rio, manguezal e canoas de voga.'],
  ['Cruzeiro (Iperoig)', 'Centro', 'A praia do Centro histórico.'],
  ['Itaguá', 'Centro', 'Orla com o TAMAR e o Aquário.'],
  ['Grande', 'Sul', 'Uma das praias mais movimentadas.'],
  ['Toninhas', 'Sul', 'Ao sul da Praia Grande.'],
  ['Enseada', 'Sul', 'Baía abrigada; pesca de canoa a remo.'],
  ['Flamengo', 'Sul', 'Na península do Flamengo, perto do Saco da Ribeira.'],
  ['Sununga', 'Sul', 'A Gruta que Chora e suas lendas.'],
  ['Lázaro', 'Sul', 'Vizinha da Domingas Dias.'],
  ['Domingas Dias', 'Sul', 'Pequena enseada de água clara.'],
  ['Lagoinha', 'Sul', 'Ruínas do engenho da Fazenda Bom Retiro.'],
  ['Maranduba', 'Sul', 'Grande praia do sul, com comércio.'],
  ['Caçandoca', 'Sul', 'Território quilombola.'],
  ['Galhetas', 'Sul', 'Na divisa com Caraguatatuba (vizinha da Tabatinga).']
];
paginaConteudo('g_praias', {
  cat: 'geografia', tit: 'As praias', sub: '102 praias de norte a sul', arte: 'praia',
  intro: 'Ubatuba divulga ter 102 praias, espalhadas por cerca de 100 km de costa recortada, entre Paraty (RJ) e Caraguatatuba.',
  simples: ['Ubatuba tem **102 praias**, segundo a Prefeitura.', 'No **norte**, a última praia é **Camburi**, na divisa com Paraty.', 'No **sul**, a última é **Galhetas**, perto de Caraguatatuba.', 'Algumas praias só se alcançam por trilha ou barco.'],
  blocos: [
    ['p', 'A costa de Ubatuba é cheia de **enseadas**, pontas e costões. Por isso há tantas praias: algumas enormes, outras escondidas, que só se alcançam por trilha ou de barco.'],
    ['p', 'A Prefeitura e o Projeto TAMAR citam **102 praias**. Reportagens falam em 80 a 106 km de litoral, conforme o jeito de medir [[div]]. Guias turísticos chegam a listar 92 praias com nome.'],
    ['grafico', { tipo: 'praias' }],
    ['sec', 'Principais praias, de norte a sul'],
    ['tabela', { cab: ['Praia', 'Região', 'Destaque'], lin: PRAIAS_NS }],
    ['destaque', 'Entre essas praias existem dezenas de outras. A ordem segue guias de praias "em ordem geográfica". Atenção: a **Tabatinga** é dividida com **Caraguatatuba** — a última praia inteiramente de Ubatuba no sul é a **Galhetas**.'],
    ['termos', [['Enseada', 'Pequena baía, parte do mar que entra na terra.'], ['Costão', 'Paredão de rochas na beira do mar.']]]
  ],
  chaves: { praia: ['Camburi', 'Picinguaba', 'Almada', 'Itamambuca', 'Itaguá', 'Maranduba', 'Galhetas', 'Tabatinga', 'Sununga', 'Lagoinha'], lugar: ['Paraty', 'Caraguatatuba'], coisa: ['102 praias', 'enseadas'] },
  perguntas: [
    ['Quantas praias Ubatuba divulga ter?', '102', ['52', '365', '20']],
    ['Qual praia fica na divisa com Paraty (RJ)?', 'Camburi', ['Galhetas', 'Itaguá', 'Enseada']],
    ['Qual é a última praia de Ubatuba no sul, perto de Caraguatatuba?', 'Galhetas', ['Camburi', 'Picinguaba', 'Puruba']],
    ['Em qual orla ficam o TAMAR e o Aquário?', 'Itaguá', ['Maranduba', 'Camburi', 'Lázaro']],
    ['Em qual praia ficam as ruínas do engenho da Fazenda Bom Retiro?', 'Lagoinha', ['Itamambuca', 'Almada', 'Félix']],
    ['Qual praia do norte é famosa pelos campeonatos de surfe?', 'Itamambuca', ['Enseada', 'Domingas Dias', 'Fazenda']],
    ['Qual praia é conhecida pela Gruta que Chora?', 'Sununga', ['Puruba', 'Grande', 'Caçandoca']],
    ['De qual praia saem barcos para a Ilha das Couves, além de Picinguaba?', 'Almada', ['Maranduba', 'Itaguá', 'Lázaro']],
    ['Indo do norte para o sul, qual vem primeiro?', 'Picinguaba', ['Itamambuca', 'Maranduba', 'Itaguá']]
  ],
  vf: [['Algumas praias de Ubatuba só são alcançadas por trilha ou barco.', true], ['Ubatuba faz divisa com Santos.', false, 'Faz divisa com Paraty (RJ) ao norte e Caraguatatuba ao sul.'], ['A Praia da Tabatinga é dividida com Caraguatatuba.', true]],
  fontes: [['UG Ubatuba Guide — praias em ordem geográfica', 'https://ubatubaguide.com.br/praias-de-ubatuba-ordem-geografica/'], ['Naturam — praias de Ubatuba', 'https://naturam.com.br/praias-de-ubatuba/'], ['Correio Braziliense — 102 praias', 'https://www.correiobraziliense.com.br/cbradar/com-102-praias-80-de-mata-atlantica-e-o-primeiro-tratado-de-paz-das-americas/']]
});

paginaConteudo('g_numeros', {
  cat: 'geografia', tit: 'Ubatuba em números', sub: 'População, área e economia (IBGE)', arte: 'pessoas',
  intro: 'Os números oficiais do IBGE ajudam a entender o tamanho de Ubatuba e como vive a sua população.',
  simples: ['Ubatuba tinha **92.981 habitantes** no Censo de 2022.', 'A cidade tem cerca de **708 km²**.', 'Quem nasce aqui é **ubatubano**.', 'O IDHM de 2010 é **0,751**.'],
  blocos: [
    ['tabela', { cab: ['Indicador', 'Valor', 'Ano'], lin: [
      ['População', '92.981 pessoas', 'Censo 2022'],
      ['Área territorial', '708,246 km²', '2025'],
      ['Densidade (cálculo do app)', 'cerca de 131 habitantes por km²', '2022'],
      ['IDHM', '0,751 (alto)', '2010'],
      ['PIB per capita', 'R$ 37.716,51', '2023'],
      ['Gentílico', 'ubatubano(a)', '—']
    ] }],
    ['grafico', { tipo: 'linha', titulo: 'População de Ubatuba nos censos', marco: [1972, 'Rio–Santos'], fonte: 'IBGE (2010 e 2022); CityPopulation e World Population Review, com base no IBGE (1970, 1991 e 2000). O Censo de 1980 não foi localizado.', dados: [[1970, 15203, '15 mil'], [1991, 47398, '47 mil'], [2000, 66861, '67 mil'], [2010, 78801, '79 mil'], [2022, 92981, '93 mil']] }],
    ['p', 'Em 52 anos, a população ficou cerca de **seis vezes maior** — o crescimento acelerou depois da abertura da Rio–Santos.'],
    ['p', 'O **IDHM** (Índice de Desenvolvimento Humano Municipal) junta renda, educação e saúde num número de 0 a 1. O último cálculo para os municípios usa o Censo de **2010**, por isso pode estar desatualizado.'],
    ['p', 'A economia de Ubatuba depende muito do **turismo** e dos serviços. A maior fonte de receita própria da Prefeitura é o **IPTU**, o imposto sobre casas e terrenos — reflexo das muitas casas de veraneio.'],
    ['destaque', 'Na temporada de verão, a população flutuante (turistas e donos de casas de veraneio) faz a cidade ficar muitas vezes maior, o que pressiona água, esgoto, lixo e trânsito.'],
    ['termos', [['Censo', 'Contagem de toda a população, feita pelo IBGE.'], ['PIB per capita', 'Valor de tudo o que se produz dividido pelo número de habitantes.'], ['IPTU', 'Imposto Predial e Territorial Urbano, cobrado pela Prefeitura.']]]
  ],
  chaves: { numero: ['92.981', '708,246 km²', '0,751', 'R$ 37.716,51'], coisa: ['IDHM', 'IPTU', 'turismo', 'ubatubano'], instituicao: ['IBGE'] },
  perguntas: [
    ['Quantos habitantes Ubatuba tinha no Censo de 2022?', '92.981', ['12.500', '250.000', '1 milhão']],
    ['Qual é a área aproximada de Ubatuba?', 'Cerca de 708 km²', ['Cerca de 70 km²', 'Cerca de 7.000 km²', 'Cerca de 7 km²']],
    ['Como se chama quem nasce em Ubatuba?', 'Ubatubano', ['Ubatubense', 'Caiçarense', 'Ubatubês']],
    ['Qual é a maior fonte de receita própria da Prefeitura?', 'IPTU', ['Pedágio', 'Imposto de Renda', 'Venda de café']],
    ['O IDHM de Ubatuba (0,751) é de que ano?', '2010', ['2022', '1991', '2024']],
    ['Que órgão faz o Censo no Brasil?', 'IBGE', ['TAMAR', 'Condephaat', 'Fundart']],
    ['O que o IDHM junta num só número?', 'Renda, educação e saúde', ['Chuva, vento e sol', 'Praias, ilhas e rios', 'Peixes, aves e árvores']]
  ],
  vf: [['Ubatuba tinha mais de 90 mil habitantes em 2022.', true], ['O IDHM de Ubatuba foi calculado com o Censo de 2022.', false, 'O último IDHM municipal usa o Censo de 2010.']],
  fontes: [['IBGE Cidades@ — Ubatuba', 'https://www.ibge.gov.br/cidades-e-estados/sp/ubatuba.html'], ['Lei municipal nº 4.722/2025 — PPA 2026–2029 (IPTU como maior receita própria)', 'https://www.ubatuba.sp.gov.br/diariooficial/lei_4722_de_2025']]
});

paginaConteudo('g_ilhas_clima', {
  cat: 'geografia', tit: 'Ilhas, trópico e chuva', sub: 'Ilhas, o Trópico de Capricórnio e a fama de "Ubachuva"', arte: 'chuva',
  intro: 'Ubatuba tem cerca de 20 ilhas, fica sobre o Trópico de Capricórnio e é uma das cidades mais chuvosas do litoral paulista.',
  simples: ['Ubatuba tem cerca de **20 ilhas**; a maior é a **Ilha Anchieta**.', 'A linha do **Trópico de Capricórnio** passa pela cidade.', 'Chove muito: em média **1.818 mm por ano**.', 'O verão é a época mais chuvosa.'],
  blocos: [
    ['sec', 'Ilhas'],
    ['cards', [
      { t: 'Ilha Anchieta', arte: 'presidio', d: 'A maior ilha do município. Foi presídio e hoje é parque estadual.', link: 'h_ilha_anchieta', tags: ['parque'] },
      { t: 'Ilha do Mar Virado', arte: 'ilha', d: 'No sul do município, a oeste da Ilha Anchieta, perto da região da Maranduba. Ponto de mergulho.', tags: ['sul'] },
      { t: 'Ilha das Couves', arte: 'ilha', d: 'No norte, perto de Picinguaba. Barcos saem de Picinguaba e da Almada em cerca de 15 minutos; a visitação é controlada pelas comunidades locais.', tags: ['norte'] },
      { t: 'Ilha do Prumirim', arte: 'ilha', d: 'Em frente à praia do Prumirim, no norte.', tags: ['norte'] }
    ]],
    ['sec', 'O Trópico de Capricórnio'],
    ['p', 'A linha imaginária do **Trópico de Capricórnio**, a cerca de **23° 26′ de latitude sul**, passa por Ubatuba. No solstício de verão, perto de 21 de dezembro, o Sol do meio-dia fica exatamente a pino sobre essa linha.'],
    ['sec', '"Ubachuva"'],
    ['p', 'O apelido **"Ubachuva"** é brincadeira com a quantidade de chuva. O ar quente e úmido do oceano bate na **Serra do Mar**, sobe, esfria e forma nuvens — é a chamada **chuva orográfica**.'],
    ['grafico', { tipo: 'barras', titulo: 'Chuva média por mês em Ubatuba (mm)', unidade: 'mm', destaque: 0, fonte: 'Climatempo — climatologia de 30 anos; total ≈ 1.811 mm. Climate-data.org traz valores quase iguais.', dados: [['jan', 208], ['fev', 143], ['mar', 194], ['abr', 143], ['mai', 132], ['jun', 104], ['jul', 120], ['ago', 100], ['set', 155], ['out', 169], ['nov', 179], ['dez', 164]] }],
    ['tabela', { cab: ['Dado de chuva', 'Valor', 'Fonte'], lin: [
      ['Média anual', '1.818 mm', 'Plano de Adaptação da Prefeitura'],
      ['Época mais chuvosa', 'verão (dezembro a março)', 'Prefeitura e guias de clima'],
      ['Mês mais chuvoso / mais seco', 'janeiro (208 mm) / agosto (100 mm)', 'Climatempo'],
      ['Tipo de clima', 'tropical, sem estação seca', 'Cepagri/Unicamp']
    ] }],
    ['p', 'Algumas reportagens dizem que chove mais de 2.500 mm por ano em Ubatuba [[div]], mas esse número não aparece em fonte oficial. O app usa a média da Prefeitura.'],
    ['termos', [['Trópico de Capricórnio', 'Linha imaginária mais ao sul onde o Sol pode ficar a pino.'], ['Chuva orográfica', 'Chuva formada quando o ar úmido sobe uma montanha e esfria.'], ['Milímetro de chuva', '1 mm de chuva = 1 litro de água em cada metro quadrado.']]]
  ],
  chaves: { lugar: ['Ilha Anchieta', 'Ilha do Mar Virado', 'Ilha das Couves', 'Ilha do Prumirim', 'Serra do Mar'], coisa: ['Trópico de Capricórnio', 'Ubachuva', 'chuva orográfica', 'solstício de verão'], numero: ['1.818 mm'] },
  perguntas: [
    ['Qual linha imaginária passa por Ubatuba?', 'Trópico de Capricórnio', ['Linha do Equador', 'Trópico de Câncer', 'Meridiano de Greenwich']],
    ['Qual é a maior ilha de Ubatuba?', 'Ilha Anchieta', ['Ilha das Couves', 'Ilha do Mar Virado', 'Ilhabela']],
    ['Por que chove tanto em Ubatuba?', 'O ar úmido do mar sobe a serra, esfria e vira chuva', ['Porque fica na Amazônia', 'Por causa dos rios', 'Por causa do Trópico de Câncer']],
    ['Mais ou menos quantas ilhas tem Ubatuba?', 'Cerca de 20', ['Cerca de 100', 'Apenas 2', 'Cerca de 500']],
    ['Qual é a chuva média anual de Ubatuba, segundo a Prefeitura?', '1.818 mm', ['181 mm', '18.000 mm', '500 mm']],
    ['Qual é a época mais chuvosa em Ubatuba?', 'O verão', ['O inverno', 'A primavera', 'Não há diferença']],
    ['1 mm de chuva equivale a:', '1 litro de água por metro quadrado', ['1 balde por casa', '1 metro de água', '1 gota por pessoa']],
    ['De onde saem os barcos para a Ilha das Couves?', 'Picinguaba e Almada', ['Maranduba e Lagoinha', 'Saco da Ribeira', 'Itaguá']]
  ],
  vf: [['Em Ubatuba chove mais no verão.', true], ['A Ilha das Couves fica no sul de Ubatuba.', false, 'Fica no norte, perto de Picinguaba.'], ['O clima de Ubatuba é tropical, sem estação seca.', true]],
  fontes: [['Prefeitura de Ubatuba — Plano de Adaptação e Resiliência', 'https://www.ubatuba.sp.gov.br/wp-content/uploads/sites/2/2022/10/PLANO-DE-ADAPTACAO-E-RESILIENCIA-DE-UBATUBA.pdf'], ['APAMLN — clima e meteorologia (cita Cepagri)', 'https://sigam.ambiente.sp.gov.br/sigam3/Repositorio/511/Documentos/APAM_LN/APAMLN_Clima_Meteo_final.pdf'], ['Climatempo — climatologia de Ubatuba', 'https://www.climatempo.com.br/climatologia/570/ubatuba-br'], ['Catraca Livre — Ilha das Couves', 'https://catracalivre.com.br/viagem-livre/quando-a-pandemia-passar-ilha-das-couves-paraiso-imperdivel-em-ubatuba/'], ['Wikipédia — Mar Virado (ponto de partida)', 'https://www.wikipedia.org/wiki/Mar_Virado_(island)']]
});

paginaConteudo('g_serra_rios', {
  cat: 'geografia', tit: 'Serra, rios e cachoeiras', sub: 'Pico do Corcovado, cachoeiras e trilhas', arte: 'serra',
  intro: 'Atrás das praias, Ubatuba tem montanhas acima de mil metros, rios de água fria e cachoeiras na mata.',
  simples: ['O ponto mais famoso da serra é o **Pico do Corcovado**, com cerca de **1.168 m**.', 'Para subir, é preciso ir com **guia**.', 'A **Cachoeira do Prumirim** fica à beira da Rio–Santos.', 'Rios como o **Itamambuca** e o **Puruba** descem da serra até o mar.'],
  blocos: [
    ['sec', 'Pico do Corcovado'],
    ['p', 'O **Pico do Corcovado de Ubatuba** tem cerca de **1.168 metros** de altitude — alguns relatos dizem 1.181 m [[div]]. Do alto se vê grande parte do litoral norte. A trilha é longa e íngreme, dentro do Parque Estadual da Serra do Mar.'],
    ['p', 'A trilha foi reaberta com monitoria: a subida deve ser feita com **guias credenciados** ou monitores da **Aldeia Renascer**, comunidade indígena que vive ao pé do pico. Para os Guarani, a montanha tem importância espiritual.'],
    ['sec', 'Cachoeiras e rios'],
    ['cards', [
      { t: 'Cachoeira do Prumirim', arte: 'mata', d: 'À beira da Rio–Santos, a cerca de 18 km do Centro, com queda de uns 15 metros.', tags: ['norte'] },
      { t: 'Cachoeira da Renata', arte: 'mata', d: 'Alcançada por trilha leve a moderada; tem um poço profundo.', tags: ['trilha'] },
      { t: 'Rios que descem da serra', arte: 'serra', d: 'Itamambuca, Puruba, Perequê-Açu e outros formam manguezais e praias na foz.', tags: ['água'] }
    ]],
    ['destaque', 'Segurança: em dia de chuva forte na serra, a água das cachoeiras pode subir de repente (a "cabeça d\'água"). Saia do rio se a água ficar barrenta ou subir.'],
    ['termos', [['Altitude', 'Altura de um lugar em relação ao nível do mar.'], ['Cabeça d\'água', 'Subida repentina do rio causada por chuva forte nas cabeceiras.'], ['Foz', 'Lugar onde o rio deságua no mar.']]]
  ],
  chaves: { lugar: ['Pico do Corcovado', 'Cachoeira do Prumirim', 'Cachoeira da Renata', 'Aldeia Renascer'], rio: ['Itamambuca', 'Puruba', 'Perequê-Açu'], numero: ['1.168 metros'], coisa: ['cabeça d\'água', 'guias credenciados'] },
  perguntas: [
    ['Qual é a altitude aproximada do Pico do Corcovado de Ubatuba?', 'Cerca de 1.168 metros', ['Cerca de 116 metros', 'Cerca de 3.000 metros', 'Cerca de 500 metros']],
    ['Como deve ser feita a subida ao Pico do Corcovado?', 'Com guias credenciados ou monitores', ['Sozinho, à noite', 'De carro até o topo', 'De teleférico']],
    ['Qual comunidade indígena vive ao pé do Pico do Corcovado?', 'Aldeia Renascer', ['Aldeia Boa Vista', 'Quilombo da Caçandoca', 'Vila Picinguaba']],
    ['Onde fica a Cachoeira do Prumirim?', 'À beira da Rio–Santos', ['Na Ilha Anchieta', 'No Centro histórico', 'Em Taubaté']],
    ['O que é uma "cabeça d\'água"?', 'Subida repentina do rio por chuva forte', ['Uma nascente', 'Uma onda do mar', 'Um tipo de peixe']],
    ['O que é a foz de um rio?', 'O lugar onde ele deságua no mar', ['A nascente', 'Uma cachoeira', 'Uma ponte']]
  ],
  vf: [['O Pico do Corcovado de Ubatuba tem mais de mil metros.', true], ['É seguro ficar na cachoeira quando a água fica barrenta e sobe.', false, 'É sinal de cabeça d\'água: saia do rio.']],
  fontes: [['Itatiaia — trilha do Pico do Corcovado reaberta com monitoria', 'https://www.itatiaia.com.br/turismo/ubatuba-trilha-do-pico-do-corcovado-e-reaberta-com-novas-opcoes-de-monitoria/'], ['Diário do Litoral — a montanha sagrada de Ubatuba', 'https://www.diariodolitoral.com.br/diario-mais/cidade-do-litoral-de-sp-tem-montanha-sagrada-conheca/'], ['Catraca Livre — cachoeiras do litoral norte', 'https://catracalivre.com.br/viagem-livre/10-cachoeiras-para-visitar-o-ano-inteiro-no-litoral-norte-de-sp/']]
});

paginaConteudo('g_balneabilidade', {
  cat: 'geografia', tit: 'Dá para entrar no mar?', sub: 'Como a CETESB mede a balneabilidade das praias', arte: 'mar',
  intro: 'Toda semana, a CETESB analisa a água das praias paulistas e diz se ela está própria ou imprópria para banho.',
  simples: ['A **CETESB** testa a água das praias toda semana.', 'Praia **imprópria** tem bactérias de esgoto demais.', 'Evite nadar perto de **rios e valas**.', 'Depois de chuva forte, a água costuma piorar.'],
  blocos: [
    ['p', 'A **CETESB** (Companhia Ambiental do Estado de São Paulo) coleta água em pontos das praias e mede bactérias que indicam **esgoto**. Se a quantidade passa do limite, a praia fica **imprópria** naquela semana.'],
    ['p', 'No fim do ano, cada praia ganha uma classificação: **Ótima, Boa, Regular, Ruim ou Péssima**, conforme quantas vezes ficou imprópria. Fica **Ruim ou Péssima** a praia que passou mais de **25% do tempo** imprópria.'],
    ['p', 'Em Ubatuba, os pontos que mais aparecem como impróprios ficam perto de **rios e áreas urbanas** — em boletins de 2024 e 2025 apareceram, por exemplo, Rio Itamambuca, Itaguá, Iperoig e Perequê-Mirim.'],
    ['sec', 'Dicas para o banho'],
    ['lista', ['Confira o boletim semanal no site da CETESB ou nas bandeiras da praia.', 'Evite nadar perto de saídas de rios, córregos e valas.', 'Depois de chuva forte, espere a água melhorar.', 'Praia vazia de bandeira? Na dúvida, prefira o meio da praia, longe dos rios.']],
    ['termos', [['Balneabilidade', 'Qualidade da água para banho e recreação.'], ['Imprópria', 'Água com bactérias acima do limite seguro para banho.']]]
  ],
  chaves: { instituicao: ['CETESB'], coisa: ['balneabilidade', 'imprópria', 'esgoto', 'Ótima', 'Péssima'], numero: ['25% do tempo'] },
  perguntas: [
    ['Que órgão mede a qualidade da água das praias paulistas?', 'CETESB', ['IBGE', 'TAMAR', 'Fundart']],
    ['O que torna uma praia imprópria para banho?', 'Bactérias que indicam esgoto acima do limite', ['Ondas grandes', 'Água fria', 'Muitas conchas']],
    ['Com que frequência a CETESB divulga o boletim das praias?', 'Toda semana', ['Uma vez por década', 'Só no Carnaval', 'Nunca']],
    ['Onde é melhor evitar nadar?', 'Perto de saídas de rios e valas', ['No meio da praia', 'Em praias com bandeira verde', 'Em piscinas']],
    ['O que costuma acontecer com a água do mar depois de chuva forte?', 'Piora, por causa do esgoto e da sujeira levados pelos rios', ['Fica mais limpa que nunca', 'Fica doce', 'Não muda nada']],
    ['Quando uma praia é classificada como Ruim ou Péssima no ano?', 'Quando fica imprópria mais de 25% do tempo', ['Quando tem ondas', 'Quando tem pouca areia', 'Quando chove um dia']]
  ],
  vf: [['A balneabilidade das praias muda de semana para semana.', true], ['A CETESB mede a altura das ondas para dizer se a praia é própria.', false, 'Ela mede bactérias que indicam esgoto.']],
  fontes: [['CETESB — praias e boletim semanal', 'https://cetesb.sp.gov.br/praias/'], ['CETESB — Relatório de Qualidade das Praias Litorâneas', 'https://cetesb.sp.gov.br/praias/publicacoes-relatorios/'], ['O Antagonista — Ubatuba e praias impróprias', 'https://oantagonista.com.br/brasil/ubatuba-lidera-em-praias-improprias-para-banho-no-litoral-norte-de-sp/']]
});
