'use strict';
/* ===== Rodada 5: períodos que faltavam, mais natureza, cultura, geografia, política e ferramentas de estudo ===== */
var F_FUNDART_H = ['Fundart — História de Ubatuba', 'https://fundart.com.br/historia-de-ubatuba/'];
var F_PREF_CIDADE = ['Prefeitura de Ubatuba — A Cidade', 'https://www.ubatuba.sp.gov.br/a-cidade/'];

/* ---------------- HISTÓRIA ---------------- */
paginaConteudo('h_seculo18', {
  cat: 'historia', tit: 'Engenhos e o caminho de Paraty', sub: 'Século XVIII: açúcar, aguardente e a ordem de 1787', arte: 'farinha',
  intro: 'No século XVIII, Ubatuba viveu seu primeiro ciclo comercial: engenhos produziam açúcar e aguardente que seguiam para as regiões das minas de ouro.',
  simples: ['No século XVIII, Ubatuba tinha **engenhos** de cana.', 'Eles faziam **açúcar e aguardente**.', 'A produção ia por **Paraty** até **Minas Gerais**.', 'Em **1787**, uma ordem do governo levou a vila à **decadência**.'],
  blocos: [
    ['p', 'Com a descoberta de ouro em Minas Gerais, no fim do século XVII, muita gente passou a subir a serra. As vilas do litoral passaram a abastecer as minas. Fontes locais contam que Ubatuba chegou a ter **19 fazendas-engenho**, que produziam **açúcar, aguardente, anil e fumo** [[div]].'],
    ['p', 'Parte dessa produção seguia por **Paraty**, de onde partia o caminho autorizado pela Coroa para as minas — o chamado **Caminho do Ouro** ou caminho real.'],
    ['sec', 'A ordem de 1787'],
    ['p', 'Em **1787**, o governador da capitania de São Paulo, **Bernardo José de Lorena**, determinou que as embarcações do litoral passassem pelo **porto de Santos**, onde os preços eram mais baixos. Para Ubatuba, foi um golpe: muitos produtores abandonaram os canaviais e passaram a plantar só o necessário para viver.'],
    ['destaque', 'Um levantamento de **1776**, citado por fontes locais, conta **1.196 habitantes** na vila [[div]]. Era uma Ubatuba pequena, de roças, engenhos e pesca.'],
    ['termos', [['Engenho', 'Fazenda com moenda onde a cana vira açúcar e aguardente.'], ['Anil', 'Planta usada para fazer tinta azul.'], ['Caminho do Ouro', 'Rota que ligava Paraty às minas de ouro de Minas Gerais.']]]
  ],
  linha: [['1787', 'Ordem do governador Bernardo José de Lorena obriga embarcações a passar por Santos; Ubatuba entra em decadência.']],
  chaves: { produto: ['açúcar', 'aguardente', 'anil', 'fumo'], lugar: ['Paraty', 'Minas Gerais', 'Santos'], pessoa: ['Bernardo José de Lorena'], coisa: ['engenhos', 'Caminho do Ouro'] },
  perguntas: [
    ['O que os engenhos de Ubatuba produziam no século XVIII?', 'Açúcar e aguardente', ['Café e algodão', 'Ouro e prata', 'Borracha']],
    ['Por qual vila a produção seguia para as minas?', 'Paraty', ['Santos', 'Salvador', 'Iguape']],
    ['Em que ano uma ordem do governador levou Ubatuba à decadência?', '1787', ['1637', '1888', '1846']],
    ['Quem era o governador que deu a ordem de 1787?', 'Bernardo José de Lorena', ['Martim Afonso de Sousa', 'Mem de Sá', 'Dom Pedro II']],
    ['O que a ordem de 1787 obrigava as embarcações a fazer?', 'Passar pelo porto de Santos', ['Ir direto para Portugal', 'Parar de navegar', 'Levar café']],
    ['Para que servia o anil?', 'Para fazer tinta azul', ['Para fazer açúcar', 'Para construir canoas', 'Para remédio de picada']],
    ['Quantos habitantes a vila tinha em 1776, segundo fontes locais?', 'Cerca de 1.200', ['Cerca de 120 mil', 'Cerca de 12', 'Cerca de 50 mil']],
    ['Como se chamava a rota entre Paraty e as minas?', 'Caminho do Ouro', ['Estrada Real do Café', 'Rio–Santos', 'Caminho do Mar']]
  ],
  vf: [['A ordem de 1787 favoreceu o comércio de Ubatuba.', false, 'Prejudicou: muitos produtores abandonaram os canaviais.'], ['Ubatuba abasteceu as regiões mineradoras no século XVIII.', true]],
  fontes: [F_FUNDART_H, F_PREF_CIDADE, ['Polícia Militar SP (17º GB) — Ubatuba, história', 'http://www.polmil.sp.gov.br/unidades/17gb/ubatuba_info.htm']]
});

paginaConteudo('h_seculo20', {
  cat: 'historia', tit: 'Ubatuba no século XX', sub: 'Estância balneária, casas de veraneio, ditadura e luz elétrica', arte: 'praia',
  intro: 'Entre o isolamento e a Rio–Santos, Ubatuba mudou devagar: virou estância, recebeu as primeiras casas de veraneio e viveu os anos da ditadura.',
  simples: ['Em **1948**, Ubatuba virou **estância balneária**.', 'A partir de **1950**, começaram as **casas de veraneio**.', 'Na **ditadura** (1964–1985), o Exército fez treinos militares aqui.', 'Nos anos **2000**, o programa **Luz para Todos** levou energia a áreas rurais.'],
  blocos: [
    ['linha', [
      ['1908', 'Primeiro prefeito do município, segundo fonte local: Ernesto Gomes de Oliveira (até 1913) [[div]].'],
      ['1942', 'Primeiro registro de cerco flutuante na cidade.'],
      ['1946–48', 'Imigrantes japoneses presos na Ilha Anchieta.'],
      ['1947', 'Primeira eleição direta para prefeito.'],
      ['1948', 'Lei estadual nº 163: Ubatuba vira estância balneária.'],
      ['1950', 'Começam as construções de casas de veraneio, segundo a Alesp.'],
      ['1952', 'Rebelião na Ilha Anchieta.'],
      ['1966', 'O Exército faz em Ubatuba um exercício antiguerrilha, a Operação São Jorge.'],
      ['1970', 'Na ditadura, o prefeito eleito renuncia; assume o presidente da Câmara.'],
      ['Anos 1970', 'Chega a Rio–Santos (BR-101); em 1977, os parques estaduais.'],
      ['1983–1988', 'Prefeitos eleitos em 1982 têm mandato de seis anos.']
    ]],
    ['sec', 'A ditadura militar (1964–1985)'],
    ['p', 'Durante a ditadura, o governo central ganhou mais poder sobre estados e municípios. Em Ubatuba, um prefeito renunciou em 1970, e em **1966** o Exército realizou na cidade um exercício contra guerrilhas, a **Operação São Jorge**. A Rio–Santos, aberta nos anos 1970, também foi um projeto do regime.'],
    ['sec', 'Luz e serviços'],
    ['p', 'Não encontramos a data exata da chegada da luz elétrica à cidade. Sabemos que, nos anos **2000**, o programa federal **Luz para Todos** ainda levava energia a comunidades rurais de Ubatuba — sinal de que o serviço demorou a chegar ao sertão e às praias afastadas.'],
    ['p', 'Sobre a **Revolução de 1932**, as fontes consultadas não registram combates em Ubatuba.']
  ],
  chaves: { coisa: ['estância balneária', 'casas de veraneio', 'Operação São Jorge', 'Luz para Todos', 'ditadura'], pessoa: ['Ernesto Gomes de Oliveira'] },
  perguntas: [
    ['Em que ano começaram as casas de veraneio em Ubatuba, segundo a Alesp?', '1950', ['1637', '1846', '2000']],
    ['Que exercício militar o Exército fez em Ubatuba em 1966?', 'Operação São Jorge', ['Operação Lava Jato', 'Operação Tamoio', 'Operação Anchieta']],
    ['Que programa levou energia elétrica a áreas rurais de Ubatuba nos anos 2000?', 'Luz para Todos', ['Minha Casa Minha Vida', 'Bolsa Família', 'Mais Médicos']],
    ['Em que período foi a ditadura militar no Brasil?', '1964 a 1985', ['1822 a 1889', '1930 a 1945', '1990 a 2000']],
    ['Quanto duraram os mandatos dos prefeitos eleitos em 1982?', 'Seis anos', ['Dois anos', 'Quatro anos', 'Oito anos']],
    ['Em que ano Ubatuba virou estância balneária?', '1948', ['1950', '1977', '1908']],
    ['O que as fontes dizem sobre combates da Revolução de 1932 em Ubatuba?', 'Não registram combates na cidade', ['Que houve uma grande batalha no Centro', 'Que a cidade foi bombardeada', 'Que os paulistas venceram aqui']],
    ['Quem a fonte local aponta como primeiro prefeito, em 1908?', 'Ernesto Gomes de Oliveira', ['José Alberto dos Santos', 'Ciccillo Matarazzo', 'Jordão Homem da Costa']]
  ],
  vf: [['Em 1966 o Exército fez um exercício antiguerrilha em Ubatuba.', true], ['Toda a área rural de Ubatuba já tinha luz em 1950.', false, 'Nos anos 2000, o Luz para Todos ainda levava energia a comunidades rurais.']],
  fontes: [['Alesp — "Ubatuba: mar e Mata Atlântica" (casas de veraneio desde 1950)', 'https://www.al.sp.gov.br/noticia/?id=318364'], ['Google Arts & Culture — Operação São Jorge em Ubatuba (1966)', 'https://artsandculture.google.com/asset/litoral-paulista-ubatuba/1QGx30yzS8NOOA'], ['IEE/USP — implantação do Luz para Todos em Ubatuba (2009)', 'https://www.iee.usp.br/sites/default/files/biblioteca/producao/2009/Trabalhos/ribeiroprocesso.pdf'], ['Blog Ubatubense — prefeitos de 1908 a 2005', 'https://ubatubense.blogspot.com/2010/04/prefeitos-de-ubatuba-1908-2005.html']]
});

paginaConteudo('h_recentes', {
  cat: 'historia', tit: 'Acontecimentos recentes', sub: 'Chuvas de 2023 e 2026, política e saneamento', arte: 'chuva',
  intro: 'Os últimos anos trouxeram chuvas extremas, decisões políticas importantes e mudanças no saneamento da cidade.',
  simples: ['Em **fevereiro de 2023**, chuvas fortíssimas atingiram o Litoral Norte.', 'Em **fevereiro de 2026**, Ubatuba decretou **emergência** por causa das chuvas.', 'Em **2023**, a Câmara cassou a prefeita, mas a Justiça suspendeu a decisão.', 'Em **2020**, a cidade assinou contrato de **30 anos** com a Sabesp.'],
  blocos: [
    ['sec', 'Chuvas de fevereiro de 2023'],
    ['p', 'No Carnaval de 2023, chuvas extremas atingiram o Litoral Norte. Ubatuba registrou **335 mm**, ruas alagadas e falta de água em cerca de **40 bairros**. Uma menina de 7 anos morreu atingida por uma pedra. O Estado decretou **calamidade pública** em Ubatuba, São Sebastião, Ilhabela, Caraguatatuba e Bertioga. A maioria das vítimas foi em São Sebastião.'],
    ['sec', 'Chuvas de fevereiro de 2026'],
    ['p', 'Nos dias **21 e 22 de fevereiro de 2026**, novas chuvas fortes levaram a Prefeitura a decretar **situação de emergência** (Decreto nº 9.023/2026). Cerca de **400 famílias** foram afetadas no início — mais de **500** até meados de março. A **Rodovia Oswaldo Cruz (SP-125)** ficou interditada por queda de barreiras, e as aulas foram suspensas.'],
    ['sec', 'Política'],
    ['p', 'Em **maio de 2023**, a Câmara Municipal votou **7 a 3** pela cassação da prefeita Flavia Pascoal, e o vice **Márcio Maciel** tomou posse em 30 de maio. A Justiça, porém, suspendeu os efeitos da cassação, e a prefeita continuou no cargo. Em **2024** ela foi reeleita com 27,87% dos votos, e em **outubro de 2025** o TSE rejeitou o pedido de novas eleições [[div]].'],
    ['sec', 'Água e esgoto'],
    ['p', 'Em **2020**, Prefeitura e Sabesp assinaram contrato de **30 anos** para água e esgoto. A Sabesp anunciou investimento de **R$ 76 milhões**, com novo reservatório em Toninhas e ampliação da ETA Carolina. Em **2024**, a Sabesp foi privatizada pelo Governo do Estado.']
  ],
  linha: [['2020', 'Prefeitura e Sabesp assinam contrato de 30 anos para água e esgoto.'], ['2023', 'Chuvas extremas no Litoral Norte; calamidade pública decretada em Ubatuba.'], ['2026', 'Fevereiro: chuvas levam Ubatuba a decretar situação de emergência.']],
  chaves: { lugar: ['São Sebastião', 'Toninhas', 'Rodovia Oswaldo Cruz'], pessoa: ['Márcio Maciel', 'Flavia Pascoal'], instituicao: ['Sabesp', 'TSE', 'Câmara Municipal'], coisa: ['calamidade pública', 'situação de emergência', 'ETA Carolina'] },
  perguntas: [
    ['Quantos milímetros de chuva Ubatuba registrou em fevereiro de 2023?', '335 mm', ['35 mm', '3.350 mm', '1 mm']],
    ['Que decreto declarou situação de emergência em 2026?', 'Decreto nº 9.023/2026', ['Decreto nº 9.629/1977', 'Lei Áurea', 'Lei nº 163/1948']],
    ['Qual rodovia ficou interditada nas chuvas de 2026?', 'Rodovia Oswaldo Cruz (SP-125)', ['Via Anchieta', 'Rodovia dos Bandeirantes', 'Via Dutra']],
    ['Por quanto a Câmara votou a cassação da prefeita em 2023?', '7 a 3', ['10 a 0', '5 a 5', '2 a 8']],
    ['Quem assumiu a Prefeitura em 30 de maio de 2023?', 'O vice Márcio Maciel', ['O governador', 'O presidente do TSE', 'O juiz da comarca']],
    ['O que o TSE decidiu em outubro de 2025?', 'Rejeitou o pedido de novas eleições', ['Marcou eleição para 2026', 'Extinguiu a Câmara', 'Mudou o nome da cidade']],
    ['Por quantos anos é o contrato de 2020 com a Sabesp?', '30 anos', ['3 anos', '100 anos', '1 ano']],
    ['Onde a Sabesp anunciou um novo reservatório?', 'Toninhas', ['Picinguaba', 'Ilha Anchieta', 'Camburi']],
    ['Onde ocorreu a maioria das mortes nas chuvas de 2023?', 'São Sebastião', ['Ubatuba', 'Paraty', 'Santos']]
  ],
  vf: [['Em 2026, Ubatuba decretou situação de emergência por causa das chuvas.', true], ['A Sabesp continua sendo uma empresa só do Estado.', false, 'Ela foi privatizada em 2024.']],
  fontes: [['CNN Brasil — chuvas no litoral paulista (2023)', 'https://www.cnnbrasil.com.br/nacional/fortes-chuvas-no-litoral-paulista-deixam-mortos/'], ['Jornal Opção — calamidade reconhecida em seis municípios (2023)', 'https://www.jornalopcao.com.br/ultimas-noticias/tragedia-do-litoral-paulista-governo-federal-reconhece-calamidade-em-seis-municipios-467859/'], ['Prefeitura — Decreto nº 9.023/2026', 'https://www.ubatuba.sp.gov.br/diariooficial/decreto_9023_de_2026'], ['Band Vale — mais de 500 famílias afetadas (2026)', 'https://www.band.com.br/band-vale/noticias/ubatuba-ja-registrou-mais-de-500-familias-afetadas-devido-as-fortes-chuvas-202603131042'], ['Gazeta SP — SP-125 bloqueada (2026)', 'https://www.gazetasp.com.br/estado/com-ubatuba-em-emergencia-rodovia-oswaldo-cruz-segue-bloqueada/'], ['Costa Norte — posse de Márcio Maciel (2023)', 'https://costanorte.com.br/cidades/ubatuba/apos-cassacao-de-flavia-pascoal-marcio-maciel-toma-posse-como-prefeito-de-ubatuba-1423322.html'], ['Mar Sem Fim — prefeita cassada fica no cargo', 'https://marsemfim.com.br/flavia-pascoal-prefeita-de-ubatuba-cassada-fica-no-cargo/'], ['A Guardiã da Notícia — TSE mantém a prefeita (2025)', 'https://aguardiadanoticia.com.br/ubatuba-tse-mantem-flavia-pascoal-no-cargo-e-rejeita-novas-eleicoes/'], ['Gazeta SP — reservatório da Sabesp', 'https://www.gazetasp.com.br/brasil/cidade-litoral-sp-recebe-reservatorio-agua-gigante/']]
});

/* ---------------- NATUREZA ---------------- */
paginaConteudo('n_mais_bichos', {
  cat: 'natureza', tit: 'Mais moradores da mata', sub: 'Mamíferos, répteis e anfíbios da Mata Atlântica', arte: 'quati',
  intro: 'Além dos bichos mais famosos, a mata da Serra do Mar abriga muitos outros animais — alguns noturnos e difíceis de ver.',
  simples: ['A **paca** é um roedor grande que sai à noite.', 'A **lontra** nada nos rios limpos.', 'A **coral-verdadeira** é venenosa: não mexa!', 'As **pererecas** vivem dentro das bromélias.'],
  blocos: [
    ['cards', [
      { t: 'Paca', sci: 'Cuniculus paca', arte: 'quati', d: 'Roedor grande, de pelo marrom com pintas brancas, que sai à noite perto de rios. Sofre com a caça ilegal.', tags: ['mamífero', 'noturno'] },
      { t: 'Cachorro-do-mato', sci: 'Cerdocyon thous', arte: 'jaguatirica', d: 'Parece uma raposa; come frutas, insetos e pequenos animais.', tags: ['mamífero'] },
      { t: 'Lontra', sci: 'Lontra longicaudis', arte: 'boto', d: 'Nada nos rios e estuários e come peixes e caranguejos. Precisa de água limpa.', tags: ['mamífero', 'rios'] },
      { t: 'Muriqui', sci: 'Brachyteles arachnoides', arte: 'bugio', d: 'O maior macaco das Américas, ameaçado de extinção. Vive na Serra do Mar paulista; registros específicos em Ubatuba não foram confirmados nas fontes consultadas [[div]].', tags: ['primata', 'ameaçado'] },
      { t: 'Morcegos', arte: 'noite', d: 'Muitos comem frutas e espalham sementes à noite, ajudando a mata a crescer.', tags: ['mamífero', 'noturno'] },
      { t: 'Jiboia', sci: 'Boa constrictor', arte: 'jararaca', d: 'Cobra grande e sem veneno; mata as presas apertando.', tags: ['réptil'] },
      { t: 'Coral-verdadeira', sci: 'Micrurus', arte: 'jararaca', d: 'Cobra de anéis coloridos e veneno forte. Nunca toque em cobras.', tags: ['réptil', 'peçonhenta'] },
      { t: 'Teiú', sci: 'Salvator merianae', arte: 'mata', d: 'Grande lagarto que come ovos, frutas e pequenos animais.', tags: ['réptil'] },
      { t: 'Pererecas de bromélia', arte: 'bromelia', d: 'Pequenas pererecas que vivem e se reproduzem na água guardada pelas bromélias.', tags: ['anfíbio'] }
    ]],
    ['destaque', 'Viu uma cobra? Afaste-se devagar e não tente pegar. Em caso de picada, vá ao pronto-socorro: o soro é gratuito no SUS.']
  ],
  chaves: { bicho: ['Paca', 'Cachorro-do-mato', 'Lontra', 'Muriqui', 'Jiboia', 'Coral-verdadeira', 'Teiú', 'morcegos'] },
  perguntas: [
    ['Qual destes é o maior macaco das Américas?', 'Muriqui', ['Bugio-ruivo', 'Sagui', 'Macaco-prego']],
    ['Qual cobra de anéis coloridos tem veneno forte?', 'Coral-verdadeira', ['Jiboia', 'Caninana', 'Cobra-cipó']],
    ['Como a jiboia mata as presas?', 'Apertando', ['Com veneno', 'Com choque elétrico', 'Mordendo uma vez e fugindo']],
    ['Qual animal precisa de rios limpos e come peixes e caranguejos?', 'Lontra', ['Paca', 'Teiú', 'Quati']],
    ['Como os morcegos ajudam a mata?', 'Espalhando sementes à noite', ['Comendo folhas', 'Cavando tocas', 'Apagando incêndios']],
    ['Onde vivem as pererecas de bromélia?', 'Na água guardada pelas bromélias', ['No mar', 'Dentro de troncos secos', 'No deserto']],
    ['Qual roedor de pelo marrom com pintas brancas sai à noite?', 'Paca', ['Capivara', 'Cutia', 'Esquilo']],
    ['O que fazer ao ver uma cobra?', 'Afastar-se devagar sem tentar pegar', ['Pegar pelo rabo', 'Jogar pedras', 'Tirar foto de perto']]
  ],
  vf: [['A jiboia é uma cobra venenosa.', false, 'Ela não tem veneno; mata apertando.'], ['O soro contra picada de cobra é gratuito no SUS.', true]],
  fontes: [F_PESM, F_ICMBIO, ['Instituto Butantan — animais peçonhentos', 'https://butantan.gov.br/']]
});

paginaConteudo('n_vida_mar', {
  cat: 'natureza', tit: 'Peixes e bichos do costão', sub: 'Robalo, garoupa, sardinha, polvo, ouriço e corais', arte: 'peixe',
  intro: 'Nas pedras do costão e no fundo de areia vivem peixes, moluscos, estrelas e corais que alimentam a pesca e encantam mergulhadores.',
  simples: ['A **sardinha** é pescada em grande quantidade no Sudeste.', 'A **garoupa** e o **mero** vivem nas pedras.', 'O **ouriço** tem espinhos: cuidado ao pisar!', 'O **coral-cérebro** é um coral nativo do Brasil.'],
  blocos: [
    ['cards', [
      { t: 'Sardinha-verdadeira', sci: 'Sardinella brasiliensis', arte: 'peixe', d: 'Peixe pequeno, de grandes cardumes, muito pescado no Sudeste. Tem períodos de defeso para se reproduzir.', tags: ['peixe', 'pesca'] },
      { t: 'Robalo', arte: 'peixe', d: 'Vive em estuários e na boca dos rios; procurado pela pesca esportiva.', tags: ['peixe'] },
      { t: 'Garoupa', sci: 'Epinephelus marginatus', arte: 'mero', d: 'Parente do mero, vive em tocas nas pedras do costão.', tags: ['peixe'] },
      { t: 'Polvo', arte: 'polvo', d: 'Muito inteligente, muda de cor e se esconde em frestas das pedras.', tags: ['molusco'] },
      { t: 'Ouriço-do-mar', arte: 'fundo', d: 'Coberto de espinhos, vive nas pedras. Use calçado ao andar no costão.', tags: ['equinodermo'] },
      { t: 'Estrela-do-mar', arte: 'fundo', d: 'Anda devagar no fundo. Tirar da água a mata — deixe-a no mar.', tags: ['equinodermo'] },
      { t: 'Coral-cérebro', sci: 'Mussismilia hispida', arte: 'fundo', d: 'Coral nativo do Brasil, que vive em costões do litoral paulista e sofre com a concorrência do coral-sol.', tags: ['coral', 'nativo'], link: 'n_ameacas' },
      { t: 'Mexilhão', sci: 'Perna perna', arte: 'ilha', d: 'Forma faixas escuras nas pedras e filtra a água do mar.', tags: ['molusco'] }
    ]],
    ['destaque', 'No mar, a regra é: olhe, fotografe e deixe tudo onde está. Conchas vazias servem de casa para outros bichos.']
  ],
  chaves: { bicho: ['Sardinha-verdadeira', 'Robalo', 'Garoupa', 'Polvo', 'Ouriço-do-mar', 'Estrela-do-mar', 'Coral-cérebro', 'Mexilhão'] },
  perguntas: [
    ['Qual peixe pequeno de grandes cardumes é muito pescado no Sudeste?', 'Sardinha-verdadeira', ['Mero', 'Garoupa', 'Robalo']],
    ['Onde vive o robalo?', 'Em estuários e na boca dos rios', ['No alto da serra', 'Em lagos de água doce longe do mar', 'No fundo do oceano profundo']],
    ['Qual coral é nativo do Brasil?', 'Coral-cérebro', ['Coral-sol', 'Coral-de-fogo do Pacífico', 'Coral-negro do Havaí']],
    ['O que acontece com a estrela-do-mar tirada da água?', 'Ela morre', ['Ela voa', 'Ela fica mais forte', 'Nada acontece']],
    ['Qual cuidado ter ao andar no costão?', 'Usar calçado por causa dos ouriços', ['Andar descalço', 'Pisar nas estrelas', 'Arrancar mexilhões']],
    ['Que animal muda de cor e se esconde nas frestas?', 'Polvo', ['Mexilhão', 'Ouriço', 'Sardinha']],
    ['O que o mexilhão faz com a água do mar?', 'Filtra', ['Esquenta', 'Salga', 'Congela']],
    ['A garoupa é parente de qual peixe?', 'Mero', ['Sardinha', 'Tainha', 'Cavalo-marinho']]
  ],
  vf: [['A sardinha tem períodos de defeso.', true], ['Conchas vazias não servem para nada no mar.', false, 'Servem de casa para outros bichos.']],
  fontes: [['Instituto de Pesca de SP', 'https://www.pesca.sp.gov.br/'], F_APAMLN, ['Agência FAPESP — coral-sol e corais nativos', 'https://agencia.fapesp.br/27769']]
});

paginaConteudo('n_insetos', {
  cat: 'natureza', tit: 'Abelhas e borboletas', sub: 'Os pequenos trabalhadores da floresta', arte: 'manaca',
  intro: 'Sem insetos, a mata não teria frutos. Abelhas nativas e borboletas levam o pólen de flor em flor.',
  simples: ['As **abelhas sem ferrão** são nativas do Brasil.', 'A **jataí** é pequena e faz um mel muito apreciado.', 'Criar abelhas nativas chama-se **meliponicultura**.', 'A **borboleta-azul** brilha na mata.'],
  blocos: [
    ['p', 'O Brasil tem entre **244 e 259 espécies** de **abelhas sem ferrão** registradas, conforme a fonte [[div]] — boa parte da diversidade do mundo. Elas não picam, mas algumas mordem ou grudam nos cabelos para defender a colmeia.'],
    ['cards', [
      { t: 'Jataí', sci: 'Tetragonisca angustula', arte: 'manaca', d: 'Pequenina e amarelada; faz a entrada do ninho em forma de tubinho de cera.', tags: ['abelha nativa'] },
      { t: 'Uruçu', sci: 'Melipona', arte: 'manaca', d: 'Abelhas maiores, criadas por comunidades tradicionais pelo mel e pela polinização.', tags: ['abelha nativa'] },
      { t: 'Borboleta-azul', sci: 'Morpho', arte: 'mata', d: 'Asas de azul metálico que brilham ao sol nas trilhas.', tags: ['borboleta'] },
      { t: 'Vaga-lumes', arte: 'noite', d: 'Piscam à noite para encontrar parceiros; somem com a luz artificial.', tags: ['besouro'] }
    ]],
    ['termos', [['Polinização', 'Levar pólen de uma flor a outra, o que permite formar frutos e sementes.'], ['Meliponicultura', 'Criação de abelhas nativas sem ferrão.']]],
    ['destaque', 'Agrotóxicos e o desmatamento ameaçam as abelhas. Plantar flores nativas e evitar venenos no quintal ajuda.']
  ],
  chaves: { bicho: ['Jataí', 'Uruçu', 'Borboleta-azul', 'vaga-lumes'], conceito: ['polinização', 'meliponicultura', 'abelhas sem ferrão'] },
  perguntas: [
    ['Como se chama a criação de abelhas nativas sem ferrão?', 'Meliponicultura', ['Apicultura de mel', 'Piscicultura', 'Sericicultura']],
    ['Qual abelha nativa pequena faz um tubinho de cera na entrada?', 'Jataí', ['Abelha-europeia', 'Vespa', 'Mamangava']],
    ['O que é polinização?', 'Levar pólen de uma flor a outra', ['Cortar galhos', 'Regar plantas', 'Comer folhas']],
    ['Quantas espécies de abelhas sem ferrão o Brasil tem, aproximadamente?', 'Mais de 240', ['Cerca de 5', 'Cerca de 20 mil', 'Nenhuma']],
    ['De que cor são as asas da borboleta Morpho?', 'Azul metálico', ['Vermelhas', 'Pretas', 'Amarelas']],
    ['O que ameaça as abelhas?', 'Agrotóxicos e desmatamento', ['Flores nativas', 'Chuva fraca', 'Pássaros cantando']],
    ['Por que os vaga-lumes piscam?', 'Para encontrar parceiros', ['Para assustar cobras', 'Para iluminar trilhas', 'Para fazer mel']]
  ],
  vf: [['Abelhas sem ferrão não picam.', true], ['A luz artificial ajuda os vaga-lumes.', false, 'Ela atrapalha: eles somem com a luz forte.']],
  fontes: [['Embrapa — criação de abelhas sem ferrão', 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1079116/1/CriacaoAbelhaSemFerrao.pdf'], ['UFRGS — revisão sobre abelhas sem ferrão', 'https://seer.ufrgs.br/index.php/revext/article/download/159264/101455/728540']]
});

paginaConteudo('n_arvores', {
  cat: 'natureza', tit: 'Árvores e frutas da mata', sub: 'Ipê, jequitibá, cambuci, pitanga, araçá, aroeira e xaxim', arte: 'figueira',
  intro: 'A Mata Atlântica tem árvores gigantes e frutas que fazem parte da comida e da cultura do litoral.',
  simples: ['O **jequitibá** é uma das maiores árvores da mata.', 'O **ipê** fica coberto de flores.', '**Pitanga**, **araçá** e **cambuci** são frutas nativas.', 'O **xaxim** é protegido: não compre vasos de xaxim.'],
  blocos: [
    ['cards', [
      { t: 'Jequitibá', sci: 'Cariniana', arte: 'figueira', d: 'Árvore gigante que pode viver centenas de anos.', tags: ['árvore'] },
      { t: 'Ipê', sci: 'Handroanthus', arte: 'guapuruvu', d: 'Perde as folhas e se cobre de flores amarelas, roxas ou brancas.', tags: ['árvore', 'flores'] },
      { t: 'Cambuci', sci: 'Campomanesia phaea', arte: 'mata', d: 'Fruta verde e azedinha da Serra do Mar, usada em sucos, doces e cachaça.', tags: ['fruta nativa'] },
      { t: 'Pitanga', sci: 'Eugenia uniflora', arte: 'mata', d: 'Frutinha vermelha da restinga e dos quintais caiçaras.', tags: ['fruta nativa'] },
      { t: 'Araçá', sci: 'Psidium cattleianum', arte: 'mata', d: 'Parente da goiaba, comum na restinga.', tags: ['fruta nativa'] },
      { t: 'Aroeira-vermelha', sci: 'Schinus terebinthifolia', arte: 'mata', d: 'Seus frutinhos são a "pimenta-rosa"; muito procurada por aves.', tags: ['árvore'] },
      { t: 'Xaxim', sci: 'Dicksonia sellowiana', arte: 'mata', d: 'Samambaia gigante que leva décadas para crescer. Foi muito arrancada para fazer vasos e hoje é protegida.', tags: ['samambaia', 'ameaçada'] }
    ]],
    ['destaque', 'Plantar árvores nativas no quintal atrai aves e borboletas e ajuda a mata a se reconectar.']
  ],
  chaves: { planta: ['Jequitibá', 'Ipê', 'Cambuci', 'Pitanga', 'Araçá', 'Aroeira-vermelha', 'Xaxim'], coisa: ['pimenta-rosa'] },
  perguntas: [
    ['Qual destas é uma das maiores árvores da Mata Atlântica?', 'Jequitibá', ['Pitanga', 'Araçá', 'Mandioca']],
    ['Os frutos de qual árvore são a "pimenta-rosa"?', 'Aroeira-vermelha', ['Ipê', 'Jequitibá', 'Embaúba']],
    ['Qual fruta é parente da goiaba?', 'Araçá', ['Cambuci', 'Pitanga', 'Juçara']],
    ['Por que o xaxim é protegido?', 'Leva décadas para crescer e foi muito arrancado', ['Porque é venenoso', 'Porque é estrangeiro', 'Porque não existe mais']],
    ['Qual fruta verde e azedinha da Serra do Mar vira suco e doce?', 'Cambuci', ['Pitanga', 'Manga', 'Banana']],
    ['O que o ipê faz antes de florir?', 'Perde as folhas', ['Muda de lugar', 'Fica azul', 'Dá cocos']],
    ['De que cor é a pitanga madura?', 'Vermelha', ['Azul', 'Branca', 'Verde-escura']]
  ],
  vf: [['Vasos de xaxim devem ser evitados.', true], ['O cambuci é uma fruta do Cerrado.', false, 'É da Serra do Mar, na Mata Atlântica.']],
  fontes: [['Flora e Funga do Brasil (JBRJ)', 'https://floradobrasil.jbrj.gov.br/'], F_PESM]
});

paginaConteudo('n_costao_praia', {
  cat: 'natureza', tit: 'Costão, praia e restinga', sub: 'Os ambientes da beira do mar', arte: 'praia',
  intro: 'Entre a mata e o mar existem ambientes cheios de vida: as pedras do costão, a areia da praia e a vegetação da restinga.',
  simples: ['No **costão**, cada faixa de pedra tem seus bichos.', 'Na **praia**, a areia muda com as ondas e as estações.', 'Na **restinga**, plantas seguram a areia.', 'A **salsa-da-praia** cresce rastejando na areia.'],
  blocos: [
    ['sec', 'Costão rochoso'],
    ['p', 'O costão tem faixas: no alto, onde só chega o respingo, vivem pequenos caramujos; no meio, **cracas** e **mexilhões**; embaixo, sempre molhados, **algas**, **ouriços**, **estrelas** e peixes. É onde as tartarugas-verdes comem algas.'],
    ['sec', 'Praia'],
    ['p', 'Há praias **de tombo**, com areia grossa e ondas que quebram perto (como a Puruba), e praias **rasas**, de areia fina, boas para banho (como a Ubatumirim). Na areia vivem a **maria-farinha** e o **tatuí**, sinais de praia saudável.'],
    ['sec', 'Restinga e jundu'],
    ['p', 'Logo atrás da areia, a **restinga** (o **jundu** dos caiçaras) tem plantas rasteiras, como a **salsa-da-praia**, que seguram a areia contra o vento. Mais para dentro aparecem arbustos, bromélias, pitangueiras e araçás.'],
    ['destaque', 'Pisar e estacionar sobre a restinga destrói as plantas que protegem a praia da erosão. Use as passagens.'],
    ['termos', [['Craca', 'Pequeno crustáceo que vive grudado nas pedras.'], ['Tatuí', 'Pequeno crustáceo que se enterra na areia molhada.'], ['Maria-farinha', 'Caranguejo claro e veloz que cava tocas na areia.']]]
  ],
  chaves: { ambiente: ['costão', 'praia', 'restinga', 'jundu'], bicho: ['cracas', 'mexilhões', 'tatuí', 'maria-farinha'], planta: ['salsa-da-praia'] },
  perguntas: [
    ['Que bichos vivem no meio do costão, entre as marés?', 'Cracas e mexilhões', ['Tucanos', 'Quatis', 'Pacas']],
    ['Como é uma praia de tombo?', 'Areia grossa e ondas que quebram perto', ['Muito rasa e calma', 'Sem areia', 'Sempre de lama']],
    ['Que planta rasteira segura a areia da restinga?', 'Salsa-da-praia', ['Jequitibá', 'Bromélia gigante', 'Guapuruvu']],
    ['Que crustáceo se enterra na areia molhada?', 'Tatuí', ['Guaiamum', 'Lagosta', 'Camarão-sete-barbas']],
    ['O que é o jundu?', 'A vegetação de restinga atrás da praia', ['Uma onda forte', 'Um peixe', 'Um tipo de canoa']],
    ['Por que não se deve estacionar sobre a restinga?', 'Destrói as plantas que protegem a praia da erosão', ['Porque é proibido pelo surfe', 'Porque a areia é quente', 'Porque atrai tubarões']],
    ['Onde as tartarugas-verdes comem algas?', 'No costão', ['Na restinga', 'No manguezal seco', 'No alto da serra']]
  ],
  vf: [['A maria-farinha é um caranguejo que cava tocas na areia.', true], ['A restinga não protege a praia.', false, 'Suas plantas seguram a areia e ajudam contra a erosão.']],
  fontes: [F_APAMLN, F_PESM]
});

paginaConteudo('n_calendario', {
  cat: 'natureza', tit: 'Calendário da natureza', sub: 'O que acontece em cada época do ano', arte: 'quaresmeira',
  intro: 'A natureza de Ubatuba tem seu próprio calendário: flores, peixes, aves e baleias têm hora certa para aparecer.',
  simples: ['**Janeiro** é o mês mais chuvoso; **agosto**, o mais seco.', 'A **quaresmeira** floresce na Quaresma.', 'A **tainha** chega no outono e inverno.', '**Pinguins** aparecem de junho a setembro.'],
  blocos: [
    ['tabela', { cab: ['Época', 'O que acontece'], lin: [
      ['Verão (dez–mar)', 'Mais chuva (janeiro é o mês mais chuvoso); mar mais quente, cerca de 26–28 °C.'],
      ['Fev–abr', 'Quaresmeiras floridas de roxo na serra (época da Quaresma).'],
      ['Mar–mai', 'Defeso do camarão-sete-barbas no Sudeste (regra federal; confira o ano vigente).'],
      ['Outono e inverno (mai–jul)', 'Cardumes de tainha; Festa de São Pedro com tainha assada.'],
      ['Jun–set', 'Pinguins-de-magalhães chegam ao litoral norte; baleias-jubarte passam pela costa.'],
      ['Inverno (jun–ago)', 'Menos chuva (agosto é o mês mais seco); mar mais frio, cerca de 21–23 °C.'],
      ['Primavera (set–nov)', 'Guapuruvus e ipês floridos; muitas aves fazem ninhos.']
    ] }],
    ['p', 'As temperaturas do mar vêm de sites de medição automática e variam de ano para ano [[div]].'],
    ['destaque', 'Use este calendário para planejar passeios: observar aves na primavera, ver a serra roxa no começo do ano e ajudar os pinguins no inverno.']
  ],
  chaves: { mes: ['janeiro', 'agosto'], bicho: ['tainha', 'pinguins', 'camarão-sete-barbas'], planta: ['quaresmeira', 'guapuruvu'] },
  perguntas: [
    ['Qual é o mês mais chuvoso de Ubatuba?', 'Janeiro', ['Agosto', 'Julho', 'Maio']],
    ['Qual é o mês mais seco de Ubatuba?', 'Agosto', ['Janeiro', 'Março', 'Dezembro']],
    ['Quando os pinguins-de-magalhães chegam ao litoral norte?', 'De junho a setembro', ['De dezembro a fevereiro', 'Só em abril', 'Nunca']],
    ['Quando as quaresmeiras florescem?', 'Na época da Quaresma (fev–abr)', ['No Natal', 'Em julho', 'Em outubro']],
    ['Qual é a temperatura aproximada do mar no verão?', '26 a 28 °C', ['5 a 8 °C', '40 a 45 °C', '15 °C']],
    ['Em que época a tainha chega?', 'Outono e inverno', ['Primavera', 'Verão', 'Ano todo igual']],
    ['Quando o guapuruvu floresce?', 'Na primavera', ['No inverno', 'No Carnaval', 'Nunca']]
  ],
  vf: [['O mar de Ubatuba é mais frio no inverno.', true], ['A tainha chega no verão.', false, 'Chega no outono e inverno.']],
  fontes: [['Climatempo — climatologia de Ubatuba', 'https://www.climatempo.com.br/climatologia/570/ubatuba-br'], ['Seatemperature.info — temperatura da água em Ubatuba', 'https://seatemperature.info/ubatuba-water-temperature.html'], ['Band Vale — pinguins no inverno (2026)', 'https://www.band.com.br/band-vale/noticias/pinguim-de-magalhaes-e-resgatado-na-praia-das-toninhas-em-ubatuba-202606301523']]
});

/* ---------------- CULTURA ---------------- */
paginaConteudo('c_religiosidade', {
  cat: 'cultura', tit: 'Fé e religiosidade', sub: 'Santa Cruz, Divino, Reis, São Pedro e diversidade', arte: 'igreja',
  intro: 'A religiosidade marca o calendário de Ubatuba: procissões no mar, folias que cantam de casa em casa e festas de padroeiros.',
  simples: ['A padroeira de Ubatuba é a **Santa Cruz** (14 de setembro).', 'A **Festa do Divino** tem folia e congada.', 'A **Folia de Reis** canta de casa em casa no começo do ano.', 'Hoje convivem na cidade **várias religiões**.'],
  blocos: [
    ['cards', [
      { t: 'Santa Cruz', arte: 'cruz', d: 'Padroeira da cidade, celebrada em **14 de setembro**. O nome da vila de 1637 já falava da Exaltação da Santa Cruz.', tags: ['padroeira'], link: 'h_fundacao' },
      { t: 'Festa do Divino', arte: 'congada', d: 'Festa de origem portuguesa; em 2026 chegou à **160ª edição** em Ubatuba, com Folia do Divino e congada. A bandeira vermelha com a pomba é o seu símbolo.', tags: ['julho'] },
      { t: 'Folia de Reis', arte: 'pessoas', d: 'Grupos cantam de casa em casa entre o Natal e o Dia de Reis (6 de janeiro), lembrando a visita dos Reis Magos. É tradição forte no Sudeste e aparece também em cidades vizinhas, como Caraguatatuba [[div]].', tags: ['janeiro'] },
      { t: 'São Pedro Pescador', arte: 'saoPedro', d: 'Padroeiro dos pescadores, com procissão marítima no fim de junho.', tags: ['junho'], link: 'c_festas' }
    ]],
    ['p', 'Além das tradições católicas, Ubatuba tem igrejas evangélicas, centros espíritas, terreiros de religiões de matriz africana e a espiritualidade guarani, com a **opy**, a casa de reza.'],
    ['destaque', 'A Constituição garante a liberdade religiosa: cada pessoa pode seguir a fé que quiser, ou nenhuma, e todas merecem respeito.']
  ],
  chaves: { festa: ['Santa Cruz', 'Festa do Divino', 'Folia de Reis', 'São Pedro Pescador'], data: ['14 de setembro', '6 de janeiro'], coisa: ['opy', 'liberdade religiosa'] },
  perguntas: [
    ['Qual é a padroeira de Ubatuba?', 'Santa Cruz', ['Nossa Senhora Aparecida', 'Santa Luzia', 'Santa Rita']],
    ['Quando a Folia de Reis termina?', 'No Dia de Reis, 6 de janeiro', ['No Carnaval', 'Em 14 de setembro', 'No dia 28 de outubro']],
    ['Qual é o símbolo da Festa do Divino?', 'Bandeira vermelha com uma pomba', ['Uma tartaruga', 'Uma canoa', 'Um peixe dourado']],
    ['De onde veio a Festa do Divino?', 'De Portugal', ['Do Japão', 'Da França', 'Da Alemanha']],
    ['Que direito garante que cada pessoa siga a fé que quiser?', 'Liberdade religiosa', ['Direito de greve', 'Direito de ir e vir', 'Direito autoral']],
    ['O que a Folia de Reis lembra?', 'A visita dos Reis Magos', ['A Paz de Iperoig', 'A chegada dos japoneses', 'A pesca da tainha']],
    ['Em que dia se celebra a Santa Cruz?', '14 de setembro', ['29 de junho', '25 de dezembro', '6 de janeiro']]
  ],
  vf: [['A Festa do Divino de Ubatuba chegou à 160ª edição em 2026.', true], ['Em Ubatuba só existe uma religião.', false, 'Convivem várias religiões.']],
  fontes: [F_CAL2026, ['Prefeitura — programação de inverno 2026', 'https://www.ubatuba.sp.gov.br/destaques/programacaoinverno26ubatuba/'], ['Gazeta SP — Folia de Reis de Caraguatatuba', 'https://www.gazetasp.com.br/cotidiano/43606-caragua-participa-do-21-festival-da-cultura-tradicional/'], ['Constituição Federal, art. 5º, VI', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm']]
});

paginaConteudo('c_canoa', {
  cat: 'cultura', tit: 'A canoa caiçara, passo a passo', sub: 'Da árvore ao mar', arte: 'uba',
  intro: 'Fazer uma canoa de um pau só é um saber antigo, passado entre gerações. Veja, em linhas gerais, como ela nasce.',
  simples: ['Escolhe-se uma **árvore de tronco largo e leve**.', 'O tronco é **cavado** por dentro com machado e enxó.', 'Depois vem o **acabamento** e a canoa vai ao mar.', 'Hoje o corte de árvores nativas precisa de **autorização**.'],
  blocos: [
    ['lista', [
      '**Escolha da árvore:** tronco grosso, reto e de madeira leve, como o guapuruvu. Muitos canoeiros dizem que é preciso cortar na **lua certa** para a madeira durar [[trad]].',
      '**Derrubada e transporte:** o tronco é derrubado e arrastado — às vezes em mutirão — até perto do rancho.',
      '**Desbaste por fora:** com machado, dá-se a forma do casco, com proa e popa.',
      '**Escavar por dentro:** com machado e **enxó**, o interior é cavado aos poucos, deixando a parede com a espessura certa.',
      '**Acabamento:** lixar, colocar bancos e, em algumas canoas, bordas mais altas.',
      '**Lançamento:** a canoa vai para a água e é testada — nasce mais uma canoa caiçara.'
    ]],
    ['p', 'O **dossiê do IPHAN** sobre a canoa caiçara foi feito com pesquisa em Ubatuba, sobretudo na **Praia da Enseada**, onde quase toda a pesca ainda era feita em canoas a remo. No **Perequê-Açu**, a dissertação de 2020 estuda as **canoas de voga**.'],
    ['destaque', 'Hoje, cortar árvores nativas exige autorização ambiental. Por isso, muitos canoeiros reformam canoas antigas e ensinam o ofício para manter o saber vivo.'],
    ['termos', [['Enxó', 'Ferramenta parecida com uma enxada pequena, usada para escavar madeira.'], ['Proa e popa', 'A frente e a traseira do barco.']]]
  ],
  chaves: { ferramenta: ['machado', 'enxó'], planta: ['guapuruvu'], lugar: ['Praia da Enseada', 'Perequê-Açu'], coisa: ['canoa de voga', 'proa', 'popa'] },
  perguntas: [
    ['Que ferramenta é usada para escavar o interior da canoa?', 'Enxó', ['Serrote elétrico', 'Martelo', 'Pá']],
    ['Que tipo de tronco se procura para a canoa?', 'Grosso, reto e de madeira leve', ['Fino e torto', 'Oco e podre', 'Pequeno e pesado']],
    ['Em qual praia de Ubatuba foi feita a pesquisa do dossiê do IPHAN?', 'Praia da Enseada', ['Praia Grande', 'Itamambuca', 'Camburi']],
    ['O que é a proa?', 'A frente do barco', ['A traseira do barco', 'O remo', 'A vela']],
    ['Segundo a tradição, de que depende o corte da árvore?', 'Da lua certa', ['Do horário do almoço', 'Da cor da árvore', 'Do dia do aniversário']],
    ['O que é preciso hoje para cortar árvores nativas?', 'Autorização ambiental', ['Nada', 'Só um machado', 'Permissão do vizinho']],
    ['Que canoas são estudadas no Perequê-Açu?', 'Canoas de voga', ['Canoas de fibra', 'Barcos a motor', 'Pranchas de surfe']]
  ],
  vf: [['A canoa caiçara é cavada num único tronco.', true], ['Hoje qualquer pessoa pode cortar árvores nativas para fazer canoas.', false, 'É preciso autorização ambiental.']],
  fontes: [['Dossiê IPHAN — canoa caiçara de um só tronco (NUPAUB/USP)', 'https://nupaub.fflch.usp.br/sites/nupaub.fflch.usp.br/files/DOSSI%C3%8A%20IPHAN%20V14.pdf'], ['USP — dissertação sobre canoas de voga no Perequê-Açu (2020)', 'https://www.teses.usp.br/teses/disponiveis/100/100140/tde-21012021-173757/'], ['Ethnobiology Letters — canoe making as cultural heritage', 'https://ojs.ethnobiology.org/index.php/ebl/article/view/1363']]
});

paginaConteudo('c_comunidades', {
  cat: 'cultura', tit: 'Comunidades caiçaras', sub: 'Picinguaba, Almada, Ubatumirim, Puruba, Enseada e Perequê-Açu', arte: 'caicara',
  intro: 'Cada praia caiçara tem sua história, suas famílias e seu jeito de pescar, plantar e festejar.',
  simples: ['**Picinguaba** tem casas tombadas desde 1983.', 'A **Almada** faz o Festival do Camarão.', 'O **Sertão do Ubatumirim** faz a Festa da Mandioca.', 'Na **Enseada**, a pesca de canoa a remo é forte.'],
  blocos: [
    ['cards', [
      { t: 'Picinguaba', arte: 'vila', d: 'Vila de pescadores dentro do Núcleo Picinguaba; suas casas foram tombadas pelo Condephaat em 1983.', tags: ['norte'], link: 'c_patrimonio' },
      { t: 'Almada', arte: 'camarao', d: 'Festival do Camarão no fim de julho; barcos para a Ilha das Couves.', tags: ['norte'], link: 'c_festas' },
      { t: 'Ubatumirim', arte: 'mandioca', d: 'Praia longa e o Sertão do Ubatumirim, com Festa da Mandioca e saberes sobre plantas medicinais.', tags: ['norte'], link: 'c_saberes' },
      { t: 'Puruba', arte: 'manguezal', d: 'Rio, mangue e praia de tombo; ambiente protegido pela APA Marinha.', tags: ['norte'], link: 'n_manguezal' },
      { t: 'Enseada', arte: 'uba', d: 'Pesquisa do IPHAN mostrou que quase toda a pesca ainda era feita em canoas a remo.', tags: ['sul'], link: 'c_canoa' },
      { t: 'Perequê-Açu', arte: 'cerco', d: 'Perto do Centro, com canoas de voga e pesca artesanal.', tags: ['centro'], link: 'c_pesca' }
    ]],
    ['destaque', 'Cada comunidade enfrenta desafios parecidos: manter o território, a pesca artesanal e as tradições diante do turismo e da especulação imobiliária.']
  ],
  chaves: { lugar: ['Picinguaba', 'Almada', 'Ubatumirim', 'Puruba', 'Enseada', 'Perequê-Açu'], festa: ['Festival do Camarão', 'Festa da Mandioca'] },
  perguntas: [
    ['Qual comunidade faz o Festival do Camarão?', 'Almada', ['Enseada', 'Puruba', 'Perequê-Açu']],
    ['Onde acontece a Festa da Mandioca?', 'Sertão do Ubatumirim', ['Picinguaba', 'Itaguá', 'Lázaro']],
    ['As casas de qual vila foram tombadas em 1983?', 'Picinguaba', ['Almada', 'Enseada', 'Maranduba']],
    ['Em qual praia quase toda a pesca era feita em canoas a remo?', 'Enseada', ['Itamambuca', 'Praia Grande', 'Toninhas']],
    ['Qual comunidade tem rio, mangue e praia de tombo?', 'Puruba', ['Centro', 'Itaguá', 'Enseada']],
    ['Que tipo de canoa aparece no Perequê-Açu?', 'Canoas de voga', ['Canoas havaianas', 'Caiaques', 'Lanchas']],
    ['Que desafio as comunidades caiçaras enfrentam em comum?', 'Manter território e tradições diante do turismo e da especulação', ['Falta de praias', 'Excesso de neve', 'Falta de peixes no rio Tietê']]
  ],
  vf: [['Picinguaba fica dentro do Núcleo Picinguaba.', true], ['A Almada fica no sul de Ubatuba.', false, 'Fica no norte.']],
  fontes: [['Prefeitura — Turismo Ubatuba (praias)', 'https://turismo.ubatuba.sp.gov.br/praias/praia-da-almada/'], ['Dossiê IPHAN — canoa caiçara', 'https://nupaub.fflch.usp.br/sites/nupaub.fflch.usp.br/files/DOSSI%C3%8A%20IPHAN%20V14.pdf'], F_CAL2026]
});

paginaConteudo('c_saberes', {
  cat: 'cultura', tit: 'Plantas que curam', sub: 'Saberes tradicionais sobre ervas e cuidado', arte: 'bromelia',
  intro: 'Nas comunidades caiçaras e quilombolas, o conhecimento sobre plantas medicinais passa de avós para netos.',
  simples: ['Comunidades tradicionais usam **plantas medicinais** há gerações.', 'Pesquisadores registraram esses saberes no **Sertão do Ubatumirim** e no **Cambury**.', 'Em Ubatuba há um **quintal medicinal** com mais de 200 espécies.', 'Chá não substitui o médico.'],
  blocos: [
    ['p', 'Um levantamento **etnobotânico** na comunidade caiçara do **Sertão do Ubatumirim** identificou plantas usadas no cuidado da saúde da mulher, pensando em como esses saberes podem dialogar com o SUS.'],
    ['p', 'No **Quilombo do Cambury**, um estudo publicado em **2020** (PLoS ONE) usou métodos **participativos**: moradores e pesquisadores registraram juntos o conhecimento sobre plantas medicinais da Mata Atlântica.'],
    ['p', 'Em Ubatuba, uma erveira mantém um **quintal medicinal** com mais de **200 espécies**, dedicado a preservar saberes tradicionais. Benzedeiras e parteiras também fazem parte da memória das comunidades do litoral [[trad]].'],
    ['destaque', 'Plantas medicinais têm substâncias fortes. Nunca use sem orientação, e procure um médico em caso de doença.'],
    ['termos', [['Etnobotânica', 'Estudo de como os povos conhecem e usam as plantas.'], ['Métodos participativos', 'Pesquisa feita junto com a comunidade, que decide o que registrar.']]]
  ],
  chaves: { lugar: ['Sertão do Ubatumirim', 'Quilombo do Cambury'], conceito: ['etnobotânica', 'métodos participativos', 'plantas medicinais'], instituicao: ['SUS'] },
  perguntas: [
    ['O que é etnobotânica?', 'Estudo de como os povos conhecem e usam as plantas', ['Estudo das estrelas', 'Estudo dos peixes', 'Estudo das rochas']],
    ['Em qual comunidade caiçara se estudaram plantas para a saúde da mulher?', 'Sertão do Ubatumirim', ['Praia Grande', 'Itaguá', 'Centro']],
    ['Em que ano saiu o estudo sobre plantas medicinais no Quilombo do Cambury?', '2020', ['1637', '1952', '2005']],
    ['Quantas espécies tem o quintal medicinal citado no app?', 'Mais de 200', ['Cerca de 5', 'Cerca de 20 mil', 'Nenhuma']],
    ['O que são métodos participativos?', 'Pesquisa feita junto com a comunidade', ['Pesquisa secreta', 'Pesquisa só no laboratório', 'Pesquisa por satélite']],
    ['Qual cuidado ter com plantas medicinais?', 'Não usar sem orientação e procurar médico se estiver doente', ['Usar qualquer quantidade', 'Misturar todas', 'Dar para animais']],
    ['Com qual sistema de saúde o estudo do Ubatumirim busca diálogo?', 'SUS', ['Plano particular', 'Sistema japonês', 'Nenhum']]
  ],
  vf: [['Chás podem substituir qualquer tratamento médico.', false, 'Não substituem: procure um médico.'], ['O estudo do Cambury foi feito junto com os moradores.', true]],
  fontes: [['Revista CERU (USP) — etnobotânica no Sertão do Ubatumirim', 'https://revistas.usp.br/ceru/article/download/240145/216608/777627'], ['PLoS ONE (2020) — plantas medicinais no Quilombo do Cambury', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7205242']]
});

paginaConteudo('c_arte', {
  cat: 'cultura', tit: 'Arte, livros e museus', sub: 'Onde a memória de Ubatuba é guardada e contada', arte: 'livro',
  intro: 'Livros, museus e festivais guardam e recontam as histórias de Ubatuba.',
  simples: ['O **Museu Washington de Oliveira** guarda peças da história e da cultura caiçara.', 'A **Fundart** cuida dos museus e do patrimônio.', 'A cidade tem um **Festival Literário**.', 'Autores locais escrevem sobre as praias e lendas.'],
  blocos: [
    ['cards', [
      { t: 'Museu Washington de Oliveira', arte: 'sobrado', d: 'Administrado pela **Fundart**, reúne peças históricas da cidade, da cultura caiçara e de personalidades locais.', tags: ['museu'] },
      { t: 'Festival Literário de Ubatuba', arte: 'livro', d: 'Reúne autores nacionais e escritores da cidade, com foco também na cultura caiçara.', tags: ['literatura'] },
      { t: '"Tronco de Canoa"', arte: 'uba', d: 'Livro de **Adilson Zambaldi**, ubatubano, com textos curtos sobre as praias que misturam folclore e história.', tags: ['livro local'] },
      { t: '"O Caiçarinha e o Mistério da Gruta que Chora"', arte: 'praia', d: 'Livro infantil de Beatriz Vaz inspirado na lenda da Sununga.', tags: ['infantil'], link: 'c_lendas' },
      { t: '"Duas viagens ao Brasil"', arte: 'livro', d: 'O relato de Hans Staden (1557), um dos livros mais antigos sobre a região.', tags: ['1557'], link: 'h_staden' }
    ]],
    ['p', 'Outras danças do litoral paulista, como o **xiba** e a **cana-verde**, aparecem em estudos sobre o fandango; o app não encontrou registro específico delas em Ubatuba [[div]].']
  ],
  chaves: { pessoa: ['Adilson Zambaldi', 'Beatriz Vaz', 'Hans Staden'], instituicao: ['Fundart', 'Museu Washington de Oliveira'], coisa: ['Festival Literário', 'Tronco de Canoa'] },
  perguntas: [
    ['Qual museu de Ubatuba é administrado pela Fundart?', 'Museu Washington de Oliveira', ['Museu do Ipiranga', 'MASP', 'Museu Nacional']],
    ['Quem escreveu "Tronco de Canoa"?', 'Adilson Zambaldi', ['Hans Staden', 'Monteiro Lobato', 'Anchieta']],
    ['De que trata o livro infantil de Beatriz Vaz?', 'Da lenda da Gruta que Chora', ['Da Paz de Iperoig', 'Do surfe', 'Do café']],
    ['Qual é um dos livros mais antigos sobre a região?', '"Duas viagens ao Brasil", de Hans Staden', ['"Tronco de Canoa"', '"Dom Casmurro"', '"O Cortiço"']],
    ['Que evento reúne autores em Ubatuba?', 'Festival Literário de Ubatuba', ['Festival do Camarão', 'Festa da Mandioca', 'Carnaval']],
    ['Quais danças do litoral o app não confirmou em Ubatuba?', 'Xiba e cana-verde', ['Fandango e ciranda', 'Congada e Folia', 'Samba e frevo']]
  ],
  vf: [['A Fundart administra o Museu Washington de Oliveira.', true], ['Não existem livros sobre Ubatuba.', false, 'Há vários, de Hans Staden a autores locais.']],
  fontes: [['Portal São Francisco — Ubatuba (Museu Washington de Oliveira)', 'https://www.portalsaofrancisco.com.br/turismo/ubatuba'], ['ABC do ABC — Festival Literário de Ubatuba', 'https://abcdoabc.com.br/festival-literario-de-ubatuba/'], ['Gazeta SP — livro da Gruta que Chora', 'https://www.gazetasp.com.br/turismo/o-caicarinha-e-o-misterio-da-gruta-que-chora-lenda-da-famosa-praia-de-ubatuba-vira-livro-e-rota-de-turismo-cultural-no-litoral/']]
});

/* ---------------- GEOGRAFIA ---------------- */
paginaConteudo('g_bairros', {
  cat: 'geografia', tit: 'Regiões e bairros', sub: 'Norte, Centro e Sul', arte: 'mapa',
  intro: 'Ubatuba costuma ser dividida em três grandes regiões: Norte, Centro e Sul. Cada uma tem bairros de praia e de sertão.',
  simples: ['A cidade tem três regiões: **Norte, Centro e Sul**.', 'O **Norte** é mais preservado, com o Núcleo Picinguaba.', 'O **Centro** tem o casario histórico e o Itaguá.', 'O **Sul** tem praias movimentadas e as Ruínas da Lagoinha.'],
  blocos: [
    ['tabela', { cab: ['Região', 'Alguns bairros e praias', 'Características'], lin: [
      ['Norte', 'Camburi, Picinguaba, Almada, Ubatumirim, Puruba, Prumirim, Félix, Itamambuca', 'Mata, comunidades caiçaras e quilombolas, aldeia guarani, surfe'],
      ['Centro', 'Perequê-Açu, Centro, Itaguá, Praia Grande', 'Casario histórico, comércio, TAMAR e Aquário'],
      ['Sul', 'Toninhas, Enseada, Saco da Ribeira, Lázaro, Fortaleza, Lagoinha, Maranduba, Caçandoca', 'Praias movimentadas, barcos para a Ilha Anchieta, Ruínas da Lagoinha, quilombo']
    ] }],
    ['p', 'Esta divisão é a usada por guias de turismo e pela população; não encontramos uma lista oficial de bairros em ordem [[div]]. Os bairros de "sertão" ficam para dentro, perto da serra, como o **Sertão do Ubatumirim**, o **Sertão de Itamambuca** e o **Sertão da Quina**.']
  ],
  chaves: { regiao: ['Norte', 'Centro', 'Sul'], lugar: ['Itaguá', 'Saco da Ribeira', 'Lagoinha', 'Picinguaba', 'Perequê-Açu'] },
  perguntas: [
    ['Em qual região fica Picinguaba?', 'Norte', ['Sul', 'Centro', 'Oeste']],
    ['Em qual região ficam as Ruínas da Lagoinha?', 'Sul', ['Norte', 'Centro', 'Leste']],
    ['Em qual região ficam o TAMAR e o Aquário?', 'Centro', ['Norte', 'Sul', 'Ilha Anchieta']],
    ['De qual região saem os barcos para a Ilha Anchieta?', 'Sul (Saco da Ribeira)', ['Norte', 'Centro', 'Serra']],
    ['O que são os bairros de "sertão"?', 'Bairros para dentro, perto da serra', ['Bairros no deserto', 'Ilhas', 'Bairros de outra cidade']],
    ['Quantas grandes regiões costumam dividir Ubatuba?', 'Três', ['Uma', 'Dez', 'Cinco']],
    ['Qual região é mais preservada, com o Núcleo Picinguaba?', 'Norte', ['Sul', 'Centro', 'Nenhuma']]
  ],
  vf: [['Existe uma lista oficial de bairros em ordem publicada pela Prefeitura.', false, 'O app não encontrou essa lista oficial.'], ['Itamambuca fica na região Norte.', true]],
  fontes: [['Quero Viajar Mais — regiões de Ubatuba', 'https://www.queroviajarmais.com/onde-ficar-em-ubatuba/'], ['UG Ubatuba Guide — praias por região', 'https://ubatubaguide.com.br/praias-de-ubatuba-ordem-geografica/']]
});

paginaConteudo('g_agua', {
  cat: 'geografia', tit: 'De onde vem a água', sub: 'Rios, captação e o Sistema Carolina', arte: 'serra',
  intro: 'A água das torneiras de Ubatuba vem de rios que descem da Serra do Mar.',
  simples: ['A água vem dos rios **Grande de Ubatuba** e **Comprido**.', 'Ela é tratada na **ETA Carolina**.', 'Bairros afastados têm **sistemas isolados**.', 'Chuva forte pode sujar a água dos rios e afetar o abastecimento.'],
  blocos: [
    ['p', 'O principal sistema da cidade, o **Sistema Carolina**, capta água em dois rios: o **Rio Comprido** (na Cachoeira dos Macacos) e o **Rio Grande de Ubatuba**. A captação é feita **a fio d\'água**, com pequenas barragens que só elevam o nível do rio.'],
    ['p', 'A água desce por gravidade até a **ETA Carolina** (Estação de Tratamento de Água). Documentos da Sabesp indicam capacidade de **262 l/s** no Rio Comprido e **400 l/s** no Rio Grande [[div]].'],
    ['p', 'Bairros mais afastados, como **Itamambuca**, **Maranduba** e **Vermelha do Sul**, aparecem em atlas oficiais com **sistemas isolados**. A Sabesp anunciou **R$ 76 milhões** em obras, incluindo novo reservatório em Toninhas e ampliação da ETA Carolina.'],
    ['destaque', 'Proteger a mata das nascentes é proteger a água da cidade. Em chuvas fortes, a lama nos rios pode interromper o tratamento.'],
    ['termos', [['ETA', 'Estação de Tratamento de Água.'], ['Captação a fio d\'água', 'Retirada de água do rio sem grande represa.'], ['l/s', 'Litros por segundo.']]]
  ],
  chaves: { rio: ['Rio Grande de Ubatuba', 'Rio Comprido'], coisa: ['ETA Carolina', 'Sistema Carolina', 'captação a fio d\'água', 'Cachoeira dos Macacos'], instituicao: ['Sabesp'] },
  perguntas: [
    ['De quais rios vem a água do Sistema Carolina?', 'Rio Grande de Ubatuba e Rio Comprido', ['Tietê e Pinheiros', 'Paraíba do Sul e Tietê', 'Amazonas e Negro']],
    ['Onde a água é tratada?', 'Na ETA Carolina', ['No Aquário', 'No Sobradão', 'No TAMAR']],
    ['O que significa ETA?', 'Estação de Tratamento de Água', ['Empresa de Turismo Aquático', 'Escola Técnica de Agricultura', 'Estrada Turística Antiga']],
    ['Em qual cachoeira fica a captação do Rio Comprido?', 'Cachoeira dos Macacos', ['Cachoeira do Prumirim', 'Cachoeira da Renata', 'Cachoeira de Itamambuca']],
    ['O que é captação a fio d\'água?', 'Retirar água do rio sem grande represa', ['Trazer água de caminhão', 'Usar água do mar', 'Guardar chuva em baldes']],
    ['Quanto a Sabesp anunciou de investimento em Ubatuba?', 'R$ 76 milhões', ['R$ 76 mil', 'R$ 7,6 bilhões', 'R$ 76']],
    ['Por que chuvas fortes podem afetar o abastecimento?', 'A lama nos rios atrapalha o tratamento', ['A chuva acaba com os rios', 'A chuva esfria os canos', 'Não afetam']]
  ],
  vf: [['A água de Ubatuba vem de rios da Serra do Mar.', true], ['Ubatuba bebe água tratada do mar.', false, 'Vem de rios, principalmente o Grande de Ubatuba e o Comprido.']],
  fontes: [['Sabesp/Prefeitura — Plano de Investimento (2019)', 'https://www.ubatuba.sp.gov.br/download/smma/sabesp/Anexo%20II%20-%20Plano%20de%20Investimento.pdf'], ['ANA/SNIRH — Atlas Abastecimento: sistemas de Ubatuba', 'https://portal1.snirh.gov.br/arquivos/Atlas_Abastecimento/7274-Visio-Croqui%20Isolado%20Ubatuba-Vermelha%20do%20Sul-Maranduba-Carolina-Itamambuca.pdf'], ['Gazeta SP — reservatório e ampliação da ETA Carolina', 'https://www.gazetasp.com.br/brasil/cidade-litoral-sp-recebe-reservatorio-agua-gigante/']]
});

paginaConteudo('g_trilhas', {
  cat: 'geografia', tit: 'Trilhas', sub: 'Sete Praias, Corcovado e cachoeiras', arte: 'trilha',
  intro: 'Trilhas levam a praias escondidas, mirantes e cachoeiras. Com planejamento, são o melhor jeito de conhecer a mata.',
  simples: ['A **Trilha das Sete Praias** tem cerca de **10 km**.', 'Ela vai da **Lagoinha** até a **Fortaleza**.', 'O **Pico do Corcovado** exige guia.', 'Leve água, saia cedo e traga seu lixo de volta.'],
  blocos: [
    ['cards', [
      { t: 'Trilha das Sete Praias', arte: 'praia', d: 'Cerca de **10 km** (alguns guias dizem 9) entre a **Praia da Lagoinha** e a **Praia da Fortaleza**, passando por sete praias. Nível moderado, com subidas íngremes entre Cedro do Sul e Grande do Bonete. É só de ida: planeje a volta.', tags: ['sul', 'moderada'] },
      { t: 'Pico do Corcovado', arte: 'serra', d: 'Subida longa até cerca de 1.168 m, com guia credenciado ou monitores da Aldeia Renascer.', tags: ['difícil', 'com guia'], link: 'g_serra_rios' },
      { t: 'Cachoeira da Renata', arte: 'mata', d: 'Trilha leve a moderada até um poço profundo.', tags: ['cachoeira'] },
      { t: 'Ilha Anchieta', arte: 'ilha', d: 'Trilhas dentro do parque estadual, saindo da Praia do Presídio.', tags: ['parque'], link: 'h_ilha_anchieta' }
    ]],
    ['sec', 'Regras de ouro'],
    ['lista', ['Avise alguém aonde vai e a que horas volta.', 'Leve água, lanche, protetor e calçado fechado.', 'Saia cedo: escurece rápido dentro da mata.', 'Não deixe lixo e não leve plantas ou bichos.', 'Em trilhas de parque, respeite as regras e use guia quando exigido.']]
  ],
  chaves: { trilha: ['Trilha das Sete Praias', 'Pico do Corcovado', 'Cachoeira da Renata'], lugar: ['Lagoinha', 'Fortaleza', 'Grande do Bonete', 'Cedro do Sul'] },
  perguntas: [
    ['Qual é a extensão aproximada da Trilha das Sete Praias?', 'Cerca de 10 km', ['Cerca de 1 km', 'Cerca de 100 km', 'Cerca de 500 m']],
    ['Entre quais praias vai a Trilha das Sete Praias?', 'Lagoinha e Fortaleza', ['Camburi e Picinguaba', 'Itaguá e Centro', 'Félix e Prumirim']],
    ['Qual trilha exige guia credenciado?', 'Pico do Corcovado', ['Calçadão do Itaguá', 'Praça Anchieta', 'Orla do Perequê-Açu']],
    ['Por que se deve sair cedo para uma trilha?', 'Escurece rápido dentro da mata', ['Porque as praias fecham', 'Porque os pássaros dormem', 'Não precisa']],
    ['O que fazer com o lixo na trilha?', 'Trazer de volta', ['Enterrar', 'Jogar no rio', 'Esconder nas pedras']],
    ['Qual é o nível da Trilha das Sete Praias?', 'Moderado', ['Só para atletas profissionais', 'Para carros', 'Sem esforço nenhum']],
    ['De onde saem as trilhas da Ilha Anchieta?', 'Da Praia do Presídio', ['Da Praia Grande', 'Do Itaguá', 'De Picinguaba']]
  ],
  vf: [['A Trilha das Sete Praias é de ida e volta pelo mesmo caminho, sem planejamento.', false, 'É só de ida: é preciso planejar a volta.'], ['Avisar alguém antes de fazer trilha é uma boa regra.', true]],
  fontes: [['Gazeta SP — Trilha das Sete Praias', 'https://www.gazetasp.com.br/turismo/trilha-das-sete-praias-ubatuba-sp/'], ['Catraca Livre — trilha das 7 praias', 'https://catracalivre.com.br/viagem-livre/trilha-das-7-praias-de-ubatuba-tudo-que-voce-precisa-saber/'], ['Itatiaia — Corcovado com monitoria', 'https://www.itatiaia.com.br/turismo/ubatuba-trilha-do-pico-do-corcovado-e-reaberta-com-novas-opcoes-de-monitoria/']]
});

paginaConteudo('g_economia', {
  cat: 'geografia', tit: 'Como Ubatuba ganha a vida', sub: 'Serviços, turismo, pesca e temporada', arte: 'pessoas',
  intro: 'A economia de Ubatuba gira em torno dos serviços e do turismo, com muitos empregos que aparecem só na temporada.',
  simples: ['Os **serviços** são a maior parte da economia.', 'O **turismo** é o grande motor da cidade.', 'No verão surgem muitos **empregos temporários**.', 'A **pesca** ainda é importante para as comunidades.'],
  blocos: [
    ['barras', { t: 'Divisão do valor adicionado (aproximado)', itens: [['Serviços', 64.9, '64,9%'], ['Adm. pública', 18.9, '18,9%'], ['Indústria', 15, '15%'], ['Agropecuária', 1.2, '1,2%']], nota: 'Dados reunidos pela plataforma Caravela a partir do IBGE; anos podem variar.' }],
    ['p', 'O **PIB** de Ubatuba é estimado em cerca de **R$ 3,5 bilhões**, e o **PIB per capita** em 2023 foi de **R$ 37.716,51** (IBGE). A cidade tem cerca de **24,8 mil empregos formais** [[div]].'],
    ['p', 'Na alta temporada, hotéis, restaurantes, comércio e passeios contratam mais gente. No resto do ano, muitas famílias combinam trabalhos: pesca, artesanato, construção, serviços.'],
    ['termos', [['PIB', 'Valor de tudo o que se produz num lugar em um ano.'], ['Valor adicionado', 'Quanto cada setor acrescenta à economia.'], ['Emprego formal', 'Trabalho com carteira assinada ou registro oficial.']]]
  ],
  chaves: { setor: ['serviços', 'turismo', 'pesca', 'indústria', 'agropecuária'], numero: ['64,9%', 'R$ 3,5 bilhões', '24,8 mil'], conceito: ['PIB', 'emprego formal', 'temporada'] },
  perguntas: [
    ['Qual setor responde pela maior parte da economia de Ubatuba?', 'Serviços', ['Agropecuária', 'Mineração', 'Indústria pesada']],
    ['Qual é o PIB estimado de Ubatuba?', 'Cerca de R$ 3,5 bilhões', ['Cerca de R$ 35 mil', 'Cerca de R$ 350 bilhões', 'Cerca de R$ 3,5 trilhões']],
    ['Quanto a agropecuária representa da economia?', 'Cerca de 1,2%', ['Cerca de 50%', 'Cerca de 90%', 'Cerca de 30%']],
    ['O que acontece com os empregos na alta temporada?', 'Aumentam os empregos temporários', ['Todos desaparecem', 'Não muda nada', 'Só aumentam na indústria']],
    ['Quantos empregos formais Ubatuba tem, aproximadamente?', 'Cerca de 24,8 mil', ['Cerca de 248', 'Cerca de 2 milhões', 'Cerca de 50']],
    ['O que é PIB?', 'Valor de tudo o que se produz num lugar em um ano', ['Imposto da Prefeitura', 'Número de habitantes', 'Tamanho do território']],
    ['O que é emprego formal?', 'Trabalho com registro oficial', ['Trabalho de terno', 'Trabalho só no verão', 'Trabalho voluntário']]
  ],
  vf: [['O turismo é o grande motor da economia de Ubatuba.', true], ['A indústria é o maior setor da economia de Ubatuba.', false, 'Os serviços são o maior setor.']],
  fontes: [['Caravela — dados de Ubatuba', 'https://www.caravela.info/municipios/sp/ubatuba-sp'], ['IBGE Cidades@ — Ubatuba', 'https://www.ibge.gov.br/cidades-e-estados/sp/ubatuba.html'], ['Prefeitura — Plano Municipal de Turismo', 'https://turismo.ubatuba.sp.gov.br/download/pmt/P5%20-%20Plano%20Municipal%20de%20Turismo%20de%20Ubatuba%20-%20comprimido.pdf']]
});

paginaConteudo('g_mar', {
  cat: 'geografia', tit: 'O mar e a costa', sub: 'Temperatura, ressacas e erosão das praias', arte: 'mar',
  intro: 'O mar de Ubatuba muda com as estações, e algumas praias estão perdendo areia com a erosão.',
  simples: ['O mar fica mais quente no **verão** e mais frio no **inverno**.', 'Cerca de **22%** das praias de areia têm **risco muito alto de erosão**.', 'A **Praia Grande** foi a que mais recuou num estudo de fotos aéreas.', 'As **ressacas** estão ficando mais frequentes.'],
  blocos: [
    ['p', 'Sites de medição automática indicam água entre **26 e 28 °C** no fim do verão e entre **21 e 23 °C** no inverno [[div]].'],
    ['sec', 'Erosão costeira'],
    ['p', 'Um estudo sobre Ubatuba concluiu que cerca de **22%** das praias arenosas do município estão em **risco muito alto de erosão**. Comparando fotos aéreas de **1962, 1973 e 2001**, os pesquisadores viram recuo da linha da praia na **Praia Grande**, na **Barra Seca** e em **Ubatumirim** — a Praia Grande teve a maior taxa negativa.'],
    ['p', 'Mapas mais recentes apontam risco também no **Itaguá**, na **Fortaleza** e na **Maranduba**. Segundo a Revista Pesquisa FAPESP, as **ressacas** — mar agitado com ventos fortes — estão ficando mais frequentes no Sudeste.'],
    ['destaque', 'Construções sobre a areia e a destruição da restinga pioram a erosão. Respeitar a faixa de praia protege todo mundo.'],
    ['termos', [['Erosão costeira', 'Perda de areia e recuo da linha da praia.'], ['Ressaca', 'Mar muito agitado, com ondas grandes e ventos fortes.']]]
  ],
  chaves: { praia: ['Praia Grande', 'Barra Seca', 'Ubatumirim', 'Itaguá', 'Fortaleza', 'Maranduba'], conceito: ['erosão costeira', 'ressaca'], numero: ['22%'] },
  perguntas: [
    ['Que parte das praias arenosas tem risco muito alto de erosão, segundo estudo?', 'Cerca de 22%', ['Cerca de 2%', 'Todas', 'Nenhuma']],
    ['Qual praia teve a maior taxa de recuo no estudo de 1962 a 2001?', 'Praia Grande', ['Camburi', 'Lázaro', 'Félix']],
    ['O que é erosão costeira?', 'Perda de areia e recuo da praia', ['Aumento das ondas de surfe', 'Chegada de tartarugas', 'Mar mais quente']],
    ['Qual a temperatura aproximada do mar no inverno?', '21 a 23 °C', ['5 °C', '35 °C', '0 °C']],
    ['O que é ressaca?', 'Mar muito agitado com ondas grandes e ventos fortes', ['Maré baixa calma', 'Água doce no mar', 'Lixo na praia']],
    ['O que piora a erosão das praias?', 'Construções na areia e destruição da restinga', ['Plantar restinga', 'Respeitar a faixa de praia', 'Recolher lixo']],
    ['Em que anos foram tiradas as fotos aéreas comparadas no estudo?', '1962, 1973 e 2001', ['1500, 1637 e 1888', '2020, 2021 e 2022', '1900, 1950 e 2000']]
  ],
  vf: [['As ressacas estão ficando mais frequentes no Sudeste.', true], ['Nenhuma praia de Ubatuba sofre erosão.', false, 'Várias estão em risco, como Praia Grande e Barra Seca.']],
  fontes: [['APAMLN — meio físico terrestre (erosão em Ubatuba)', 'https://sigam.ambiente.sp.gov.br/sigam3/Repositorio/511/Documentos/APAM_LN/APAMLN_Meio%20Fisico_Terrestre_final-p2.pdf'], ['SP — taxas de variação da linha de costa (2019)', 'https://www.infraestruturameioambiente.sp.gov.br/wp-content/uploads/sites/233/2019/02/Taxas_Medias_Variacao_Linha_Costa_SP_2019.pdf'], ['Revista Pesquisa FAPESP — engenharia costeira', 'https://revistapesquisa.fapesp.br/wp-content/uploads/2024/04/060-063_engenharia-costeira_338.pdf'], ['Seatemperature.info', 'https://seatemperature.info/ubatuba-water-temperature.html']]
});

paginaConteudo('g_clima_futuro', {
  cat: 'geografia', tit: 'Clima em mudança', sub: 'Chuvas extremas, mar subindo e adaptação', arte: 'chuva',
  intro: 'Ubatuba já sente as mudanças do clima: chuvas mais fortes, ressacas e risco nas encostas. A cidade tem um plano para se adaptar.',
  simples: ['As **chuvas extremas** estão mais frequentes.', 'Ubatuba tem um **Plano de Adaptação e Resiliência** (2022).', 'Cadastre seu celular para receber **alertas da Defesa Civil**.', 'Proteger a mata das encostas reduz deslizamentos.'],
  blocos: [
    ['p', 'Em **2022**, a Prefeitura publicou o **Plano de Adaptação e Resiliência de Ubatuba**, que reúne dados de clima (como a média de chuva de 1.818 mm por ano) e propõe ações para enfrentar eventos extremos.'],
    ['p', 'As chuvas de **2023** e de **2026** mostraram os riscos: deslizamentos, estradas bloqueadas, falta de água e famílias desalojadas. Ao mesmo tempo, a **erosão costeira** e as **ressacas** ameaçam praias e casas perto do mar.'],
    ['sec', 'O que ajuda'],
    ['lista', ['Mapear áreas de risco e não construir em encostas íngremes.', 'Manter a mata nos morros e a restinga nas praias.', 'Melhorar a drenagem das ruas.', 'Receber alertas: no estado de São Paulo, a Defesa Civil envia avisos por SMS — basta mandar o CEP para o número **40199**.']],
    ['termos', [['Adaptação', 'Preparar a cidade para conviver com as mudanças do clima.'], ['Resiliência', 'Capacidade de se recuperar depois de um desastre.']]]
  ],
  chaves: { coisa: ['Plano de Adaptação e Resiliência', 'Defesa Civil', 'erosão costeira', 'drenagem'], numero: ['40199', '1.818 mm'] },
  perguntas: [
    ['Em que ano Ubatuba publicou seu Plano de Adaptação e Resiliência?', '2022', ['1637', '1977', '2000']],
    ['Para qual número se envia o CEP para receber alertas da Defesa Civil em SP?', '40199', ['190', '193', '100']],
    ['O que é resiliência?', 'Capacidade de se recuperar depois de um desastre', ['Tipo de rocha', 'Um peixe', 'Imposto']],
    ['O que reduz deslizamentos?', 'Manter a mata nos morros', ['Desmatar as encostas', 'Construir em encostas íngremes', 'Tirar a vegetação']],
    ['Quais anos tiveram chuvas extremas citadas no app?', '2023 e 2026', ['1563 e 1637', '1952 e 1955', '1977 e 1979']],
    ['O que é adaptação climática?', 'Preparar a cidade para conviver com mudanças do clima', ['Mudar a cidade de lugar', 'Proibir a chuva', 'Fechar as praias']],
    ['O que a restinga protege?', 'A praia contra a erosão', ['A serra contra a neve', 'O porto do café', 'As ferrovias']]
  ],
  vf: [['Manter a mata nas encostas ajuda a reduzir deslizamentos.', true], ['Ubatuba não tem nenhum plano para o clima.', false, 'Tem o Plano de Adaptação e Resiliência (2022).']],
  fontes: [['Prefeitura — Plano de Adaptação e Resiliência', 'https://www.ubatuba.sp.gov.br/wp-content/uploads/sites/2/2022/10/PLANO-DE-ADAPTACAO-E-RESILIENCIA-DE-UBATUBA.pdf'], ['Defesa Civil de SP — alertas por SMS 40199', 'https://www.defesacivil.sp.gov.br/'], ['Revista Pesquisa FAPESP — ressacas', 'https://revistapesquisa.fapesp.br/wp-content/uploads/2024/04/060-063_engenharia-costeira_338.pdf']]
});

/* ---------------- POLÍTICA ---------------- */
paginaConteudo('p_camara', {
  cat: 'politica', tit: 'A Câmara por dentro', sub: 'Vereadores, Mesa, comissões e votações', arte: 'camara',
  intro: 'A Câmara Municipal é a casa dos vereadores: ali se fazem as leis da cidade e se fiscaliza a Prefeitura.',
  simples: ['A Câmara tem **10 vereadores** (2025–2028).', 'O mais votado em 2024 foi **João Maziero (PSB)**, com **1.946 votos**.', 'A **Mesa Diretora** comanda os trabalhos.', 'As **comissões** analisam os projetos antes da votação.'],
  blocos: [
    ['p', 'Na eleição de **2024**, Ubatuba escolheu **10 vereadores** para a legislatura **2025–2028**. O mais votado foi **João Maziero (PSB)**, com **1.946 votos**. A lista completa, com partidos e votos, está no site do TSE.'],
    ['cards', [
      { t: 'Mesa Diretora', arte: 'camara', d: 'Presidente, vice e secretários eleitos pelos próprios vereadores; dirigem as sessões e a administração da Câmara.', tags: ['comando'] },
      { t: 'Comissões', arte: 'leis', d: 'Grupos de vereadores que estudam os projetos por tema (justiça, finanças, obras...) e dão parecer antes da votação.', tags: ['análise'] },
      { t: 'Sessões', arte: 'pessoas', d: 'Reuniões públicas onde os projetos são discutidos e votados.', tags: ['votação'], link: 'p_participar' },
      { t: 'Fiscalização', arte: 'balanca', d: 'A Câmara julga as contas do prefeito e pode até cassar o mandato — como na votação de 7 a 3 em 2023, depois suspensa pela Justiça.', tags: ['controle'], link: 'h_recentes' }
    ]],
    ['termos', [['Parecer', 'Opinião técnica de uma comissão sobre um projeto.'], ['Quórum', 'Número mínimo de vereadores presentes para votar.'], ['Cassação', 'Perda do mandato por decisão do Legislativo ou da Justiça.']]]
  ],
  chaves: { pessoa: ['João Maziero'], coisa: ['Mesa Diretora', 'comissões', 'sessões', 'parecer', 'quórum', 'cassação'], numero: ['10 vereadores', '1.946 votos'] },
  perguntas: [
    ['Quem foi o vereador mais votado de Ubatuba em 2024?', 'João Maziero (PSB)', ['Flavia Pascoal', 'Márcio Maciel', 'Délcio Sato']],
    ['Quantos votos teve o vereador mais votado em 2024?', '1.946', ['194', '19.460', '46']],
    ['O que fazem as comissões da Câmara?', 'Estudam os projetos e dão parecer', ['Cobram impostos', 'Prendem pessoas', 'Organizam festas']],
    ['Quem elege a Mesa Diretora?', 'Os próprios vereadores', ['O prefeito', 'O governador', 'O TSE']],
    ['O que é quórum?', 'Número mínimo de vereadores presentes para votar', ['Um tipo de imposto', 'O salário do vereador', 'Uma festa']],
    ['O que é cassação?', 'Perda do mandato', ['Aumento de salário', 'Férias do prefeito', 'Uma lei de trânsito']],
    ['Onde está a lista completa de vereadores eleitos com partidos?', 'No site do TSE', ['No Aquário', 'No boletim da CETESB', 'No calendário de festas']],
    ['Para qual período foram eleitos os vereadores de 2024?', '2025–2028', ['2024–2025', '2021–2024', '2030–2040']]
  ],
  vf: [['As sessões da Câmara são públicas.', true], ['A Câmara não pode fiscalizar o prefeito.', false, 'Fiscalizar o Executivo é uma das funções da Câmara.']],
  fontes: [['Diário do Litoral — vereadores eleitos em Ubatuba (2024)', 'https://www.diariodolitoral.com.br/cotidiano/veja-os-vereadores-eleitos-em-ubatuba-no-litoral-de-sp/'], ['TRE-SP — resultados das eleições 2024', 'https://www.tre-sp.jus.br/eleicoes/arquivos/2024/resultados-vereadores-eleitos'], ['Gazeta SP — os 10 vereadores', 'https://www.gazetasp.com.br/politica/vereadores-de-ubatuba-aprovam-lei-que-muda-regra-de-destino-de-verba/']]
});

paginaConteudo('p_governo', {
  cat: 'politica', tit: 'Quem cuida de quê', sub: 'Prefeitura, Estado e União em Ubatuba', arte: 'vila',
  intro: 'Em Ubatuba trabalham juntos o Município, o Estado de São Paulo e o Governo Federal. Cada um cuida de coisas diferentes.',
  simples: ['A **Prefeitura** cuida de creches, escolas do fundamental, postos de saúde e lixo.', 'O **Estado** cuida da SP-125, dos parques estaduais e da polícia.', 'A **União** cuida da BR-101, das praias (terrenos da União) e da Estação Tupinambás.', 'Os **conselhos** ajudam a fiscalizar.'],
  blocos: [
    ['tabela', { cab: ['Quem', 'Exemplos em Ubatuba'], lin: [
      ['Município (Prefeitura e Câmara)', 'Educação infantil e fundamental, postos de saúde, coleta de lixo, ruas, Plano Diretor, TPA, turismo, Fundart'],
      ['Estado de São Paulo', 'Rodovia Oswaldo Cruz (DER), parques estaduais (Fundação Florestal), CETESB, Polícia Militar, escolas estaduais, Defesa Civil estadual'],
      ['União (Governo Federal)', 'BR-101 (DNIT), Estação Ecológica Tupinambás (ICMBio), Ibama, Marinha, terrenos de praia (SPU), Funai, Incra, TAMAR (parceria)']
    ] }],
    ['sec', 'Secretarias e conselhos'],
    ['p', 'A Prefeitura se organiza em **secretarias** (como Saúde, Educação, Meio Ambiente, Turismo e Obras). Os nomes mudam com reformas administrativas — a lista atual fica no site da Prefeitura.'],
    ['p', 'Entre os **conselhos municipais** citados em documentos oficiais estão o **Conselho da Cidade**, o **Conselho dos Povos e Comunidades Tradicionais**, o **Conselho dos Direitos da Criança e do Adolescente (CMDCA)**, o **Conselho da Juventude (Comjuve)** e o de **Economia Solidária**. Há também o **Conselho Tutelar**, que protege crianças e adolescentes.'],
    ['termos', [['Secretaria', 'Parte da Prefeitura que cuida de uma área, como saúde ou educação.'], ['SPU', 'Secretaria do Patrimônio da União, que cuida dos terrenos da União, como as praias.']]]
  ],
  chaves: { instituicao: ['DER', 'DNIT', 'ICMBio', 'SPU', 'Conselho Tutelar', 'CMDCA', 'Fundação Florestal'], coisa: ['secretarias', 'conselhos'] },
  perguntas: [
    ['Quem cuida da Rodovia Oswaldo Cruz (SP-125)?', 'O Estado, pelo DER', ['A Prefeitura', 'O DNIT', 'A Câmara']],
    ['Quem cuida da BR-101?', 'O Governo Federal, pelo DNIT', ['A Prefeitura', 'O DER', 'A Fundart']],
    ['A quem pertencem os terrenos de praia?', 'À União', ['Aos donos das casas', 'À Prefeitura apenas', 'A ninguém']],
    ['Quem cuida da educação infantil e do ensino fundamental municipal?', 'A Prefeitura', ['O ICMBio', 'A Marinha', 'O TSE']],
    ['Qual conselho protege crianças e adolescentes?', 'Conselho Tutelar', ['Conselho Gestor da APA', 'Conselho da Cidade', 'Condephaat']],
    ['Quem administra os parques estaduais?', 'A Fundação Florestal', ['O DNIT', 'A Sabesp', 'A Câmara']],
    ['Qual órgão federal cuida da Estação Ecológica Tupinambás?', 'ICMBio', ['CETESB', 'DER', 'Fundart']],
    ['O que é uma secretaria municipal?', 'Parte da Prefeitura que cuida de uma área', ['Uma escola', 'Um tribunal', 'Uma empresa privada']]
  ],
  vf: [['A Polícia Militar é responsabilidade do Estado.', true], ['A Prefeitura cuida da BR-101.', false, 'A BR-101 é federal, cuidada pelo DNIT.']],
  fontes: [['Prefeitura — secretarias', 'https://www.ubatuba.sp.gov.br/secretarias/'], ['Ministério da Gestão — gestão de praias em Ubatuba (SPU)', 'https://www.gov.br/gestao/pt-br/assuntos/patrimonio-da-uniao/destinacao-de-imoveis/gestao-de-praias/pgi_sp_ubatuba.pdf'], ['Prefeitura — editais do CMDCA e Comjuve', 'https://www.ubatuba.sp.gov.br/download/cmdca/EditalProcUnifCT.pdf']]
});

paginaConteudo('p_eleicoes', {
  cat: 'politica', tit: 'Como funcionam as eleições', sub: 'Voto, urna e mandatos', arte: 'participar',
  intro: 'A cada quatro anos, os eleitores de Ubatuba escolhem prefeito, vice e vereadores. Veja como funciona.',
  simples: ['O voto é **obrigatório** dos 18 aos 70 anos.', 'Aos **16 e 17 anos**, o voto é **opcional**.', 'Em Ubatuba, o prefeito é eleito em **um turno só**.', 'Os vereadores são eleitos pelo sistema **proporcional**.'],
  blocos: [
    ['lista', [
      '**Quem vota:** o voto é obrigatório dos 18 aos 70 anos e facultativo (opcional) para quem tem 16 ou 17 anos, mais de 70 anos ou não sabe ler.',
      '**Prefeito:** em cidades com menos de 200 mil eleitores, como Ubatuba, vence quem tiver mais votos, em turno único.',
      '**Vereadores:** eleitos pelo sistema proporcional — os votos dos partidos contam para definir quantas cadeiras cada um ganha.',
      '**Mandato:** quatro anos, com eleições municipais em anos pares (2020, 2024, 2028...).',
      '**Urna eletrônica:** usada no Brasil desde 1996.',
      '**Justiça Eleitoral:** o TRE-SP e o TSE organizam as eleições e julgam os casos — como o pedido de novas eleições em Ubatuba, rejeitado pelo TSE em 2025.'
    ]],
    ['destaque', 'Para votar é preciso tirar o **título de eleitor**, o que pode ser feito a partir dos 15 anos (para votar com 16).'],
    ['termos', [['Voto facultativo', 'Voto que não é obrigatório.'], ['Sistema proporcional', 'Forma de eleição em que as cadeiras são divididas conforme os votos dos partidos.'], ['Turno único', 'Eleição decidida numa só votação.']]]
  ],
  chaves: { conceito: ['voto facultativo', 'sistema proporcional', 'turno único', 'título de eleitor', 'urna eletrônica'], instituicao: ['TRE-SP', 'TSE'], numero: ['200 mil eleitores'] },
  perguntas: [
    ['Até que idade o voto é obrigatório?', '70 anos', ['50 anos', '18 anos', '100 anos']],
    ['Com que idade o voto passa a ser possível, de forma opcional?', '16 anos', ['12 anos', '21 anos', '18 anos']],
    ['Por que Ubatuba não tem segundo turno para prefeito?', 'Tem menos de 200 mil eleitores', ['Porque é uma ilha', 'Porque o TSE proibiu', 'Porque não tem partidos']],
    ['Como são eleitos os vereadores?', 'Pelo sistema proporcional', ['Por sorteio', 'Pelo prefeito', 'Pelo governador']],
    ['Desde quando o Brasil usa urna eletrônica?', '1996', ['1888', '1964', '2020']],
    ['Quem organiza as eleições?', 'A Justiça Eleitoral (TRE e TSE)', ['A Câmara Municipal', 'A Sabesp', 'As escolas']],
    ['De quantos em quantos anos há eleições municipais?', 'Quatro', ['Dois', 'Dez', 'Um']],
    ['O que é preciso ter para votar?', 'Título de eleitor', ['Passaporte', 'Carteira de motorista', 'Diploma']]
  ],
  vf: [['Jovens de 16 anos podem votar, se quiserem.', true], ['O voto é obrigatório para quem tem 80 anos.', false, 'Acima de 70 anos o voto é facultativo.']],
  fontes: [['TSE — perguntas frequentes sobre voto', 'https://www.tse.jus.br/'], ['Constituição Federal, art. 14 e art. 29, II', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'], ['A Guardiã da Notícia — TSE rejeita novas eleições (2025)', 'https://aguardiadanoticia.com.br/ubatuba-tse-mantem-flavia-pascoal-no-cargo-e-rejeita-novas-eleicoes/']]
});

/* ---------- prefeitos: o episódio de 2023 ---------- */
(function () {
  var D = CONTEUDOS.p_prefeitos;
  D.blocos.push(['sec', 'O episódio de 2023'], ['p', 'Em **maio de 2023**, a Câmara votou **7 a 3** pela cassação da prefeita Flavia Pascoal, e o vice **Márcio Maciel** tomou posse em **30 de maio**. A Justiça (1ª Vara de Ubatuba) manteve a cassação mas **suspendeu seus efeitos**, e a prefeita seguiu no cargo. Em 2024 foi reeleita; em 2025 o TSE rejeitou o pedido de novas eleições [[div]].']);
  D.texto += '. Em maio de 2023 a Câmara cassou a prefeita, o vice Márcio Maciel tomou posse, e a Justiça suspendeu os efeitos.';
  PERGUNTAS.push({ p: 'Quem tomou posse como prefeito em 30 de maio de 2023, após a cassação pela Câmara?', r: 'Márcio Maciel', e: ['Délcio Sato', 'Maurício Moromizato', 'João Maziero'], pg: 'p_prefeitos', cat: 'politica' });
})();

/* ---------- três novos "Dois lados" ---------- */
CONTEUDOS.p_debates.blocos.push(
  ['dois', { tema: 'Cruzeiros, lanchas e passeios de barco', fatos: ['O turismo náutico cresce no litoral norte.', 'A APA Marinha tem regras para atividades no mar.'], a: { t: 'Mais turismo no mar', itens: ['Gera renda para barqueiros, marinas e comércio.', 'Mostra ilhas e a natureza a mais gente.'] }, b: { t: 'Mais controle', itens: ['Barulho e combustível afetam peixes, botos e tartarugas.', 'Lanchas rápidas causam acidentes perto de banhistas e canoas.'] } }],
  ['dois', { tema: 'Condomínios em áreas de praia', fatos: ['As praias são bens públicos de uso comum (Lei 7.661/1988).', 'O acesso livre à praia é garantido por lei, mesmo ao lado de condomínios.'], a: { t: 'A favor dos condomínios', itens: ['Trazem investimento, empregos e impostos (IPTU).', 'Costumam ter infraestrutura própria.'] }, b: { t: 'Críticas', itens: ['Às vezes dificultam o acesso público à praia.', 'Ocupam restinga e áreas de comunidades tradicionais.'] } }],
  ['dois', { tema: 'Pesca industrial e pesca artesanal', fatos: ['A pesca artesanal é feita por comunidades com canoas e redes pequenas.', 'A pesca industrial usa barcos grandes e captura muito mais.'], a: { t: 'Defesa da pesca industrial', itens: ['Abastece mercados e gera empregos em escala.', 'Segue regras e licenças federais.'] }, b: { t: 'Defesa da pesca artesanal', itens: ['Pesca de forma seletiva e mantém a cultura caiçara.', 'Sofre com a concorrência e com a redução dos peixes.'] } }]
);
CONTEUDOS.p_debates.texto += '. Cruzeiros e lanchas. Condomínios em praias: a praia é bem público (Lei 7.661/1988). Pesca industrial e artesanal.';
PERGUNTAS.push({ p: 'Qual lei diz que as praias são bens públicos de uso comum?', r: 'Lei 7.661/1988', e: ['Lei Áurea', 'Lei nº 163/1948', 'Lei 4.049/2017'], pg: 'p_debates', cat: 'politica' });

/* ---------- perguntas sobre os gráficos ---------- */
[
  ['g_ilhas_clima', 'No gráfico de chuva, qual mês tem a maior barra?', 'Janeiro', ['Junho', 'Agosto', 'Outubro']],
  ['g_ilhas_clima', 'Somando os 12 meses do gráfico, quanto chove por ano, aproximadamente?', 'Cerca de 1.800 mm', ['Cerca de 180 mm', 'Cerca de 18.000 mm', 'Cerca de 500 mm']],
  ['g_ilhas_clima', 'No gráfico, qual mês tem a menor chuva?', 'Agosto', ['Janeiro', 'Março', 'Novembro']],
  ['g_numeros', 'No gráfico de população, quantos habitantes Ubatuba tinha em 1970?', 'Cerca de 15 mil', ['Cerca de 93 mil', 'Cerca de 1 milhão', 'Cerca de 500']],
  ['g_numeros', 'Segundo o gráfico, quantas vezes a população cresceu de 1970 a 2022?', 'Cerca de seis vezes', ['Duas vezes', 'Cem vezes', 'Não cresceu']],
  ['g_numeros', 'Quantos habitantes o Censo de 2010 registrou?', '78.801', ['15.203', '92.981', '47.398']],
  ['g_praias', 'No mapa esquemático, qual praia aparece no topo, mais ao norte?', 'Camburi', ['Galhetas', 'Itaguá', 'Maranduba']]
].forEach(function (q) { PERGUNTAS.push({ p: q[1], r: q[2], e: q[3], pg: q[0], cat: CONTEUDOS[q[0]].cat }); });

/* ---------- "Para pensar" nas páginas novas ---------- */
[
  ['h_seculo18', ['Por que uma decisão do governo, tomada longe, pode mudar a vida de uma cidade inteira?']],
  ['h_recentes', ['O que a cidade aprendeu com as chuvas de 2023 e 2026?', 'Por que é importante que a Justiça possa rever decisões da Câmara?']],
  ['c_canoa', ['Como manter vivo um saber quando a matéria-prima fica rara?']],
  ['g_agua', ['O que acontece com a água da cidade se a mata das nascentes for derrubada?']],
  ['g_clima_futuro', ['O que sua família pode fazer para se preparar para chuvas fortes?']],
  ['p_eleicoes', ['Você acha que jovens de 16 anos deveriam votar? Por quê?']]
].forEach(function (x) { CONTEUDOS[x[0]].blocos.push(['pensar', x[1]]); });

/* ---------- pins novos no mapa real ---------- */
PINS.push(
  { id: 'seteprais', n: 'Trilha das Sete Praias', c: 'geografia', ll: [-23.5250, -45.1830], k: '≈10 km', pg: 'g_trilhas', aprox: true, d: 'Trilha de cerca de 10 km entre a Praia da Lagoinha e a Praia da Fortaleza.' },
  { id: 'enseada', n: 'Canoas a remo (Enseada)', c: 'cultura', ll: [-23.4960, -45.0870], k: 'pesca artesanal', pg: 'c_canoa', aprox: true, d: 'Praia onde a pesquisa do IPHAN registrou quase toda a pesca feita em canoas a remo.' },
  { id: 'fortaleza', n: 'Praia da Fortaleza', c: 'geografia', ll: [-23.5293, -45.1658], k: 'fim da trilha', pg: 'g_trilhas', d: 'Ponta final da Trilha das Sete Praias; praia com risco de erosão em mapas recentes.' }
);

/* ---------- perguntas extras para completar 8 por página ---------- */
[
  ['n_insetos', 'O que as abelhas sem ferrão podem fazer para defender a colmeia?', 'Morder ou grudar nos cabelos', ['Picar com ferrão', 'Soltar fogo', 'Fugir para o mar']],
  ['n_arvores', 'O que o jequitibá pode alcançar em idade?', 'Centenas de anos', ['Uma semana', 'Dois anos', 'Dez dias']],
  ['n_costao_praia', 'Que plantas aparecem mais para dentro da restinga?', 'Arbustos, bromélias, pitangueiras e araçás', ['Pinheiros e cactos do deserto', 'Arroz e trigo', 'Nenhuma planta']],
  ['n_calendario', 'Em que meses é o defeso do camarão-sete-barbas no Sudeste?', 'Março a maio', ['Dezembro a fevereiro', 'Julho a setembro', 'O ano todo']],
  ['c_religiosidade', 'Qual é a casa de reza guarani?', 'Opy', ['Capela', 'Sinagoga', 'Mesquita']],
  ['c_canoa', 'O que se faz na etapa de acabamento da canoa?', 'Lixar e colocar bancos', ['Derrubar a árvore', 'Escolher a lua', 'Vender a madeira']],
  ['c_comunidades', 'Em qual comunidade se estudou o uso de plantas para a saúde da mulher?', 'Sertão do Ubatumirim', ['Almada', 'Enseada', 'Perequê-Açu']],
  ['c_saberes', 'O que é uma erveira?', 'Pessoa que conhece e cultiva plantas medicinais', ['Uma rede de pesca', 'Uma festa', 'Uma canoa']],
  ['c_arte', 'Quem escreveu "Duas viagens ao Brasil"?', 'Hans Staden', ['Adilson Zambaldi', 'Beatriz Vaz', 'Anchieta']],
  ['c_arte', 'De que o livro "Tronco de Canoa" trata?', 'Das praias de Ubatuba, com folclore e história', ['Da Revolução Francesa', 'Do surfe no Havaí', 'De receitas japonesas']],
  ['g_bairros', 'Em qual região ficam a Enseada e o Lázaro?', 'Sul', ['Norte', 'Centro', 'Ilha Anchieta']],
  ['g_agua', 'Qual a capacidade aproximada da captação do Rio Grande de Ubatuba?', '400 litros por segundo', ['4 litros por segundo', '40 mil litros por segundo', '1 litro por dia']],
  ['g_trilhas', 'Entre quais praias estão as subidas mais íngremes da Trilha das Sete Praias?', 'Cedro do Sul e Grande do Bonete', ['Itaguá e Centro', 'Camburi e Picinguaba', 'Félix e Prumirim']],
  ['g_economia', 'Qual setor tem cerca de 18,9% da economia?', 'Administração pública', ['Agropecuária', 'Mineração', 'Pesca industrial']],
  ['g_mar', 'Quais praias aparecem em risco de erosão em mapas recentes, além da Praia Grande?', 'Itaguá, Fortaleza e Maranduba', ['Nenhuma', 'Só praias de outro estado', 'Só ilhas']],
  ['g_clima_futuro', 'O que melhora o escoamento da água nas ruas?', 'Drenagem', ['Desmatamento', 'Asfalto nas encostas', 'Lixo nos bueiros']],
  ['n_mais_bichos', 'O que o teiú come?', 'Ovos, frutas e pequenos animais', ['Só capim', 'Só peixes do mar', 'Nada']]
].forEach(function (q) { PERGUNTAS.push({ p: q[1], r: q[2], e: q[3], pg: q[0], cat: CONTEUDOS[q[0]].cat }); });
