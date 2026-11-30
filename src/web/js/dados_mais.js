'use strict';
/* ===== Conteúdo da rodada 3: personagens, aves e migração, manguezal, surfe, línguas, leis e participação ===== */

paginaConteudo('h_personagens', {
  cat: 'historia', tit: 'Personagens de Ubatuba', sub: 'Pessoas que marcaram a história da cidade', arte: 'rAnchieta',
  intro: 'Da aldeia de Iperoig às ondas da Itamambuca, algumas pessoas deixaram sua marca em Ubatuba.',
  simples: ['**Cunhambebe** foi um chefe tupinambá famoso.', '**Hans Staden** foi prisioneiro aqui e escreveu um livro.', '**Anchieta** ficou como refém em 1563.', '**Filipe Toledo**, de Ubatuba, foi campeão mundial de surfe.'],
  blocos: [
    ['cards', [
      { t: 'Cunhambebe', arte: 'rCunhambebe', d: 'Chefe tupinambá muito temido no século XVI. Aparece no livro de Hans Staden.', tags: ['século XVI'], link: 'h_staden' },
      { t: 'Hans Staden', arte: 'rStaden', d: 'Artilheiro alemão, prisioneiro dos Tupinambá em 1554; publicou seu relato em 1557.', tags: ['1554'], link: 'h_staden' },
      { t: 'José de Anchieta', arte: 'rAnchieta', d: 'Jesuíta das Ilhas Canárias, refém em Iperoig em 1563; santo desde 2014.', tags: ['1563'], link: 'h_iperoig' },
      { t: 'Manuel da Nóbrega', arte: 'rNobrega', d: 'Chefe dos jesuítas no Brasil; liderou a negociação da Paz de Iperoig.', tags: ['1563'], link: 'h_iperoig' },
      { t: 'Jordão Homem da Costa', arte: 'rJordao', d: 'Capitão e ouvidor apontado pelo IBGE como fundador da localidade, que virou vila em 1637.', tags: ['1637'], link: 'h_fundacao' },
      { t: 'João Agostinho Stevenné', arte: 'rStevenne', d: 'Engenheiro francês que, segundo a Fundart, fundou a Fazenda Bom Retiro, na Lagoinha, em 1828.', tags: ['1828'], link: 'h_escravidao' },
      { t: 'José Alberto dos Santos', arte: 'rJoseAlberto', d: 'Primeiro prefeito eleito pelo voto direto, para 1948–1951.', tags: ['1948'], link: 'p_prefeitos' },
      { t: 'Ciccillo Matarazzo', arte: 'rCiccillo', d: 'Francisco Matarazzo Sobrinho, criador da Bienal de São Paulo, foi prefeito de Ubatuba nos anos 1960.', tags: ['1964'], link: 'p_prefeitos' },
      { t: 'Flavia Pascoal', arte: 'rFlavia', d: 'Eleita prefeita em 2020 e reeleita em 2024: a primeira prefeita reeleita da cidade.', tags: ['2021'], link: 'p_prefeitos' },
      { t: 'Filipe Toledo', arte: 'rFilipe', d: 'Surfista nascido em Ubatuba, campeão mundial em 2022 e 2023 — o primeiro brasileiro bicampeão em anos seguidos.', tags: ['2022'], link: 'c_surfe' }
    ]],
    ['destaque', 'Faltam aqui os muitos mestres de fandango, canoeiros, pescadores e lideranças quilombolas e guarani que mantêm a cultura viva. O app só cita nomes com fontes públicas.']
  ],
  chaves: { pessoa: ['Cunhambebe', 'Hans Staden', 'José de Anchieta', 'Manuel da Nóbrega', 'Jordão Homem da Costa', 'João Agostinho Stevenné', 'Ciccillo Matarazzo', 'Flavia Pascoal', 'Filipe Toledo'] },
  perguntas: [
    ['Qual destes personagens foi campeão mundial de surfe?', 'Filipe Toledo', ['Hans Staden', 'Manuel da Nóbrega', 'Jordão Homem da Costa']],
    ['Qual personagem criou a Bienal de São Paulo e foi prefeito de Ubatuba?', 'Ciccillo Matarazzo', ['Flavia Pascoal', 'José Alberto dos Santos', 'Filipe Toledo']],
    ['Quem foi o engenheiro francês ligado à Fazenda Bom Retiro?', 'João Agostinho Stevenné', ['Hans Staden', 'Villegaignon', 'Anchieta']],
    ['Qual personagem era chefe tupinambá?', 'Cunhambebe', ['Nóbrega', 'Stevenné', 'Jordão Homem da Costa']],
    ['Quem foi a primeira prefeita reeleita de Ubatuba?', 'Flavia Pascoal', ['Maria Bonita', 'Chiquinha Gonzaga', 'Anita Garibaldi']],
    ['Em que anos Filipe Toledo foi campeão mundial?', '2022 e 2023', ['1995 e 1996', '2007 e 2008', '2014 e 2015']],
    ['Quem liderou a negociação da Paz de Iperoig?', 'Manuel da Nóbrega', ['Hans Staden', 'Cunhambebe', 'Ciccillo Matarazzo']],
    ['Quem foi o primeiro prefeito eleito pelo voto direto?', 'José Alberto dos Santos', ['Flavia Pascoal', 'Délcio Sato', 'Filipe Toledo']]
  ],
  vf: [['Filipe Toledo nasceu em Ubatuba.', true], ['Cunhambebe foi um padre jesuíta.', false, 'Foi um chefe tupinambá.']],
  quem: [['Filipe Toledo', ['Nasci em Ubatuba.', 'Sou surfista.', 'Fui campeão mundial em 2022 e 2023.'], 'rFilipe'], ['Ciccillo Matarazzo', ['Fui empresário em São Paulo.', 'Criei a Bienal de São Paulo.', 'Fui prefeito de Ubatuba nos anos 1960.'], 'rCiccillo'], ['João Agostinho Stevenné', ['Fui engenheiro e vim da França.', 'Fundei uma fazenda na Lagoinha.', 'Dela restam as ruínas de um engenho.'], 'rStevenne'], ['Flavia Pascoal', ['Fui eleita em 2020.', 'Fui reeleita em 2024.', 'Sou a primeira prefeita reeleita de Ubatuba.'], 'rFlavia'], ['Jordão Homem da Costa', ['Fui capitão e ouvidor.', 'O IBGE me aponta como fundador.', 'A vila nasceu em 1637.'], 'rJordao']],
  fontes: [['Gazeta SP — "Ubatuba em festa: Filipe Toledo é campeão mundial"', 'https://www.gazetasp.com.br/cotidiano/ubatuba-em-festa-filipe-toledo-e-campeao-mundial-de-surfe/1114574'], ['Correio Braziliense — título mundial de 2022', 'https://www.correiobraziliense.com.br/esportes/2022/09/5035511-filipe-toledo-conquista-titulo-do-circuito-mundial-de-surfe.html'], F_IBGE, ['O Guaruçá (UbaWeb) — prefeitos de Ubatuba', 'http://www.ubaweb.com/revista/g_mascara.php?grc=11153']]
});

paginaConteudo('n_aves_migracao', {
  cat: 'natureza', tit: 'Visitantes do mar', sub: 'Pinguins, baleias e aves que chegam e partem', arte: 'pinguim',
  intro: 'Todo ano, animais que viajam milhares de quilômetros passam pelo mar de Ubatuba. Alguns chegam cansados e precisam de ajuda.',
  simples: ['Entre **junho e setembro**, pinguins-de-magalhães chegam ao litoral norte.', 'Muitos chegam **fracos e com fome**.', 'Se achar um pinguim, **não toque e não devolva ao mar**: ligue para o resgate.', 'Baleias-jubarte passam no inverno e na primavera.'],
  blocos: [
    ['cards', [
      { t: 'Pinguim-de-magalhães', sci: 'Spheniscus magellanicus', arte: 'pinguim', d: 'Vive no sul da América do Sul. Entre **junho e setembro**, jovens seguem correntes frias e chegam ao litoral norte paulista. Muitos chegam exaustos e desnutridos.', tags: ['inverno', 'migração'], onde: 'Praias no inverno — em 2026, um foi resgatado na Praia das Toninhas.' },
      { t: 'Baleia-jubarte', sci: 'Megaptera novaeangliae', arte: 'baleia', d: 'Viaja da Antártida para áreas de reprodução mais ao norte e passa pela costa paulista.', tags: ['inverno', 'migração'] },
      { t: 'Fragata', sci: 'Fregata magnificens', arte: 'fragata', d: 'Plana por horas sem bater as asas; faz ninhos em ilhas do litoral norte, como Alcatrazes.', tags: ['ave marinha'] },
      { t: 'Atobá-pardo', sci: 'Sula leucogaster', arte: 'atoba', d: 'Mergulha de cabeça para pescar.', tags: ['ave marinha'] },
      { t: 'Trinta-réis', arte: 'gaivota', d: 'Aves parecidas com pequenas gaivotas, de bico fino; algumas espécies migram de outros continentes.', tags: ['ave marinha', 'migração'] },
      { t: 'Tartaruga-verde', sci: 'Chelonia mydas', arte: 'tartaruga', d: 'Jovens chegam para comer algas e crescer; adultas migram para desovar em ilhas oceânicas.', tags: ['migração'], link: 'h_hoje' }
    ]],
    ['sec', 'Achou um animal marinho na praia?'],
    ['lista', ['**Não toque** e não deixe cães chegarem perto.', '**Não devolva ao mar** e não dê comida nem água.', 'Faça sombra, se possível, e mantenha as pessoas afastadas.', 'Ligue para o resgate do Instituto Argonauta / PMP-BS: **0800 642 3341**.']],
    ['p', 'O **Instituto Argonauta**, de Ubatuba, faz o resgate e a reabilitação de animais marinhos no litoral norte. Em 2026, até o fim de junho, o instituto já tinha registrado **128 ocorrências** de pinguins na região, **28** deles vivos.'],
    ['termos', [['Migração', 'Viagem regular de animais entre lugares diferentes, conforme a estação do ano.'], ['Reabilitação', 'Cuidado de um animal ferido ou fraco até ele poder voltar à natureza.']]]
  ],
  chaves: { bicho: ['Pinguim-de-magalhães', 'Baleia-jubarte', 'Fragata', 'Atobá-pardo', 'Trinta-réis', 'Tartaruga-verde'], instituicao: ['Instituto Argonauta'], lugar: ['Alcatrazes', 'Praia das Toninhas', 'Antártida'], conceito: ['migração', 'reabilitação'] },
  perguntas: [
    ['Em que época os pinguins-de-magalhães chegam ao litoral norte paulista?', 'Entre junho e setembro', ['Entre dezembro e fevereiro', 'Só no Carnaval', 'Nunca chegam']],
    ['O que fazer ao encontrar um pinguim na praia?', 'Não tocar e ligar para o resgate', ['Devolver logo ao mar', 'Dar sardinha e água', 'Levar para casa']],
    ['Qual instituição de Ubatuba resgata animais marinhos?', 'Instituto Argonauta', ['Condephaat', 'Fundart', 'Câmara Municipal']],
    ['Qual é o telefone de resgate de animais marinhos citado no app?', '0800 642 3341', ['190', '0800 000 0000', '193']],
    ['Em qual praia de Ubatuba um pinguim foi resgatado em junho de 2026?', 'Toninhas', ['Itamambuca', 'Camburi', 'Lagoinha']],
    ['O que é migração?', 'Viagem regular de animais conforme a estação do ano', ['Mudança de cor das penas', 'Tipo de rede de pesca', 'Festa caiçara']],
    ['Em qual ilha do litoral norte as fragatas fazem ninhos?', 'Alcatrazes', ['Ilha das Couves', 'Ilha do Prumirim', 'Ilha Comprida']],
    ['Por que muitos pinguins chegam fracos ao litoral paulista?', 'Chegam exaustos e desnutridos após a viagem', ['Porque comem demais', 'Porque o mar é doce', 'Porque são muito velhos']]
  ],
  vf: [['Devolver o pinguim ao mar é a melhor ajuda.', false, 'Não se deve devolver: ligue para o resgate.'], ['A chegada de pinguins ao litoral norte é um fenômeno anual.', true]],
  quem: [['Pinguim-de-magalhães', ['Vivo no sul da América do Sul.', 'Chego ao litoral paulista no inverno.', 'Se me achar, ligue para o resgate.'], 'pinguim']],
  fontes: [['Band Vale — pinguim resgatado na Praia das Toninhas (2026)', 'https://www.band.com.br/band-vale/noticias/pinguim-de-magalhaes-e-resgatado-na-praia-das-toninhas-em-ubatuba-202606301523'], ['Gazeta SP — pinguins no litoral de SP exigem cuidado', 'https://www.gazetasp.com.br/cotidiano/pinguins-surgem-litoral-sp-exigem-cuidado-especial/'], ['APA Marinha do Litoral Norte — GT Cetáceos', 'https://sigam.ambiente.sp.gov.br/sigam3/Repositorio/511/Documentos/APAM_LN/GTCetaceos_out2019_Sugestoes_justificativas_para_o_zoneamento_e_programas_de_gestao_do_plano_de_manejo_APAMLN.pdf']]
});

paginaConteudo('n_manguezal', {
  cat: 'natureza', tit: 'Manguezal', sub: 'O berçário do mar na foz dos rios', arte: 'manguezal',
  intro: 'Onde os rios de Ubatuba encontram o mar, cresce o manguezal: uma floresta de água salobra cheia de vida.',
  simples: ['O **manguezal** cresce onde o rio encontra o mar.', 'É o **berçário** de peixes, camarões e caranguejos.', 'Ubatuba tem mangues em vários rios, como o **Itamambuca** e o **Puruba**.', 'Os manguezais da cidade são protegidos pela **APA Marinha**.'],
  blocos: [
    ['p', 'No manguezal, a água é **salobra** (meio doce, meio salgada) e o chão é de lama, que fica coberta ou descoberta com a maré. Poucas árvores aguentam isso: as **árvores de mangue**.'],
    ['cards', [
      { t: 'Mangue-vermelho', sci: 'Rhizophora mangle', arte: 'mangue', d: 'Raízes em arco, como pernas, que seguram a árvore na lama.', tags: ['árvore'] },
      { t: 'Caranguejo-uçá', sci: 'Ucides cordatus', arte: 'caranguejo', d: 'Vive em tocas na lama do mangue e come folhas caídas.', tags: ['crustáceo'] },
      { t: 'Guaiamum', sci: 'Cardisoma guanhumi', arte: 'caranguejo', d: 'Caranguejo azulado, ameaçado de extinção.', tags: ['ameaçado'] }
    ]],
    ['sec', 'Os manguezais de Ubatuba'],
    ['p', 'O plano da **APA Marinha do Litoral Norte** inclui os manguezais dos rios **Indaiá, Grande, Tavares, Acaraú, Maranduba, Ubatumirim, Onça, Puruba, Prumirim, Itamambuca, Comprido e Escuro** [[ok]], por seu papel de berçário e na cadeia alimentar marinha.'],
    ['p', 'No Núcleo Picinguaba, estudos descrevem os manguezais dos rios **Picinguaba** e da **Fazenda** como de solo arenoso, com pouca lama. Pesquisadores já registraram **77 espécies de briófitas** (musgos e hepáticas) em manguezais de Ubatuba.'],
    ['destaque', 'Cerca de três em cada quatro espécies de peixes de interesse para a pesca passam parte da vida em estuários e mangues. Proteger o mangue é proteger a pesca.'],
    ['termos', [['Salobra', 'Água com um pouco de sal, mistura de rio e mar.'], ['Maré', 'Subida e descida do nível do mar ao longo do dia.'], ['Briófitas', 'Plantas pequenas sem flores, como musgos e hepáticas.']]]
  ],
  chaves: { rio: ['Indaiá', 'Itamambuca', 'Puruba', 'Escuro', 'Maranduba', 'Picinguaba'], bicho: ['Caranguejo-uçá', 'Guaiamum'], planta: ['Mangue-vermelho', 'briófitas'], conceito: ['salobra', 'berçário', 'maré'], instituicao: ['APA Marinha do Litoral Norte'] },
  perguntas: [
    ['Como é a água do manguezal?', 'Salobra, mistura de rio e mar', ['Totalmente doce', 'Mais salgada que o mar', 'Gelada como neve']],
    ['Por que o manguezal é chamado de berçário?', 'Muitos peixes, camarões e caranguejos nascem e crescem ali', ['Porque tem muitos ninhos de aves', 'Porque é onde nascem as árvores da serra', 'Porque tem hospital']],
    ['Qual destes rios de Ubatuba tem manguezal protegido pela APA Marinha?', 'Itamambuca', ['Tietê', 'Paraíba do Sul', 'Amazonas']],
    ['Que caranguejo vive em tocas na lama e come folhas?', 'Caranguejo-uçá', ['Siri-azul', 'Ermitão', 'Caranguejo-de-coco']],
    ['Quantas espécies de briófitas foram registradas em manguezais de Ubatuba?', '77', ['7', '770', '1']],
    ['Como é o solo dos manguezais da Picinguaba e da Fazenda?', 'Arenoso, com pouca lama', ['Rochoso', 'De gelo', 'De asfalto']],
    ['O que é a maré?', 'Subida e descida do nível do mar ao longo do dia', ['Um tipo de onda gigante', 'Uma corrente de rio', 'Um vento forte']],
    ['Qual árvore do mangue tem raízes em arco?', 'Mangue-vermelho', ['Guapuruvu', 'Quaresmeira', 'Juçara']]
  ],
  vf: [['O manguezal é importante para a pesca.', true], ['Manguezais de Ubatuba estão fora de qualquer área protegida.', false, 'Vários estão incluídos na APA Marinha do Litoral Norte.']],
  fontes: [['APA Marinha do Litoral Norte — manguezais', 'https://sigam.ambiente.sp.gov.br/sigam3/Repositorio/511/Documentos/APAM_LN/APAMLN_Manguezal_final.pdf'], ['Rodriguésia (2007) — macroalgas de manguezais do Núcleo Picinguaba', 'https://archive.org/download/biostor-184105/biostor-184105.pdf'], ['Fundação Florestal — "Quem protege os manguezais"', 'https://smastr16.blob.core.windows.net/fundacaoflorestal/2024/08/Quem-protege-os-manguezais-1.pdf']]
});

paginaConteudo('c_surfe', {
  cat: 'cultura', tit: 'Surfe', sub: 'A Capital do Surfe e seus campeões', arte: 'surfeOnda',
  intro: 'Ubatuba é oficialmente a Capital do Surfe de São Paulo — e é a cidade de um bicampeão mundial.',
  simples: ['Ubatuba é a **Capital do Surfe** por lei estadual de **2007**.', '**Itamambuca** é a praia dos grandes campeonatos.', '**Filipe Toledo**, nascido em Ubatuba, foi campeão mundial em **2022 e 2023**.', 'A cidade tem escolinhas de surfe.'],
  blocos: [
    ['p', 'O título de **Capital do Surfe** foi dado primeiro pelo município, em **1995**, e depois pela **Lei estadual nº 12.718, de 2007**.'],
    ['p', 'As ondas de praias do norte, como **Itamambuca** e **Vermelha do Norte**, recebem campeonatos. Segundo a Assembleia Legislativa, a cidade tem escolinhas de surfe e é o berço de um campeão mundial.'],
    ['sec', 'Filipinho, bicampeão'],
    ['cards', [
      { t: 'Filipe Toledo', arte: 'rFilipe', d: 'Nascido em Ubatuba. Em **8 de setembro de 2022**, venceu Italo Ferreira na final do WSL Finals, em Trestles (EUA). Em **2023**, venceu o australiano Ethan Ewing e virou o primeiro brasileiro **bicampeão em anos seguidos**.', tags: ['2022', '2023'] },
      { t: 'Itamambuca', arte: 'surfeOnda', d: 'Praia do norte famosa pelos campeonatos.', tags: ['norte'], link: 'g_praias' }
    ]],
    ['destaque', 'Surfar também é cuidar do mar: respeite a vez dos outros na onda, leve seu lixo embora e evite surfar perto de rios depois de chuva forte.'],
    ['termos', [['WSL', 'World Surf League, a liga que organiza o circuito mundial de surfe.'], ['Prioridade', 'Regra do surfe que diz quem tem a vez de pegar a onda.']]]
  ],
  chaves: { pessoa: ['Filipe Toledo', 'Italo Ferreira', 'Ethan Ewing'], praia: ['Itamambuca', 'Vermelha do Norte'], lugar: ['Trestles'], coisa: ['Capital do Surfe', 'WSL', 'escolinhas de surfe'], lei: ['Lei estadual nº 12.718'] },
  perguntas: [
    ['Desde quando Ubatuba é Capital do Surfe por lei estadual?', '2007', ['1995', '2022', '1977']],
    ['Quem Filipe Toledo venceu na final de 2022?', 'Italo Ferreira', ['Gabriel Medina', 'Kelly Slater', 'Ethan Ewing']],
    ['Quem Filipe Toledo venceu na final de 2023?', 'Ethan Ewing', ['Italo Ferreira', 'Gabriel Medina', 'John John Florence']],
    ['Onde foi a final do título de 2022?', 'Trestles, nos EUA', ['Itamambuca', 'Saquarema', 'Havaí']],
    ['O que significa WSL?', 'World Surf League, a liga mundial de surfe', ['Uma marca de prancha', 'Uma praia do Havaí', 'Uma lei do surfe']],
    ['Qual praia do norte é famosa pelos campeonatos?', 'Itamambuca', ['Lagoinha', 'Enseada', 'Domingas Dias']],
    ['O que Filipe Toledo foi o primeiro brasileiro a conseguir?', 'Bicampeonato mundial em anos seguidos', ['Surfar no Rio Tietê', 'Atravessar o Atlântico de prancha', 'Ganhar uma Copa do Mundo de futebol']],
    ['Em que ano o município deu a Ubatuba o título de Capital do Surfe?', '1995', ['2007', '1948', '2023']]
  ],
  vf: [['Filipe Toledo foi campeão mundial em 2022 e 2023.', true], ['A Capital do Surfe de SP é Santos.', false, 'É Ubatuba, pela Lei estadual nº 12.718/2007.']],
  fontes: [['Lei estadual nº 12.718/2007', 'https://www.al.sp.gov.br/repositorio/legislacao/lei/2007/lei-12718-05.10.2007.html'], ['Alesp — "Ubatuba é declarada Capital do Surfe"', 'https://www.al.sp.gov.br/noticia/?id=286753'], ['Alesp — escolinhas e o berço do campeão mundial', 'https://www.al.sp.gov.br/noticia/?id=455746'], ['Gazeta SP — bicampeonato de Filipe Toledo', 'https://www.gazetasp.com.br/mundo/filipe-toledo-fatura-o-bicampeonato-mundial-de-surfe/']]
});

paginaConteudo('c_linguas', {
  cat: 'cultura', tit: 'Línguas e nomes de lugares', sub: 'Tupi, guarani mbya e português', arte: 'linguas',
  intro: 'Muitos nomes de lugares de Ubatuba vêm do tupi, a língua dos Tupinambá. Hoje, nas aldeias, também se fala o guarani mbya.',
  simples: ['Muitos nomes daqui vêm do **tupi**.', '**Ubatuba** quer dizer "muitas canoas", segundo a tradição.', '**Itamambuca** seria "pedra furada".', 'Nas aldeias se fala **guarani mbya**.'],
  blocos: [
    ['p', 'Os significados de nomes antigos nem sempre são certos: estudiosos propõem leituras diferentes. As propostas abaixo vêm de dicionários de tupi e do antropólogo Benedito Prezia, citado em fontes locais [[div]].'],
    ['tabela', { cab: ['Nome', 'Possível significado', 'Observação'], lin: [
      ['Ubatuba', '"muitas canoas" ou "muita cana-de-flecha"', 'ubá = canoa; u\'ubá = cana-do-rio'],
      ['Iperoig', '"rio dos tubarões"', 'segundo a tradição'],
      ['Itamambuca', '"pedra furada"', 'ita = pedra'],
      ['Itaguá', '"buraco de pedra"', 'outra leitura: "comedouro de pedra"'],
      ['Puruba', '"rosto do tubarão"', 'iperu = tubarão'],
      ['Maranduba', '"notícia", "narrativa"', 'outra leitura: "notícia de guerra"']
    ] }],
    ['p', 'Para **Picinguaba**, **Ubatumirim** e **Perequê** não encontramos significados confiáveis — por isso ficam de fora.'],
    ['sec', 'Palavras guarani mbya'],
    ['termos', [['Opy', 'Casa de reza.'], ['Tekoa', 'Aldeia, o lugar onde se vive o modo de ser guarani.'], ['Mbya', 'Nome de um dos povos guarani.']]],
    ['p', 'Palavras do tupi também estão no português do dia a dia: **mandioca**, **tipiti**, **pirão**, **jundu** e **sambaqui**.']
  ],
  chaves: { lugar: ['Ubatuba', 'Iperoig', 'Itamambuca', 'Itaguá', 'Puruba', 'Maranduba'], lingua: ['tupi', 'guarani mbya'], palavra: ['opy', 'tekoa', 'mandioca', 'tipiti'], pessoa: ['Benedito Prezia'] },
  perguntas: [
    ['Qual possível significado de "Itamambuca"?', 'Pedra furada', ['Muitas canoas', 'Rio dos tubarões', 'Notícia de guerra']],
    ['Qual possível significado de "Puruba"?', 'Rosto do tubarão', ['Pedra furada', 'Buraco de pedra', 'Muitas canoas']],
    ['O que quer dizer "ita" em tupi?', 'Pedra', ['Água', 'Peixe', 'Céu']],
    ['Qual nome pode significar "notícia" ou "narrativa"?', 'Maranduba', ['Itaguá', 'Iperoig', 'Puruba']],
    ['Que língua se fala nas aldeias guarani de Ubatuba?', 'Guarani mbya', ['Tupi antigo', 'Quíchua', 'Japonês']],
    ['Qual destas palavras do português vem do tupi?', 'Mandioca', ['Janela', 'Cadeira', 'Escola']],
    ['O que é "opy" em guarani mbya?', 'Casa de reza', ['Canoa', 'Peixe', 'Festa']],
    ['Para qual destes nomes o app não encontrou significado confiável?', 'Picinguaba', ['Itamambuca', 'Ubatuba', 'Iperoig']]
  ],
  vf: [['Os significados de nomes tupis às vezes têm mais de uma leitura.', true], ['"Ubá" quer dizer pedra.', false, '"Ubá" é canoa; "ita" é pedra.']],
  fontes: [['Maranduba.com.br — a presença da língua tupi em Ubatuba (cita Benedito Prezia)', 'http://maranduba.com.br/linguatupi.htm'], ['Léxico Tupi-Português — Maranduba', 'https://lexicotupiportugues.com.br/significado/maranduba/'], ['Dicionário Ilustrado Tupi Guarani — Ubatuba', 'https://www.dicionariotupiguarani.com.br/dicionario/ubatuba/']]
});

paginaConteudo('p_leis', {
  cat: 'politica', tit: 'Linha do tempo das leis', sub: 'Do documento de 1637 à taxa ambiental', arte: 'leis',
  intro: 'Leis e decretos mudaram a vida de Ubatuba: criaram a vila, os parques, as áreas protegidas e as regras da cidade.',
  simples: ['**1637**: Ubatuba vira vila.', '**1977**: são criados os parques estaduais.', '**1988**: a nova Constituição garante direitos a quilombolas e indígenas.', '**2017**: lei cria a taxa ambiental, cobrada desde 2023.'],
  blocos: [
    ['linha', [
      ['1637', 'Provisão eleva o povoado a **vila**.'],
      ['1831', '**Lei Feijó** proíbe o tráfico de africanos (não cumprida por décadas).'],
      ['1888', '**Lei Áurea** abole a escravidão.'],
      ['1948', '**Lei estadual nº 163** torna Ubatuba estância balneária.'],
      ['1977', 'Decretos **9.629** (Parque Estadual da Ilha Anchieta) e **10.251** (Parque Estadual da Serra do Mar).'],
      ['1987', 'Decreto **94.220** homologa a área indígena Boa Vista; Decreto **94.656** cria a Estação Ecológica Tupinambás.'],
      ['1988', '**Constituição Federal**: direitos dos quilombolas às terras e dos povos indígenas; município ganha Lei Orgânica própria.'],
      ['1998', '**Lei de Crimes Ambientais** (9.605).'],
      ['2006', '**Plano Diretor** (Lei Complementar 2.892).'],
      ['2007', '**Lei estadual 12.718**: Capital do Surfe.'],
      ['2008', 'Decreto **53.525** cria a APA Marinha do Litoral Norte.'],
      ['2017', '**Lei municipal 4.049** cria a Taxa de Preservação Ambiental.'],
      ['2020', '**Marco Legal do Saneamento** (Lei 14.026).'],
      ['2022', 'Decreto **66.823** aprova o plano de manejo da APA Marinha.'],
      ['2025', 'Leis **4.722** (PPA 2026–2029) e **4.725** (LDO 2026).']
    ]],
    ['p', 'A data exata de promulgação da **Lei Orgânica de Ubatuba** não foi confirmada nas fontes consultadas. Muitas cidades paulistas promulgaram as suas em **5 de abril de 1990** [[div]].']
  ],
  chaves: { lei: ['Lei Feijó', 'Lei Áurea', 'Plano Diretor', 'Constituição Federal', 'Lei de Crimes Ambientais', 'Marco Legal do Saneamento', 'Lei Orgânica'], coisa: ['vila', 'estância balneária', 'Capital do Surfe'] },
  perguntas: [
    ['Que lei de 1998 trata dos crimes ambientais?', 'Lei nº 9.605', ['Lei nº 163', 'Lei Áurea', 'Lei nº 4.049']],
    ['Em que ano foi aprovado o Plano Diretor atual de Ubatuba?', '2006', ['1637', '1988', '2022']],
    ['Qual lei municipal criou a Taxa de Preservação Ambiental?', 'Lei nº 4.049, de 2017', ['Lei nº 163, de 1948', 'Lei nº 9.605, de 1998', 'Lei Áurea']],
    ['Que decreto de 2022 aprovou o plano de manejo da APA Marinha?', 'Decreto nº 66.823', ['Decreto nº 10.251', 'Decreto nº 94.220', 'Lei nº 14.026']],
    ['Em que ano a Constituição Federal atual foi promulgada?', '1988', ['1637', '1948', '2006']],
    ['Qual lei de 2020 trata do saneamento?', 'Marco Legal do Saneamento (Lei 14.026)', ['Lei Feijó', 'Lei Orgânica', 'Lei de Crimes Ambientais']],
    ['Qual destes decretos criou a Estação Ecológica Tupinambás?', 'Decreto nº 94.656, de 1987', ['Decreto nº 9.629, de 1977', 'Decreto nº 53.525, de 2008', 'Lei nº 12.718, de 2007']],
    ['O que a Lei nº 163, de 1948, fez por Ubatuba?', 'Tornou a cidade estância balneária', ['Criou o Parque da Serra do Mar', 'Aboliu a escravidão', 'Criou a TPA']]
  ],
  vf: [['A Lei Feijó foi cumprida imediatamente em 1831.', false, 'Não foi cumprida por décadas.'], ['A Constituição de 1988 garantiu direitos territoriais aos quilombolas.', true]],
  fontes: [['Alesp — repositório de legislação estadual', 'https://www.al.sp.gov.br/repositorio/legislacao/'], ['Planalto — Lei nº 9.605/1998', 'https://www.planalto.gov.br/ccivil_03/leis/l9605.htm'], ['Plano Diretor de Ubatuba', 'https://planodiretor.ubatuba.sp.gov.br/legislacao/politica-municipal-de-desenvolvimento-sustentavel-e-plano-diretor'], ['Diário Oficial de Ubatuba', 'https://www.ubatuba.sp.gov.br/diariooficial/lei_2017_4049']]
});

paginaConteudo('p_participar', {
  cat: 'politica', tit: 'Como participar', sub: 'Audiências, conselhos, Câmara e informação pública', arte: 'participar',
  intro: 'A cidade não é só do prefeito e dos vereadores: qualquer pessoa pode acompanhar, opinar e fiscalizar.',
  simples: ['As **sessões da Câmara** são abertas ao público.', 'Nas **audiências públicas**, todos podem falar.', 'Pela **Lei de Acesso à Informação**, você pode pedir dados à Prefeitura.', 'Os **conselhos** reúnem governo e moradores.'],
  blocos: [
    ['cards', [
      { t: 'Sessões da Câmara', arte: 'camara', d: 'São públicas: dá para assistir e ver como cada vereador vota.', tags: ['Legislativo'] },
      { t: 'Audiências públicas', arte: 'participar', d: 'Reuniões abertas sobre orçamento, Plano Diretor e obras. Qualquer pessoa pode se inscrever para falar.', tags: ['orçamento', 'Plano Diretor'] },
      { t: 'Conselhos municipais', arte: 'pessoas', d: 'Como o Conselho da Cidade e o Conselho dos Povos e Comunidades Tradicionais: metade governo, metade sociedade, em muitos casos.', tags: ['participação'] },
      { t: 'Pedir informação', arte: 'leis', d: 'A Lei de Acesso à Informação (Lei 12.527/2011) garante o direito de pedir dados públicos, sem precisar explicar o motivo.', tags: ['transparência'] },
      { t: 'Portal da Transparência', arte: 'glossario', d: 'Mostra receitas, despesas, contratos e salários da Prefeitura.', tags: ['fiscalização'] },
      { t: 'Projeto de lei popular', arte: 'leis', d: 'A Constituição permite que cidadãos proponham projetos de lei municipais com a assinatura de 5% do eleitorado.', tags: ['iniciativa popular'] }
    ]],
    ['sec', 'Como falar com um vereador'],
    ['lista', ['Procure o contato do gabinete no site da Câmara Municipal.', 'Vá a uma sessão e converse depois dela.', 'Escreva de forma clara: qual é o problema, onde fica e o que você propõe.', 'Guarde o número do protocolo e acompanhe a resposta.']],
    ['termos', [['Iniciativa popular', 'Projeto de lei proposto pelos próprios cidadãos.'], ['Transparência', 'Dever do governo de mostrar como usa o dinheiro público.']]]
  ],
  chaves: { coisa: ['sessões da Câmara', 'audiências públicas', 'Portal da Transparência', 'iniciativa popular', 'conselhos'], lei: ['Lei de Acesso à Informação'], numero: ['5% do eleitorado'] },
  perguntas: [
    ['Qual lei garante o direito de pedir dados públicos?', 'Lei de Acesso à Informação (12.527/2011)', ['Lei Áurea', 'Lei Orgânica', 'Lei nº 163']],
    ['As sessões da Câmara são:', 'Públicas, qualquer pessoa pode assistir', ['Secretas', 'Só para vereadores', 'Só pela TV a cabo']],
    ['Quantas assinaturas, em proporção do eleitorado, são precisas para um projeto de lei popular municipal?', '5% do eleitorado', ['50%', '1 pessoa', '100%']],
    ['Onde ver os gastos e contratos da Prefeitura?', 'No Portal da Transparência', ['No boletim da CETESB', 'Na Festa de São Pedro', 'No Aquário']],
    ['O que é uma audiência pública?', 'Reunião aberta em que qualquer pessoa pode opinar', ['Uma prova', 'Um julgamento', 'Um show']],
    ['É preciso explicar o motivo para pedir uma informação pública?', 'Não', ['Sim, sempre por escrito com advogado', 'Só se for vereador', 'Só no Natal']],
    ['O que guardar depois de fazer um pedido à Prefeitura?', 'O número do protocolo', ['Uma foto do prefeito', 'Um recibo de loja', 'Nada']],
    ['O que é iniciativa popular?', 'Projeto de lei proposto pelos cidadãos', ['Festa popular', 'Pesquisa eleitoral', 'Mutirão de limpeza']]
  ],
  vf: [['Qualquer pessoa pode assistir às sessões da Câmara.', true], ['Só jornalistas podem pedir informação pública.', false, 'Qualquer pessoa pode, pela Lei de Acesso à Informação.']],
  fontes: [['Lei nº 12.527/2011 — Acesso à Informação', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm'], ['Constituição Federal, art. 29, XIII — iniciativa popular municipal', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'], ['Prefeitura — Relatório do Conselho de Povos e Comunidades Tradicionais', 'https://www.ubatuba.sp.gov.br/wp-content/uploads/sites/2/2023/01/Relatorio.pdf']]
});

/* ---------- ajustes em páginas existentes ---------- */
(function () {
  var F = CONTEUDOS.c_festas, i;
  for (i = 0; i < F.blocos.length; i++) if (F.blocos[i][0] === 'cards' && F.blocos[i][1][0].t === 'Fandango caiçara') {
    F.blocos.splice(i + 1, 0, ['p', 'Ouça um **exemplo sintetizado** de como soa o ritmo: o "batido" tem a batida dos tamancos; o "valsado" é dançado em pares, sem batida. Não é gravação de um grupo real.'], ['som', [['batido', 'Ritmo batido'], ['valsado', 'Valsado']]]);
    break;
  }
  var D = CONTEUDOS.p_debates;
  D.blocos.push(['dois', {
    tema: 'Revisão do Plano Diretor', fatos: ['O Plano Diretor em vigor é de 2006 (Lei Complementar 2.892).', 'Desde 2022, um grupo de trabalho prepara a revisão, com o Conselho da Cidade.'],
    a: { t: 'Mais flexibilidade para construir', itens: ['Permitiria novas moradias e empregos.', 'Atualizaria regras antigas, de antes do crescimento recente.', 'Poderia regularizar bairros que já existem.'] },
    b: { t: 'Mais restrição para proteger', itens: ['Evitaria ocupar encostas de risco e mata.', 'Água, esgoto e estradas já estão no limite no verão.', 'Protegeria territórios de comunidades tradicionais.'] }
  }]);
  D.texto += '. Revisão do Plano Diretor: flexibilidade para construir ou restrição para proteger.';
  PERGUNTAS.push({ p: 'De que ano é o Plano Diretor cuja revisão está em debate?', r: '2006', e: ['1988', '2022', '1637'], pg: 'p_debates', cat: 'politica' });
})();

/* ---------- mais "Quem sou eu?" e "Verdadeiro ou falso" ---------- */
[
  ['Projeto TAMAR', ['Trabalho em Ubatuba desde 1991.', 'Minha base fica no Itaguá.', 'Cuido de tartarugas marinhas.'], 'tamar', 'h_hoje'],
  ['Coral-sol', ['Sou laranja-vivo.', 'Vim do Indo-Pacífico em navios e plataformas.', 'Sou uma espécie invasora.'], 'coralSol', 'n_ameacas'],
  ['Sobradão do Porto', ['Fui erguido em 1846.', 'Fico perto do antigo porto do café.', 'Hoje sou sede da Fundart.'], 'sobrado', 'h_cafe'],
  ['Atobá-pardo', ['Sou uma ave marinha.', 'Mergulho de cabeça para pescar.', 'Tenho a barriga clara e as costas escuras.'], 'atoba', 'n_bichos_mar'],
  ['Jararaca', ['Sou uma cobra da Mata Atlântica.', 'Tenho veneno.', 'Existe soro contra a minha picada.'], 'jararaca', 'n_bichos_mata'],
  ['Manguezal', ['Cresço onde o rio encontra o mar.', 'Sou berçário de peixes e caranguejos.', 'Minha água é salobra.'], 'manguezal', 'n_manguezal'],
  ['Ruínas da Lagoinha', ['Fui um engenho do século XIX.', 'Fico no sul de Ubatuba.', 'Fui tombada pelo Condephaat em 1985.'], 'farinha', 'h_escravidao'],
  ['Gruta que Chora', ['Fico na Praia da Sununga.', 'Pinga água do meu teto o tempo todo.', 'Inspirei um livro infantil.'], 'praia', 'c_lendas'],
  ['Pico do Corcovado', ['Tenho mais de mil metros.', 'Fico na Serra do Mar de Ubatuba.', 'A Aldeia Renascer fica ao meu pé.'], 'serra', 'g_serra_rios'],
  ['CETESB', ['Testo a água das praias toda semana.', 'Digo se a praia está própria ou imprópria.', 'Sou um órgão ambiental do Estado.'], 'mar', 'g_balneabilidade'],
  ['Capital do Surfe', ['Sou um título de Ubatuba.', 'Fui dado pelo município em 1995.', 'Virei lei estadual em 2007.'], 'surfeOnda', 'c_surfe'],
  ['Festa do Divino', ['Sou uma festa religiosa de julho.', 'Tenho congada e folia.', 'Cheguei à 160ª edição em 2026.'], 'congada', 'c_festas'],
  ['Tarrafa', ['Sou uma rede redonda.', 'Sou jogada com as mãos.', 'Pesco perto da praia e nos rios.'], 'cerco', 'c_pesca'],
  ['Estação Ecológica Tupinambás', ['Fui criada em 1987.', 'Protejo ilhas para a ciência.', 'Incluo o arquipélago da Ilha Anchieta.'], 'ilha', 'n_mar_protegido'],
  ['Pinguim-de-magalhães', ['Chego ao litoral no inverno.', 'Muitas vezes chego fraco.', 'Se me achar, chame o resgate.'], 'pinguim', 'n_aves_migracao']
].forEach(function (q) { QUEM.push({ r: q[0], pistas: q[1], arte: q[2], pg: q[3] }); });
[
  ['O Paço da Nóbrega foi Câmara Municipal a partir de 1864.', true, '', 'h_cafe'],
  ['O cerco flutuante chegou a Ubatuba em 1942, segundo registro do TAMAR.', true, '', 'h_japoneses'],
  ['A Ilha das Couves fica no sul de Ubatuba.', false, 'Fica no norte, perto de Picinguaba.', 'g_ilhas_clima'],
  ['A população de Ubatuba ficou cerca de seis vezes maior entre 1970 e 2022.', true, '', 'g_numeros'],
  ['Janeiro é, em média, o mês mais chuvoso de Ubatuba.', true, '', 'g_ilhas_clima'],
  ['Agosto é, em média, o mês mais chuvoso de Ubatuba.', false, 'Agosto é o mais seco; janeiro é o mais chuvoso.', 'g_ilhas_clima'],
  ['A Aldeia Renascer foi fundada em 1999.', true, '', 'c_guarani'],
  ['O Condephaat é um órgão federal.', false, 'É estadual; o IPHAN é o federal.', 'c_patrimonio'],
  ['A Câmara de Ubatuba tem 10 vereadores na legislatura 2025–2028.', true, '', 'p_municipio'],
  ['Ciccillo Matarazzo foi prefeito de Ubatuba.', true, '', 'p_prefeitos'],
  ['O Fandango Caiçara é Patrimônio Cultural do Brasil desde 2012.', true, '', 'c_festas'],
  ['O coral-sol ajuda os corais nativos a crescer.', false, 'Ele ocupa o espaço das espécies nativas.', 'n_ameacas'],
  ['O mero pode ser pescado livremente.', false, 'Sua pesca é proibida.', 'n_bichos_mar'],
  ['A APA Marinha do Litoral Norte abrange quatro cidades.', true, '', 'n_mar_protegido'],
  ['A Fazenda Bom Retiro produzia açúcar, cachaça e café.', true, '', 'h_escravidao'],
  ['Os Guarani da Boa Vista vivem no sul da cidade.', false, 'Vivem no norte, no Prumirim.', 'c_guarani'],
  ['A Rodovia Oswaldo Cruz liga Ubatuba a Taubaté.', true, '', 'h_isolamento'],
  ['O manguezal tem água totalmente doce.', false, 'A água é salobra.', 'n_manguezal'],
  ['Filipe Toledo venceu o título de 2022 contra Italo Ferreira.', true, '', 'c_surfe'],
  ['Para pedir informação pública é preciso explicar o motivo.', false, 'Não é preciso, pela Lei de Acesso à Informação.', 'p_participar'],
  ['O Aquário de Ubatuba foi fundado em 1996.', true, '', 'h_hoje'],
  ['A Gruta que Chora fica na Ilha Anchieta.', false, 'Fica na Praia da Sununga.', 'c_lendas'],
  ['A TPA é cobrada de carros que ficam mais de 4 horas na cidade.', true, '', 'p_orcamento'],
  ['O Pico do Corcovado de Ubatuba tem cerca de 300 metros.', false, 'Tem cerca de 1.168 metros.', 'g_serra_rios'],
  ['Pinguins-de-magalhães chegam ao litoral norte entre junho e setembro.', true, '', 'n_aves_migracao']
].forEach(function (q) { VF.push({ f: q[0], v: q[1], x: q[2], pg: q[3] }); });

/* ---------- torre "Quem veio antes?" ---------- */
TORRES.push({
  id: 'pessoas', tit: 'Quem veio antes?', d: 'Personagens na ordem em que entram na história', arte: 'rAnchieta',
  perg: 'Quem entra na história de Ubatuba logo depois?',
  itens: [
    { k: '1554', n: 'Hans Staden', d: 'Prisioneiro dos Tupinambá.', a: 'rStaden', pg: 'h_personagens' },
    { k: '1563', n: 'José de Anchieta', d: 'Refém em Iperoig.', a: 'rAnchieta', pg: 'h_personagens' },
    { k: '1637', n: 'Jordão Homem da Costa', d: 'Fundador da vila, segundo o IBGE.', a: 'rJordao', pg: 'h_personagens' },
    { k: '1828', n: 'João Agostinho Stevenné', d: 'Fazenda Bom Retiro, na Lagoinha.', a: 'rStevenne', pg: 'h_personagens' },
    { k: '1948', n: 'José Alberto dos Santos', d: 'Primeiro prefeito eleito.', a: 'rJoseAlberto', pg: 'h_personagens' },
    { k: '1964', n: 'Ciccillo Matarazzo', d: 'Prefeito e criador da Bienal.', a: 'rCiccillo', pg: 'h_personagens' },
    { k: '2021', n: 'Flavia Pascoal', d: 'Primeira prefeita reeleita.', a: 'rFlavia', pg: 'h_personagens' },
    { k: '2022', n: 'Filipe Toledo', d: 'Campeão mundial de surfe.', a: 'rFilipe', pg: 'h_personagens' }
  ]
});

/* ---------- trilhas de estudo prontas ---------- */
var TRILHAS = [
  { id: 'rapida', n: 'Ubatuba em 1 hora', d: 'O essencial, em ordem', a: 'trilha', pgs: ['h_origens', 'h_iperoig', 'h_fundacao', 'h_cafe', 'h_ilha_anchieta', 'h_estradas', 'n_mata', 'c_caicara', 'g_praias', 'p_municipio'] },
  { id: 'prova', n: 'Para a prova de História', d: 'Todas as páginas de História', a: 'livro', pgs: null, cat: 'historia' },
  { id: 'criancas', n: 'Natureza para crianças', d: 'Bichos e plantas, em leitura simples', a: 'saira', pgs: ['n_bichos_mata', 'n_bichos_mar', 'n_plantas', 'n_aves_migracao', 'n_manguezal', 'n_ameacas'], simples: true },
  { id: 'cidadao', n: 'Cidadão de Ubatuba', d: 'Política, leis e participação', a: 'participar', pgs: null, cat: 'politica' }
];
function paginasTrilha(T) { return T.pgs || ORDEM.filter(function (id) { return CONTEUDOS[id].cat === T.cat; }); }
PAGINAS.trilhas = {
  tit: function (t) { var T = TRILHAS.filter(function (x) { return x.id === t; })[0]; return T ? T.n : 'Trilhas de estudo'; },
  sub: function (t) { var T = TRILHAS.filter(function (x) { return x.id === t; })[0]; return T ? T.d : 'Roteiros prontos para estudar'; },
  html: function (t) {
    var T = TRILHAS.filter(function (x) { return x.id === t; })[0];
    if (!T) return '<div class="lst">' + TRILHAS.map(function (x) {
      var ps = paginasTrilha(x), f = ps.filter(function (id) { return ST.pgOk[id]; }).length;
      return '<button class="item" data-go="trilhas:' + x.id + '" data-push="1">' + arte(x.a) + '<div class="item-t"><b>' + esc(x.n) + '</b><span>' + esc(x.d) + ' · ' + f + '/' + ps.length + ' ★</span>' + barra(100 * f / ps.length) + '</div>' + ic('seta') + '</button>';
    }).join('') + '</div>';
    var ps = paginasTrilha(T);
    return (T.simples ? '<div class="destaque">Esta trilha abre as páginas em <b>leitura simples</b>.</div>' : '') +
      '<div class="lst">' + ps.map(function (id, i) {
        var D = CONTEUDOS[id], ok = ST.pgOk[id], vis = ST.visitas[id];
        return '<button class="item" data-trilha="' + id + '"><span class="od-n" style="width:40px">' + (i + 1) + '</span><div class="item-t"><b>' + esc(D.tit) + '</b><span>' + esc(D.sub || '') + '</span></div><span class="fim">' + (ok ? '<span class="estrela">' + ic('estrela') + '</span>' : vis ? '<span class="ok-marca">' + ic('check') + '</span>' : '') + '</span></button>';
      }).join('') + '</div>';
  },
  init: function (pg, t) {
    var T = TRILHAS.filter(function (x) { return x.id === t; })[0];
    $$('[data-trilha]', pg).forEach(function (b) { b.onclick = function () { if (T && T.simples) { ST.cfg.nivel = 'simples'; salvar('cfg'); } ir(b.getAttribute('data-trilha'), null, true); }; });
  }
};

/* ---------- glossário geral com busca ---------- */
PAGINAS.glossario = {
  tit: 'Glossário', sub: 'Todos os termos do app',
  html: function () { return '<input class="busca-in" id="glQ" placeholder="Filtrar termos" autocomplete="off"><div id="glL" style="margin-top:12px"></div>'; },
  init: function (pg) {
    var vistos = {}, lista = GLOSSARIO.filter(function (g) { var k = norm(g.t); if (vistos[k]) return false; vistos[k] = 1; return true; })
      .sort(function (a, b) { return norm(a.t) < norm(b.t) ? -1 : 1; });
    function mostra(q) {
      q = norm(q || '');
      var X = lista.filter(function (g) { return !q || norm(g.t + ' ' + g.d).indexOf(q) >= 0; }), letra = '';
      $('#glL', pg).innerHTML = X.length ? '<dl class="termos">' + X.map(function (g) {
        var l = norm(g.t).charAt(0).toUpperCase(), cab = l !== letra ? '<div class="gl-letra">' + l + '</div>' : ''; letra = l;
        return cab + '<dt><button class="gl-t" data-go="' + g.pg + '" data-push="1">' + esc(g.t) + '</button></dt><dd>' + fmt(g.d) + '</dd>';
      }).join('') + '</dl><p class="mut">' + X.length + ' termos</p>' : '<div class="vazio">Nenhum termo encontrado.</div>';
    }
    $('#glQ', pg).oninput = function (e) { mostra(e.target.value); };
    mostra('');
  }
};

/* ---------- minijogo: Que bicho (ou planta) é este? ---------- */
JOGOS.bicho = { n: 'Que bicho é este?', d: 'Olhe o desenho e acerte o nome', a: 'tartaruga' };
function jogo_bicho(el) {
  var pool = [], vis = {};
  ORDEM.forEach(function (id) { if (CONTEUDOS[id].cat !== 'natureza') return; CONTEUDOS[id].blocos.forEach(function (b) { if (b[0] === 'cards') b[1].forEach(function (c) { if (c.arte && !vis[c.arte] && ARTE[c.arte] && ARTE[c.arte][1]) { vis[c.arte] = 1; pool.push({ n: c.t, a: c.arte, sci: c.sci, pg: id }); } }); }); });
  var qs = embaralhar(pool).slice(0, 8), r = 0, pts = 0;
  function rodada() {
    if (r >= qs.length) return fimJogo(el, 'bicho', pts, qs.length);
    var q = qs[r], ops = embaralhar([q.n].concat(embaralhar(pool.filter(function (x) { return x.n !== q.n; })).slice(0, 3).map(function (x) { return x.n; })));
    el.innerHTML = '<div class="qz-cab"><span class="chip">' + (r + 1) + ' de ' + qs.length + '</span><span class="chip ouro">' + pts + ' pts</span></div><div class="card"><div style="max-width:280px;margin:0 auto 12px">' + arte(q.a) + '</div><div class="tq-f"><b>Que bicho ou planta é este?</b></div><div class="ops">' +
      ops.map(function (o) { return '<button class="op" data-op="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div><div id="bcX"></div></div>';
    ligarPergunta(el, { p: 'Que bicho ou planta é este? (desenho de ' + q.n + ')', r: q.n, e: ops.filter(function (o) { return o !== q.n; }), pg: q.pg }, function (ok) {
      if (ok) pts++;
      $('#bcX', el).innerHTML = (q.sci ? '<p class="mut" style="margin-top:10px">Nome científico: <i>' + esc(q.sci) + '</i></p>' : '') + '<button class="btn bloco" id="bcP" style="margin-top:10px">Próxima ' + ic('seta') + '</button>';
      $('#bcP', el).onclick = function () { r++; rodada(); };
    });
  }
  rodada();
}

/* ---------- endereços e detalhes conferidos (rodada 4) ---------- */
(function () {
  function depoisDe(id, tipo, txt, bloco) {
    var D = CONTEUDOS[id]; if (!D) return;
    for (var i = 0; i < D.blocos.length; i++) if (D.blocos[i][0] === tipo && String(D.blocos[i][1]).indexOf(txt) >= 0) { D.blocos.splice(i + 1, 0, bloco); D.texto += '. ' + limpo(bloco[1]); return; }
    D.blocos.push(bloco); D.texto += '. ' + limpo(bloco[1]);
  }
  depoisDe('h_cafe', 'p', 'Sobradão do Porto', ['p', 'O Sobradão fica na **Praça Anchieta, 38**, no Centro, perto do antigo porto. É a sede da Fundart desde **1987**.']);
  depoisDe('h_cafe', 'p', 'Paço da Nóbrega', ['p', 'O Paço da Nóbrega também é conhecido como **Cadeia Velha** e fica na **Praça Nóbrega**, no Centro.']);
  depoisDe('h_fundacao', 'p', 'Igreja Matriz', ['p', 'A Igreja Matriz fica na **Rua Dona Maria Alves**, no Centro, a poucos passos da Praia do Cruzeiro.']);
  depoisDe('h_ilha_anchieta', 'p', 'Parque Estadual da Ilha Anchieta', ['p', 'As ruínas ficam junto à **Praia do Presídio**, onde desembarcam os barcos de visitantes.']);
  depoisDe('g_serra_rios', 'p', 'Aldeia Renascer', ['p', 'A trilha começa no **bairro do Corcovado**, perto da **Praia Dura**, no sul da cidade. Rastros de GPS marcam o cume perto de 23° 27′ S e 45° 11′ O.']);
  depoisDe('g_praias', 'p', 'Guias turísticos', ['p', 'O site de turismo da Prefeitura publica as coordenadas de cada praia — muitas delas foram usadas no **Mapa real** do app.']);
  depoisDe('g_ilhas_clima', 'p', 'Trópico de Capricórnio', ['p', 'No **Mapa real** do app, a linha vermelha tracejada mostra onde o Trópico passa: bem ao lado do Centro.']);
  PERGUNTAS.push(
    { p: 'Em que praça fica o Sobradão do Porto?', r: 'Praça Anchieta', e: ['Praça Nóbrega', 'Praça da Sé', 'Praça XV'], pg: 'h_cafe', cat: 'historia' },
    { p: 'Desde que ano o Sobradão do Porto é sede da Fundart?', r: '1987', e: ['1846', '1975', '2018'], pg: 'h_cafe', cat: 'historia' },
    { p: 'Por qual outro nome o Paço da Nóbrega é conhecido?', r: 'Cadeia Velha', e: ['Casa Grande', 'Sobradinho', 'Forte Velho'], pg: 'h_cafe', cat: 'historia' },
    { p: 'Junto a qual praia ficam as ruínas do presídio da Ilha Anchieta?', r: 'Praia do Presídio', e: ['Praia do Cruzeiro', 'Praia Grande', 'Praia da Fazenda'], pg: 'h_ilha_anchieta', cat: 'historia' },
    { p: 'De qual bairro sai a trilha do Pico do Corcovado?', r: 'Bairro do Corcovado, perto da Praia Dura', e: ['Centro histórico', 'Picinguaba', 'Ilha Anchieta'], pg: 'g_serra_rios', cat: 'geografia' }
  );
})();

/* ---------- "Para pensar": perguntas abertas, sem resposta certa ---------- */
var PENSAR = {
  h_origens: ['Por que os sambaquis são chamados de "arquivos" pelos arqueólogos?', 'O que muda quando um lugar tem duas explicações possíveis para o nome?'],
  h_staden: ['O que um relato escrito por um prisioneiro estrangeiro pode mostrar — e esconder — sobre os Tupinambá?'],
  h_tamoios: ['Por que povos diferentes se uniram contra os colonos? Que interesses os franceses tinham?'],
  h_iperoig: ['Uma trégua é o mesmo que a paz? Pense em exemplos de hoje.', 'Por que histórias da tradição, como o poema na areia, continuam importantes mesmo sem prova?'],
  h_fundacao: ['O que muda na vida das pessoas quando um povoado ganha Câmara e regras próprias?'],
  h_escravidao: ['Por que uma lei que não é cumprida, como a Lei Feijó, ainda é importante para a história?', 'Como lugares como as Ruínas da Lagoinha ajudam a lembrar quem trabalhou ali?'],
  h_cafe: ['Quem ficava com a riqueza do café e quem fazia o trabalho pesado?'],
  h_isolamento: ['O isolamento foi bom ou ruim para Ubatuba? Dá para dizer as duas coisas?'],
  h_ilha_anchieta: ['Por que é importante o Estado pedir desculpas por perseguições do passado?'],
  h_japoneses: ['Como uma técnica de pesca vinda do Japão virou parte da tradição caiçara?'],
  h_estradas: ['Uma estrada traz só coisas boas? Quem ganhou e quem perdeu com a Rio–Santos?'],
  h_hoje: ['Como receber muitos turistas sem estragar o que eles vêm visitar?'],
  n_mata: ['Se a serra não existisse, Ubatuba teria tanta chuva e tanta mata?'],
  n_bichos_mata: ['Por que um pássaro vale mais livre na mata do que preso numa gaiola?'],
  n_bichos_mar: ['O que o defeso ensina sobre pensar no futuro?'],
  n_plantas: ['Usar o fruto da juçara em vez do palmito: que outras trocas assim podemos fazer?'],
  n_ameacas: ['O que você pode fazer, no seu dia a dia, para diminuir o lixo que chega ao mar?'],
  n_manguezal: ['Por que um lugar de lama e cheiro forte pode ser um dos mais importantes do mar?'],
  c_caicara: ['O que um mutirão ensina sobre viver em comunidade?', 'Que saberes dos seus avós você gostaria de aprender?'],
  c_fala: ['Por que é importante não rir do jeito de falar de outras pessoas?'],
  c_festas: ['Por que festas antigas continuam acontecendo, mesmo com tantas mudanças?'],
  c_quilombos: ['Por que o direito à terra é tão importante para as comunidades quilombolas?'],
  c_guarani: ['O que podemos aprender com o modo de vida guarani sobre cuidar da mata?'],
  c_linguas: ['Que palavras de origem indígena você usa sem perceber?'],
  g_praias: ['Por que algumas praias só se alcançam por trilha ou barco — e isso é bom ou ruim?'],
  g_numeros: ['O que acontece com água, lixo e trânsito quando a cidade fica muitas vezes maior no verão?'],
  g_balneabilidade: ['De quem é a responsabilidade por uma praia imprópria: da prefeitura, das empresas ou de todos?'],
  p_municipio: ['Se você fosse vereador, que lei proporia para Ubatuba?'],
  p_debates: ['Escolha um dos debates: qual argumento do lado contrário ao seu é o mais forte?'],
  p_participar: ['Qual problema do seu bairro você levaria a uma audiência pública?']
};
Object.keys(PENSAR).forEach(function (id) { if (CONTEUDOS[id]) CONTEUDOS[id].blocos.push(['pensar', PENSAR[id]]); });
