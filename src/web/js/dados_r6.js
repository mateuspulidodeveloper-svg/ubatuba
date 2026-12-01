'use strict';
/* ===== Rodada 6: aves, encontros na trilha, mergulho, frutas nativas, guia das praias e TPA ===== */

paginaConteudo('n_aves_ubatuba', {
  cat: 'natureza', tit: 'Aves de Ubatuba', sub: 'Mais de 400 espécies documentadas', arte: 'saira', foto: 'tiesangue',
  intro: 'Um levantamento científico publicado em 2012 reuniu **417 espécies de aves** documentadas no município de Ubatuba, da praia ao alto da Serra do Mar.',
  simples: ['Ubatuba tem **417 espécies de aves** documentadas (estudo de 2012).', 'Muitas só existem na **Mata Atlântica**.', '**60 espécies** estão ameaçadas ou quase ameaçadas no Estado.', 'Para observar: silêncio, paciência e binóculo.'],
  blocos: [
    ['p', 'O estudo de **Simpson, Cavarzere e Simpson** (revista Papéis Avulsos de Zoologia, 2012) juntou fotos, gravações e registros de museus. Resultado: **417 espécies**. Dessas, **11%** só existem no Brasil, **26%** são exclusivas da Mata Atlântica e **60** estão ameaçadas ou quase ameaçadas no Estado de São Paulo [[ok]].'],
    ['p', 'Guias de turismo citam números diferentes (de 117 a 463), porque contam lugares ou critérios diferentes [[div]]. O número científico para o município inteiro é **417**.'],
    ['sec', 'Na mata'],
    ['cards', [
      { t: 'Saíra-sete-cores', sci: 'Tangara seledon', arte: 'saira', foto: 'saira', d: 'Cabeça verde-azulada, nuca laranja e corpo colorido. Anda em bandos mistos com outras saíras e come frutinhas.', tags: ['Mata Atlântica'] },
      { t: 'Tucano-de-bico-verde', sci: 'Ramphastos dicolorus', arte: 'tucano', foto: 'tucano', d: 'Bico grande verde-claro e peito amarelo e vermelho. Come frutos e espalha sementes pela mata.', tags: ['frugívoro'] },
      { t: 'Araponga', sci: 'Procnias nudicollis', arte: 'araponga', foto: 'araponga', d: 'O macho é branco e tem um canto metálico, parecido com uma martelada na bigorna, que se ouve de longe.', tags: ['canto forte'] },
      { t: 'Tiê-sangue', sci: 'Ramphocelus bresilius', foto: 'tiesangue', d: 'O macho é vermelho-vivo com asas pretas. Gosta de bordas de mata, restinga e quintais com árvores.', tags: ['endêmico do Brasil'] },
      { t: 'Tangará', sci: 'Chiroxiphia caudata', foto: 'tangara', d: 'O macho é azul com cabeça vermelha. Vários machos fazem uma "dança" em grupo num galho para atrair a fêmea.', tags: ['dança'] },
      { t: 'Sabiá-una', sci: 'Turdus flavipes', foto: 'sabiauna', d: 'O macho é cinza-escuro com bico e pés amarelos. Canta bonito no alto das árvores.', tags: ['canto'] },
      { t: 'Beija-flor-de-fronte-violeta', sci: 'Thalurania glaucopis', foto: 'beijaflor', d: 'Verde brilhante com a testa violeta. Visita flores de bromélias e de árvores da mata.', tags: ['polinizador'] },
      { t: 'Jacuaçu', sci: 'Penelope obscura', foto: 'jacuacu', d: 'Ave grande e escura, parecida com uma galinha de mata. É sensível à caça.', tags: ['grande porte'] },
      { t: 'Maitaca-verde', sci: 'Pionus maximiliani', foto: 'maritaca', d: 'Papagaio pequeno, verde, que voa em bandos barulhentos de manhã e no fim da tarde.', tags: ['bando'] }
    ]],
    ['sec', 'Na praia, no rio e no mar'],
    ['cards', [
      { t: 'Tesourão', sci: 'Fregata magnificens', arte: 'fragata', foto: 'fragata', d: 'Asas enormes e cauda em tesoura. Plana sobre o mar quase sem bater as asas.', link: 'n_aves_migracao' },
      { t: 'Atobá-pardo', sci: 'Sula leucogaster', arte: 'atoba', foto: 'atoba', d: 'Mergulha de cabeça para pegar peixes. Faz ninho em ilhas costeiras.' },
      { t: 'Gaivotão', sci: 'Larus dominicanus', arte: 'gaivota', foto: 'gaivota', d: 'A gaivota grande de dorso preto. Segue barcos de pesca atrás de restos de peixe.' },
      { t: 'Trinta-réis-de-bico-vermelho', sci: 'Sterna hirundinacea', foto: 'trintareis', d: 'Pequeno, branco, de boné preto e bico vermelho. Mergulha rápido no mar.' },
      { t: 'Garça-branca-grande', sci: 'Ardea alba', foto: 'garca', d: 'Alta e branca. Pesca parada na beira de rios, manguezais e lagoas.' },
      { t: 'Martim-pescador-grande', sci: 'Megaceryle torquata', foto: 'martim', d: 'Fica num galho sobre a água e mergulha para pegar peixinhos.' },
      { t: 'Bem-te-vi', sci: 'Pitangus sulphuratus', foto: 'bemtevi', d: 'Peito amarelo e listra branca na cabeça. O canto parece dizer o próprio nome.' }
    ]],
    ['sec', 'Como observar aves'],
    ['lista', ['Saia cedo: as aves cantam e se movem mais de manhã.', 'Fique em silêncio e evite roupas muito coloridas.', 'Use binóculo e anote cor, tamanho, bico e lugar.', 'Grave o canto com o celular para identificar depois.', 'Não use som de aves para atraí-las em época de ninho.', 'Nunca pegue ovos nem filhotes.']],
    ['pensar', ['Por que tantas aves de Ubatuba só existem na Mata Atlântica?', 'O que pode acontecer com o tucano se as árvores frutíferas sumirem?']]
  ],
  chaves: { ave: ['Saíra-sete-cores', 'Tucano-de-bico-verde', 'Araponga', 'Tiê-sangue', 'Tangará', 'Sabiá-una', 'Jacuaçu', 'Tesourão', 'Atobá-pardo', 'Gaivotão', 'Garça-branca-grande', 'Martim-pescador-grande', 'Bem-te-vi'] },
  perguntas: [
    ['Quantas espécies de aves o estudo de 2012 documentou em Ubatuba?', '417', ['41', '4.170', '17']],
    ['Que ave tem canto metálico parecido com uma martelada?', 'Araponga', ['Bem-te-vi', 'Tesourão', 'Garça-branca-grande']],
    ['Que ave macho faz uma "dança" em grupo num galho?', 'Tangará', ['Gaivotão', 'Jacuaçu', 'Atobá-pardo']],
    ['Que ave vermelho-viva com asas pretas gosta de restinga?', 'Tiê-sangue', ['Sabiá-una', 'Maitaca-verde', 'Garça-branca-grande']],
    ['Que ave tem cauda em tesoura e plana sobre o mar?', 'Tesourão', ['Martim-pescador-grande', 'Tangará', 'Bem-te-vi']],
    ['Quantas espécies de aves de Ubatuba estão ameaçadas ou quase ameaçadas no Estado?', '60', ['6', '600', 'Nenhuma']],
    ['Qual é o melhor horário para observar aves?', 'De manhã cedo', ['Ao meio-dia', 'À meia-noite', 'Tanto faz']],
    ['Que ave pesca parada na beira de rios e manguezais?', 'Garça-branca-grande', ['Araponga', 'Saíra-sete-cores', 'Jacuaçu']],
    ['Por que guias de turismo citam números diferentes de espécies?', 'Contam lugares ou critérios diferentes', ['Porque as aves mudam de nome', 'Porque o estudo foi proibido', 'Porque não há aves em Ubatuba']]
  ],
  vf: [['O estudo científico documentou 417 espécies de aves em Ubatuba.', true], ['É certo pegar filhotes de aves para criar em casa.', false, 'É proibido e prejudica a espécie.'], ['O bem-te-vi tem esse nome por causa do canto.', true]],
  fontes: [['Simpson, Cavarzere e Simpson (2012). List of documented bird species from the municipality of Ubatuba. Papéis Avulsos de Zoologia 52(21)', 'https://www.scielo.br/j/paz/a/S6hmMVtjphTdRktyC4QQphn/?lang=en'], ['WikiAves — Ubatuba', 'https://www.wikiaves.com.br/']]
});

paginaConteudo('n_trilha_bichos', {
  cat: 'natureza', tit: 'Encontros na trilha', sub: 'Cobras, aranhas e abelhas: o que fazer', arte: 'jararaca', foto: 'mataatlantica',
  intro: 'A maioria dos bichos da mata foge das pessoas. Saber o que fazer num encontro evita acidentes e protege os animais.',
  simples: ['A **jararaca** é a cobra que mais causa acidentes no Sudeste.', 'Se for picado: **calma**, lave com água e sabão e vá ao **hospital**.', '**Não** faça torniquete, **não** corte e **não** chupe o local.', 'O tratamento é o **soro**, que só o hospital tem.'],
  blocos: [
    ['p', 'Cobras, aranhas e abelhas não atacam por maldade: elas se defendem quando se sentem ameaçadas. O melhor é **olhar onde pisa e onde põe a mão**.'],
    ['cards', [
      { t: 'Jararaca', sci: 'Bothrops jararaca', arte: 'jararaca', foto: 'jararaca', d: 'Marrom com desenhos em forma de "V" invertido, camuflada nas folhas. É a principal causa de acidentes com cobras no Sudeste [[ok]].', tags: ['peçonhenta'] },
      { t: 'Coral-verdadeira', sci: 'Micrurus corallinus', foto: 'coralcobra', d: 'Anéis vermelhos, pretos e brancos. É muito peçonhenta, mas tímida e raramente pica. Existem "falsas-corais" parecidas: **não tente diferenciar, apenas se afaste**.', tags: ['peçonhenta'] },
      { t: 'Aranha-armadeira', sci: 'Phoneutria', foto: 'armadeira', d: 'Grande, marrom, levanta as patas da frente para se defender. Gosta de lugares escuros: bananeiras, entulho, sapatos.', tags: ['peçonhenta'] },
      { t: 'Abelhas e vespas', foto: 'jatai', d: 'Muitas abelhas nativas não têm ferrão, como a jataí. Vespas e abelhas-europeias picam. Não mexa em ninhos e não abane os braços.', tags: ['cuidado'], link: 'n_insetos' }
    ]],
    ['sec', 'Se acontecer um acidente'],
    ['lista', ['Mantenha a calma e deite a pessoa.', 'Lave o local com água e sabão.', 'Tire anéis, relógios e calçados apertados.', 'Leve a pessoa **rápido ao hospital**; ligue **192** (SAMU) ou **193** (Bombeiros).', '**Não** faça torniquete, **não** corte, **não** chupe e **não** passe nada no local.', 'Se puder, fotografe o bicho de longe. Não tente pegá-lo.']],
    ['destaque', 'O tratamento de picada de cobra é o **soro antiveneno**, produzido no Brasil por instituições como o **Instituto Butantan**. Remédio caseiro atrasa o socorro.'],
    ['sec', 'Para não ter surpresas'],
    ['lista', ['Use calçado fechado e calça comprida na trilha.', 'Não ponha a mão em buracos, troncos ocos ou montes de folhas.', 'Sacuda sapatos e roupas deixados do lado de fora.', 'Fique na trilha marcada.', 'Nunca mate o bicho: cobras controlam ratos e fazem parte da mata.']],
    ['pensar', ['Por que é melhor se afastar do que tentar matar uma cobra?']]
  ],
  chaves: { bicho: ['Jararaca', 'Coral-verdadeira', 'Aranha-armadeira', 'jataí'], coisa: ['soro antiveneno', 'torniquete', 'calçado fechado'] },
  perguntas: [
    ['Que cobra mais causa acidentes no Sudeste?', 'Jararaca', ['Coral-verdadeira', 'Sucuri', 'Cobra-cega']],
    ['Qual é o tratamento para picada de cobra peçonhenta?', 'Soro antiveneno no hospital', ['Torniquete', 'Chupar o veneno', 'Pasta de dente']],
    ['O que NÃO se deve fazer após uma picada de cobra?', 'Fazer torniquete', ['Lavar com água e sabão', 'Ir ao hospital', 'Manter a calma']],
    ['Qual número chama o SAMU?', '192', ['190', '100', '911']],
    ['Onde a aranha-armadeira gosta de se esconder?', 'Em lugares escuros, como sapatos e entulho', ['No alto do céu', 'Dentro do mar', 'Em lâmpadas acesas']],
    ['Como reconhecer a jararaca?', 'Marrom, com desenhos em "V" invertido', ['Azul com bolinhas', 'Anéis vermelhos, pretos e brancos', 'Verde-limão brilhante']],
    ['O que fazer ao ver uma cobra coral?', 'Afastar-se sem tentar diferenciar', ['Pegar com a mão', 'Tentar matar', 'Levar para casa']],
    ['Que instituto produz soro antiveneno no Brasil?', 'Instituto Butantan', ['Projeto TAMAR', 'Fundart', 'IBGE']],
    ['Por que não matar cobras?', 'Elas controlam ratos e fazem parte da mata', ['Porque são de estimação', 'Porque são todas inofensivas', 'Porque viram pássaros']]
  ],
  vf: [['Torniquete ajuda em picada de cobra.', false, 'Piora a lesão. O certo é ir rápido ao hospital.'], ['A abelha jataí não tem ferrão.', true], ['Cobras atacam pessoas por maldade.', false, 'Elas só se defendem.']],
  fontes: [['Ministério da Saúde — Acidentes ofídicos: primeiros socorros', 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos'], ['Instituto Butantan — Animais peçonhentos', 'https://butantan.gov.br/']]
});

paginaConteudo('n_mergulho', {
  cat: 'natureza', tit: 'Mergulho: o mundo embaixo d\'água', sub: 'Ilhas, peixes de costão e o coral-sol', arte: 'mero', foto: 'couves',
  intro: 'Em volta das ilhas de Ubatuba, os costões rochosos abrigam peixes coloridos, polvos, ouriços e tartarugas. Os pontos mais citados para mergulho são a **Ilha Anchieta**, a **Ilha das Couves**, o **Mar Virado** e o **Ilhote do Sul**.',
  simples: ['Pontos famosos: **Ilha Anchieta**, **Couves**, **Mar Virado** e **Ilhote do Sul**.', 'Depois de **chuva forte** a água fica turva.', 'A Ilha das Couves tem **limite de visitantes por dia**.', 'O **coral-sol** é invasor e ameaça os costões.'],
  blocos: [
    ['p', 'Ubatuba não tem recifes de coral como o Nordeste. Aqui o "jardim" do fundo é o **costão rochoso**: pedras cobertas de algas, esponjas, zoantídeos e pequenos corais, onde vivem muitos peixes.'],
    ['tabela', { cab: ['Lugar', 'Como chegar', 'Atenção'], lin: [
      ['Ilha Anchieta', 'Barco do Saco da Ribeira, do Lázaro ou da Enseada', 'Parque estadual: siga as regras'],
      ['Ilha das Couves', 'Barco saindo de Picinguaba (norte)', 'Acesso controlado, com limite diário; fica fundo em poucos passos'],
      ['Mar Virado', 'Barco, no sul', 'Mar aberto: só com operadora'],
      ['Ilhote do Sul', 'Barco, no sul', 'Ponto citado por operadoras']
    ] }],
    ['nota', 'A visibilidade piora depois de chuvas fortes, comuns no verão, porque os rios levam terra para o mar.'],
    ['sec', 'Quem você pode ver'],
    ['cards', [
      { t: 'Peixe-borboleta', sci: 'Chaetodon striatus', foto: 'borboletapeixe', d: 'Achatado, branco com faixas escuras. Come pequenos animais dos costões.' },
      { t: 'Sargentinho', sci: 'Abudefduf saxatilis', foto: 'sargentinho', d: 'Listras pretas e amarelas, como a farda de um sargento. Defende seu pedaço de pedra.' },
      { t: 'Frade', sci: 'Pomacanthus paru', foto: 'frade', d: 'Preto com bordas amarelas; os jovens têm faixas amarelas. Come esponjas e algas.' },
      { t: 'Budião', sci: 'Sparisoma', foto: 'budiao', d: 'Colorido, com "bico" que raspa algas das pedras. Pode trocar de cor ao crescer.' },
      { t: 'Mero', sci: 'Epinephelus itajara', arte: 'mero', foto: 'mero', d: 'Gigante e manso. Pescar mero é proibido no Brasil.', link: 'n_bichos_mar' },
      { t: 'Cavalo-marinho', sci: 'Hippocampus reidi', arte: 'cavalo', foto: 'cavalo', d: 'Nada em pé e se segura em algas com a cauda. O macho carrega os filhotes.' },
      { t: 'Polvo', sci: 'Octopus vulgaris', arte: 'polvo', foto: 'polvo', d: 'Muda de cor e de textura para se esconder entre as pedras.' },
      { t: 'Ouriço-do-mar', foto: 'ourico', d: 'Cheio de espinhos, raspa algas das pedras. Pisar nele dói: use sapatilha.' },
      { t: 'Coral-sol', sci: 'Tubastraea coccinea', arte: 'coralSol', foto: 'coralsol', d: 'Laranja e bonito, mas **invasor**: chegou em plataformas e cascos de navios e toma o lugar das espécies nativas.', link: 'n_ameacas' }
    ]],
    ['sec', 'Regras do bom mergulhador'],
    ['lista', ['Mergulho com cilindro só com operadora credenciada e curso.', 'Não toque, não pise e não leve nada do fundo.', 'Não alimente os peixes.', 'Use protetor solar que não agrida o mar, ou camiseta de lycra.', 'Fique longe da rota de barcos e use boia sinalizadora.']],
    ['pensar', ['Por que uma espécie bonita, como o coral-sol, pode ser um problema?']]
  ],
  chaves: { lugar: ['Ilha Anchieta', 'Ilha das Couves', 'Mar Virado', 'Ilhote do Sul', 'Picinguaba', 'Saco da Ribeira'], bicho: ['Peixe-borboleta', 'Sargentinho', 'Frade', 'Budião', 'Mero', 'Cavalo-marinho', 'Polvo', 'Coral-sol'] },
  perguntas: [
    ['Que tipo de ambiente forma o "jardim" submarino de Ubatuba?', 'O costão rochoso', ['Grandes recifes de coral', 'Geleiras', 'Dunas de areia']],
    ['De onde sai o barco para a Ilha das Couves?', 'Picinguaba', ['Saco da Ribeira', 'Maranduba', 'Caçandoca']],
    ['O que deixa a água turva para mergulho?', 'Chuvas fortes', ['Lua cheia', 'Vento frio', 'Muitos peixes']],
    ['Que peixe tem listras como a farda de um sargento?', 'Sargentinho', ['Frade', 'Mero', 'Budião']],
    ['Qual destes é invasor nos costões?', 'Coral-sol', ['Cavalo-marinho', 'Polvo', 'Peixe-borboleta']],
    ['Que peixe gigante é proibido pescar no Brasil?', 'Mero', ['Sargentinho', 'Tainha', 'Sardinha']],
    ['Quem carrega os filhotes no cavalo-marinho?', 'O macho', ['A fêmea', 'Os avós', 'Ninguém']],
    ['Qual é a regra para o fundo do mar?', 'Não tocar e não levar nada', ['Levar conchas de lembrança', 'Alimentar os peixes', 'Pisar nos corais']],
    ['Que peixe tem "bico" para raspar algas?', 'Budião', ['Sargentinho', 'Mero', 'Peixe-borboleta']]
  ],
  vf: [['Ubatuba tem grandes recifes de coral como o Nordeste.', false, 'Aqui predominam os costões rochosos.'], ['A Ilha das Couves tem limite diário de visitantes.', true], ['Alimentar peixes faz bem a eles.', false, 'Muda o comportamento e a dieta natural.']],
  fontes: [['Catraca Livre — lugares para mergulhar perto de SP e RJ', 'https://catracalivre.com.br/rede/7-lugares-para-mergulhar-proximos-de-sao-paulo-e-do-rio/'], ['Gazeta SP — ilhas do litoral norte', 'https://www.gazetasp.com.br/gazeta-mais/curiosidades/6-ilhas-paradisiacas-para-conhecer-no-litoral-norte-de-sp/'], ['Semil SP — Ilha Anchieta', 'https://semil.sp.gov.br/12/ferias-nos-parques-ilha-anchieta/'], ['Grupo Dicas — batismo de mergulho em Ubatuba', 'https://www.grupodicas.com/?p=325839']]
});

paginaConteudo('n_frutas', {
  cat: 'natureza', tit: 'Frutas da Mata Atlântica', sub: 'Cambuci, grumixama, uvaia, cambucá e mais', arte: 'jucara', foto: 'grumixama',
  intro: 'A Mata Atlântica tem frutas nativas que quase não aparecem no mercado. Plantar essas árvores alimenta pessoas e bichos.',
  simples: ['**Cambuci**, **grumixama**, **uvaia**, **cambucá** e **pitanga** são da mesma família da goiaba.', 'Os frutos da **juçara** alimentam muitas aves.', 'Plantar frutíferas nativas ajuda a fauna.', 'Nunca corte a juçara para tirar palmito.'],
  blocos: [
    ['p', 'Muitas frutas da mata são da família **Myrtaceae**, a mesma da goiaba e da jabuticaba. São árvores que florescem, dão fruto e atraem aves, morcegos e macacos, que espalham as sementes.'],
    ['cards', [
      { t: 'Cambuci', sci: 'Campomanesia phaea', foto: 'cambucifruta', d: 'Verde, em forma de disco, bem azedo. Vai bem em sucos, doces e cachaça. O nome lembraria um pote de barro tupi [[trad]].', tags: ['Myrtaceae'] },
      { t: 'Grumixama', sci: 'Eugenia brasiliensis', foto: 'grumixama', d: 'Parece uma cereja roxa-escura, doce. A árvore tem folhas brilhantes.', tags: ['Myrtaceae'] },
      { t: 'Uvaia', sci: 'Eugenia pyriformis', foto: 'uvaia', d: 'Amarela, perfumada e azedinha. Ótima para suco.', tags: ['Myrtaceae'] },
      { t: 'Cambucá', sci: 'Plinia edulis', foto: 'cambuca', d: 'Amarelo-alaranjado, nasce grudado no tronco, como a jabuticaba. Ficou raro.', tags: ['Myrtaceae', 'rara'] },
      { t: 'Pitanga', sci: 'Eugenia uniflora', foto: 'pitanga', d: 'Vermelha e com gomos. Comum na restinga e nos quintais.', tags: ['restinga'] },
      { t: 'Juçara', sci: 'Euterpe edulis', arte: 'jucara', foto: 'jucara', d: 'Palmeira cujos frutos roxos alimentam tucanos, sabiás e jacus. A polpa é parecida com o açaí; o corte para palmito mata a planta.', tags: ['ameaçada'], link: 'n_plantas' }
    ]],
    ['destaque', 'Colher e vender a **polpa** da juçara mantém a palmeira viva. Cortar a palmeira para tirar **palmito** mata a planta e é proibido sem autorização.'],
    ['pensar', ['Por que essas frutas quase não aparecem nos supermercados?', 'Que fruta nativa você plantaria na escola?']]
  ],
  chaves: { fruta: ['Cambuci', 'Grumixama', 'Uvaia', 'Cambucá', 'Pitanga', 'Juçara'] },
  perguntas: [
    ['De que família é a maioria dessas frutas?', 'Myrtaceae, a da goiaba', ['Das gramíneas', 'Dos cactos', 'Dos pinheiros']],
    ['Que fruta parece uma cereja roxa-escura?', 'Grumixama', ['Uvaia', 'Cambuci', 'Pitanga']],
    ['Que fruta nasce grudada no tronco, como a jabuticaba?', 'Cambucá', ['Pitanga', 'Uvaia', 'Cambuci']],
    ['Que fruta verde em forma de disco é bem azeda?', 'Cambuci', ['Grumixama', 'Juçara', 'Cambucá']],
    ['O que mata a palmeira juçara?', 'O corte para tirar palmito', ['Colher os frutos', 'Fazer polpa', 'A chuva']],
    ['Que bichos espalham sementes das frutas da mata?', 'Aves, morcegos e macacos', ['Só peixes', 'Nenhum', 'Só formigas do mar']],
    ['Que fruta vermelha com gomos é comum na restinga?', 'Pitanga', ['Cambucá', 'Uvaia', 'Grumixama']],
    ['Qual fruta amarela e perfumada é ótima para suco?', 'Uvaia', ['Juçara', 'Cambuci', 'Grumixama']]
  ],
  vf: [['Colher os frutos da juçara mata a palmeira.', false, 'O que mata é o corte para palmito.'], ['A grumixama é da mesma família da goiaba.', true]],
  fontes: [['Embrapa — frutas nativas da Mata Atlântica', 'https://www.embrapa.br/'], ['Flora e Funga do Brasil (JBRJ)', 'https://floradobrasil.jbrj.gov.br/']]
});

paginaConteudo('g_guia_praias', {
  cat: 'geografia', tit: 'Guia das praias', sub: 'Mar calmo, ondas e acesso', arte: 'praia', foto: 'praiagrande',
  intro: 'Cada praia tem um jeito. Este guia junta o que dizem os guias de turismo, mas o mar muda: **confira sempre a bandeira dos guarda-vidas e a balneabilidade**.',
  simples: ['Mar calmo: **Lázaro**, **Domingas Dias**, **Maranduba**, lado direito do **Félix**.', 'Ondas fortes: **Itamambuca**, **Vermelha do Norte**, **Praia Dura**.', 'A **Lagoinha** pode ter mar agitado.', 'A **CETESB** diz se a água está própria para banho.'],
  blocos: [
    ['tabela', { cab: ['Praia', 'Mar (em geral)', 'Bom para'], lin: [
      ['Félix (Norte)', 'Calmo no canto direito; ondas no esquerdo', 'Banho e surfe'],
      ['Itamambuca (Norte)', 'Ondas constantes', 'Surfe'],
      ['Vermelha do Norte (Norte)', 'Ondas fortes e tubulares', 'Surfistas experientes'],
      ['Grande (Sul)', 'Boas ondas para surfe', 'Movimento e quiosques'],
      ['Enseada (Sul)', 'Baía abrigada', 'Família e canoas'],
      ['Lázaro (Sul)', 'Calmo e raso', 'Crianças'],
      ['Domingas Dias (Sul)', 'Calmo, "piscina"', 'Crianças'],
      ['Praia Dura (Sul)', 'Ondas mais fortes', 'Surfe'],
      ['Lagoinha (Sul)', 'Fontes divergem: calmo ou de tombo [[div]]', 'Família, com atenção'],
      ['Maranduba (Sul)', 'Geralmente calmo e raso', 'Crianças']
    ] }],
    ['nota', 'Em todas: o mar pode mudar com vento e ressaca. Mar "de tombo" é aquele que fica fundo logo na beira.'],
    ['sec', 'Antes de entrar no mar'],
    ['lista', ['Procure a bandeira: **vermelha** é perigo, não entre.', 'Nade perto de um posto de guarda-vidas.', 'Corrente de retorno: se for puxado, **não nade contra**; nade paralelo à praia e acene pedindo ajuda.', 'Veja o boletim de balneabilidade da **CETESB** (ruim depois de chuva).', 'Crianças sempre com um adulto olhando, mesmo no raso.', 'Emergência no mar: **193**.']],
    ['pensar', ['Por que a mesma praia pode estar boa num dia e perigosa no outro?']]
  ],
  chaves: { praia: ['Félix', 'Itamambuca', 'Vermelha do Norte', 'Lázaro', 'Domingas Dias', 'Praia Dura', 'Lagoinha', 'Maranduba', 'Enseada'] },
  perguntas: [
    ['Qual praia é referência de surfe com ondas constantes?', 'Itamambuca', ['Domingas Dias', 'Lázaro', 'Maranduba']],
    ['Qual destas costuma ter mar calmo e raso, bom para crianças?', 'Lázaro', ['Vermelha do Norte', 'Praia Dura', 'Itamambuca']],
    ['Na Praia do Félix, de que lado o mar é mais calmo?', 'Do lado direito', ['Do lado esquerdo', 'Nenhum', 'No meio, sempre com ondas']],
    ['O que significa bandeira vermelha?', 'Perigo: não entre no mar', ['Água quente', 'Praia limpa', 'Hora do almoço']],
    ['O que fazer se for puxado por corrente de retorno?', 'Nadar paralelo à praia e pedir ajuda', ['Nadar contra a corrente', 'Mergulhar fundo', 'Tirar a roupa']],
    ['Quem informa se a água está própria para banho?', 'CETESB', ['TAMAR', 'IBGE', 'Câmara Municipal']],
    ['Quando a balneabilidade costuma piorar?', 'Depois de chuva', ['Em dia de sol', 'De madrugada', 'Na lua cheia']],
    ['Qual é o telefone dos Bombeiros?', '193', ['192', '190', '181']],
    ['Que praia tem ondas fortes e tubulares, para surfistas experientes?', 'Vermelha do Norte', ['Domingas Dias', 'Maranduba', 'Enseada']]
  ],
  vf: [['Mar de tombo é aquele que fica fundo logo na beira.', true], ['Contra corrente de retorno, o certo é nadar direto para a areia com força.', false, 'O certo é nadar paralelo à praia.']],
  fontes: [['Secretaria Municipal de Turismo de Ubatuba — Praias', 'https://turismo.ubatuba.sp.gov.br/praias/'], ['Jovem Pan — melhores praias de Ubatuba para cada viajante', 'https://jovempan.com.br/brasil/as-melhores-praias-de-ubatuba-para-cada-tipo-de-viajante/'], ['DCI — praias para crianças no litoral norte', 'https://www.dci.com.br/dci-sp/conheca-11-praias-para-criancas-no-litoral-norte-de-sp/71668/amp'], ['Viagens e Caminhos — praias de Ubatuba', 'https://www.viagensecaminhos.com/ubatuba-sp/'], ['São Paulo Secreto — praias em Ubatuba', 'https://saopaulosecreto.com/praias-em-ubatuba/'], ['CETESB — balneabilidade das praias', 'https://cetesb.sp.gov.br/praias/']]
});

paginaConteudo('p_tpa', {
  cat: 'politica', tit: 'A taxa ambiental (TPA)', sub: 'O que é, quanto custa e para onde vai', arte: 'balanca',
  intro: 'A **Taxa de Preservação Ambiental (TPA)** é cobrada de veículos de visitantes que entram em Ubatuba. Foi criada pela **Lei municipal nº 4.049/2017** e começou a ser cobrada em **fevereiro de 2023**.',
  simples: ['A TPA foi criada por lei em **2017**.', 'A cobrança começou em **fevereiro de 2023**.', 'Em 2025, o **carro** pagava **R$ 13,73** e a **moto R$ 3,69**.', 'Moradores cadastrados são isentos.'],
  blocos: [
    ['p', 'A ideia é que o visitante ajude a pagar os custos que o turismo traz: lixo, limpeza de praias, fiscalização e proteção da natureza. Câmeras leem a placa do carro e a taxa é paga pela internet.'],
    ['tabela', { cab: ['Veículo', 'No início (2023)', 'Em 2025'], lin: [
      ['Moto', 'R$ 3,50', 'R$ 3,69'],
      ['Carro', 'R$ 13,00', 'R$ 13,73'],
      ['Ônibus', 'R$ 92,00', 'cerca de R$ 98 [[div]]']
    ] }],
    ['nota', 'Os valores são corrigidos todo ano pela inflação (IGP-M). Em 2025 o reajuste foi de 5,59%. Um projeto para aumentar bem mais a taxa foi retirado da Câmara para reanálise. Confira o valor do ano no site oficial antes de viajar.'],
    ['dois', { tema: 'A TPA é uma boa ideia?', fatos: ['Arrecadou cerca de R$ 20 milhões em 2023, segundo reportagens.', 'Outras cidades do litoral também cobram taxas parecidas.'],
      a: { t: 'A favor', itens: ['Quem visita ajuda a pagar a limpeza e a fiscalização.', 'Dinheiro carimbado para o meio ambiente.'] },
      b: { t: 'Contra', itens: ['Pode afastar turistas e prejudicar o comércio.', 'Falta transparência sobre onde o dinheiro é usado, dizem críticos.'] } }],
    ['pensar', ['Se você fosse vereador, em que gastaria o dinheiro da TPA?']]
  ],
  chaves: { lei: ['Lei municipal nº 4.049/2017'], valor: ['R$ 13,73', 'R$ 3,69', 'R$ 92,00'], indice: ['IGP-M'] },
  perguntas: [
    ['Qual lei criou a TPA?', 'Lei municipal nº 4.049/2017', ['Lei Áurea', 'Constituição de 1988', 'Lei nº 163/1948']],
    ['Quando começou a cobrança da TPA?', 'Fevereiro de 2023', ['Janeiro de 1990', 'Julho de 2017', 'Ainda não começou']],
    ['Quanto o carro pagava de TPA em 2025?', 'R$ 13,73', ['R$ 1,37', 'R$ 137,30', 'Nada']],
    ['Quanto a moto pagava de TPA em 2025?', 'R$ 3,69', ['R$ 13,73', 'R$ 36,90', 'R$ 92,00']],
    ['Qual índice corrige a TPA todo ano?', 'IGP-M', ['Preço do peixe', 'Número de turistas', 'Altura da maré']],
    ['Como o carro é identificado?', 'Câmeras leem a placa', ['Pelo cheiro', 'Pela cor', 'Por sorteio']],
    ['Quem é isento da TPA?', 'Moradores cadastrados', ['Todos os turistas', 'Carros novos', 'Ninguém']],
    ['Para que serve a TPA?', 'Ajudar a pagar custos ambientais do turismo', ['Pagar festas particulares', 'Construir aeroporto', 'Comprar barcos de corrida']]
  ],
  vf: [['A TPA é cobrada desde fevereiro de 2023.', true], ['O valor da TPA nunca muda.', false, 'É corrigido todo ano pelo IGP-M.']],
  fontes: [['Lei municipal nº 4.049/2017', 'https://www.ubatuba.sp.gov.br/diariooficial/lei_2017_4049'], ['Garagem 360 — valores e reajuste de 2025', 'https://garagem360.com.br/?p=303778'], ['Jovem Pan — início da cobrança (2023)', 'https://jovempan.com.br/noticias/brasil/ubatuba-comeca-a-cobrar-taxa-para-entrada-de-veiculos-de-turistas-nesta-quarta-veja-valores.html'], ['Band — projeto de aumento arquivado', 'https://www.band.com.br/economia/ubatuba-arquiva-projeto-de-lei-que-previa-aumento-da-tpa-entenda']]
});

/* links para as páginas novas */
(function () {
  ['g_praias', 'g_guia_praias'].forEach(function (id) { var D = CONTEUDOS[id]; if (D) D.blocos.push(['html', '<button class="btn bloco" data-go="praias102" data-push="1" style="margin:6px 0 14px">' + ic('onda') + '<span>Ver todas as 102 praias, com filtros</span></button>']); });
  if (CONTEUDOS.g_praias) CONTEUDOS.g_praias.fontes.push(['Secretaria Municipal de Turismo de Ubatuba — Praias (lista com 102 praias)', 'https://turismo.ubatuba.sp.gov.br/praias/']);
  var D = CONTEUDOS.n_aves_migracao;
  if (D) D.blocos.push(['destaque', 'Veja também a página **Aves de Ubatuba**, com 16 espécies da mata, da praia e do mar.']);
})();
