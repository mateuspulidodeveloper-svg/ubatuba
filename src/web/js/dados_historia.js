'use strict';
/* ===== Conteúdo: HISTÓRIA de Ubatuba =====
   Selos no texto: [[ok]] confirmado em fonte oficial/acadêmica · [[trad]] segundo a tradição · [[div]] fontes divergem.
   Fontes: [texto, link]. Consultadas em novembro de 2026. */
var F_IBGE = ['IBGE — histórico do município de Ubatuba', 'https://biblioteca.ibge.gov.br/visualizacao/dtb/saopaulo/ubatuba.pdf'];
var F_ALESP = ['Alesp — "Ubatuba: mar e Mata Atlântica"', 'https://www.al.sp.gov.br/noticia/?id=318364'];
var F_WIKI = ['Wikipédia em português (apenas ponto de partida)', 'https://pt.wikipedia.org/wiki/Ubatuba'];

paginaConteudo('h_origens', {
  cat: 'historia', tit: 'Antes de 1500', sub: 'Sambaquis, Tupinambá e o nome Ubatuba', arte: 'oca',
  intro: 'Muito antes da chegada dos portugueses, o litoral de Ubatuba já era casa de povos que viviam do mar, do mangue e da mata.',
  simples: ['Povos antigos deixaram montes de conchas chamados **sambaquis**.', 'No século XVI, quem vivia aqui eram os **Tupinambá**, também chamados de Tamoios.', 'A aldeia deles se chamava **Iperoig**.', 'Ubatuba quer dizer "muitas canoas", segundo a tradição.'],
  blocos: [
    ['sec', 'Os sambaquieiros'],
    ['p', 'No litoral paulista existem **sambaquis**: grandes montes de conchas, ossos de peixe e restos de fogueiras deixados por povos pescadores e coletores. Alguns sambaquis do Brasil têm milhares de anos e guardam até sepultamentos.'],
    ['p', 'A palavra **sambaqui** vem do tupi e quer dizer, mais ou menos, "monte de conchas". Para os arqueólogos, esses montes são como arquivos: mostram o que aquelas pessoas comiam e como viviam.'],
    ['sec', 'Os Tupinambá de Iperoig'],
    ['p', 'No século XVI, a região era ocupada pelos **Tupinambá**, povo de língua tupi que os portugueses também chamavam de **Tamoios**. A aldeia principal desta parte da costa se chamava **Iperoig**.'],
    ['p', 'Os Tupinambá plantavam **mandioca**, milho e batata-doce, pescavam com redes e flechas e navegavam em canoas. Viviam em grandes casas coletivas, onde moravam várias famílias.'],
    ['destaque', 'Iperoig quer dizer "rio dos tubarões" [[trad]]. A praia central de Ubatuba, a Praia do Cruzeiro, ainda é chamada de Iperoig.'],
    ['sec', 'De onde vem o nome Ubatuba?'],
    ['cards', [
      { t: 'Muitas canoas', arte: 'uba', d: 'A explicação mais conhecida: **ubá** (canoa) + **tuba** (muitas, abundância) = "lugar de muitas canoas".', tags: ['tradição tupi'] },
      { t: 'Muitas canas de flecha', arte: 'mata', d: 'Outra leitura: **ubá** também era o nome de uma cana usada para fazer flechas. Ubatuba seria "lugar de muita cana-de-flecha".', tags: ['outra versão'] }
    ]],
    ['p', 'As duas versões aparecem em livros e sites de história local [[div]]. O app mostra as duas porque não há certeza sobre qual é a original.']
  ],
  chaves: { coisa: ['sambaquis', 'mandioca', 'canoas', 'ubá'], povo: ['Tupinambá', 'Tamoios'], lugar: ['Iperoig', 'Praia do Cruzeiro'], lingua: ['tupi'] },
  perguntas: [
    ['Como os portugueses também chamavam os Tupinambá do litoral?', 'Tamoios', ['Guaranis', 'Caetés', 'Tupiniquins']],
    ['Qual era o nome da aldeia tupinambá onde hoje fica o Centro de Ubatuba?', 'Iperoig', ['Bertioga', 'Piratininga', 'Cabo Frio']],
    ['O que é um sambaqui?', 'Um monte antigo de conchas e restos deixados por povos pescadores', ['Uma canoa de tronco', 'Uma dança caiçara', 'Uma fortaleza portuguesa']],
    ['Na explicação mais conhecida, "Ubatuba" quer dizer:', 'Muitas canoas', ['Muitas chuvas', 'Rio dos tubarões', 'Terra alta']],
    ['Segundo a tradição, o que quer dizer "Iperoig"?', 'Rio dos tubarões', ['Muitas canoas', 'Morro alto', 'Praia das conchas']],
    ['Qual praia do Centro também é chamada de Iperoig?', 'Praia do Cruzeiro', ['Praia Grande', 'Praia do Lázaro', 'Praia da Fazenda']],
    ['De que língua vem a palavra "sambaqui"?', 'Tupi', ['Latim', 'Português', 'Guarani mbya']],
    ['Qual destas plantas os Tupinambá cultivavam?', 'Mandioca', ['Café', 'Trigo', 'Cana-de-açúcar']]
  ],
  vf: [['Os sambaquis são montes de conchas deixados por povos antigos do litoral.', true], ['Iperoig, segundo a tradição, quer dizer "terra das canoas".', false, 'Segundo a tradição, Iperoig quer dizer "rio dos tubarões".'], ['Existe só uma explicação aceita para o nome Ubatuba.', false, 'Há duas versões: "muitas canoas" e "muitas canas de flecha".']],
  quem: [['Tupinambá', ['Fomos o povo de língua tupi deste litoral no século XVI.', 'Os portugueses nos chamavam de Tamoios.', 'Nossa aldeia aqui se chamava Iperoig.'], 'oca']],
  fontes: [F_IBGE, ['Prefeitura de Ubatuba — história da cidade', 'https://www.ubatuba.sp.gov.br/'], F_WIKI]
});

paginaConteudo('h_staden', {
  cat: 'historia', tit: 'Hans Staden', sub: 'O prisioneiro dos Tupinambá (1554)', arte: 'livro',
  intro: 'Um alemão capturado pelos Tupinambá viveu meses na região de Ubatuba e escreveu um dos livros mais famosos sobre o Brasil do século XVI.',
  simples: ['**Hans Staden** era um alemão que trabalhava para os portugueses.', 'Em **1554** foi capturado pelos Tupinambá e levado para Ubatuba.', 'Conseguiu fugir num navio francês.', 'Em **1557** publicou um livro famoso sobre o que viveu.'],
  blocos: [
    ['p', '**Hans Staden** era um artilheiro alemão que trabalhava para os portugueses num forte em Bertioga. Em **1554** [[ok]], foi capturado pelos Tupinambá, inimigos dos portugueses, e levado para a aldeia de **Ubatuba**.'],
    ['p', 'Durante meses ele viveu como prisioneiro, com medo de ser morto num ritual. Os Tupinambá praticavam a antropofagia ritual com inimigos capturados na guerra, um costume ligado à honra e à vingança.'],
    ['p', 'Staden conheceu **Cunhambebe**, um dos chefes tupinambás mais famosos e temidos da época, e descreveu suas conversas com ele. Depois de muitas tentativas, conseguiu embarcar num **navio francês** e voltar à Europa.'],
    ['sec', 'O livro de 1557'],
    ['p', 'Em **1557**, publicou em **Marburg**, na Alemanha, o relato da viagem e do cativeiro, com **xilogravuras** (desenhos gravados em madeira). No Brasil, o livro ficou conhecido como **"Duas viagens ao Brasil"**.'],
    ['destaque', 'O livro de Staden é uma fonte importante, mas tem o olhar de um europeu do século XVI: os historiadores leem com cuidado o que ele diz sobre os indígenas.'],
    ['termos', [['Xilogravura', 'Técnica de gravar um desenho em madeira para imprimir.'], ['Antropofagia ritual', 'Ritual em que inimigos mortos na guerra eram comidos; tinha sentido simbólico para os Tupinambá.']]]
  ],
  linha: [['1554', 'Hans Staden é capturado pelos Tupinambá e levado à aldeia de Ubatuba.'], ['1557', 'Sai em Marburg o livro de Hans Staden sobre o Brasil.']],
  chaves: { pessoa: ['Hans Staden', 'Cunhambebe'], lugar: ['Bertioga', 'Marburg', 'Ubatuba'], coisa: ['navio francês', 'xilogravuras'] },
  perguntas: [
    ['Em que ano Hans Staden foi capturado pelos Tupinambá?', '1554', ['1500', '1637', '1563']],
    ['Onde foi publicado o livro de Hans Staden, em 1557?', 'Marburg, na Alemanha', ['Lisboa, em Portugal', 'Paris, na França', 'Salvador, na Bahia']],
    ['Qual chefe tupinambá famoso Staden conheceu?', 'Cunhambebe', ['Tibiriçá', 'Arariboia', 'Zumbi']],
    ['Como Hans Staden conseguiu voltar à Europa?', 'Embarcou num navio francês', ['Fugiu a pé até Salvador', 'Foi trocado por ouro', 'Foi levado pelos jesuítas']],
    ['Qual era a profissão de Hans Staden no forte de Bertioga?', 'Artilheiro', ['Padre', 'Pescador', 'Governador']],
    ['De que país era Hans Staden?', 'Alemanha', ['Portugal', 'França', 'Espanha']],
    ['Como ficou conhecido no Brasil o livro de Staden?', 'Duas viagens ao Brasil', ['Os Lusíadas', 'Carta de Caminha', 'Iracema']],
    ['Que tipo de ilustração aparece no livro de Staden?', 'Xilogravuras', ['Fotografias', 'Pinturas a óleo', 'Mapas de satélite']]
  ],
  vf: [['Hans Staden era um artilheiro alemão.', true], ['O livro de Staden foi publicado em 1637.', false, 'Foi em 1557, em Marburg.'], ['Os historiadores leem o livro de Staden sem nenhum cuidado crítico.', false, 'Ele tem o olhar de um europeu do século XVI e é lido com cuidado.']],
  quem: [['Hans Staden', ['Nasci na Alemanha e trabalhei para os portugueses.', 'Fui prisioneiro dos Tupinambá em 1554.', 'Publiquei um livro famoso em 1557.'], 'livro'], ['Cunhambebe', ['Fui um chefe tupinambá muito temido.', 'Conversei com um prisioneiro alemão.', 'Meu nome aparece no livro de Hans Staden.'], 'cacique']],
  fontes: [['Hans Staden — "Duas viagens ao Brasil" (1557)', ''], ['Wikipédia — Hans Staden (ponto de partida)', 'https://pt.wikipedia.org/wiki/Hans_Staden'], F_IBGE]
});

paginaConteudo('h_tamoios', {
  cat: 'historia', tit: 'Confederação dos Tamoios', sub: 'A aliança indígena contra os portugueses', arte: 'cacique',
  intro: 'Nos anos 1550 e 1560, grupos tupinambás do litoral entre São Vicente e Cabo Frio se uniram contra os portugueses. Ubatuba ficava no meio desse conflito.',
  simples: ['Colonos portugueses escravizavam indígenas.', 'Os Tupinambá se uniram na **Confederação dos Tamoios** para lutar.', 'Os **franceses** ajudaram os indígenas.', 'Em **1567** a aliança foi derrotada no Rio de Janeiro.'],
  blocos: [
    ['p', 'Os colonos portugueses de São Vicente atacavam aldeias para **escravizar indígenas**. Em resposta, os Tupinambá do litoral formaram uma grande aliança, que ficou conhecida como **Confederação dos Tamoios**.'],
    ['p', 'Os Tupinambá tiveram apoio dos **franceses**, que em 1555 se instalaram na baía de Guanabara, na chamada **França Antártica**. Os franceses trocavam armas e ferramentas por pau-brasil e alimentos.'],
    ['p', 'Entre os líderes lembrados pela história e pela tradição estão **Cunhambebe** e **Aimberê**.'],
    ['sec', 'O fim da guerra'],
    ['p', 'Depois da trégua de Iperoig, em 1563, a guerra continuou no Rio de Janeiro. Em **1567**, as forças portuguesas venceram os franceses e seus aliados na Guanabara, e a confederação foi derrotada.'],
    ['linha', [['1555', 'Franceses fundam a França Antártica na baía de Guanabara.'], ['1563', 'Trégua de Iperoig, negociada pelos jesuítas.'], ['1567', 'Portugueses vencem franceses e tamoios na Guanabara.']]]
  ],
  chaves: { coisa: ['Confederação dos Tamoios', 'França Antártica', 'pau-brasil'], povo: ['franceses'], pessoa: ['Aimberê', 'Cunhambebe'], lugar: ['São Vicente', 'Guanabara'] },
  perguntas: [
    ['Qual povo europeu apoiou os Tupinambá na Confederação dos Tamoios?', 'Os franceses', ['Os holandeses', 'Os espanhóis', 'Os ingleses']],
    ['Como se chamou a colônia francesa na baía de Guanabara?', 'França Antártica', ['Nova França', 'França Equinocial', 'Vila Rica']],
    ['Por que os Tupinambá se uniram contra os portugueses?', 'Porque colonos atacavam aldeias para escravizar indígenas', ['Por causa do café', 'Para vender ouro', 'Por causa de uma ferrovia']],
    ['Em que ano a Confederação dos Tamoios foi derrotada na Guanabara?', '1567', ['1554', '1637', '1500']],
    ['Em que ano os franceses fundaram a França Antártica?', '1555', ['1500', '1563', '1637']],
    ['Qual destes foi um líder lembrado da Confederação dos Tamoios?', 'Aimberê', ['Tiradentes', 'Zumbi', 'Anchieta']],
    ['O que os franceses recebiam dos indígenas em troca de armas e ferramentas?', 'Pau-brasil e alimentos', ['Ouro e diamantes', 'Café', 'Escravizados africanos']]
  ],
  vf: [['A Confederação dos Tamoios teve apoio dos franceses.', true], ['A guerra terminou de vez com a trégua de Iperoig.', false, 'A guerra continuou e só terminou com a derrota de 1567 na Guanabara.']],
  quem: [['Aimberê', ['Fui um líder tupinambá da Confederação dos Tamoios.', 'Lutei contra os colonos portugueses.', 'Meu nome aparece junto ao de Cunhambebe.'], 'cacique']],
  fontes: [['Wikipédia — Confederação dos Tamoios (ponto de partida)', 'https://pt.wikipedia.org/wiki/Confedera%C3%A7%C3%A3o_dos_Tamoios'], ['Revista Navigator (Marinha do Brasil) — artigo sobre a Paz de Iperoig', 'https://portaldeperiodicos.marinha.mil.br/index.php/navigator/article/download/534/513/1812'], F_IBGE]
});

paginaConteudo('h_iperoig', {
  cat: 'historia', tit: 'Paz de Iperoig (1563)', sub: 'Anchieta, Nóbrega e o poema na areia', arte: 'anchieta',
  intro: 'Em 1563, dois jesuítas foram até a aldeia de Iperoig para negociar com os Tupinambá. O acordo é lembrado como um dos primeiros tratados de paz das Américas.',
  simples: ['Em **1563**, os padres **Nóbrega** e **Anchieta** vieram a Iperoig negociar a paz.', 'Anchieta ficou aqui como **refém** até 14 de setembro.', 'Dizem que ele escreveu um poema na **areia da praia** [[trad]].', 'Anchieta virou **santo** em 2014.'],
  blocos: [
    ['p', 'Em maio de **1563**, os padres jesuítas **Manuel da Nóbrega** e **José de Anchieta** chegaram a **Iperoig** para conversar com os chefes tupinambás. Anchieta falava tupi muito bem e servia de intérprete.'],
    ['p', 'Nóbrega voltou antes para São Vicente. **Anchieta ficou em Iperoig como refém**, garantindo que os portugueses cumpririam a palavra, até **14 de setembro de 1563** [[ok]].'],
    ['p', 'O acordo foi uma **trégua**: diminuiu os ataques em São Vicente, mas a guerra continuou no Rio de Janeiro até 1567. Mesmo assim, a **Paz de Iperoig** costuma ser chamada de "o primeiro tratado de paz das Américas".'],
    ['sec', 'O poema escrito na areia'],
    ['p', 'Durante os meses como refém, Anchieta compôs um longo **poema em latim à Virgem Maria**, com milhares de versos. Ele teria escrito os versos na **areia da praia** para decorá-los e, depois, passado tudo para o papel [[trad]].'],
    ['destaque', 'A história do poema na areia é contada há séculos e virou símbolo da cidade — mas é **tradição**: não há como comprovar cada detalhe.'],
    ['p', 'O dia **14 de setembro**, data em que terminou o tempo de Anchieta como refém, é também o **Dia da Santa Cruz**, padroeira de Ubatuba, segundo o calendário da Prefeitura.'],
    ['cards', [
      { t: 'José de Anchieta', arte: 'anchieta', d: 'Jesuíta nascido nas Ilhas Canárias. Escreveu uma gramática da língua tupi. Foi canonizado (declarado santo) em 2014.', tags: ['jesuíta', 'santo'] },
      { t: 'Manuel da Nóbrega', arte: 'cruz', d: 'Jesuíta português, chefe dos jesuítas no Brasil. Ajudou a fundar São Paulo e liderou a negociação em Iperoig.', tags: ['jesuíta'] }
    ]]
  ],
  linha: [['1563', 'Paz de Iperoig: Anchieta fica como refém até 14 de setembro.']],
  chaves: { pessoa: ['Manuel da Nóbrega', 'José de Anchieta'], lugar: ['Iperoig', 'São Vicente'], coisa: ['refém', 'trégua', 'areia da praia'], lingua: ['latim', 'tupi'], data: ['14 de setembro de 1563'] },
  perguntas: [
    ['Em que ano aconteceu a Paz de Iperoig?', '1563', ['1554', '1637', '1500']],
    ['Quem ficou em Iperoig como refém durante as negociações?', 'José de Anchieta', ['Manuel da Nóbrega', 'Hans Staden', 'Jordão Homem da Costa']],
    ['Em que língua Anchieta escreveu o poema à Virgem Maria?', 'Latim', ['Tupi', 'Alemão', 'Espanhol']],
    ['Segundo a tradição, onde Anchieta escreveu os versos para decorá-los?', 'Na areia da praia', ['Em folhas de bananeira', 'Nas paredes da igreja', 'Num livro trazido de Portugal']],
    ['Até que dia Anchieta ficou como refém em Iperoig?', '14 de setembro de 1563', ['28 de outubro de 1637', '1º de janeiro de 1563', '20 de junho de 1563']],
    ['Onde nasceu José de Anchieta?', 'Nas Ilhas Canárias', ['Em Lisboa', 'Em São Paulo', 'Em Marburg']],
    ['Em que ano Anchieta foi declarado santo?', '2014', ['1563', '1900', '1988']],
    ['Que cidade Nóbrega ajudou a fundar?', 'São Paulo', ['Rio de Janeiro', 'Salvador', 'Ubatuba']],
    ['O dia 14 de setembro também é o dia de qual padroeira de Ubatuba?', 'Santa Cruz', ['Nossa Senhora Aparecida', 'Santa Rita', 'Santa Luzia']]
  ],
  vf: [['Anchieta foi canonizado em 2014.', true], ['A Paz de Iperoig acabou definitivamente com a guerra contra os Tamoios.', false, 'Foi uma trégua; a guerra continuou no Rio até 1567.'], ['Anchieta falava tupi e servia de intérprete.', true]],
  quem: [['José de Anchieta', ['Nasci nas Ilhas Canárias e fui jesuíta.', 'Fiquei como refém em Iperoig em 1563.', 'Dizem que escrevi um poema na areia da praia.'], 'anchieta'], ['Manuel da Nóbrega', ['Fui chefe dos jesuítas no Brasil.', 'Ajudei a fundar São Paulo.', 'Fui a Iperoig negociar a paz e voltei antes do meu companheiro.'], 'cruz']],
  fontes: [['Artigo sobre a estadia de Anchieta em Iperoig, maio–setembro de 1563 (ULPGC)', 'https://mdc.ulpgc.es/files/original/7f823c348c3beea2634ff1278924b97af38dface.pdf'], ['Wikipédia — José de Anchieta (ponto de partida)', 'https://pt.wikipedia.org/wiki/Jos%C3%A9_de_Anchieta'], ['Prefeitura de Ubatuba — calendário de eventos 2026', 'https://www.ubatuba.sp.gov.br/destaques/calendarioeventos2026/']]
});

paginaConteudo('h_fundacao', {
  cat: 'historia', tit: 'A fundação da vila (1637)', sub: 'Vila Nova da Exaltação à Santa Cruz do Salvador de Ubatuba', arte: 'vila',
  intro: 'Em 28 de outubro de 1637, o povoado foi elevado à categoria de vila. Por isso, o aniversário de Ubatuba é comemorado em 28 de outubro.',
  simples: ['Em **28 de outubro de 1637**, Ubatuba virou **vila**.', 'O IBGE aponta **Jordão Homem da Costa** como fundador.', 'A vila vivia da pesca e das roças de mandioca.', 'O aniversário da cidade é em **28 de outubro**.'],
  blocos: [
    ['p', 'O povoado português começou a se formar antes de 1637. O IBGE registra que a localidade foi fundada pelo capitão e ouvidor **Jordão Homem da Costa**, que chegou com a família à região.'],
    ['p', 'Por uma provisão de **28 de outubro de 1637** [[ok]], o povoado virou vila com um nome bem comprido: **Vila Nova da Exaltação à Santa Cruz do Salvador de Ubatuba**.'],
    ['destaque', 'Ser **vila** era importante: a vila tinha Câmara, pelourinho e o direito de cuidar das próprias regras, como um município de hoje.'],
    ['sec', 'A vida na vila colonial'],
    ['p', 'A vila era pequena e vivia da **pesca**, das roças de **mandioca**, de pequenos engenhos e do comércio pelo mar. O IBGE registra que, no século XVII, predominavam a mandioca, a cana-de-açúcar e a pesca. Os caminhos por terra eram trilhas difíceis na Serra do Mar, por isso quase tudo andava de canoa e de barco.'],
    ['p', 'A **Igreja Matriz**, dedicada à **Exaltação da Santa Cruz**, fica no Centro e lembra o nome antigo da vila. Ela e o **Cruzeiro** foram tombados pelo Condephaat em 2018.'],
    ['termos', [['Vila', 'Povoação com Câmara e governo próprio no Brasil colonial.'], ['Ouvidor', 'Funcionário encarregado da justiça.'], ['Provisão', 'Documento oficial que dava uma ordem ou um direito.']]]
  ],
  linha: [['1637', 'Em 28 de outubro, o povoado é elevado a vila: Vila Nova da Exaltação à Santa Cruz do Salvador de Ubatuba.']],
  chaves: { pessoa: ['Jordão Homem da Costa'], coisa: ['vila', 'Câmara', 'Igreja Matriz', 'Cruzeiro'], data: ['28 de outubro de 1637'], produto: ['mandioca', 'pesca', 'cana-de-açúcar'] },
  perguntas: [
    ['Em que ano Ubatuba foi elevada a vila?', '1637', ['1563', '1554', '1846']],
    ['Em que dia se comemora o aniversário de Ubatuba?', '28 de outubro', ['14 de setembro', '29 de junho', '7 de setembro']],
    ['Quem o IBGE aponta como fundador da localidade?', 'Jordão Homem da Costa', ['José de Anchieta', 'Hans Staden', 'Martim Afonso de Sousa']],
    ['A quem é dedicada a Igreja Matriz de Ubatuba?', 'Exaltação da Santa Cruz', ['São Pedro Pescador', 'São Benedito', 'Nossa Senhora Aparecida']],
    ['Que cargo tinha Jordão Homem da Costa?', 'Capitão e ouvidor', ['Padre jesuíta', 'Governador-geral', 'Rei de Portugal']],
    ['O que uma vila colonial tinha que um simples povoado não tinha?', 'Câmara e governo próprio', ['Porto de café', 'Ferrovia', 'Universidade']],
    ['Em que ano a Igreja Matriz e o Cruzeiro foram tombados pelo Condephaat?', '2018', ['1637', '1975', '1952']],
    ['Que tipo de documento elevou Ubatuba a vila em 1637?', 'Uma provisão', ['Uma bula do papa', 'Um plebiscito', 'Uma lei federal']]
  ],
  vf: [['O nome completo da vila de 1637 citava a Santa Cruz.', true], ['Ubatuba virou vila no século XIX.', false, 'Foi em 1637, no século XVII.']],
  quem: [['Jordão Homem da Costa', ['Fui capitão e ouvidor.', 'Cheguei à região com minha família.', 'O IBGE me aponta como fundador de Ubatuba.'], 'vila']],
  fontes: [F_IBGE, F_ALESP, ['Condephaat — resoluções de tombamento (Igreja Matriz e Cruzeiro, Res. 104/2018)', 'https://www.cultura.sp.gov.br/sec_cultura/CONDEPHAAT/Bens_Protegidos/Resolucoes_de_tombamento_Registro']]
});

paginaConteudo('h_escravidao', {
  cat: 'historia', tit: 'Escravidão e tráfico ilegal', sub: 'Fazendas, engenhos e desembarques clandestinos no século XIX', arte: 'quilombo',
  intro: 'A riqueza do café e dos engenhos do litoral norte foi construída com o trabalho de pessoas africanas escravizadas — muitas trazidas ilegalmente depois de 1831.',
  simples: ['Fazendas e engenhos usavam o trabalho de **pessoas escravizadas**.', 'Em **1831**, uma lei proibiu trazer africanos, mas o tráfico continuou escondido.', 'Barcos desembarcavam pessoas em praias do **litoral norte**.', 'Os quilombos de hoje guardam essa memória.'],
  blocos: [
    ['p', 'No século XIX, fazendas de café e engenhos de cana do litoral norte paulista usavam o trabalho de **pessoas africanas escravizadas** e de seus descendentes.'],
    ['p', 'Em **1831**, a chamada **Lei Feijó** proibiu a entrada de africanos escravizados no Brasil. Mas o comércio continuou **na clandestinidade**: navios desembarcavam pessoas em praias e enseadas afastadas, longe da fiscalização [[ok]].'],
    ['p', 'O historiador Thiago Campos Pessoa mostra que, entre 1836 e 1850, de Cananéia a Ubatuba, foram enviados pouco mais de **43 mil africanos**. A região de **São Sebastião** — contando também Ubatuba e Caraguatatuba — concentrou cerca de **75%** dos desembarques clandestinos do litoral paulista estudados.'],
    ['p', 'Para Ubatuba, os registros do banco de dados Slave Voyages citados no estudo mostram **duas viagens em 1836–1837**, com cerca de **1.679 africanos desembarcados**.'],
    ['sec', 'As Ruínas da Lagoinha'],
    ['p', 'Na Praia da Lagoinha ficam as **ruínas do engenho da Fazenda Bom Retiro**, tombadas pelo **Condephaat em 1985**. Segundo a Fundart, a fazenda foi fundada em **1828** pelo engenheiro francês João Agostinho Stevenné e produzia açúcar, cachaça e café [[div]]. Há também pilares que, segundo a tradição local, seriam de uma antiga fábrica de vidros [[trad]].'],
    ['destaque', 'A escravidão no Brasil só foi abolida em **1888**, com a Lei Áurea. Os quilombos de Ubatuba guardam a memória e a resistência dessas famílias.'],
    ['termos', [['Lei Feijó (1831)', 'Lei que proibiu o tráfico de africanos para o Brasil; não foi cumprida por décadas.'], ['Tráfico clandestino', 'Comércio feito escondido, contra a lei.'], ['Lei Áurea (1888)', 'Lei que aboliu a escravidão no Brasil.']]]
  ],
  linha: [['1828', 'Fundada a Fazenda Bom Retiro, na Lagoinha, segundo a Fundart.'], ['1831', 'Lei Feijó proíbe o tráfico; desembarques passam a ser clandestinos no litoral norte.'], ['1888', 'Lei Áurea abole a escravidão no Brasil.']],
  chaves: { lei: ['Lei Feijó', 'Lei Áurea'], lugar: ['São Sebastião', 'Lagoinha', 'Cananéia', 'Caraguatatuba'], coisa: ['Fazenda Bom Retiro', 'engenho', 'Ruínas da Lagoinha'], pessoa: ['João Agostinho Stevenné', 'Thiago Campos Pessoa'] },
  perguntas: [
    ['Que lei de 1831 proibiu a entrada de africanos escravizados no Brasil?', 'Lei Feijó', ['Lei Áurea', 'Lei do Ventre Livre', 'Lei de Terras']],
    ['O que aconteceu com o tráfico depois da lei de 1831?', 'Continuou escondido, com desembarques em praias afastadas', ['Acabou no mesmo ano', 'Passou a ser feito só por trem', 'Foi transferido para Portugal']],
    ['Qual região do litoral norte concentrou a maior parte dos desembarques clandestinos estudados?', 'São Sebastião (com Ubatuba e Caraguatatuba)', ['Cananéia', 'Santos', 'Iguape']],
    ['De qual fazenda são as ruínas do engenho da Lagoinha?', 'Fazenda Bom Retiro', ['Fazenda Santa Rita', 'Fazenda da Caixa', 'Fazenda Picinguaba']],
    ['Em que ano as Ruínas da Lagoinha foram tombadas pelo Condephaat?', '1985', ['1828', '1888', '2018']],
    ['Em que ano a escravidão foi abolida no Brasil?', '1888', ['1831', '1822', '1889']],
    ['Segundo a Fundart, em que ano foi fundada a Fazenda Bom Retiro?', '1828', ['1637', '1888', '1952']],
    ['Quantos africanos, aproximadamente, foram enviados de Cananéia a Ubatuba entre 1836 e 1850?', 'Pouco mais de 43 mil', ['Cerca de 500', 'Cerca de 1 milhão', 'Nenhum']]
  ],
  vf: [['Depois de 1831 houve desembarques clandestinos de africanos no litoral norte paulista.', true], ['A Lei Feijó acabou com a escravidão no Brasil.', false, 'Ela proibiu o tráfico; a escravidão só terminou em 1888.']],
  fontes: [['PESSOA, Thiago Campos. "Sobre o que se quis calar: o tráfico de africanos no litoral norte de São Paulo em tempos de pirataria". História, v. 39, 2020 (SciELO)', 'https://www.scielo.br/j/his/a/BwcskjbHgVc8gvwv4xgYQKP/'], ['Gazeta SP — Ruínas da Lagoinha (cita a Fundart)', 'https://www.gazetasp.com.br/gazeta-mais/curiosidades/ruinas-na-mata-atlantica-lembram-passado-colonial-litoral-sp/1142426'], ['Condephaat — resoluções de tombamento (Res. 69/1985)', 'https://www.cultura.sp.gov.br/sec_cultura/CONDEPHAAT/Bens_Protegidos/Resolucoes_de_tombamento_Registro']]
});

paginaConteudo('h_cafe', {
  cat: 'historia', tit: 'O porto do café', sub: 'Século XIX: tropas, sobrados e riqueza', arte: 'cafe',
  intro: 'Na primeira metade do século XIX, o café plantado no Vale do Paraíba descia a serra em lombo de mula e embarcava no porto de Ubatuba.',
  simples: ['No século XIX, o **café** do Vale do Paraíba saía pelo **porto de Ubatuba**.', 'As sacas desciam a serra em **tropas de mulas**.', 'O dinheiro do café construiu o **Sobradão do Porto** (1846).', 'Hoje o sobradão é sede da **Fundart**.'],
  blocos: [
    ['p', 'O IBGE registra que, durante a **primeira metade do século XIX**, o **café** foi o grande responsável pelo crescimento de Ubatuba [[ok]]. A produção do **Vale do Paraíba** era escoada pelo **porto** da cidade.'],
    ['p', 'As sacas desciam a Serra do Mar em **tropas de mulas**, por caminhos que ligavam o planalto (como a região de Taubaté e São Luiz do Paraitinga) ao litoral. No porto, o café seguia em navios para o Rio de Janeiro e para fora do país.'],
    ['sec', 'O casario histórico'],
    ['p', 'A riqueza do porto deixou sobrados no Centro. O mais famoso é o **Sobradão do Porto**, erguido em **1846**. Ele é tombado pelo **IPHAN** e pelo **Condephaat** (1975) e hoje abriga a **Fundart**, a Fundação de Arte e Cultura de Ubatuba.'],
    ['p', 'Outro prédio histórico do Centro é o **Paço da Nóbrega**, que serviu de **Câmara Municipal a partir de 1864** e depois de fórum e prefeitura. Foi tombado pelo Condephaat em 1985.'],
    ['cards', [
      { t: 'Sobradão do Porto', arte: 'sobrado', d: 'Casarão de 1846 perto do antigo porto. Tombado pelo IPHAN e pelo Condephaat. Sede da Fundart.', tags: ['Centro', 'patrimônio'], link: 'c_patrimonio' },
      { t: 'Paço da Nóbrega', arte: 'cadeia', d: 'Câmara Municipal a partir de 1864; depois fórum e prefeitura. Tombado em 1985.', tags: ['Centro', 'patrimônio'] },
      { t: 'Tropas de mulas', arte: 'tropa', d: 'Os tropeiros desciam a serra carregando café e subiam com sal, tecidos e outros produtos.', tags: ['transporte'] }
    ]],
    ['termos', [['Tropeiro', 'Condutor de uma tropa de mulas que transportava mercadorias.'], ['Escoar', 'Levar a produção até o lugar de venda ou embarque.'], ['Tombamento', 'Proteção oficial de um bem histórico, que não pode ser destruído ou descaracterizado.']]]
  ],
  linha: [['1846', 'Fica pronto o Sobradão do Porto, no auge do café.'], ['1864', 'O Paço da Nóbrega passa a abrigar a Câmara Municipal.']],
  chaves: { produto: ['café'], lugar: ['Vale do Paraíba', 'Taubaté', 'São Luiz do Paraitinga'], coisa: ['porto', 'tropas de mulas', 'Sobradão do Porto', 'Paço da Nóbrega'], instituicao: ['Fundart', 'IPHAN', 'Condephaat'] },
  perguntas: [
    ['De que região vinha o café embarcado em Ubatuba no século XIX?', 'Vale do Paraíba', ['Oeste paulista', 'Minas Gerais central', 'Paraná']],
    ['Como o café descia a Serra do Mar até o porto?', 'Em tropas de mulas', ['De trem', 'De caminhão', 'Por um canal']],
    ['Que instituição funciona hoje no Sobradão do Porto?', 'Fundart', ['Câmara Municipal', 'Projeto TAMAR', 'Aquário']],
    ['Em que ano foi erguido o Sobradão do Porto?', '1846', ['1637', '1952', '1777']],
    ['Quais órgãos tombaram o Sobradão do Porto?', 'IPHAN e Condephaat', ['Ibama e ICMBio', 'Unesco e ONU', 'Funai e Incra']],
    ['A partir de que ano o Paço da Nóbrega abrigou a Câmara Municipal?', '1864', ['1637', '1985', '1907']],
    ['O que os tropeiros levavam de volta para o planalto?', 'Sal, tecidos e outros produtos', ['Café', 'Ouro', 'Escravizados']],
    ['Para onde seguia de navio o café embarcado em Ubatuba?', 'Para o Rio de Janeiro e para o exterior', ['Para Manaus', 'Para Taubaté', 'Para o Paraná']]
  ],
  vf: [['O café foi o grande motor de Ubatuba na primeira metade do século XIX.', true], ['O Sobradão do Porto foi construído no século XVI.', false, 'Foi erguido em 1846, no século XIX.']],
  fontes: [F_IBGE, ['Condephaat — Sobrado do Porto', 'http://condephaat.sp.gov.br/benstombados/sobrado-do-porto/'], ['Condephaat — Edifício Paço da Nóbrega', 'http://condephaat.sp.gov.br/benstombados/edificio-paco-da-nobrega/'], ['Revista de História (USP), n. 13 — ferrovia entre o Vale do Paraíba e Ubatuba', 'https://revhistoria2.webhostusp.sti.usp.br/wp-content/uploads/revistas/013/A008N013.pdf']]
});

paginaConteudo('h_isolamento', {
  cat: 'historia', tit: 'Decadência e isolamento', sub: 'Quando o café passou a ir de trem', arte: 'trem',
  intro: 'As ferrovias mudaram o caminho do café. Sem o movimento do porto, Ubatuba ficou isolada por décadas — e a cultura caiçara se fortaleceu.',
  simples: ['Em **1867** e **1875**, ferrovias passaram a levar o café para outros portos.', 'O porto de Ubatuba ficou vazio.', 'A cidade ficou **isolada** por muito tempo.', 'Nesse tempo, a **cultura caiçara** se manteve forte.'],
  blocos: [
    ['p', 'Em **1867** foi inaugurada a ferrovia **Santos–Jundiaí**, que transformou Santos no grande porto do café paulista. Em **1875**, a **Estrada de Ferro Dom Pedro II**, que vinha do Rio de Janeiro, alcançou o Vale do Paraíba paulista.'],
    ['p', 'Com o trem, os produtos do Vale deixaram de descer a serra até Ubatuba. Um artigo da Revista de História da USP mostra que houve projetos de ferrovia ligando Ubatuba ao planalto — uma concessão em 1874 e um decreto em 1889 —, mas eles **não saíram do papel**.'],
    ['p', 'O porto perdeu movimento, muitos comerciantes foram embora e a cidade entrou num longo período de **isolamento**, chegando-se a ela sobretudo pelo mar ou por caminhos precários na serra.'],
    ['sec', 'O século XX começa devagar'],
    ['p', 'Em **1948**, a Lei estadual nº **163** tornou Ubatuba uma **estância balneária**, junto com outras cidades do litoral. A ligação com Taubaté pela serra é a atual **Rodovia Oswaldo Cruz (SP-125)**, conhecida pela descida íngreme e cheia de curvas.'],
    ['sec', 'O lado caiçara do isolamento'],
    ['p', 'Nesse tempo, as famílias **caiçaras** viviam da pesca, da roça e da troca entre vizinhos. Foi assim que se mantiveram tradições como a **canoa de um pau só**, a **casa de farinha**, o **fandango** e o **mutirão**.'],
    ['destaque', 'O isolamento trouxe pobreza para a vila, mas também ajudou a preservar a mata e a cultura tradicional.'],
    ['termos', [['Estância balneária', 'Título estadual para cidades turísticas de praia, que dá direito a verbas para o turismo.']]]
  ],
  linha: [['1867', 'Inaugurada a ferrovia Santos–Jundiaí; Santos vira o grande porto do café.'], ['1875', 'A Estrada de Ferro Dom Pedro II alcança o Vale do Paraíba paulista; o café deixa de descer para Ubatuba.'], ['1948', 'Lei estadual nº 163 torna Ubatuba estância balneária.']],
  chaves: { coisa: ['Santos–Jundiaí', 'Estrada de Ferro Dom Pedro II', 'Rodovia Oswaldo Cruz', 'estância balneária', 'casa de farinha', 'fandango', 'mutirão'], lugar: ['Santos', 'Taubaté'], conceito: ['isolamento', 'caiçaras'] },
  perguntas: [
    ['Qual ferrovia, inaugurada em 1867, transformou Santos no grande porto do café?', 'Santos–Jundiaí', ['Mogiana', 'Sorocabana', 'Noroeste']],
    ['Por que o porto de Ubatuba perdeu movimento no fim do século XIX?', 'O café passou a ir de trem para outros portos', ['Uma tempestade destruiu o porto', 'O café parou de ser plantado', 'Os franceses bloquearam o porto']],
    ['Em que ano a Estrada de Ferro Dom Pedro II alcançou o Vale do Paraíba paulista?', '1875', ['1846', '1952', '1637']],
    ['Em que ano Ubatuba se tornou estância balneária?', '1948', ['1637', '1875', '2007']],
    ['Qual rodovia liga Ubatuba a Taubaté pela serra?', 'Rodovia Oswaldo Cruz (SP-125)', ['Via Dutra', 'Rodovia dos Tamoios', 'Rodovia Anchieta']],
    ['O que aconteceu com os projetos de ferrovia até Ubatuba?', 'Não saíram do papel', ['Funcionaram até 1950', 'Viraram metrô', 'Foram feitos pelos franceses']],
    ['O que o isolamento ajudou a preservar?', 'A mata e a cultura caiçara', ['As fábricas', 'O porto do café', 'A ferrovia']]
  ],
  vf: [['Ubatuba chegou a ter uma ferrovia ligando a cidade a Taubaté no século XIX.', false, 'Houve projetos, mas não saíram do papel.'], ['O isolamento ajudou a preservar a cultura caiçara.', true], ['Ubatuba virou estância balneária em 1948.', true]],
  fontes: [['Revista de História (USP), n. 13 — projeto de ferrovia Ubatuba–Vale do Paraíba', 'https://revhistoria2.webhostusp.sti.usp.br/wp-content/uploads/revistas/013/A008N013.pdf'], ['Lei estadual nº 163, de 27/09/1948 — estâncias balneárias', 'https://www.al.sp.gov.br/repositorio/legislacao/lei/1948/lei-163-27.09.1948.html'], F_IBGE]
});

paginaConteudo('h_ilha_anchieta', {
  cat: 'historia', tit: 'O presídio da Ilha Anchieta', sub: 'Presos japoneses, a rebelião de 1952 e o parque', arte: 'presidio',
  intro: 'A maior ilha de Ubatuba já foi um presídio. Ali estiveram presos imigrantes japoneses, e em 1952 aconteceu uma das maiores rebeliões de presos do Brasil.',
  simples: ['A Ilha Anchieta já se chamou **Ilha dos Porcos**.', 'Ela foi um **presídio** no século XX.', 'Em **1952**, mais de cem presos fizeram uma **rebelião**.', 'Desde **1977**, a ilha é um **parque estadual**.'],
  blocos: [
    ['p', 'A ilha, antes chamada **Ilha dos Porcos**, recebeu o nome de **Ilha Anchieta** em homenagem ao jesuíta. No século XX, ela abrigou um presídio, que nos anos 1940 e 1950 se chamava **Instituto Correcional da Ilha Anchieta**.'],
    ['sec', 'Os presos japoneses (1946–1948)'],
    ['p', 'Depois da Segunda Guerra Mundial, a comunidade japonesa no Brasil se dividiu: parte não acreditava na derrota do Japão. Uma organização chamada **Shindo Renmei** cometeu atentados contra outros nipo-brasileiros. O governo prendeu membros do grupo e muitos suspeitos.'],
    ['p', 'Cerca de **172 imigrantes japoneses** foram levados para a Ilha Anchieta entre **1946 e 1948** [[div]]. Previa-se deportá-los ao Japão, o que não aconteceu. Em **2024**, a Comissão de Anistia aprovou um pedido de desculpas do Estado brasileiro aos japoneses perseguidos.'],
    ['sec', 'A rebelião de 20 de junho de 1952'],
    ['p', 'A ilha fica a cerca de **700 metros** do continente. Em 1952, o instituto tinha **453 presos**, segundo pesquisa publicada na Revista de História da USP.'],
    ['p', 'Na manhã de **20 de junho de 1952** [[ok]], um grupo de **mais de cem presos** se rebelou contra a guarda e tomou o controle do presídio. Houve mortos, prédios foram destruídos, documentos queimados, e muitos presos fugiram em canoas para o continente.'],
    ['p', 'A rebelião foi uma grande crise da segurança pública paulista. Poucos anos depois, em **3 de setembro de 1955**, o presídio foi **desativado**.'],
    ['sec', 'De presídio a parque'],
    ['p', 'Em **29 de março de 1977**, o Decreto estadual nº **9.629** criou o **Parque Estadual da Ilha Anchieta**. Em 1987, o arquipélago da ilha também passou a fazer parte da **Estação Ecológica Tupinambás**, federal. Hoje os visitantes chegam de barco e podem ver as ruínas do presídio, trilhas e praias.'],
    ['cards', [
      { t: 'Ruínas do presídio', arte: 'presidio', d: 'As construções que restaram contam a história da prisão e da rebelião.', tags: ['memória'] },
      { t: 'Natureza da ilha', arte: 'ilha', d: 'Trilhas, praias e mar claro, protegidos pelo parque estadual.', tags: ['parque'], link: 'n_mar_protegido' }
    ]]
  ],
  linha: [['1946', 'Cerca de 172 imigrantes japoneses começam a ser presos na Ilha Anchieta (até 1948).'], ['1952', 'Em 20 de junho, rebelião no Instituto Correcional da Ilha Anchieta: mais de cem presos tomam o presídio.'], ['1955', 'Em 3 de setembro, o presídio da Ilha Anchieta é desativado.'], ['1977', 'Em 29 de março, é criado o Parque Estadual da Ilha Anchieta.']],
  chaves: { lugar: ['Ilha dos Porcos', 'Ilha Anchieta'], instituicao: ['Instituto Correcional', 'Parque Estadual da Ilha Anchieta', 'Shindo Renmei', 'Estação Ecológica Tupinambás'], coisa: ['rebelião', 'canoas'], medida: ['700 metros', '453 presos'] },
  perguntas: [
    ['Em que data aconteceu a rebelião da Ilha Anchieta?', '20 de junho de 1952', ['14 de setembro de 1563', '3 de setembro de 1955', '28 de outubro de 1637']],
    ['Qual era o nome antigo da Ilha Anchieta?', 'Ilha dos Porcos', ['Ilha das Couves', 'Ilha do Mar Virado', 'Ilha Grande']],
    ['Em que ano foi criado o Parque Estadual da Ilha Anchieta?', '1977', ['1952', '1991', '1563']],
    ['Quantos imigrantes japoneses, aproximadamente, ficaram presos na ilha entre 1946 e 1948?', 'Cerca de 172', ['Cerca de 10', 'Cerca de 2.000', 'Nenhum']],
    ['Qual organização japonesa cometeu atentados no Brasil após a Segunda Guerra?', 'Shindo Renmei', ['Yakuza', 'Bushido Kai', 'Nippon Maru']],
    ['A que distância do continente fica a Ilha Anchieta?', 'Cerca de 700 metros', ['Cerca de 70 km', 'Cerca de 7 km', 'Cerca de 7 metros']],
    ['Quando o presídio da Ilha Anchieta foi desativado?', '3 de setembro de 1955', ['20 de junho de 1952', '29 de março de 1977', '1º de janeiro de 1960']],
    ['Como muitos presos fugiram da ilha em 1952?', 'Em canoas', ['A nado', 'De helicóptero', 'Por um túnel']],
    ['Em que ano a Comissão de Anistia aprovou um pedido de desculpas aos japoneses perseguidos?', '2024', ['1948', '1988', '2000']]
  ],
  vf: [['O presídio da Ilha Anchieta foi desativado em 1955.', true], ['A Ilha Anchieta fica a cerca de 70 km do continente.', false, 'Fica a cerca de 700 metros.'], ['Os japoneses presos na ilha foram todos deportados ao Japão.', false, 'A deportação estava prevista, mas não aconteceu.']],
  quem: [['Ilha Anchieta', ['Já me chamei Ilha dos Porcos.', 'Fui presídio e palco de uma rebelião em 1952.', 'Hoje sou parque estadual.'], 'presidio']],
  fontes: [['FERREIRA, Dirceu Franco. Rebelião da Ilha Anchieta em 1952. Revista de História (USP) — SciELO', 'https://www.scielo.br/j/rh/a/7nqv3Qxd9Lw9RhNK9n4ZNCf/'], ['SALLA, Fernando. Dilemas (UFRJ), 2015', 'https://revistas.ufrj.br/index.php/dilemas/article/view/7307'], ['Decreto estadual nº 9.629/1977 — Parque Estadual da Ilha Anchieta', 'https://assiste.icmbio.gov.br/cepsul/images/stories/legislacao/Decretos/1977/dec_9629_1977_criaparqueestadualilhaanchieta_sp.pdf'], ['Discover Nikkei — Ilha Anchieta', 'https://5dn.org/en/journal/2018/10/31/ilha-anchieta/'], ['Biblioteca Nacional da Dieta do Japão — divisão da comunidade japonesa', 'https://www.ndl.go.jp/brasil/pt/s6/s6_1.html'], ['Correio Braziliense — pedido de desculpas aos japoneses (2024)', 'https://www.correiobraziliense.com.br/politica/2024/07/6906417-comissao-de-anistia-aprova-pedido-de-desculpas-a-japoneses-perseguidos.html']]
});

paginaConteudo('h_japoneses', {
  cat: 'historia', tit: 'Os japoneses e o mar', sub: 'O cerco flutuante e a memória nipo-brasileira', arte: 'cerco',
  intro: 'Imigrantes japoneses trouxeram ao litoral norte paulista uma das técnicas de pesca mais típicas da região: o cerco flutuante.',
  simples: ['O **cerco flutuante** é uma armadilha de rede fixa no mar.', 'Japoneses trouxeram a técnica para **Ilhabela** em **1920**.', 'Em Ubatuba, o primeiro registro de cerco é de **1942**.', 'Hoje restam poucos cercos em atividade.'],
  blocos: [
    ['p', 'A imigração japonesa para o Brasil começou em **1908**, com trabalhadores para as fazendas de café. Muitos vinham de regiões do Japão que viviam da agricultura e da **pesca**.'],
    ['p', 'Segundo um estudo do **Projeto TAMAR** (2011), o **cerco flutuante** chegou ao Brasil em **1920**, trazido por imigrantes japoneses para **Ilhabela**. Dali, a técnica se espalhou por todo o Litoral Norte paulista e depois pelo litoral sul fluminense [[ok]].'],
    ['p', 'Em **Ubatuba**, o primeiro registro de um cerco flutuante é de **1942**. O mesmo estudo contou **42 pontos** de cerco no município, mas apenas **13 aparelhos**, dos quais **9 em atividade**.'],
    ['destaque', 'O cerco é uma pesca **passiva**: os peixes entram sozinhos e ficam presos vivos, o que permite soltar espécies protegidas, como as tartarugas — por isso o TAMAR acompanha os cercos.'],
    ['p', 'A história japonesa em Ubatuba também tem um capítulo triste: os imigrantes presos na **Ilha Anchieta** entre 1946 e 1948.'],
    ['termos', [['Cerco flutuante', 'Armadilha de redes presas ao fundo e boias na superfície; os peixes entram e não acham a saída.'], ['Nipo-brasileiro', 'Brasileiro de origem japonesa.']]]
  ],
  linha: [['1908', 'Chegam ao Brasil os primeiros imigrantes japoneses.'], ['1920', 'Imigrantes japoneses trazem o cerco flutuante para Ilhabela.'], ['1942', 'Primeiro registro de cerco flutuante em Ubatuba.']],
  chaves: { coisa: ['cerco flutuante'], lugar: ['Ilhabela', 'Ilha Anchieta', 'Ubatuba'], instituicao: ['Projeto TAMAR'], povo: ['imigrantes japoneses'] },
  perguntas: [
    ['Para qual cidade os japoneses trouxeram o cerco flutuante em 1920?', 'Ilhabela', ['Ubatuba', 'Santos', 'Paraty']],
    ['Em que ano há o primeiro registro de cerco flutuante em Ubatuba?', '1942', ['1920', '1908', '1991']],
    ['Em que ano começou a imigração japonesa para o Brasil?', '1908', ['1888', '1946', '1500']],
    ['Por que o TAMAR acompanha os cercos flutuantes?', 'Porque os animais ficam presos vivos e tartarugas podem ser soltas', ['Porque os cercos pegam baleias', 'Porque os cercos poluem o mar', 'Porque os cercos são proibidos']],
    ['Quantos cercos estavam em atividade em Ubatuba segundo o estudo do TAMAR de 2011?', '9', ['42', '100', '1']],
    ['O que é um cerco flutuante?', 'Uma armadilha fixa de redes e boias no mar', ['Uma rede jogada com as mãos', 'Um barco a motor', 'Uma vara de pescar']]
  ],
  vf: [['O cerco flutuante foi trazido diretamente para Ubatuba em 1920.', false, 'Chegou a Ilhabela em 1920; o primeiro registro em Ubatuba é de 1942.'], ['No cerco flutuante, os peixes ficam presos vivos.', true]],
  fontes: [['Projeto TAMAR — Caracterização dos cercos flutuantes em Ubatuba (2011)', 'https://www.tamar.org.br/publicacoes_html/pdf/2011/2011_Caracterizacao_dos_cercos_flutuantes_em_Ubatuba.pdf'], ['Alesp — História da imigração japonesa no Brasil', 'https://www.al.sp.gov.br/noticia/?id=288309']]
});

paginaConteudo('h_estradas', {
  cat: 'historia', tit: 'Rio–Santos e turismo', sub: 'Anos 1970: a estrada, as casas de veraneio e os parques', arte: 'rioSantos',
  intro: 'A abertura da Rodovia Rio–Santos (BR-101), no início dos anos 1970, acabou com o isolamento de Ubatuba e mudou a cidade para sempre.',
  simples: ['Nos **anos 1970** chegou a **Rodovia Rio–Santos**.', 'Vieram muitos turistas e casas de veraneio.', 'Muitos caiçaras **perderam suas terras**.', 'Em **1977** foi criado o **Parque Estadual da Serra do Mar**.'],
  blocos: [
    ['p', 'No início da década de **1970**, a conclusão da **BR-101**, a **Rio–Santos**, ligou Ubatuba às grandes cidades. A obra fazia parte dos projetos de estradas do regime militar.'],
    ['p', 'Com a estrada vieram o **turismo**, as **casas de veraneio** e a **especulação imobiliária**. Terrenos à beira-mar ficaram muito valiosos.'],
    ['p', 'Muitas famílias **caiçaras** perderam terras onde viviam havia gerações: algumas venderam barato, outras sofreram com **grilagem** (quando alguém falsifica documentos para tomar uma terra). Estudos da FGV e da Unesp tratam desses conflitos.'],
    ['sec', 'Os parques: proteger a mata'],
    ['p', 'Em **30 de agosto de 1977**, o Decreto nº **10.251** criou o **Parque Estadual da Serra do Mar**. Em **1979**, a área de **Picinguaba** foi incorporada ao parque — hoje é o **Núcleo Picinguaba**, que protege mata, praias, mangue e restinga.'],
    ['p', 'Em **1985**, o Condephaat também **tombou a área da Serra do Mar e de Paranapiacaba**, que inclui terras de vários municípios do litoral.'],
    ['destaque', 'A maior parte do território de Ubatuba está dentro do Parque Estadual da Serra do Mar. Isso protege a natureza, mas também trouxe regras duras para quem já morava ali — um debate que continua até hoje.'],
    ['termos', [['Grilagem', 'Tomar terras usando documentos falsos.'], ['Especulação imobiliária', 'Comprar terrenos esperando que fiquem mais caros para lucrar.'], ['Casa de veraneio', 'Casa usada só nas férias.']]]
  ],
  linha: [['Anos 1970', 'Conclusão da Rodovia Rio–Santos (BR-101): turismo e especulação imobiliária chegam a Ubatuba.'], ['1977', 'Em 30 de agosto, é criado o Parque Estadual da Serra do Mar.'], ['1979', 'A região de Picinguaba é incorporada ao Parque Estadual da Serra do Mar.']],
  chaves: { coisa: ['Rio–Santos', 'BR-101', 'casas de veraneio', 'especulação imobiliária', 'grilagem'], instituicao: ['Parque Estadual da Serra do Mar', 'Núcleo Picinguaba', 'Condephaat'], lugar: ['Picinguaba', 'Paranapiacaba'] },
  perguntas: [
    ['Qual rodovia acabou com o isolamento de Ubatuba nos anos 1970?', 'Rio–Santos (BR-101)', ['Via Dutra', 'Anchieta', 'Bandeirantes']],
    ['Em que ano foi criado o Parque Estadual da Serra do Mar?', '1977', ['1952', '1563', '2005']],
    ['Qual região de Ubatuba foi incorporada ao Parque da Serra do Mar em 1979?', 'Picinguaba', ['Centro', 'Itaguá', 'Maranduba']],
    ['O que é grilagem?', 'Tomar terras usando documentos falsos', ['Pescar com rede de cerco', 'Plantar mandioca em mutirão', 'Construir casas de pau a pique']],
    ['O que é uma casa de veraneio?', 'Uma casa usada só nas férias', ['Uma casa de reza guarani', 'Um rancho de canoas', 'Uma casa de farinha']],
    ['Qual decreto criou o Parque Estadual da Serra do Mar?', 'Decreto nº 10.251', ['Decreto nº 9.629', 'Lei nº 163', 'Lei Áurea']],
    ['Em que ano o Condephaat tombou a área da Serra do Mar e de Paranapiacaba?', '1985', ['1977', '1888', '2018']]
  ],
  vf: [['A maior parte do território de Ubatuba fica dentro do Parque Estadual da Serra do Mar.', true], ['A Rio–Santos foi aberta no século XIX.', false, 'Foi concluída no início dos anos 1970.']],
  fontes: [['Decreto estadual nº 10.251/1977 — Parque Estadual da Serra do Mar', 'https://www.al.sp.gov.br/repositorio/legislacao/decreto/1977/decreto-10251-30.08.1977.html'], ['Decreto estadual nº 13.313/1979 — incorpora Picinguaba', 'https://www.al.sp.gov.br/repositorio/legislacao/decreto/1979/decreto-13313-06.03.1979.html'], ['FONTANELLI, M. M. Dissertação (FGV, 2019) — Rio–Santos e caiçaras de Ubatuba', 'https://repositorio.fgv.br/server/api/core/bitstreams/6af5358c-be0b-4117-bf66-3a3a833fddd2/content'], ['Agência FAPESP — conflitos no Parque Estadual da Serra do Mar', 'https://agencia.fapesp.br/parque-estadual-da-serra-do-mar-protegeu-ambiente-mas-causou-polemica-entre-moradores/19157'], ['Condephaat — Resolução SC 40/1985 (Serra do Mar e Paranapiacaba)', 'https://www.prefeitura.sp.gov.br/cidade/upload/db122_RES.%20SC%20N%2040%20-%20Area%20da%20Serra%20do%20Mar%20e%20Paranapiacaba.pdf']]
});

paginaConteudo('h_hoje', {
  cat: 'historia', tit: 'Ubatuba hoje', sub: 'Tartarugas, aquário, surfe e preservação', arte: 'tamar',
  intro: 'Depois da estrada, Ubatuba virou uma das cidades mais procuradas do litoral paulista — e também um centro de pesquisa e proteção do mar.',
  simples: ['O **TAMAR** cuida das tartarugas em Ubatuba desde **1991**.', 'O **Aquário de Ubatuba** abriu em **1996**.', 'Uma lei de **2007** chama Ubatuba de **Capital do Surfe**.', 'Desde **2023**, carros de turistas pagam uma **taxa ambiental**.'],
  blocos: [
    ['sec', 'Projeto TAMAR'],
    ['p', 'O **Projeto TAMAR** trabalha em Ubatuba desde **1991** [[ok]]. Foi a **primeira base do TAMAR instalada numa área de alimentação** de tartarugas marinhas no litoral brasileiro: aqui as tartarugas não desovam, mas vêm comer e crescer.'],
    ['p', 'A base tem um centro de visitantes no bairro do **Itaguá**, onde dá para conhecer as tartarugas e aprender sobre a pesca responsável.'],
    ['sec', 'Ciência, turismo e esporte'],
    ['cards', [
      { t: 'Aquário de Ubatuba', arte: 'aquario', d: 'Fundado em **fevereiro de 1996** por um grupo de oceanógrafos. Segundo o próprio aquário, foi o primeiro aquário particular do Brasil aberto ao público.', tags: ['1996', 'educação'], link: 'h_ciencia' },
      { t: 'Capital do Surfe', arte: 'surfe', d: 'A **Lei estadual nº 12.718, de 2007**, declarou Ubatuba "Capital do Surfe" do Estado de São Paulo. No município, o título existia desde 1995.', tags: ['2007', 'esporte'] },
      { t: 'Taxa ambiental', arte: 'balanca', d: 'Criada pela **Lei municipal nº 4.049/2017**, a Taxa de Preservação Ambiental (TPA) começou a ser cobrada em **fevereiro de 2023** de veículos de visitantes.', tags: ['2023', 'meio ambiente'], link: 'p_debates' }
    ]],
    ['destaque', 'O desafio de hoje é receber muitos visitantes sem destruir a mata, o mar e o modo de vida das comunidades tradicionais.']
  ],
  linha: [['1991', 'O Projeto TAMAR começa o trabalho regular em Ubatuba, primeira base em área de alimentação de tartarugas.'], ['1996', 'É fundado o Aquário de Ubatuba.'], ['2007', 'Lei estadual nº 12.718 declara Ubatuba "Capital do Surfe".'], ['2023', 'Começa a cobrança da Taxa de Preservação Ambiental (TPA).']],
  chaves: { instituicao: ['Projeto TAMAR', 'Aquário de Ubatuba'], lugar: ['Itaguá'], coisa: ['área de alimentação', 'Capital do Surfe', 'Taxa de Preservação Ambiental'], lei: ['Lei estadual nº 12.718'] },
  perguntas: [
    ['Desde que ano o Projeto TAMAR trabalha em Ubatuba?', '1991', ['1977', '1952', '2005']],
    ['O que torna a base do TAMAR em Ubatuba especial?', 'Foi a primeira em uma área de alimentação de tartarugas', ['É onde mais tartarugas desovam no Brasil', 'Fica numa ilha deserta', 'É a única base com baleias']],
    ['Em que ano foi fundado o Aquário de Ubatuba?', '1996', ['1991', '1977', '2007']],
    ['Qual lei estadual declarou Ubatuba "Capital do Surfe"?', 'Lei nº 12.718, de 2007', ['Lei nº 163, de 1948', 'Lei Áurea', 'Decreto nº 9.629']],
    ['Desde quando é cobrada a Taxa de Preservação Ambiental em Ubatuba?', 'Fevereiro de 2023', ['1991', '2007', '1977']],
    ['Em que bairro fica o centro de visitantes do TAMAR?', 'Itaguá', ['Picinguaba', 'Maranduba', 'Camburi']],
    ['Quem fundou o Aquário de Ubatuba?', 'Um grupo de oceanógrafos', ['O Projeto TAMAR', 'A Prefeitura', 'Os jesuítas']]
  ],
  vf: [['As tartarugas vêm a Ubatuba principalmente para comer e crescer.', true], ['O TAMAR chegou a Ubatuba em 1952.', false, 'Foi em 1991.'], ['O título de Capital do Surfe é dado por lei estadual.', true]],
  fontes: [['Projeto TAMAR — "A base do Projeto Tamar em Ubatuba" (2000)', 'https://www.tamar.org.br/publicacoes_html/pdf/2000/2000_A_base_do_Projeto_Tamar.pdf'], ['Aquário de Ubatuba — release institucional (2023)', 'https://aqualoja.aquariodeubatuba.com.br/wp-content/uploads/2023/11/Release_Institucional_2023.pdf'], ['Lei estadual nº 12.718/2007 — Capital do Surfe', 'https://www.al.sp.gov.br/repositorio/legislacao/lei/2007/lei-12718-05.10.2007.html'], ['Lei municipal nº 4.049/2017 — Taxa de Preservação Ambiental', 'https://www.ubatuba.sp.gov.br/diariooficial/lei_2017_4049'], ['Correio Braziliense — primeiro verão com TPA', 'https://www.correiobraziliense.com.br/brasil/2023/12/6776519-ubatuba-tem-1-verao-com-cobranca-de-taxa-a-visitantes-saiba-como-pagar.html']]
});

paginaConteudo('h_ciencia', {
  cat: 'historia', tit: 'Ciência no mar', sub: 'Instituto Oceanográfico, aquário e pesquisa', arte: 'aquario',
  intro: 'Ubatuba é um dos lugares onde mais se estuda o mar no Brasil: tem base da USP, do TAMAR, aquário e institutos de pesquisa.',
  simples: ['A **USP** tem uma base de pesquisa do mar em Ubatuba.', 'Ela se chama **Base Clarimundo de Jesus**.', 'Lá se estuda até o **coral-sol**, uma espécie invasora.', 'O TAMAR e o Aquário também fazem pesquisa e educação.'],
  blocos: [
    ['p', 'O **Instituto Oceanográfico da USP** (IO-USP) tem duas bases de pesquisa no litoral paulista: uma em **Cananéia**, no sul, e a **Base Clarimundo de Jesus**, em **Ubatuba**, no norte. As bases foram implantadas quando o instituto ainda se chamava Instituto Paulista de Oceanografia, criado em **1946**.'],
    ['p', 'Na base de Ubatuba, pesquisadores fazem estudos sobre correntes, plâncton, peixes e poluição. Lá também ficam tanques com colônias de **coral-sol**, usadas para entender como essa espécie invasora se reproduz.'],
    ['cards', [
      { t: 'IO-USP', arte: 'mar', d: 'Base Clarimundo de Jesus: pesquisa e aulas de oceanografia.', tags: ['USP'] },
      { t: 'Projeto TAMAR', arte: 'tamar', d: 'Monitoramento de tartarugas e acompanhamento da pesca de cerco desde 1991.', tags: ['tartarugas'], link: 'h_hoje' },
      { t: 'Aquário de Ubatuba', arte: 'aquario', d: 'Fundado em 1996; educação ambiental e exposição da vida marinha.', tags: ['educação'] },
      { t: 'Coral-sol', arte: 'coralSol', d: 'Espécie invasora estudada pelos cientistas da região.', tags: ['invasora'], link: 'n_ameacas' }
    ]],
    ['termos', [['Oceanografia', 'Ciência que estuda os mares e oceanos.'], ['Plâncton', 'Seres muito pequenos que vivem levados pela água; base da cadeia alimentar marinha.']]]
  ],
  linha: [['1946', 'Criado o Instituto Paulista de Oceanografia, que daria origem ao Instituto Oceanográfico da USP.']],
  chaves: { instituicao: ['Instituto Oceanográfico da USP', 'Base Clarimundo de Jesus', 'Projeto TAMAR', 'Aquário de Ubatuba'], lugar: ['Cananéia', 'Ubatuba'], bicho: ['coral-sol', 'plâncton'] },
  perguntas: [
    ['Como se chama a base do Instituto Oceanográfico da USP em Ubatuba?', 'Base Clarimundo de Jesus', ['Base João de Paiva Carvalho', 'Base Anchieta', 'Base Picinguaba']],
    ['Em que cidade fica a outra base do IO-USP?', 'Cananéia', ['Santos', 'Ilhabela', 'Paraty']],
    ['Que espécie invasora é estudada em tanques na base de Ubatuba?', 'Coral-sol', ['Tartaruga-verde', 'Mexilhão-dourado', 'Peixe-leão']],
    ['O que é oceanografia?', 'A ciência que estuda os mares e oceanos', ['O estudo das montanhas', 'O estudo das estrelas', 'O estudo das plantas da serra']],
    ['Em que ano foi criado o instituto que deu origem ao IO-USP?', '1946', ['1991', '1563', '2008']],
    ['O que é plâncton?', 'Seres muito pequenos levados pela água', ['Um tipo de coral', 'Uma rede de pesca', 'Um vento do mar']]
  ],
  vf: [['A USP tem uma base de pesquisa do mar em Ubatuba.', true], ['O coral-sol é uma espécie nativa do litoral paulista.', false, 'É invasora, vinda do Indo-Pacífico.']],
  fontes: [['Revista Pesquisa FAPESP — "Pesquisadores do mar"', 'https://revistapesquisa.fapesp.br/pesquisadores-do-mar/'], ['Agência FAPESP — coral-sol', 'https://agencia.fapesp.br/27769'], ['Wikipédia — Instituto Oceanográfico da USP (ponto de partida)', 'https://en.wikipedia.org/wiki/Oceanographic_Institute_of_the_University_of_S%C3%A3o_Paulo']]
});
