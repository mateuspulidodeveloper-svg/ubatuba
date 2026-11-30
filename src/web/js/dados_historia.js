'use strict';
/* ===== Conteúdo: HISTÓRIA de Ubatuba =====
   Fatos conferidos em fontes citadas no rodapé de cada página. Onde há dúvida: "segundo a tradição" ou omitido. */
var F_IBGE = 'IBGE — Biblioteca: histórico do município de Ubatuba (biblioteca.ibge.gov.br)';
var F_ALESP = 'Assembleia Legislativa de SP — "Ubatuba: mar e Mata Atlântica" (al.sp.gov.br)';

paginaConteudo('h_origens', {
  cat: 'historia', tit: 'Antes de 1500', sub: 'Sambaquis, Tupinambá e o nome Ubatuba', arte: 'oca',
  intro: 'Muito antes da chegada dos portugueses, o litoral de Ubatuba já era casa de povos que viviam do mar, do mangue e da mata.',
  blocos: [
    ['sec', 'Os sambaquieiros'],
    ['p', 'No litoral paulista existem **sambaquis**: grandes montes de conchas, ossos de peixe e restos de fogueiras deixados por povos pescadores e coletores. Alguns sambaquis do Brasil têm milhares de anos e guardam até sepultamentos.'],
    ['p', 'A palavra **sambaqui** vem do tupi e quer dizer, mais ou menos, "monte de conchas". Para os arqueólogos, esses montes são como arquivos: mostram o que aquelas pessoas comiam e como viviam.'],
    ['sec', 'Os Tupinambá de Iperoig'],
    ['p', 'No século XVI, a região era ocupada pelos **Tupinambá**, povo de língua tupi que os portugueses também chamavam de **Tamoios**. A aldeia principal desta parte da costa se chamava **Iperoig**.'],
    ['p', 'Os Tupinambá plantavam **mandioca**, milho e batata-doce, pescavam com redes e flechas e navegavam em canoas feitas de um só tronco de árvore, ou de casca. Viviam em grandes casas coletivas, onde moravam várias famílias.'],
    ['destaque', 'Segundo a tradição, **Iperoig** quer dizer "rio dos tubarões". A praia central de Ubatuba ainda guarda esse nome.'],
    ['sec', 'De onde vem o nome Ubatuba?'],
    ['cards', [
      { t: 'Muitas canoas', arte: 'uba', d: 'A explicação mais conhecida: **ubá** (canoa) + **tuba** (muitas, abundância) = "lugar de muitas canoas".', tags: ['tradição tupi'] },
      { t: 'Muitas canas de flecha', arte: 'mata', d: 'Outra leitura: **ubá** também era o nome de uma cana usada para fazer flechas. Ubatuba seria "lugar de muita cana-de-flecha".', tags: ['outra versão'] }
    ]],
    ['p', 'As duas versões aparecem em livros e sites de história local. O app mostra as duas porque não há certeza sobre qual é a original.']
  ],
  chaves: ['sambaquis', 'Tupinambá', 'Tamoios', 'Iperoig', 'mandioca', 'canoa', 'tupi', 'ubá'],
  perguntas: [
    ['Como os portugueses também chamavam os Tupinambá do litoral?', 'Tamoios', ['Guaranis', 'Caetés', 'Tupiniquins']],
    ['Qual era o nome da aldeia tupinambá onde hoje fica o Centro de Ubatuba?', 'Iperoig', ['Bertioga', 'Piratininga', 'Cabo Frio']],
    ['O que é um sambaqui?', 'Um monte antigo de conchas e restos deixados por povos pescadores', ['Uma canoa de tronco', 'Uma dança caiçara', 'Uma fortaleza portuguesa']],
    ['Na explicação mais conhecida, "Ubatuba" quer dizer:', 'Muitas canoas', ['Muitas chuvas', 'Rio dos tubarões', 'Terra alta']]
  ],
  vf: [['Os sambaquis são montes de conchas deixados por povos antigos do litoral.', true], ['Iperoig, segundo a tradição, quer dizer "terra das canoas".', false, 'Segundo a tradição, Iperoig quer dizer "rio dos tubarões".']],
  quem: [['Tupinambá', ['Fomos o povo de língua tupi deste litoral no século XVI.', 'Os portugueses nos chamavam de Tamoios.', 'Nossa aldeia aqui se chamava Iperoig.'], 'oca']],
  fontes: [F_IBGE, 'Wikipédia — "Ubatuba", "Tupinambás", "Sambaqui" (ponto de partida)', 'Prefeitura Municipal de Ubatuba — história da cidade']
});

paginaConteudo('h_staden', {
  cat: 'historia', tit: 'Hans Staden', sub: 'O prisioneiro dos Tupinambá (1554)', arte: 'livro',
  intro: 'Um alemão capturado pelos Tupinambá viveu meses na região de Ubatuba e escreveu um dos livros mais famosos sobre o Brasil do século XVI.',
  blocos: [
    ['p', '**Hans Staden** era um artilheiro alemão que trabalhava para os portugueses num forte em Bertioga. Em **1554**, foi capturado pelos Tupinambá, inimigos dos portugueses, e levado para a aldeia de **Ubatuba**.'],
    ['p', 'Durante meses ele viveu como prisioneiro, com medo de ser morto num ritual. Os Tupinambá praticavam a antropofagia ritual com inimigos capturados na guerra, um costume ligado à honra e à vingança.'],
    ['p', 'Staden conheceu **Cunhambebe**, um dos chefes tupinambás mais famosos e temidos da época, e descreveu suas conversas com ele. Depois de muitas tentativas, conseguiu embarcar num navio francês e voltar à Europa.'],
    ['sec', 'O livro de 1557'],
    ['p', 'Em **1557**, publicou em **Marburg**, na Alemanha, o relato da viagem e do cativeiro, com xilogravuras (desenhos gravados em madeira). No Brasil, o livro ficou conhecido como **"Duas viagens ao Brasil"**.'],
    ['destaque', 'O livro de Staden é uma fonte importante, mas tem o olhar de um europeu do século XVI: os historiadores leem com cuidado o que ele diz sobre os indígenas.'],
    ['termos', [['Xilogravura', 'Técnica de gravar um desenho em madeira para imprimir.'], ['Antropofagia ritual', 'Ritual em que inimigos mortos na guerra eram comidos; tinha sentido simbólico para os Tupinambá.']]]
  ],
  linha: [['1554', 'Hans Staden é capturado pelos Tupinambá e levado à aldeia de Ubatuba.'], ['1557', 'Sai em Marburg o livro de Hans Staden sobre o Brasil.']],
  chaves: ['Hans Staden', 'Bertioga', 'Cunhambebe', 'Marburg', 'navio francês', 'xilogravuras', 'Ubatuba'],
  perguntas: [
    ['Em que ano Hans Staden foi capturado pelos Tupinambá?', '1554', ['1500', '1637', '1563']],
    ['Onde foi publicado o livro de Hans Staden, em 1557?', 'Marburg, na Alemanha', ['Lisboa, em Portugal', 'Paris, na França', 'Salvador, na Bahia']],
    ['Qual chefe tupinambá famoso Staden conheceu?', 'Cunhambebe', ['Tibiriçá', 'Arariboia', 'Zumbi']],
    ['Como Hans Staden conseguiu voltar à Europa?', 'Embarcou num navio francês', ['Fugiu a pé até Salvador', 'Foi trocado por ouro', 'Foi levado pelos jesuítas']]
  ],
  vf: [['Hans Staden era um artilheiro alemão.', true], ['O livro de Staden foi publicado em 1637.', false, 'Foi em 1557, em Marburg.']],
  quem: [['Hans Staden', ['Nasci na Alemanha e trabalhei para os portugueses.', 'Fui prisioneiro dos Tupinambá em 1554.', 'Publiquei um livro famoso em 1557.'], 'livro'], ['Cunhambebe', ['Fui um chefe tupinambá muito temido.', 'Conversei com um prisioneiro alemão.', 'Meu nome aparece no livro de Hans Staden.'], 'cacique']],
  fontes: ['Hans Staden — "Duas viagens ao Brasil" (1557)', 'Wikipédia — "Hans Staden", "Cunhambebe" (ponto de partida)', F_IBGE]
});

paginaConteudo('h_tamoios', {
  cat: 'historia', tit: 'Confederação dos Tamoios', sub: 'A aliança indígena contra os portugueses', arte: 'cacique',
  intro: 'Nos anos 1550 e 1560, grupos tupinambás do litoral entre São Vicente e Cabo Frio se uniram contra os portugueses. Ubatuba ficava no meio desse conflito.',
  blocos: [
    ['p', 'Os colonos portugueses de São Vicente atacavam aldeias para **escravizar indígenas**. Em resposta, os Tupinambá do litoral formaram uma grande aliança, que ficou conhecida como **Confederação dos Tamoios**.'],
    ['p', 'Os Tupinambá tiveram apoio dos **franceses**, que em 1555 se instalaram na baía de Guanabara, na chamada **França Antártica**. Os franceses trocavam armas e ferramentas por pau-brasil e alimentos.'],
    ['p', 'Entre os líderes lembrados pela história e pela tradição estão **Cunhambebe** e **Aimberê**.'],
    ['sec', 'O fim da guerra'],
    ['p', 'Depois da trégua de Iperoig, em 1563, a guerra continuou no Rio de Janeiro. Em **1567**, as forças portuguesas venceram os franceses e seus aliados na Guanabara, e a confederação foi derrotada.'],
    ['linha', [['1555', 'Franceses fundam a França Antártica na baía de Guanabara.'], ['1563', 'Trégua de Iperoig, negociada pelos jesuítas.'], ['1567', 'Portugueses vencem franceses e tamoios na Guanabara.']]]
  ],
  chaves: ['Confederação dos Tamoios', 'franceses', 'França Antártica', 'Aimberê', 'Cunhambebe', 'escravizar indígenas', 'São Vicente'],
  perguntas: [
    ['Qual povo europeu apoiou os Tupinambá na Confederação dos Tamoios?', 'Os franceses', ['Os holandeses', 'Os espanhóis', 'Os ingleses']],
    ['Como se chamou a colônia francesa na baía de Guanabara?', 'França Antártica', ['Nova França', 'França Equinocial', 'Vila Rica']],
    ['Por que os Tupinambá se uniram contra os portugueses?', 'Porque colonos atacavam aldeias para escravizar indígenas', ['Por causa do café', 'Para vender ouro', 'Por causa de uma ferrovia']]
  ],
  vf: [['A Confederação dos Tamoios teve apoio dos franceses.', true], ['A guerra terminou de vez com a trégua de Iperoig.', false, 'A guerra continuou e só terminou com a derrota de 1567 na Guanabara.']],
  quem: [['Aimberê', ['Fui um líder tupinambá da Confederação dos Tamoios.', 'Lutei contra os colonos portugueses.', 'Meu nome aparece junto ao de Cunhambebe.'], 'cacique']],
  fontes: ['Wikipédia — "Confederação dos Tamoios", "França Antártica" (ponto de partida)', 'Revista Navigator (Marinha do Brasil) — artigo sobre a Paz de Iperoig', F_IBGE]
});

paginaConteudo('h_iperoig', {
  cat: 'historia', tit: 'Paz de Iperoig (1563)', sub: 'Anchieta, Nóbrega e o poema na areia', arte: 'anchieta',
  intro: 'Em 1563, dois jesuítas foram até a aldeia de Iperoig para negociar com os Tupinambá. O acordo é lembrado como um dos primeiros tratados de paz das Américas.',
  blocos: [
    ['p', 'Em maio de **1563**, os padres jesuítas **Manuel da Nóbrega** e **José de Anchieta** chegaram a **Iperoig** para conversar com os chefes tupinambás. Anchieta falava tupi muito bem e servia de intérprete.'],
    ['p', 'Nóbrega voltou antes para São Vicente. **Anchieta ficou em Iperoig como refém**, garantindo que os portugueses cumpririam a palavra, até **14 de setembro de 1563**.'],
    ['p', 'O acordo foi uma **trégua**: diminuiu os ataques em São Vicente, mas a guerra continuou no Rio de Janeiro até 1567. Mesmo assim, a **Paz de Iperoig** costuma ser chamada de "o primeiro tratado de paz das Américas".'],
    ['sec', 'O poema escrito na areia'],
    ['p', 'Segundo a tradição, durante os meses como refém, Anchieta compôs um longo **poema em latim à Virgem Maria**, com milhares de versos. Ele teria escrito os versos na **areia da praia** para decorá-los e, depois, passado tudo para o papel.'],
    ['destaque', 'A história do poema na areia é contada há séculos e virou símbolo da cidade — mas é **tradição**: não há como comprovar cada detalhe.'],
    ['cards', [
      { t: 'José de Anchieta', arte: 'anchieta', d: 'Jesuíta nascido nas Ilhas Canárias. Escreveu uma gramática da língua tupi. Foi canonizado (declarado santo) em 2014.', tags: ['jesuíta', 'santo'] },
      { t: 'Manuel da Nóbrega', arte: 'cruz', d: 'Jesuíta português, chefe dos jesuítas no Brasil. Ajudou a fundar São Paulo e liderou a negociação em Iperoig.', tags: ['jesuíta'] }
    ]]
  ],
  linha: [['1563', 'Paz de Iperoig: Anchieta fica como refém até 14 de setembro.']],
  chaves: ['Manuel da Nóbrega', 'José de Anchieta', 'Iperoig', 'refém', 'latim', 'areia da praia', 'trégua', 'São Vicente', 'tupi'],
  perguntas: [
    ['Em que ano aconteceu a Paz de Iperoig?', '1563', ['1554', '1637', '1500']],
    ['Quem ficou em Iperoig como refém durante as negociações?', 'José de Anchieta', ['Manuel da Nóbrega', 'Hans Staden', 'Jordão Homem da Costa']],
    ['Em que língua Anchieta escreveu o poema à Virgem Maria?', 'Latim', ['Tupi', 'Alemão', 'Espanhol']],
    ['Segundo a tradição, onde Anchieta escreveu os versos para decorá-los?', 'Na areia da praia', ['Em folhas de bananeira', 'Nas paredes da igreja', 'Num livro trazido de Portugal']],
    ['Até que dia Anchieta ficou como refém em Iperoig?', '14 de setembro de 1563', ['28 de outubro de 1637', '1º de janeiro de 1563', '20 de junho de 1563']]
  ],
  vf: [['Anchieta foi canonizado em 2014.', true], ['A Paz de Iperoig acabou definitivamente com a guerra contra os Tamoios.', false, 'Foi uma trégua; a guerra continuou no Rio até 1567.'], ['Anchieta falava tupi e servia de intérprete.', true]],
  quem: [['José de Anchieta', ['Nasci nas Ilhas Canárias e fui jesuíta.', 'Fiquei como refém em Iperoig em 1563.', 'Dizem que escrevi um poema na areia da praia.'], 'anchieta'], ['Manuel da Nóbrega', ['Fui chefe dos jesuítas no Brasil.', 'Ajudei a fundar São Paulo.', 'Fui a Iperoig negociar a paz e voltei antes do meu companheiro.'], 'cruz']],
  fontes: ['Wikipédia — "José de Anchieta", "Manuel da Nóbrega", "Cunhambebe" (ponto de partida)', 'Artigo acadêmico sobre a estadia de Anchieta em Iperoig, maio–setembro de 1563 (ULPGC)', 'Vaticano — canonização de José de Anchieta (2014)']
});

paginaConteudo('h_fundacao', {
  cat: 'historia', tit: 'A fundação da vila (1637)', sub: 'Vila Nova da Exaltação à Santa Cruz do Salvador de Ubatuba', arte: 'vila',
  intro: 'Em 28 de outubro de 1637, o povoado foi elevado à categoria de vila. Por isso, o aniversário de Ubatuba é comemorado em 28 de outubro.',
  blocos: [
    ['p', 'O povoado português começou a se formar antes de 1637. O IBGE registra que a localidade foi fundada pelo capitão e ouvidor **Jordão Homem da Costa**, que chegou com a família à região.'],
    ['p', 'Por uma provisão de **28 de outubro de 1637**, o povoado virou vila com um nome bem comprido: **Vila Nova da Exaltação à Santa Cruz do Salvador de Ubatuba**.'],
    ['destaque', 'Ser **vila** era importante: a vila tinha Câmara, pelourinho e o direito de cuidar das próprias regras, como um município de hoje.'],
    ['sec', 'A vida na vila colonial'],
    ['p', 'A vila era pequena e vivia da **pesca**, das roças de **mandioca**, de pequenos engenhos e do comércio pelo mar. Os caminhos por terra eram trilhas difíceis na Serra do Mar, por isso quase tudo andava de canoa e de barco.'],
    ['p', 'A **Igreja Matriz**, dedicada à **Exaltação da Santa Cruz**, fica no Centro e lembra o nome antigo da vila.'],
    ['termos', [['Vila', 'Povoação com Câmara e governo próprio no Brasil colonial.'], ['Ouvidor', 'Funcionário encarregado da justiça.'], ['Provisão', 'Documento oficial que dava uma ordem ou um direito.']]]
  ],
  linha: [['1637', 'Em 28 de outubro, o povoado é elevado a vila: Vila Nova da Exaltação à Santa Cruz do Salvador de Ubatuba.']],
  chaves: ['Jordão Homem da Costa', 'vila', '28 de outubro de 1637', 'Exaltação da Santa Cruz', 'mandioca', 'pesca', 'Câmara', 'Igreja Matriz'],
  perguntas: [
    ['Em que ano Ubatuba foi elevada a vila?', '1637', ['1563', '1554', '1846']],
    ['Em que dia se comemora o aniversário de Ubatuba?', '28 de outubro', ['14 de setembro', '29 de junho', '7 de setembro']],
    ['Quem o IBGE aponta como fundador da localidade?', 'Jordão Homem da Costa', ['José de Anchieta', 'Hans Staden', 'Martim Afonso de Sousa']],
    ['A quem é dedicada a Igreja Matriz de Ubatuba?', 'Exaltação da Santa Cruz', ['São Pedro Pescador', 'São Benedito', 'Nossa Senhora Aparecida']]
  ],
  vf: [['O nome completo da vila de 1637 citava a Santa Cruz.', true], ['Ubatuba virou vila no século XIX.', false, 'Foi em 1637, no século XVII.']],
  quem: [['Jordão Homem da Costa', ['Fui capitão e ouvidor.', 'Cheguei à região com minha família.', 'O IBGE me aponta como fundador de Ubatuba.'], 'vila']],
  fontes: [F_IBGE, F_ALESP, 'Prefeitura Municipal de Ubatuba — aniversário da cidade (28 de outubro)']
});

paginaConteudo('h_cafe', {
  cat: 'historia', tit: 'O porto do café', sub: 'Século XIX: tropas, sobrados e riqueza', arte: 'cafe',
  intro: 'Na primeira metade do século XIX, o café plantado no Vale do Paraíba descia a serra em lombo de mula e embarcava no porto de Ubatuba.',
  blocos: [
    ['p', 'O IBGE registra que, durante a **primeira metade do século XIX**, o **café** foi o grande responsável pelo crescimento de Ubatuba. A produção do **Vale do Paraíba** era escoada pelo **porto** da cidade.'],
    ['p', 'As sacas desciam a Serra do Mar em **tropas de mulas**, por caminhos que ligavam o planalto (como a região de Taubaté e São Luiz do Paraitinga) ao litoral. No porto, o café seguia em navios para o Rio de Janeiro e para fora do país.'],
    ['sec', 'O casario histórico'],
    ['p', 'A riqueza do porto deixou sobrados no Centro. O mais famoso é o **Sobradão do Porto**, concluído por volta de **1846**, segundo a Prefeitura. Hoje ele abriga a **Fundart**, a Fundação de Arte e Cultura de Ubatuba.'],
    ['cards', [
      { t: 'Sobradão do Porto', arte: 'sobrado', d: 'Casarão do século XIX perto do antigo porto. Sede da Fundart.', tags: ['Centro', 'patrimônio'] },
      { t: 'Igreja Matriz', arte: 'igreja', d: 'Igreja da Exaltação da Santa Cruz, no coração do Centro histórico.', tags: ['Centro'] },
      { t: 'Tropas de mulas', arte: 'tropa', d: 'Os tropeiros desciam a serra carregando café e subiam com sal, tecidos e outros produtos.', tags: ['transporte'] }
    ]],
    ['termos', [['Tropeiro', 'Condutor de uma tropa de mulas que transportava mercadorias.'], ['Escoar', 'Levar a produção até o lugar de venda ou embarque.']]]
  ],
  linha: [['1846', 'Por volta deste ano fica pronto o Sobradão do Porto, segundo a Prefeitura.']],
  chaves: ['café', 'Vale do Paraíba', 'porto', 'tropas de mulas', 'Sobradão do Porto', 'Fundart', 'Taubaté'],
  perguntas: [
    ['De que região vinha o café embarcado em Ubatuba no século XIX?', 'Vale do Paraíba', ['Oeste paulista', 'Minas Gerais central', 'Paraná']],
    ['Como o café descia a Serra do Mar até o porto?', 'Em tropas de mulas', ['De trem', 'De caminhão', 'Por um canal']],
    ['Que instituição funciona hoje no Sobradão do Porto?', 'Fundart', ['Câmara Municipal', 'Projeto TAMAR', 'Aquário']]
  ],
  vf: [['O café foi o grande motor de Ubatuba na primeira metade do século XIX.', true], ['O Sobradão do Porto foi construído no século XVI.', false, 'Ficou pronto por volta de 1846, no século XIX.']],
  fontes: [F_IBGE, 'Prefeitura de Ubatuba / Fundart — Sobradão do Porto', 'Revista de História (USP) — artigo sobre a ferrovia entre o Vale do Paraíba e Ubatuba']
});

paginaConteudo('h_isolamento', {
  cat: 'historia', tit: 'Decadência e isolamento', sub: 'Quando o café passou a ir de trem', arte: 'trem',
  intro: 'As ferrovias mudaram o caminho do café. Sem o movimento do porto, Ubatuba ficou isolada por décadas — e a cultura caiçara se fortaleceu.',
  blocos: [
    ['p', 'Em **1867** foi inaugurada a ferrovia **Santos–Jundiaí**, que transformou Santos no grande porto do café paulista. Em **1875**, a **Estrada de Ferro Dom Pedro II**, que vinha do Rio de Janeiro, alcançou o Vale do Paraíba paulista.'],
    ['p', 'Com o trem, os produtos do Vale deixaram de descer a serra até Ubatuba. Um artigo da Revista de História da USP mostra que houve projetos de ferrovia ligando Ubatuba ao planalto, mas eles **não saíram do papel**.'],
    ['p', 'O porto perdeu movimento, muitos comerciantes foram embora e a cidade entrou num longo período de **isolamento**, chegando-se a ela sobretudo pelo mar ou por caminhos precários na serra.'],
    ['sec', 'O lado caiçara do isolamento'],
    ['p', 'Nesse tempo, as famílias **caiçaras** viviam da pesca, da roça e da troca entre vizinhos. Foi assim que se mantiveram tradições como a **canoa de um pau só**, a **casa de farinha**, o **fandango** e o **mutirão**.'],
    ['destaque', 'O isolamento trouxe pobreza para a vila, mas também ajudou a preservar a mata e a cultura tradicional.']
  ],
  linha: [['1867', 'Inaugurada a ferrovia Santos–Jundiaí; Santos vira o grande porto do café.'], ['1875', 'A Estrada de Ferro Dom Pedro II alcança o Vale do Paraíba paulista; o café deixa de descer para Ubatuba.']],
  chaves: ['Santos–Jundiaí', 'Estrada de Ferro Dom Pedro II', 'isolamento', 'caiçaras', 'casa de farinha', 'fandango', 'mutirão', 'Santos'],
  perguntas: [
    ['Qual ferrovia, inaugurada em 1867, transformou Santos no grande porto do café?', 'Santos–Jundiaí', ['Mogiana', 'Sorocabana', 'Noroeste']],
    ['Por que o porto de Ubatuba perdeu movimento no fim do século XIX?', 'O café passou a ir de trem para outros portos', ['Uma tempestade destruiu o porto', 'O café parou de ser plantado', 'Os franceses bloquearam o porto']],
    ['Em que ano a Estrada de Ferro Dom Pedro II alcançou o Vale do Paraíba paulista?', '1875', ['1846', '1952', '1637']]
  ],
  vf: [['Ubatuba chegou a ter uma ferrovia ligando a cidade a Taubaté no século XIX.', false, 'Houve projetos, mas não saíram do papel.'], ['O isolamento ajudou a preservar a cultura caiçara.', true]],
  fontes: ['Revista de História (USP), n. 13 — artigo sobre o projeto de ferrovia Ubatuba–Vale do Paraíba', F_IBGE, 'Wikipédia — "São Paulo Railway", "Estrada de Ferro Central do Brasil" (ponto de partida)']
});

paginaConteudo('h_ilha_anchieta', {
  cat: 'historia', tit: 'O presídio da Ilha Anchieta', sub: 'Da rebelião de 1952 ao parque estadual', arte: 'presidio',
  intro: 'A maior ilha de Ubatuba já foi um presídio. Em 1952, ali aconteceu uma das maiores rebeliões de presos da história do Brasil.',
  blocos: [
    ['p', 'A ilha, antes chamada **Ilha dos Porcos**, recebeu o nome de **Ilha Anchieta** em homenagem ao jesuíta. No século XX, ela abrigou um presídio, que nos anos 1940 e 1950 se chamava **Instituto Correcional da Ilha Anchieta**.'],
    ['p', 'A ilha fica a cerca de **700 metros** do continente. Em 1952, o instituto tinha **453 presos**, segundo pesquisa publicada na Revista de História da USP.'],
    ['sec', 'A rebelião de 20 de junho de 1952'],
    ['p', 'Na manhã de **20 de junho de 1952**, um grupo de **mais de cem presos** se rebelou contra a guarda e tomou o controle do presídio. Houve mortos, prédios foram destruídos, documentos queimados, e muitos presos fugiram em canoas para o continente.'],
    ['p', 'A rebelião foi uma grande crise da segurança pública paulista. Poucos anos depois, em **3 de setembro de 1955**, o presídio foi **desativado**.'],
    ['sec', 'De presídio a parque'],
    ['p', 'Em **29 de março de 1977**, o Decreto estadual nº **9.629** criou o **Parque Estadual da Ilha Anchieta**. Hoje os visitantes chegam de barco, saindo principalmente do **Saco da Ribeira**, e podem ver as ruínas do presídio, trilhas e praias.'],
    ['cards', [
      { t: 'Ruínas do presídio', arte: 'presidio', d: 'As construções que restaram contam a história da prisão e da rebelião.', tags: ['memória'] },
      { t: 'Natureza da ilha', arte: 'ilha', d: 'Trilhas, praias e mar claro, protegidos pelo parque estadual.', tags: ['parque'] }
    ]]
  ],
  linha: [['1952', 'Em 20 de junho, rebelião no Instituto Correcional da Ilha Anchieta: mais de cem presos tomam o presídio.'], ['1955', 'Em 3 de setembro, o presídio da Ilha Anchieta é desativado.'], ['1977', 'Em 29 de março, é criado o Parque Estadual da Ilha Anchieta.']],
  chaves: ['Ilha dos Porcos', 'Ilha Anchieta', 'Instituto Correcional', 'rebelião', 'canoas', 'Saco da Ribeira', 'Parque Estadual da Ilha Anchieta', '700 metros'],
  perguntas: [
    ['Em que data aconteceu a rebelião da Ilha Anchieta?', '20 de junho de 1952', ['14 de setembro de 1563', '3 de setembro de 1955', '28 de outubro de 1637']],
    ['Qual era o nome antigo da Ilha Anchieta?', 'Ilha dos Porcos', ['Ilha das Couves', 'Ilha do Mar Virado', 'Ilha Grande']],
    ['Em que ano foi criado o Parque Estadual da Ilha Anchieta?', '1977', ['1952', '1991', '1563']],
    ['De onde saem os barcos para a Ilha Anchieta, principalmente?', 'Saco da Ribeira', ['Picinguaba', 'Camburi', 'Puruba']]
  ],
  vf: [['O presídio da Ilha Anchieta foi desativado em 1955.', true], ['A Ilha Anchieta fica a cerca de 70 km do continente.', false, 'Fica a cerca de 700 metros.']],
  quem: [['Ilha Anchieta', ['Já me chamei Ilha dos Porcos.', 'Fui presídio e palco de uma rebelião em 1952.', 'Hoje sou parque estadual.'], 'presidio']],
  fontes: ['FERREIRA, Dirceu Franco. "Produção da delinquência e rebelião: a fuga de presos da Ilha Anchieta em 1952". Revista de História (USP) — SciELO', 'SALLA, Fernando. "Rebelião na Ilha Anchieta em 1952..." Dilemas (UFRJ), 2015', 'Decreto estadual nº 9.629, de 29/03/1977 — cria o Parque Estadual da Ilha Anchieta', 'Fundação Florestal de SP — Parque Estadual da Ilha Anchieta']
});

paginaConteudo('h_estradas', {
  cat: 'historia', tit: 'Rio–Santos e turismo', sub: 'Anos 1970: a estrada, as casas de veraneio e os parques', arte: 'rioSantos',
  intro: 'A abertura da Rodovia Rio–Santos (BR-101), no início dos anos 1970, acabou com o isolamento de Ubatuba e mudou a cidade para sempre.',
  blocos: [
    ['p', 'No início da década de **1970**, a conclusão da **BR-101**, a **Rio–Santos**, ligou Ubatuba às grandes cidades. A obra fazia parte dos projetos de estradas do regime militar.'],
    ['p', 'Com a estrada vieram o **turismo**, as **casas de veraneio** e a **especulação imobiliária**. Terrenos à beira-mar ficaram muito valiosos.'],
    ['p', 'Muitas famílias **caiçaras** perderam terras onde viviam havia gerações: algumas venderam barato, outras sofreram com **grilagem** (quando alguém falsifica documentos para tomar uma terra). Estudos da FGV e da Unesp tratam desses conflitos.'],
    ['sec', 'Os parques: proteger a mata'],
    ['p', 'Em **30 de agosto de 1977**, o Decreto nº **10.251** criou o **Parque Estadual da Serra do Mar**. Em **1979**, a área de **Picinguaba** foi incorporada ao parque — hoje é o **Núcleo Picinguaba**, que protege mata, praias, mangue e restinga.'],
    ['destaque', 'A maior parte do território de Ubatuba está dentro do Parque Estadual da Serra do Mar. Isso protege a natureza, mas também trouxe regras duras para quem já morava ali — um debate que continua até hoje.'],
    ['termos', [['Grilagem', 'Tomar terras usando documentos falsos.'], ['Especulação imobiliária', 'Comprar terrenos esperando que fiquem mais caros para lucrar.'], ['Casa de veraneio', 'Casa usada só nas férias.']]]
  ],
  linha: [['Anos 1970', 'Conclusão da Rodovia Rio–Santos (BR-101): turismo e especulação imobiliária chegam a Ubatuba.'], ['1977', 'Em 30 de agosto, é criado o Parque Estadual da Serra do Mar.'], ['1979', 'A região de Picinguaba é incorporada ao Parque Estadual da Serra do Mar.']],
  chaves: ['Rio–Santos', 'BR-101', 'turismo', 'casas de veraneio', 'especulação imobiliária', 'grilagem', 'Parque Estadual da Serra do Mar', 'Picinguaba', 'Núcleo Picinguaba'],
  perguntas: [
    ['Qual rodovia acabou com o isolamento de Ubatuba nos anos 1970?', 'Rio–Santos (BR-101)', ['Via Dutra', 'Anchieta', 'Bandeirantes']],
    ['Em que ano foi criado o Parque Estadual da Serra do Mar?', '1977', ['1952', '1563', '2005']],
    ['Qual região de Ubatuba foi incorporada ao Parque da Serra do Mar em 1979?', 'Picinguaba', ['Centro', 'Itaguá', 'Maranduba']],
    ['O que é grilagem?', 'Tomar terras usando documentos falsos', ['Pescar com rede de cerco', 'Plantar mandioca em mutirão', 'Construir casas de pau a pique']]
  ],
  vf: [['A maior parte do território de Ubatuba fica dentro do Parque Estadual da Serra do Mar.', true], ['A Rio–Santos foi aberta no século XIX.', false, 'Foi concluída no início dos anos 1970.']],
  fontes: ['Decreto estadual nº 10.251, de 30/08/1977 — cria o Parque Estadual da Serra do Mar (al.sp.gov.br)', 'Decreto estadual nº 13.313, de 06/03/1979 — incorpora área de Picinguaba', 'FONTANELLI, Marina de Mello. Dissertação (FGV, 2019) sobre a Rio–Santos e as comunidades caiçaras de Ubatuba', 'Agência FAPESP — "Parque Estadual da Serra do Mar protegeu ambiente, mas causou polêmica entre moradores"']
});

paginaConteudo('h_hoje', {
  cat: 'historia', tit: 'Ubatuba hoje', sub: 'Tartarugas, aquário, surfe e preservação', arte: 'tamar',
  intro: 'Depois da estrada, Ubatuba virou uma das cidades mais procuradas do litoral paulista — e também um centro de pesquisa e proteção do mar.',
  blocos: [
    ['sec', 'Projeto TAMAR'],
    ['p', 'O **Projeto TAMAR** trabalha em Ubatuba desde **1991**. Foi a **primeira base do TAMAR instalada numa área de alimentação** de tartarugas marinhas no litoral brasileiro: aqui as tartarugas não desovam, mas vêm comer e crescer.'],
    ['p', 'A base tem um centro de visitantes no bairro do **Itaguá**, onde dá para conhecer as tartarugas e aprender sobre a pesca responsável.'],
    ['sec', 'Ciência e turismo'],
    ['cards', [
      { t: 'Aquário de Ubatuba', arte: 'aquario', d: 'Mostra a vida marinha do litoral e participa de ações de educação ambiental da cidade.', tags: ['educação'] },
      { t: 'Surfe', arte: 'surfe', d: 'Praias como **Itamambuca** recebem campeonatos. Ubatuba é conhecida como a "Capital do Surfe" paulista.', tags: ['esporte'] },
      { t: '102 praias', arte: 'praia', d: 'A cidade divulga 102 praias espalhadas por cerca de 100 km de costa.', tags: ['geografia'], link: 'g_praias' }
    ]],
    ['destaque', 'O desafio de hoje é receber muitos visitantes sem destruir a mata, o mar e o modo de vida das comunidades tradicionais.']
  ],
  linha: [['1991', 'O Projeto TAMAR começa o trabalho regular em Ubatuba, primeira base em área de alimentação de tartarugas.']],
  chaves: ['Projeto TAMAR', '1991', 'área de alimentação', 'Itaguá', 'Itamambuca', 'Capital do Surfe', 'Aquário de Ubatuba'],
  perguntas: [
    ['Desde que ano o Projeto TAMAR trabalha em Ubatuba?', '1991', ['1977', '1952', '2005']],
    ['O que torna a base do TAMAR em Ubatuba especial?', 'Foi a primeira em uma área de alimentação de tartarugas', ['É onde mais tartarugas desovam no Brasil', 'Fica numa ilha deserta', 'É a única base com baleias']],
    ['Qual praia de Ubatuba é famosa pelos campeonatos de surfe?', 'Itamambuca', ['Praia do Cruzeiro', 'Saco da Ribeira', 'Praia da Fazenda']]
  ],
  vf: [['As tartarugas vêm a Ubatuba principalmente para comer e crescer.', true], ['O TAMAR chegou a Ubatuba em 1952.', false, 'Foi em 1991.']],
  fontes: ['Projeto TAMAR — "A base do Projeto Tamar em Ubatuba" (tamar.org.br, 2000)', 'Assembleia Legislativa de SP — "Projeto Tamar de Ubatuba é referência nacional"', 'Prefeitura de Ubatuba — Festival Mata Atlântica e Semana do Mar 2023']
});
