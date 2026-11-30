'use strict';
/* ===== Conteúdo: CULTURA e POLÍTICA ===== */
var F_DIEGUES = ['DIEGUES, A. C. (org.). Enciclopédia Caiçara — NUPAUB/USP', 'https://nupaub.fflch.usp.br/'];
var F_CAL2026 = ['Prefeitura de Ubatuba — calendário de eventos 2026', 'https://www.ubatuba.sp.gov.br/destaques/calendarioeventos2026/'];

paginaConteudo('c_caicara', {
  cat: 'cultura', tit: 'Quem são os caiçaras', sub: 'O povo do mar e da mata', arte: 'caicara',
  intro: 'Caiçara é o morador tradicional do litoral do Paraná, de São Paulo e do sul do Rio de Janeiro. A cultura caiçara mistura heranças indígenas, portuguesas e africanas.',
  simples: ['**Caiçara** é o morador tradicional do litoral.', 'A cultura caiçara mistura heranças **indígenas, portuguesas e africanas**.', 'Os caiçaras vivem da **pesca** e da **roça**.', 'Muito trabalho era feito em **mutirão**.'],
  blocos: [
    ['p', 'Os **caiçaras** aprenderam com os indígenas a fazer **canoas**, a plantar **mandioca** e a conhecer a mata. Dos portugueses vieram a religião católica, a viola e muitas festas. Os africanos trouxeram ritmos, saberes e resistência.'],
    ['p', 'A vida caiçara tradicional combinava a **pesca** com a **roça**. Muita coisa era feita em **mutirão**: vizinhos se juntavam para plantar, puxar a rede ou construir uma casa, e no fim havia festa.'],
    ['p', 'Estudos mostram que a fala caiçara conserva traços do **português antigo** e tem um vocabulário próprio, sobretudo sobre a pesca.'],
    ['sec', 'Saberes caiçaras'],
    ['cards', [
      { t: 'Canoa de um pau só', arte: 'uba', d: 'Canoa cavada num único tronco. Na Praia da Enseada, um dossiê do IPHAN registrou que quase toda a pesca ainda era feita em canoas a remo.', tags: ['pesca'], link: 'c_pesca' },
      { t: 'Casa de farinha', arte: 'farinha', d: 'Onde a mandioca é ralada, prensada no tipiti e torrada até virar farinha.', tags: ['roça'] },
      { t: 'Fala caiçara', arte: 'caicara', d: 'Palavras como jundu, voga, lanço e sertão.', tags: ['língua'], link: 'c_fala' },
      { t: 'Fandango e ciranda', arte: 'fandango', d: 'Bailes com viola, rabeca e batida de tamancos.', tags: ['música'], link: 'c_festas' }
    ]],
    ['destaque', 'Hoje muitos caiçaras vivem do turismo, mas lutam para manter seus territórios, a pesca artesanal e as tradições.'],
    ['termos', [['Caiçara', 'Morador tradicional do litoral do PR, SP e sul do RJ.'], ['Mutirão', 'Trabalho coletivo entre vizinhos, sem pagamento, com festa no final.']]]
  ],
  chaves: { povo: ['caiçaras', 'indígenas', 'portugueses', 'africanos'], coisa: ['canoas', 'mandioca', 'mutirão', 'casa de farinha', 'viola', 'tipiti'], atividade: ['pesca', 'roça'] },
  perguntas: [
    ['O que é um mutirão?', 'Trabalho coletivo entre vizinhos, com festa no final', ['Um tipo de canoa', 'Uma rede de pesca', 'Um prato com banana']],
    ['De quem os caiçaras herdaram o saber de fazer canoas e plantar mandioca?', 'Dos indígenas', ['Dos franceses', 'Dos japoneses', 'Dos holandeses']],
    ['Onde a mandioca vira farinha?', 'Na casa de farinha', ['No cerco flutuante', 'Na Câmara', 'No sobradão']],
    ['Em quais estados vivem os caiçaras?', 'Paraná, São Paulo e sul do Rio de Janeiro', ['Bahia e Pernambuco', 'Amazonas e Pará', 'Minas Gerais e Goiás']],
    ['Quais duas atividades formavam a base da vida caiçara?', 'Pesca e roça', ['Mineração e comércio', 'Indústria e turismo', 'Café e gado']],
    ['Que instrumento musical veio dos portugueses para a cultura caiçara?', 'Viola', ['Berimbau', 'Atabaque', 'Maracá']],
    ['O que a fala caiçara conserva, segundo estudos?', 'Traços do português antigo', ['Palavras em japonês', 'Gírias da internet', 'Sotaque francês']]
  ],
  vf: [['A cultura caiçara mistura heranças indígenas, portuguesas e africanas.', true], ['Caiçara é o nome de um peixe.', false, 'Caiçara é o morador tradicional do litoral.']],
  quem: [['Caiçara', ['Moro no litoral há gerações.', 'Vivo da pesca e da roça.', 'Danço fandango e faço farinha de mandioca.'], 'caicara']],
  fontes: [F_DIEGUES, ['Dossiê IPHAN — canoa caiçara de um só tronco (NUPAUB/USP)', 'https://nupaub.fflch.usp.br/sites/nupaub.fflch.usp.br/files/DOSSI%C3%8A%20IPHAN%20V14.pdf'], ['PUC-SP — "O caiçara de Ubatuba"', 'https://sapientia.pucsp.br/bitstream/handle/17149/1/O%20caicara%20de%20Ubatuba.pdf']]
});

paginaConteudo('c_fala', {
  cat: 'cultura', tit: 'Fala caiçara', sub: 'Palavras do mar, da roça e da mata', arte: 'caicara',
  intro: 'Os caiçaras têm palavras próprias para o mar, a pesca e a roça. Muitas vêm do tupi; outras, do português antigo.',
  simples: ['**Jundu** é a vegetação baixa atrás da praia.', '**Voga** é remar a canoa.', '**Sertão** é a parte de dentro, longe do mar.', '**Tipiti** é a prensa de palha da mandioca.'],
  blocos: [
    ['p', 'O vocabulário caiçara varia de praia para praia. Estas palavras aparecem em estudos sobre o litoral paulista e em nomes de lugares de Ubatuba.'],
    ['termos', [
      ['Jundu', 'Vegetação baixa de restinga, logo atrás da areia da praia.'],
      ['Voga', 'O ato de remar a canoa. "Canoa de voga" é a canoa movida a remo.'],
      ['Lanço', 'Cada vez que a rede é lançada ao mar. Há até uma praia chamada Lanço da Cavala.'],
      ['Sertão', 'A parte de dentro, longe da praia, onde ficavam as roças. Ex.: Sertão do Ubatumirim, Sertão de Itamambuca.'],
      ['Costeira', 'Nome caiçara para o costão de pedras entre as praias.'],
      ['Rancho', 'Abrigo coberto onde se guardam as canoas na praia.'],
      ['Tipiti', 'Prensa de palha trançada usada para espremer a massa da mandioca. Palavra de origem tupi.'],
      ['Tarrafa', 'Rede redonda jogada com as mãos.'],
      ['Pirão', 'Papa feita com caldo de peixe e farinha de mandioca.'],
      ['Puxirão', 'Outro nome para o mutirão, o trabalho coletivo entre vizinhos.']
    ]],
    ['destaque', 'Muitos nomes de lugares de Ubatuba vêm do tupi, como **Ubatuba**, **Iperoig**, **Itamambuca**, **Picinguaba**, **Puruba** e **Itaguá**.']
  ],
  chaves: { palavra: ['Jundu', 'Voga', 'Lanço', 'Sertão', 'Costeira', 'Rancho', 'Tipiti', 'Tarrafa', 'Pirão', 'Puxirão'], lugar: ['Itamambuca', 'Picinguaba', 'Puruba', 'Itaguá'] },
  perguntas: [
    ['O que é "jundu" na fala caiçara?', 'A vegetação baixa atrás da praia', ['Uma dança', 'Um peixe', 'Um tipo de barco']],
    ['O que é "voga"?', 'O ato de remar a canoa', ['Uma festa', 'Uma rede', 'Uma ilha']],
    ['O que é o "sertão" para os caiçaras?', 'A parte de dentro, longe da praia, onde ficavam as roças', ['O deserto do Nordeste', 'O alto-mar', 'O centro da cidade']],
    ['Para que serve o tipiti?', 'Para espremer a massa da mandioca', ['Para pescar camarão', 'Para tocar fandango', 'Para remar']],
    ['Como os caiçaras chamam o costão de pedras?', 'Costeira', ['Jundu', 'Rancho', 'Lanço']],
    ['O que é um rancho na praia?', 'Abrigo onde se guardam as canoas', ['Uma fazenda de gado', 'Um restaurante', 'Uma igreja']],
    ['O que é "lanço"?', 'Cada vez que a rede é lançada ao mar', ['Um prato típico', 'Uma lenda', 'Um tipo de chuva']],
    ['De que língua vem a palavra "tipiti"?', 'Tupi', ['Latim', 'Japonês', 'Inglês']]
  ],
  vf: [['"Canoa de voga" é uma canoa movida a remo.', true], ['Puxirão é um peixe do mangue.', false, 'É outro nome para o mutirão.']],
  fontes: [['PUC-SP — estudos sobre o vocabulário caiçara', 'https://revistas.pucsp.br/index.php/intercambio/article/download/33524/23111/91003'], F_DIEGUES, ['USP — dissertação sobre canoas de voga no Perequê-Açu (2020)', 'https://www.teses.usp.br/teses/disponiveis/100/100140/tde-21012021-173757/']]
});

paginaConteudo('c_pesca', {
  cat: 'cultura', tit: 'Pesca e canoas', sub: 'Canoa caiçara, cerco flutuante e tainha', arte: 'cerco',
  intro: 'A pesca é o coração da vida caiçara. Em Ubatuba, técnicas indígenas, portuguesas e japonesas se misturaram.',
  simples: ['A **canoa caiçara** é feita de um tronco só.', 'O **cerco flutuante** chegou a Ubatuba no século XX.', 'No inverno, todos esperam a **tainha**.', 'O **defeso** protege os peixes na época de reprodução.'],
  blocos: [
    ['p', 'A **canoa caiçara** é feita de um único tronco. Árvores de tronco largo e leve, como o **guapuruvu**, eram usadas para isso. Hoje o corte de árvores nativas é controlado por lei e as grandes árvores ficaram raras.'],
    ['p', 'O **cerco flutuante** é uma armadilha feita de redes presas ao fundo e boias na superfície. Segundo o Projeto TAMAR, a técnica chegou ao Brasil em **1920**, trazida por **imigrantes japoneses** para **Ilhabela**; em **Ubatuba**, o primeiro registro é de **1942** [[ok]].'],
    ['p', 'No outono e no inverno, os pescadores ficam de olho nos cardumes de **tainha**. Na pesca de **arrasto de praia**, muita gente ajuda a puxar a rede para a areia.'],
    ['sec', 'Ferramentas da pesca'],
    ['termos', [['Tarrafa', 'Rede redonda jogada com as mãos.'], ['Rede de espera', 'Rede deixada parada no mar por horas.'], ['Cerco flutuante', 'Armadilha fixa de redes e boias.'], ['Arrasto de praia', 'Rede levada de canoa e puxada da areia.'], ['Defeso', 'Época em que a pesca de uma espécie é proibida.']]],
    ['destaque', 'A pesca artesanal convive com a pesca industrial e com regras ambientais. Respeitar o defeso garante peixe e camarão para o futuro.']
  ],
  chaves: { coisa: ['canoa caiçara', 'cerco flutuante', 'arrasto de praia', 'Tarrafa', 'defeso'], planta: ['guapuruvu'], povo: ['imigrantes japoneses'], lugar: ['Ilhabela'], bicho: ['tainha'] },
  perguntas: [
    ['Para qual cidade os japoneses trouxeram o cerco flutuante em 1920?', 'Ilhabela', ['Ubatuba', 'Santos', 'Paraty']],
    ['Como se chama a rede redonda jogada com as mãos?', 'Tarrafa', ['Cerco', 'Espinhel', 'Puçá']],
    ['Que tipo de pesca reúne muita gente puxando a rede para a areia?', 'Arrasto de praia', ['Pesca de linha', 'Mergulho', 'Pesca de espinhel']],
    ['Em que ano há o primeiro registro de cerco flutuante em Ubatuba?', '1942', ['1920', '1637', '1991']],
    ['De quantos troncos é feita a canoa caiçara tradicional?', 'Um só', ['Dois', 'Dez', 'Nenhum: é de plástico']],
    ['Qual peixe os pescadores esperam no outono e inverno?', 'Tainha', ['Pirarucu', 'Tucunaré', 'Salmão']],
    ['O que é uma rede de espera?', 'Rede deixada parada no mar por horas', ['Rede jogada com as mãos', 'Rede de vôlei', 'Rede de dormir']]
  ],
  vf: [['A canoa caiçara é feita de um único tronco.', true], ['O cerco flutuante é uma rede jogada com as mãos.', false, 'Essa é a tarrafa; o cerco é uma armadilha fixa.'], ['O cerco flutuante chegou primeiro a Ubatuba, em 1920.', false, 'Chegou a Ilhabela em 1920; em Ubatuba o primeiro registro é de 1942.']],
  fontes: [['Projeto TAMAR — cercos flutuantes em Ubatuba (2011)', 'https://www.tamar.org.br/publicacoes_html/pdf/2011/2011_Caracterizacao_dos_cercos_flutuantes_em_Ubatuba.pdf'], ['Dossiê IPHAN — canoa caiçara (NUPAUB/USP)', 'https://nupaub.fflch.usp.br/sites/nupaub.fflch.usp.br/files/DOSSI%C3%8A%20IPHAN%20V14.pdf'], F_DIEGUES]
});

paginaConteudo('c_festas', {
  cat: 'cultura', tit: 'Festas e calendário', sub: 'São Pedro, Divino, Camarão e mais', arte: 'saoPedro',
  intro: 'Em Ubatuba, as festas misturam fé, música e comida do mar. O inverno é a época das grandes festas tradicionais.',
  simples: ['A **Festa de São Pedro Pescador** é no fim de junho, com procissão de barcos e **tainha assada**.', 'A **Festa do Divino** é em julho, com **congada**.', 'O **Festival do Camarão** acontece na Almada.', 'O aniversário da cidade é em **28 de outubro**.'],
  blocos: [
    ['sec', 'Calendário (datas de 2026)'],
    ['tabela', { cab: ['Quando', 'Festa', 'Destaque'], lin: [
      ['25 a 29 de junho', '103ª Festa de São Pedro Pescador', 'Procissão marítima e tainha assada; muitos turistas a chamam de "Festa da Tainha". Organização da Fundart.'],
      ['3 a 5 de julho', 'Festa da Mandioca', 'No Sertão do Ubatumirim, celebra a roça caiçara.'],
      ['9 a 19 de julho', '160ª Festa do Divino Espírito Santo', 'Uma das festas religiosas mais antigas da região, com congada e Folia do Divino.'],
      ['24 a 26 de julho', 'Festival do Camarão da Almada', 'Comida caiçara na praia da Almada.'],
      ['14 de setembro', 'Dia da Santa Cruz', 'Padroeira de Ubatuba.'],
      ['28 de outubro', 'Aniversário de Ubatuba', 'A vila foi criada em 1637.']
    ] }],
    ['p', 'As datas mudam um pouco a cada ano: confira o calendário da Prefeitura. A numeração do Festival do Camarão aparece diferente em fontes de anos distintos [[div]].'],
    ['sec', 'Música e dança'],
    ['cards', [
      { t: 'Fandango caiçara', arte: 'fandango', d: 'Baile com viola, rabeca e pandeiro. Nas danças "batidas", os homens marcam o ritmo com tamancos. O IPHAN registrou o Fandango Caiçara como Patrimônio Cultural do Brasil em 2012.', tags: ['música', 'patrimônio'] },
      { t: 'Ciranda', arte: 'ciranda', d: 'Dança de roda dos bailes caiçaras, com versos cantados.', tags: ['dança'] },
      { t: 'Congada', arte: 'congada', d: 'Tradição afro-brasileira de cortejo, música e dança. Em Ubatuba, sai na Festa do Divino.', tags: ['afro-brasileira'] },
      { t: 'Folia do Divino', arte: 'pessoas', d: 'Grupo que canta e leva a bandeira do Divino de casa em casa.', tags: ['religiosa'] }
    ]],
    ['destaque', 'O app não reproduz letras de música. Para conhecer as canções, procure grupos de fandango e ciranda da região e o acervo da Fundart.']
  ],
  linha: [['2012', 'O IPHAN registra o Fandango Caiçara como Patrimônio Cultural do Brasil.']],
  chaves: { festa: ['Festa de São Pedro Pescador', 'Festa do Divino Espírito Santo', 'Festival do Camarão', 'Festa da Mandioca', 'Dia da Santa Cruz'], coisa: ['Fandango caiçara', 'Ciranda', 'Congada', 'Folia do Divino', 'tainha assada', 'rabeca', 'tamancos'], instituicao: ['IPHAN', 'Fundart'], lugar: ['Almada', 'Sertão do Ubatumirim'] },
  perguntas: [
    ['Qual festa tem procissão marítima e tainha assada?', 'Festa de São Pedro Pescador', ['Festa do Divino', 'Festival do Camarão', 'Festa da Mandioca']],
    ['Em que festa de Ubatuba sai a congada?', 'Festa do Divino Espírito Santo', ['Festa de São Pedro Pescador', 'Festival do Camarão', 'Carnaval']],
    ['Em qual praia acontece o Festival do Camarão?', 'Almada', ['Itaguá', 'Maranduba', 'Lázaro']],
    ['Onde acontece a Festa da Mandioca?', 'No Sertão do Ubatumirim', ['Na Ilha Anchieta', 'No Itaguá', 'Em Taubaté']],
    ['Quem é a padroeira de Ubatuba, celebrada em 14 de setembro?', 'Santa Cruz', ['Nossa Senhora Aparecida', 'Santa Rita', 'Santa Bárbara']],
    ['Em que ano o IPHAN registrou o Fandango Caiçara como Patrimônio Cultural do Brasil?', '2012', ['1637', '1952', '1991']],
    ['Que instrumento de corda, parecido com um violino, toca no fandango?', 'Rabeca', ['Berimbau', 'Sanfona', 'Cavaquinho']],
    ['Nas danças "batidas" do fandango, o ritmo é marcado com:', 'Tamancos', ['Palmas apenas', 'Tambores de lata', 'Remos']],
    ['Qual festa chegou à 160ª edição em 2026?', 'Festa do Divino Espírito Santo', ['Festa de São Pedro Pescador', 'Festival do Camarão', 'Festa da Mandioca']]
  ],
  vf: [['A Festa de São Pedro Pescador tem procissão de barcos.', true], ['A congada é uma tradição japonesa.', false, 'É uma tradição afro-brasileira.'], ['Muitos turistas chamam a Festa de São Pedro de "Festa da Tainha".', true]],
  fontes: [['Prefeitura — Festa de São Pedro Pescador', 'https://www.ubatuba.sp.gov.br/destaques/festa-de-spedro25/'], ['Prefeitura — programação de inverno 2026', 'https://www.ubatuba.sp.gov.br/destaques/programacaoinverno26ubatuba/'], F_CAL2026, ['Fundart — 102ª Festa de São Pedro', 'https://fundart.com.br/programacao-102a-festa-de-sao-pedro/'], ['IPHAN — Fandango Caiçara', 'https://www.gov.br/iphan/pt-br']]
});

paginaConteudo('c_culinaria', {
  cat: 'cultura', tit: 'Comida caiçara', sub: 'Azul-marinho, farinha, peixe e receitas', arte: 'azulMarinho',
  intro: 'A cozinha caiçara usa o que vem do mar e da roça: peixe, banana, mandioca e frutas da mata.',
  simples: ['O prato mais famoso é o **azul-marinho**: peixe com banana verde.', 'A **farinha de mandioca** acompanha quase tudo.', 'O **pirão** é feito com caldo de peixe e farinha.', 'A polpa da **juçara** é parecida com o açaí.'],
  blocos: [
    ['cards', [
      { t: 'Azul-marinho', arte: 'azulMarinho', d: 'Peixe cozido com **banana verde**. A banana verde cozida na panela de ferro fica azulada — daí o nome [[trad]].', tags: ['prato típico'] },
      { t: 'Farinha de mandioca', arte: 'farinha', d: 'Feita na casa de farinha. Acompanha quase tudo: peixe, feijão, café.', tags: ['roça'] },
      { t: 'Peixe seco e salgado', arte: 'peixe', d: 'Antes da geladeira, salgar e secar o peixe era o jeito de guardar comida.', tags: ['conserva'] },
      { t: 'Tainha assada', arte: 'peixe', d: 'A estrela da Festa de São Pedro, no inverno.', tags: ['festa'], link: 'c_festas' },
      { t: 'Polpa de juçara', arte: 'jucara', d: 'Os frutos da palmeira juçara dão uma polpa roxa parecida com o açaí, sem precisar cortar a palmeira.', tags: ['mata'] }
    ]],
    ['sec', 'Como se faz o azul-marinho (em linhas gerais)'],
    ['lista', ['Corte o peixe em postas e tempere com sal, alho e limão.', 'Numa panela (de preferência de ferro), refogue cebola, tomate e cheiro-verde.', 'Junte bananas-nanicas **verdes**, descascadas, e água; cozinhe até amaciar.', 'Acrescente o peixe e cozinhe mais alguns minutos.', 'Com o caldo e a farinha de mandioca, faça o **pirão**.', 'Sirva o peixe com a banana e o pirão.']],
    ['p', 'Cada família tem seu jeito: as quantidades e os temperos variam de casa em casa. Peça ajuda a um adulto para mexer no fogão.'],
    ['sec', 'Pirão de peixe'],
    ['lista', ['Separe uma parte do caldo quente do cozimento do peixe.', 'Vá jogando farinha de mandioca aos poucos, mexendo sem parar.', 'Pare quando virar uma papa lisa e mole.']],
    ['destaque', 'Usar o fruto da juçara, em vez do palmito, ajuda a manter a palmeira viva e gera renda para as comunidades.']
  ],
  chaves: { prato: ['Azul-marinho', 'pirão', 'tainha assada', 'farinha de mandioca'], coisa: ['banana verde', 'panela de ferro', 'juçara', 'açaí'] },
  perguntas: [
    ['Qual é o prato caiçara de peixe com banana verde?', 'Azul-marinho', ['Moqueca baiana', 'Barreado', 'Tacacá']],
    ['Segundo a tradição, por que o prato se chama azul-marinho?', 'A banana verde fica azulada na panela de ferro', ['Porque é servido num prato azul', 'Porque leva tinta de polvo', 'Porque é comido no mar']],
    ['O fruto de qual palmeira dá uma polpa parecida com o açaí?', 'Juçara', ['Coqueiro', 'Jerivá', 'Dendezeiro']],
    ['Com o que se faz o pirão?', 'Caldo de peixe e farinha de mandioca', ['Leite e açúcar', 'Arroz e feijão', 'Banana e mel']],
    ['Que banana se usa no azul-marinho?', 'Banana verde', ['Banana bem madura', 'Banana passa', 'Não leva banana']],
    ['Como os caiçaras guardavam peixe antes da geladeira?', 'Salgando e secando', ['Congelando no gelo', 'Enterrando na areia', 'Guardando vivo no balde']],
    ['Qual peixe assado é a estrela da Festa de São Pedro?', 'Tainha', ['Salmão', 'Bacalhau', 'Tilápia']]
  ],
  vf: [['O azul-marinho leva banana verde.', true], ['Para fazer polpa de juçara é preciso cortar a palmeira.', false, 'A polpa vem dos frutos; a palmeira continua viva.']],
  quem: [['Azul-marinho', ['Sou um prato caiçara.', 'Levo peixe e banana verde.', 'Dizem que fico azulado na panela de ferro.'], 'azulMarinho']],
  fontes: [['Fundart / Prefeitura de Ubatuba — culinária caiçara e Festa de São Pedro', 'https://fundart.com.br/programacao-102a-festa-de-sao-pedro/'], F_DIEGUES]
});

paginaConteudo('c_lendas', {
  cat: 'cultura', tit: 'Lendas e causos', sub: 'Histórias contadas na beira do mar', arte: 'noite',
  intro: 'Nas noites de pesca e nas rodas de conversa, os caiçaras contam causos. Algumas histórias viraram símbolos de Ubatuba.',
  simples: ['A **Gruta que Chora**, na Sununga, pinga água do teto o tempo todo.', 'Dizem que **Anchieta** escreveu um poema na areia.', 'O **Ratambufe** é um boi enfeitado com conchas.', 'Lendas são histórias da tradição, não fatos comprovados.'],
  blocos: [
    ['cards', [
      { t: 'A Gruta que Chora', arte: 'praia', d: 'Na **Praia da Sununga**, a água pinga sem parar do teto de uma gruta de pedra. Lendas caiçaras dizem que a gruta "chora" [[trad]]. A história inspirou o livro infantil "O Caiçarinha e o Mistério da Gruta que Chora".', tags: ['Sununga'] },
      { t: 'O poema na areia', arte: 'anchieta', d: 'Anchieta teria escrito na areia da praia milhares de versos à Virgem Maria em 1563 [[trad]].', tags: ['Iperoig'], link: 'h_iperoig' },
      { t: 'Ratambufe, o Boi de Conchas', arte: 'mar', d: 'Boi enfeitado com conchas criado em **2003** pelo Movimento Cultural Pirão Geral, inspirado nas brincadeiras de boi do litoral.', tags: ['manifestação cultural'] },
      { t: 'Os seres da mata', arte: 'mata', d: 'Como em muitas partes do Brasil, contam-se histórias de seres como o curupira e o boitatá, guardiões da floresta [[trad]].', tags: ['folclore'] }
    ]],
    ['destaque', 'Lenda é história de tradição oral: passa de boca em boca e muda com o tempo. Ela não é mentira nem fato — é cultura.'],
    ['termos', [['Causo', 'História contada de forma divertida, muitas vezes com exageros.'], ['Tradição oral', 'Conhecimento passado de geração em geração pela fala.']]]
  ],
  chaves: { lenda: ['Gruta que Chora', 'Ratambufe', 'curupira', 'boitatá'], lugar: ['Praia da Sununga', 'Iperoig'], coisa: ['Movimento Cultural Pirão Geral', 'tradição oral'] },
  perguntas: [
    ['Em qual praia fica a Gruta que Chora?', 'Sununga', ['Itamambuca', 'Picinguaba', 'Lagoinha']],
    ['Por que se diz que a gruta "chora"?', 'Porque a água pinga sem parar do teto', ['Porque faz barulho de choro com o vento', 'Porque tem uma estátua chorando', 'Porque é cheia de sal']],
    ['O que é o Ratambufe?', 'Um boi enfeitado com conchas', ['Um peixe gigante', 'Um navio pirata', 'Uma ilha']],
    ['Em que ano o Ratambufe foi criado?', '2003', ['1563', '1846', '1952']],
    ['Quem criou o Ratambufe?', 'O Movimento Cultural Pirão Geral', ['Os jesuítas', 'O Projeto TAMAR', 'A Câmara Municipal']],
    ['O que é tradição oral?', 'Conhecimento passado pela fala, de geração em geração', ['Um livro oficial', 'Uma lei', 'Um programa de TV']]
  ],
  vf: [['A Gruta que Chora fica na Praia da Sununga.', true], ['Lendas são fatos comprovados por documentos.', false, 'São histórias de tradição oral.']],
  fontes: [['Gazeta SP — "O Caiçarinha e o Mistério da Gruta que Chora"', 'https://www.gazetasp.com.br/turismo/o-caicarinha-e-o-misterio-da-gruta-que-chora-lenda-da-famosa-praia-de-ubatuba-vira-livro-e-rota-de-turismo-cultural-no-litoral/'], ['Brasil de Fato — Ratambufe, o boi de conchas de Ubatuba', 'https://www.brasildefato.com.br/2020/10/16/conheca-a-lenda-de-ratambufe-o-boi-de-conchas-de-ubatuba-sp'], ['NUPAUB/USP — representações caiçaras dos espaços naturais', 'https://nupaub.fflch.usp.br/sites/nupaub.fflch.usp.br/files/Silvia%20Regina%20Paes.pdf']]
});

paginaConteudo('c_artesanato', {
  cat: 'cultura', tit: 'Artesanato', sub: 'Feito à mão por caiçaras e Guarani', arte: 'uba',
  intro: 'O artesanato do litoral nasce dos materiais da mata e do mar e dos objetos do dia a dia da pesca e da roça.',
  simples: ['Caiçaras fazem **canoas em miniatura**, remos e cestos.', 'Também tecem **redes de pesca** à mão.', 'Os Guarani fazem **bichinhos de madeira** e colares de sementes.', 'Comprar direto do artesão ajuda as comunidades.'],
  blocos: [
    ['cards', [
      { t: 'Canoas e remos', arte: 'uba', d: 'Miniaturas de canoas de um pau só e remos esculpidos, lembrança do saber dos construtores de canoa.', tags: ['caiçara'] },
      { t: 'Cestaria', arte: 'farinha', d: 'Balaios e peneiras de taquara e cipó, usados na roça e na casa de farinha.', tags: ['caiçara', 'Guarani'] },
      { t: 'Redes de pesca', arte: 'cerco', d: 'Tecidas e consertadas à mão pelos pescadores.', tags: ['caiçara'] },
      { t: 'Bichinhos de madeira', arte: 'aldeia', d: 'Animais esculpidos em madeira leve pelos Guarani Mbya: onças, tatus, tucanos.', tags: ['Guarani'], link: 'c_guarani' },
      { t: 'Colares de sementes', arte: 'mata', d: 'Feitos com sementes da mata; parte importante da renda das aldeias.', tags: ['Guarani'] }
    ]],
    ['destaque', 'Ao comprar artesanato, prefira peças vendidas pelos próprios artesãos e evite objetos feitos com animais silvestres, penas ou conchas retiradas da natureza.']
  ],
  chaves: { artesanato: ['canoas em miniatura', 'cestaria', 'redes de pesca', 'bichinhos de madeira', 'colares de sementes'], material: ['taquara', 'cipó', 'sementes'], povo: ['caiçaras', 'Guarani Mbya'] },
  perguntas: [
    ['Que artesanato os Guarani Mbya esculpem em madeira?', 'Bichinhos como onças, tatus e tucanos', ['Canoas de fibra de vidro', 'Imagens de santos de gesso', 'Pranchas de surfe']],
    ['De que materiais se fazem balaios e peneiras?', 'Taquara e cipó', ['Plástico e metal', 'Vidro', 'Concha']],
    ['Qual cuidado ter ao comprar artesanato?', 'Evitar peças feitas com animais silvestres ou penas', ['Comprar só peças importadas', 'Pedir desconto ao artesão', 'Não há cuidado']],
    ['O que os pescadores tecem e consertam à mão?', 'Redes de pesca', ['Velas de navio', 'Roupas de mergulho', 'Bóias de plástico']],
    ['Com que se fazem os colares guarani?', 'Sementes da mata', ['Dentes de tubarão', 'Corais vivos', 'Pedras preciosas']]
  ],
  vf: [['Comprar direto do artesão ajuda as comunidades.', true], ['É recomendado comprar peças feitas com penas de aves silvestres.', false, 'Isso prejudica a fauna e pode ser crime.']],
  fontes: [F_DIEGUES, ['Instituto Socioambiental — Guarani Mbya', 'https://pib.socioambiental.org/pt/Povo:Guarani_Mbya']]
});

paginaConteudo('c_patrimonio', {
  cat: 'cultura', tit: 'Patrimônio e lugares de memória', sub: 'Bens tombados, museus e espaços culturais', arte: 'sobrado',
  intro: 'Ubatuba é a cidade com mais bens tombados no Litoral Norte, segundo a Fundart. Conheça os principais e onde visitar a história.',
  simples: ['**Tombar** é proteger oficialmente um bem histórico.', 'O **Sobradão do Porto** foi o primeiro protegido.', 'As **Ruínas da Lagoinha** e o **Paço da Nóbrega** foram tombados em 1985.', 'A **Igreja Matriz** e o **Cruzeiro** foram tombados em 2018.'],
  blocos: [
    ['tabela', { cab: ['Bem', 'Proteção', 'O que é'], lin: [
      ['Sobrado do Porto (Sobradão)', 'IPHAN e Condephaat (1975)', 'Casarão de 1846; sede da Fundart.'],
      ['Unidades Habitacionais de Picinguaba', 'Condephaat, 1983', 'Casas da vila caiçara de Picinguaba.'],
      ['Serra do Mar e Paranapiacaba', 'Condephaat, 1985', 'Área natural tombada em vários municípios.'],
      ['Edifício Paço da Nóbrega', 'Condephaat, Res. 68/1985', 'Câmara a partir de 1864; depois fórum e prefeitura.'],
      ['Ruínas do Engenho da Lagoinha', 'Condephaat, Res. 69/1985', 'Engenho da Fazenda Bom Retiro (século XIX).'],
      ['Igreja Matriz e Cruzeiro', 'Condephaat, Res. 104/2018', 'Igreja da Exaltação da Santa Cruz, no Centro.']
    ] }],
    ['p', 'A data do tombamento do Sobrado pelo IPHAN aparece de forma diferente em fontes da Prefeitura e do Condephaat [[div]]. A Fundart cuida do Sobradão e das Ruínas da Lagoinha.'],
    ['sec', 'Onde visitar a história'],
    ['cards', [
      { t: 'Sobradão do Porto', arte: 'sobrado', d: 'Sede da Fundart, no Centro, perto do antigo porto.', tags: ['Centro'] },
      { t: 'Ruínas da Lagoinha', arte: 'presidio', d: 'Trilha pelas ruínas do engenho, no sul da cidade.', tags: ['sul'], link: 'h_escravidao' },
      { t: 'Ilha Anchieta', arte: 'ilha', d: 'Ruínas do presídio dentro do parque estadual.', tags: ['ilha'], link: 'h_ilha_anchieta' },
      { t: 'Aquário e TAMAR', arte: 'aquario', d: 'No Itaguá: ciência e educação sobre o mar.', tags: ['Itaguá'], link: 'h_ciencia' }
    ]],
    ['termos', [['Tombamento', 'Proteção legal de um bem cultural ou natural, que não pode ser destruído nem descaracterizado.'], ['Condephaat', 'Conselho estadual de São Paulo que protege o patrimônio histórico, artístico e natural.'], ['IPHAN', 'Instituto do Patrimônio Histórico e Artístico Nacional, órgão federal.']]]
  ],
  linha: [['1983', 'Condephaat tomba as Unidades Habitacionais de Picinguaba.'], ['1985', 'Condephaat tomba o Paço da Nóbrega e as Ruínas da Lagoinha.'], ['2018', 'Condephaat tomba a Igreja Matriz e o Cruzeiro de Ubatuba.']],
  chaves: { bem: ['Sobrado do Porto', 'Paço da Nóbrega', 'Ruínas da Lagoinha', 'Igreja Matriz', 'Unidades Habitacionais de Picinguaba'], instituicao: ['Condephaat', 'IPHAN', 'Fundart'], conceito: ['tombamento'] },
  perguntas: [
    ['O que significa "tombar" um prédio histórico?', 'Protegê-lo oficialmente por lei', ['Derrubá-lo', 'Vendê-lo', 'Pintá-lo de branco']],
    ['Em que ano a Igreja Matriz e o Cruzeiro foram tombados?', '2018', ['1975', '1985', '1637']],
    ['Que bem tombado era a Câmara Municipal a partir de 1864?', 'Paço da Nóbrega', ['Sobrado do Porto', 'Ruínas da Lagoinha', 'Igreja Matriz']],
    ['Quais casas foram tombadas pelo Condephaat em 1983?', 'Unidades Habitacionais de Picinguaba', ['Casas do Itaguá', 'Casas da Maranduba', 'Casas da Ilha Anchieta']],
    ['Qual órgão federal protege o patrimônio histórico?', 'IPHAN', ['Condephaat', 'CETESB', 'IBGE']],
    ['Qual órgão estadual de SP protege o patrimônio?', 'Condephaat', ['IPHAN', 'Funai', 'Incra']],
    ['Qual fundação cuida do Sobradão e das Ruínas da Lagoinha?', 'Fundart', ['Fundação Palmares', 'Fundação SOS Mata Atlântica', 'Funai']],
    ['Quantos bens tombados Ubatuba tem, segundo a Fundart (2018)?', '7', ['1', '50', '102']]
  ],
  vf: [['Ubatuba tem o maior número de bens tombados do Litoral Norte, segundo a Fundart.', true], ['As Ruínas da Lagoinha são de um presídio.', false, 'São de um engenho da Fazenda Bom Retiro.']],
  fontes: [['Condephaat — resoluções de tombamento', 'https://www.cultura.sp.gov.br/sec_cultura/CONDEPHAAT/Bens_Protegidos/Resolucoes_de_tombamento_Registro'], ['Condephaat — Edifício Paço da Nóbrega', 'http://condephaat.sp.gov.br/benstombados/edificio-paco-da-nobrega/'], ['Fundart — Jornada do Patrimônio (2018)', 'https://fundart.com.br/jornada-do-patrimonio-acontece-em-ubatuba-neste-fim-de-semana/'], ['Wikipédia — Lista de bens tombados pelo Condephaat (ponto de partida)', 'https://pt.wikipedia.org/wiki/Lista_de_bens_tombados_pelo_Condephaat']]
});

paginaConteudo('c_quilombos', {
  cat: 'cultura', tit: 'Quilombos de Ubatuba', sub: 'Caçandoca, Fazenda, Cambury e Sertão de Itamambuca', arte: 'quilombo',
  intro: 'Ubatuba tem comunidades quilombolas: famílias descendentes de pessoas africanas escravizadas que formaram e mantêm seus territórios.',
  simples: ['Quilombolas são descendentes de pessoas africanas **escravizadas**.', 'Ubatuba tem quatro quilombos reconhecidos.', 'A **Constituição de 1988** garantiu a eles o direito às suas terras.', 'Os quilombos mantêm roças, pesca e festas.'],
  blocos: [
    ['p', 'Na época do café e dos engenhos, havia fazendas com pessoas **escravizadas** no litoral norte — muitas trazidas ilegalmente depois de 1831. Depois da abolição, em 1888, e mesmo antes, famílias negras formaram comunidades em áreas afastadas, vivendo da roça e da pesca.'],
    ['p', 'A **Constituição de 1988** garantiu às comunidades **remanescentes de quilombos** o direito à propriedade de suas terras. O reconhecimento passa por órgãos como a **Fundação Cultural Palmares**, o **Itesp** (em São Paulo) e o **Incra**.'],
    ['sec', 'Comunidades reconhecidas'],
    ['cards', [
      { t: 'Cambury', arte: 'quilombo', d: 'No extremo norte, na divisa com Paraty. Reconhecida como quilombo em 2005. Fica dentro do Parque da Serra do Mar.', tags: ['norte'] },
      { t: 'Fazenda (Picinguaba)', arte: 'quilombo', d: 'Reconhecida pela Fundação Cultural Palmares em 2006 e pelo Itesp. Vive no Núcleo Picinguaba.', tags: ['norte'] },
      { t: 'Sertão de Itamambuca', arte: 'quilombo', d: 'Aparece na lista de quilombos reconhecidos do estado; o processo de território segue no Incra.', tags: ['centro-norte'] },
      { t: 'Caçandoca', arte: 'quilombo', d: 'No sul do município. O Incra reconheceu o território da comunidade, de cerca de 890 hectares.', tags: ['sul'] }
    ]],
    ['destaque', 'Os quilombos de Ubatuba mantêm roças, pesca, festas e a memória dos antepassados — e enfrentam pressões da especulação imobiliária.'],
    ['termos', [['Quilombo', 'Comunidade formada por pessoas negras que resistiram à escravidão; hoje, também seus descendentes e territórios.'], ['Itesp', 'Fundação Instituto de Terras do Estado de São Paulo.'], ['Incra', 'Instituto Nacional de Colonização e Reforma Agrária, que titula territórios quilombolas.']]]
  ],
  linha: [['2005', 'A comunidade do Cambury é reconhecida como quilombo.'], ['2006', 'A comunidade da Fazenda (Picinguaba) é reconhecida pela Fundação Cultural Palmares.']],
  chaves: { quilombo: ['Caçandoca', 'Cambury', 'Fazenda', 'Sertão de Itamambuca'], instituicao: ['Fundação Cultural Palmares', 'Itesp', 'Incra'], lei: ['Constituição de 1988'], conceito: ['escravizadas', 'remanescentes de quilombos'] },
  perguntas: [
    ['Qual lei garantiu às comunidades quilombolas o direito às suas terras?', 'Constituição de 1988', ['Lei Áurea', 'Lei de Terras de 1850', 'Código Florestal']],
    ['Qual quilombo de Ubatuba fica na divisa com Paraty?', 'Cambury', ['Caçandoca', 'Sertão de Itamambuca', 'Maranduba']],
    ['Qual quilombo fica no sul de Ubatuba?', 'Caçandoca', ['Cambury', 'Fazenda', 'Picinguaba']],
    ['Em que ano a comunidade da Fazenda foi reconhecida pela Fundação Palmares?', '2006', ['1888', '1977', '2014']],
    ['Em que ano o Cambury foi reconhecido como quilombo?', '2005', ['1988', '1637', '2020']],
    ['Que órgão federal titula os territórios quilombolas?', 'Incra', ['IBGE', 'IPHAN', 'CETESB']],
    ['Qual é o tamanho aproximado do território da Caçandoca?', 'Cerca de 890 hectares', ['Cerca de 8 hectares', 'Cerca de 89 mil hectares', 'Cerca de 1 hectare']],
    ['Quantos quilombos reconhecidos o app apresenta em Ubatuba?', '4', ['1', '10', '102']]
  ],
  vf: [['Caçandoca é uma comunidade quilombola de Ubatuba.', true], ['Os quilombos de Ubatuba ficam todos no Centro.', false, 'Ficam no norte (Cambury, Fazenda), no Sertão de Itamambuca e no sul (Caçandoca).']],
  fontes: [['Alesp — "Incra reconhece território da Comunidade da Caçandoca"', 'https://www.al.sp.gov.br/noticia/?id=292315'], ['Prefeitura — Relatório do Conselho de Povos e Comunidades Tradicionais', 'https://www.ubatuba.sp.gov.br/wp-content/uploads/sites/2/2023/01/Relatorio.pdf'], ['TRE-SP — audiência "Quilombos e aldeias de Ubatuba" (2023)', 'https://www.tre-sp.jus.br/institucional/governanca_institucional/arquivo/registro-da-audiencia-publica-quilombos-e-aldeias-de-ubatuba-sp-em-novembro-2023']]
});

paginaConteudo('c_guarani', {
  cat: 'cultura', tit: 'Os Guarani de Ubatuba', sub: 'Boa Vista do Sertão do Promirim e Aldeia Renascer', arte: 'aldeia',
  intro: 'Em Ubatuba vivem famílias Guarani, em aldeias dentro da Mata Atlântica, ao norte da cidade e ao pé do Pico do Corcovado.',
  simples: ['Os **Guarani Mbya** vivem na **Terra Indígena Boa Vista**, no norte da cidade.', 'Essa terra foi homologada em **1987**.', 'A **Aldeia Renascer** fica ao pé do **Pico do Corcovado**.', 'A casa de reza guarani se chama **opy**.'],
  blocos: [
    ['sec', 'Terra Indígena Boa Vista do Sertão do Promirim'],
    ['p', 'A **TI Boa Vista do Sertão do Promirim** é dos **Guarani Mbya**. A área foi homologada pelo **Decreto nº 94.220, de 14 de abril de 1987** [[ok]], e fica dentro do **Parque Estadual da Serra do Mar**.'],
    ['p', 'A Prefeitura cita as aldeias **Boa Vista**, **Akaray Mirim** e **Rio Bonito**, todas na região norte. A aldeia Boa Vista fica no bairro do **Prumirim**, a poucos quilômetros da BR-101. A área oficial aparece entre 906 e 955 hectares, conforme a fonte [[div]].'],
    ['sec', 'Aldeia Renascer (Ywyty Guasu)'],
    ['p', 'A **Aldeia Renascer** foi fundada em **1999** por famílias guarani e tupi-guarani, ao pé do **Pico do Corcovado**. A terra indígena está **em estudo** pela Funai. Os moradores participam da gestão compartilhada do pico, guiando visitantes na trilha.'],
    ['sec', 'Cultura guarani'],
    ['cards', [
      { t: 'Língua guarani', arte: 'aldeia', d: 'As crianças aprendem o guarani mbya em casa e na escola da aldeia.', tags: ['língua'] },
      { t: 'Casa de reza', arte: 'oca', d: 'A **opy** é a casa de reza, centro da vida espiritual da comunidade.', tags: ['espiritualidade'] },
      { t: 'Artesanato', arte: 'mata', d: 'Cestos, colares de sementes e bichinhos esculpidos em madeira.', tags: ['arte'], link: 'c_artesanato' },
      { t: 'Corais', arte: 'pessoas', d: 'Grupos de canto das aldeias guarani se apresentam em escolas e eventos.', tags: ['música'] }
    ]],
    ['termos', [['Homologar', 'Confirmar oficialmente os limites de uma terra indígena.'], ['Opy', 'Casa de reza guarani.'], ['Tekoa', 'Palavra guarani para aldeia, o lugar onde se vive o modo de ser guarani.']]]
  ],
  linha: [['1987', 'Homologada a Área Indígena Boa Vista do Sertão do Promirim, dos Guarani Mbya.'], ['1999', 'Fundada a Aldeia Renascer, ao pé do Pico do Corcovado.']],
  chaves: { povo: ['Guarani Mbya'], aldeia: ['Boa Vista', 'Akaray Mirim', 'Rio Bonito', 'Aldeia Renascer'], lugar: ['Prumirim', 'Pico do Corcovado'], coisa: ['opy', 'tekoa'], instituicao: ['Funai', 'Parque Estadual da Serra do Mar'] },
  perguntas: [
    ['Qual povo indígena vive na TI Boa Vista do Sertão do Promirim?', 'Guarani Mbya', ['Tupinambá', 'Pataxó', 'Kaingang']],
    ['Como se chama a casa de reza guarani?', 'Opy', ['Oca', 'Taba', 'Maloca']],
    ['Em que ano a área indígena Boa Vista foi homologada?', '1987', ['1563', '1952', '2012']],
    ['Ao pé de qual montanha fica a Aldeia Renascer?', 'Pico do Corcovado', ['Pão de Açúcar', 'Pico do Jaraguá', 'Serra da Mantiqueira']],
    ['Em que ano foi fundada a Aldeia Renascer?', '1999', ['1987', '1637', '2020']],
    ['Em que bairro fica a aldeia Boa Vista?', 'Prumirim', ['Centro', 'Maranduba', 'Itaguá']],
    ['O que significa "tekoa"?', 'Aldeia, o lugar do modo de ser guarani', ['Canoa', 'Peixe', 'Festa']]
  ],
  vf: [['A TI Boa Vista fica no norte de Ubatuba.', true], ['Os Guarani de Ubatuba falam alemão.', false, 'Falam guarani mbya (e português).'], ['A terra da Aldeia Renascer já está homologada.', false, 'Ela está em estudo pela Funai.']],
  quem: [['Guarani Mbya', ['Vivemos no norte de Ubatuba, dentro da mata.', 'Nossa casa de reza se chama opy.', 'Nossa terra foi homologada em 1987.'], 'aldeia']],
  fontes: [['Decreto nº 94.220/1987 — homologa a Área Indígena Boa Vista do Sertão do Promirim', 'https://brasil.justia.com/nacionales/decretos/94-220-de-14-4-87/gdoc'], ['Instituto Socioambiental — TI Boa Vista do Sertão do Promirim', 'https://ti.socioambiental.org/es/terras-indigenas/6191'], ['Terras Indígenas no Brasil — TI Aldeia Renascer (Ywyty Guasu)', 'https://terrasindigenas.org.br/en/terras-indigenas/5182'], ['Prefeitura — Relatório do Conselho de Povos e Comunidades Tradicionais', 'https://www.ubatuba.sp.gov.br/wp-content/uploads/sites/2/2023/01/Relatorio.pdf']]
});

/* ---------------- POLÍTICA ---------------- */
var PREFEITOS = [
  ['1948–1951', 'José Alberto dos Santos', 'Primeiro prefeito eleito pelo voto direto (eleição de outubro de 1947).'],
  ['1952–1955', 'José Fernandes', ''],
  ['1956–1959', 'José Alberto dos Santos', 'Segundo mandato.'],
  ['1960–1963', 'Wilson Abirached', ''],
  ['1964–1968', 'Francisco Matarazzo Sobrinho', 'O "Ciccillo", empresário e criador da Bienal de São Paulo. Uma fonte diz até 1969.'],
  ['1969–1970', 'José Alberto dos Santos', 'Renunciou em 1970; assumiu o presidente da Câmara, Basílio Cavalheiro Filho.'],
  ['1971–1972', 'Celso Teixeira Leite', 'Outra fonte indica 1970–1973.'],
  ['1973–1976', 'Basílio de Moraes Cavalheiro Filho', ''],
  ['1977–1980', 'José Nélio de Carvalho', ''],
  ['1981–1982', 'Benedito Rodrigues Pereira Filho', ''],
  ['1983–1988', 'Pedro Paulo Teixeira Pinto', 'Mandato de seis anos, como outros prefeitos eleitos em 1982.'],
  ['1989–1992', 'José Nélio de Carvalho', 'Segundo mandato.'],
  ['1993–1996', 'Paulo Ramos de Oliveira', ''],
  ['1997–2000', 'Euclides Luiz Vigneron', ''],
  ['2001–2004', 'Paulo Ramos de Oliveira', 'Segundo mandato.'],
  ['2005–2008', 'Eduardo de Souza César', ''],
  ['2009–2012', 'Eduardo de Souza César', 'Documentos da Prefeitura de 2012 o mostram no cargo.'],
  ['2013–2016', 'Maurício Moromizato', ''],
  ['2017–2020', 'Délcio José Sato', ''],
  ['2021–2024', 'Flavia Pascoal', 'Eleita em 2020.'],
  ['2025–2028', 'Flavia Pascoal', 'Primeira prefeita reeleita.']
];
paginaConteudo('p_prefeitos', {
  cat: 'politica', tit: 'Prefeitos de Ubatuba', sub: 'Desde a primeira eleição direta, em 1947', arte: 'camara',
  intro: 'A primeira eleição direta para prefeito de Ubatuba aconteceu em outubro de 1947. Desde então, a cidade teve mais de vinte mandatos.',
  simples: ['O primeiro prefeito eleito foi **José Alberto dos Santos** (1948).', '**Ciccillo Matarazzo**, criador da Bienal de São Paulo, foi prefeito nos anos 1960.', '**Flavia Pascoal** é a primeira prefeita reeleita.', 'Algumas datas antigas variam entre as fontes.'],
  blocos: [
    ['p', 'Antes de 1947, os prefeitos eram nomeados. Uma fonte local aponta **Ernesto Gomes de Oliveira** como prefeito de **1908 a 1913** e **Washington de Oliveira**, o "seu Filhinho", nos anos 1930 [[div]].'],
    ['sec', 'Prefeitos eleitos'],
    ['tabela', { cab: ['Mandato', 'Prefeito(a)', 'Observação'], lin: PREFEITOS }],
    ['p', 'A lista até 2005 segue a relação publicada na revista **O Guaruçá** (UbaWeb). Os mandatos de 2009 em diante foram conferidos em documentos e notícias da Prefeitura. Datas de 1964 a 1973 variam entre fontes [[div]]; a confirmação final deve ser feita no **TRE-SP** e na **Câmara Municipal**.'],
    ['destaque', 'Nos anos da ditadura militar (1964–1985), o regime interferiu na política dos municípios — um dos prefeitos renunciou em 1970, e os mandatos dos eleitos em 1982 duraram seis anos.']
  ],
  chaves: { pessoa: ['José Alberto dos Santos', 'José Fernandes', 'Wilson Abirached', 'Francisco Matarazzo Sobrinho', 'Basílio de Moraes Cavalheiro Filho', 'José Nélio de Carvalho', 'Pedro Paulo Teixeira Pinto', 'Paulo Ramos de Oliveira', 'Euclides Luiz Vigneron', 'Eduardo de Souza César', 'Maurício Moromizato', 'Délcio José Sato', 'Flavia Pascoal'] },
  perguntas: [
    ['Quem foi o primeiro prefeito de Ubatuba eleito pelo voto direto?', 'José Alberto dos Santos', ['Flavia Pascoal', 'Ciccillo Matarazzo', 'Délcio José Sato']],
    ['Em que ano aconteceu a primeira eleição direta para prefeito de Ubatuba?', '1947', ['1637', '1988', '2000']],
    ['Qual prefeito de Ubatuba criou a Bienal de São Paulo?', 'Francisco Matarazzo Sobrinho', ['Paulo Ramos de Oliveira', 'José Fernandes', 'Wilson Abirached']],
    ['Quem é a primeira prefeita reeleita de Ubatuba?', 'Flavia Pascoal', ['Maria Quitéria', 'Anita Garibaldi', 'Chiquinha Gonzaga']],
    ['Quem governou Ubatuba de 2017 a 2020?', 'Délcio José Sato', ['Maurício Moromizato', 'Eduardo de Souza César', 'Flavia Pascoal']],
    ['Quem governou Ubatuba de 2013 a 2016?', 'Maurício Moromizato', ['Délcio José Sato', 'Euclides Luiz Vigneron', 'José Nélio de Carvalho']],
    ['Quais prefeitos tiveram dois mandatos não seguidos?', 'José Nélio de Carvalho e Paulo Ramos de Oliveira', ['Ciccillo Matarazzo e Wilson Abirached', 'Délcio Sato e Moromizato', 'Nenhum']],
    ['Quanto duraram os mandatos dos prefeitos eleitos em 1982?', 'Seis anos', ['Dois anos', 'Quatro anos', 'Dez anos']]
  ],
  vf: [['Antes de 1947, os prefeitos de Ubatuba eram nomeados.', true], ['Flavia Pascoal governou Ubatuba nos anos 1960.', false, 'Ela foi eleita em 2020 e reeleita em 2024.']],
  fontes: [['O Guaruçá (UbaWeb) — "Os prefeitos de Ubatuba (1948–2006)"', 'http://www.ubaweb.com/revista/g_mascara.php?grc=11153'], ['Blog Ubatubense — Prefeitos de Ubatuba 1908 a 2005', 'https://ubatubense.blogspot.com/2010/04/prefeitos-de-ubatuba-1908-2005.html'], ['Prefeitura — posse da prefeita reeleita (2025)', 'https://www.ubatuba.sp.gov.br/destaques/posse2025/'], ['Prefeitura — decretos 2013 e 2016 (Moromizato) e lei de 2018 (Sato)', 'https://www.ubatuba.sp.gov.br/diariooficial/lei_2018_4077'], ['Prefeitura — LDO 2013 assinada por Eduardo de Souza César', 'https://www.ubatuba.sp.gov.br/download/transparencia/planejamento/ldo/ldo_2013_anexos.pdf']]
});

paginaConteudo('p_municipio', {
  cat: 'politica', tit: 'Como a cidade funciona', sub: 'Prefeitura, Câmara, Lei Orgânica e Plano Diretor', arte: 'camara',
  intro: 'Ubatuba é um município: tem prefeito, vereadores, leis próprias e um orçamento votado todo ano.',
  simples: ['A **Prefeitura** governa; o **prefeito** é eleito para 4 anos.', 'A **Câmara** tem **10 vereadores**, que fazem as leis.', 'A **Lei Orgânica** é a "constituição" da cidade.', 'O **Plano Diretor** diz onde se pode construir.'],
  blocos: [
    ['cards', [
      { t: 'Prefeitura (Executivo)', arte: 'vila', d: 'O **prefeito** e o vice são eleitos pelo voto para 4 anos. A Prefeitura cuida de escolas de educação infantil e fundamental, postos de saúde, coleta de lixo, ruas e turismo.', tags: ['executivo'], link: 'p_prefeitos' },
      { t: 'Câmara Municipal (Legislativo)', arte: 'camara', d: 'Na legislatura 2025–2028, a Câmara tem **10 vereadores**. Eles fazem as leis municipais, aprovam o orçamento e fiscalizam o prefeito.', tags: ['legislativo'] },
      { t: 'Conselhos municipais', arte: 'pessoas', d: 'Grupos com moradores e governo que discutem saúde, meio ambiente, cultura e comunidades tradicionais, como o Conselho da Cidade.', tags: ['participação'] }
    ]],
    ['sec', 'As leis da cidade'],
    ['p', 'A **Lei Orgânica** é como a "constituição" do município: diz como funcionam a Prefeitura e a Câmara. Abaixo dela vêm as leis municipais.'],
    ['p', 'O **Plano Diretor** de Ubatuba é a **Lei Complementar nº 2.892, de 2006**. Desde **2022**, um grupo de trabalho (GTPD) prepara a sua **revisão**, com participação do Conselho da Cidade.'],
    ['p', 'As contas da Prefeitura são analisadas pelo **Tribunal de Contas do Estado (TCE-SP)**, que dá um parecer, e julgadas pela Câmara.'],
    ['termos', [['Executivo', 'Poder que governa e executa as leis (Prefeitura).'], ['Legislativo', 'Poder que faz as leis e fiscaliza (Câmara).'], ['Plano Diretor', 'Lei que organiza o crescimento da cidade.'], ['Legislatura', 'Período de 4 anos do mandato dos vereadores.']]]
  ],
  chaves: { cargo: ['prefeito', 'vereadores'], lei: ['Lei Orgânica', 'Plano Diretor'], instituicao: ['Câmara Municipal', 'Tribunal de Contas do Estado', 'Conselho da Cidade'], numero: ['10 vereadores'] },
  perguntas: [
    ['Quem faz as leis municipais e fiscaliza o prefeito?', 'Os vereadores, na Câmara Municipal', ['O governador', 'O juiz da comarca', 'O Projeto TAMAR']],
    ['Qual lei funciona como a "constituição" do município?', 'Lei Orgânica', ['Plano Diretor', 'LOA', 'Código Florestal']],
    ['Quantos vereadores tem a Câmara de Ubatuba na legislatura 2025–2028?', '10', ['3', '55', '102']],
    ['Qual lei define onde se pode construir na cidade?', 'Plano Diretor', ['Lei Orgânica', 'LDO', 'Lei Áurea']],
    ['De que ano é o Plano Diretor atual de Ubatuba?', '2006', ['1637', '1988', '2024']],
    ['Que tribunal analisa as contas da Prefeitura?', 'Tribunal de Contas do Estado (TCE-SP)', ['Supremo Tribunal Federal', 'Tribunal do Júri', 'TRE-SP']],
    ['Por quanto tempo o prefeito é eleito?', '4 anos', ['2 anos', '8 anos', 'Para sempre']],
    ['Qual poder a Prefeitura representa?', 'Executivo', ['Legislativo', 'Judiciário', 'Moderador']]
  ],
  vf: [['O mandato do prefeito é de 4 anos.', true], ['A Câmara Municipal é o Poder Executivo.', false, 'A Câmara é o Legislativo; a Prefeitura é o Executivo.'], ['O Plano Diretor de Ubatuba está em revisão.', true]],
  fontes: [['Constituição Federal de 1988, arts. 29 a 31', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'], ['Plano Diretor de Ubatuba — legislação e revisão', 'https://planodiretor.ubatuba.sp.gov.br/legislacao/politica-municipal-de-desenvolvimento-sustentavel-e-plano-diretor'], ['Gazeta SP — os 10 vereadores de Ubatuba', 'https://www.gazetasp.com.br/politica/vereadores-de-ubatuba-aprovam-lei-que-muda-regra-de-destino-de-verba/'], ['TCE-SP — parecer sobre as contas de Ubatuba', 'https://www.tce.sp.gov.br/6524-tcesp-emite-parecer-desfavoravel-contas-2012-de-ubatuba']]
});

paginaConteudo('p_orcamento', {
  cat: 'politica', tit: 'O dinheiro da cidade', sub: 'PPA, LDO, LOA, impostos e a taxa ambiental', arte: 'balanca',
  intro: 'Todo ano a Prefeitura planeja quanto vai arrecadar e gastar. Esse plano vira lei e precisa ser aprovado pela Câmara.',
  simples: ['O **PPA** traça metas para 4 anos.', 'A **LDO** define prioridades do próximo ano.', 'A **LOA** diz quanto se gasta em cada área.', 'O **IPTU** é a maior receita própria de Ubatuba.'],
  blocos: [
    ['linha', [['PPA', 'Plano Plurianual: metas para 4 anos. O atual é o PPA 2026–2029 (Lei nº 4.722/2025).'], ['LDO', 'Lei de Diretrizes Orçamentárias: prioridades do próximo ano. A LDO 2026 é a Lei nº 4.725/2025.'], ['LOA', 'Lei Orçamentária Anual: quanto entra e quanto se gasta em cada área.']]],
    ['sec', 'De onde vem o dinheiro'],
    ['p', 'O PPA 2026–2029 informa que a maior fonte de **receita própria** de Ubatuba é o **IPTU**. A cidade também recebe repasses do Estado (como parte do ICMS) e da União.'],
    ['p', 'A **Taxa de Preservação Ambiental (TPA)** é cobrada de veículos de visitantes desde **fevereiro de 2023**. Segundo reportagens, ela arrecadou cerca de **R$ 20 milhões** em 2023. Moradores e donos de imóveis na cidade são isentos, desde que cadastrados.'],
    ['sec', 'Como acompanhar'],
    ['lista', ['Portal da Transparência da Prefeitura: receitas, despesas e contratos.', 'Diário Oficial do município: leis, decretos e o orçamento.', 'Audiências públicas: qualquer pessoa pode participar e opinar.']],
    ['termos', [['Receita própria', 'Dinheiro arrecadado pelo próprio município, como IPTU e ISS.'], ['ICMS', 'Imposto estadual sobre circulação de mercadorias; parte vai para os municípios.'], ['Audiência pública', 'Reunião aberta em que a população é ouvida.']]]
  ],
  chaves: { lei: ['PPA', 'LDO', 'LOA'], imposto: ['IPTU', 'ICMS', 'ISS', 'Taxa de Preservação Ambiental'], coisa: ['receita própria', 'audiência pública', 'Portal da Transparência'] },
  perguntas: [
    ['Qual lei diz quanto a cidade vai gastar em cada área no ano?', 'LOA (Lei Orçamentária Anual)', ['PPA', 'Lei Orgânica', 'Estatuto da Cidade']],
    ['Qual plano traça metas para 4 anos?', 'PPA (Plano Plurianual)', ['LOA', 'LDO', 'Plano Diretor']],
    ['Qual é a maior fonte de receita própria de Ubatuba?', 'IPTU', ['ICMS', 'Pedágio', 'Venda de peixe']],
    ['Desde quando a TPA é cobrada em Ubatuba?', 'Fevereiro de 2023', ['1991', '2007', '1948']],
    ['Quanto a TPA arrecadou em 2023, segundo reportagens?', 'Cerca de R$ 20 milhões', ['Cerca de R$ 20 mil', 'Cerca de R$ 2 bilhões', 'Nada']],
    ['Quem é isento da TPA?', 'Moradores e donos de imóveis cadastrados', ['Todos os turistas', 'Carros vermelhos', 'Ninguém']],
    ['Onde se pode ver receitas e despesas da Prefeitura?', 'No Portal da Transparência', ['No boletim da CETESB', 'No calendário de festas', 'No Diário de Hans Staden']],
    ['O que é uma audiência pública?', 'Reunião aberta em que a população é ouvida', ['Um julgamento secreto', 'Uma festa religiosa', 'Uma prova escolar']]
  ],
  vf: [['A LOA precisa ser aprovada pela Câmara.', true], ['O ICMS é um imposto municipal.', false, 'É estadual; parte do valor é repassada aos municípios.']],
  fontes: [['Lei municipal nº 4.722/2025 — PPA 2026–2029', 'https://www.ubatuba.sp.gov.br/diariooficial/lei_4722_de_2025'], ['Lei municipal nº 4.725/2025 — LDO 2026', 'https://www.ubatuba.sp.gov.br/diariooficial/lei_4725_de_2025/'], ['Panrotas — TPA rendeu R$ 20 milhões em 2023', 'https://www.panrotas.com.br/100xbrasil/politica-monetaria/2023/12/taxa-ambiental-em-ubatuba-sp-rendeu-r-20-milhoes-em-2023_201812.html'], ['Lei municipal nº 4.049/2017 — TPA', 'https://www.ubatuba.sp.gov.br/diariooficial/lei_2017_4049']]
});

paginaConteudo('p_debates', {
  cat: 'politica', tit: 'Dois lados', sub: 'Debates sobre o futuro de Ubatuba', arte: 'balanca',
  intro: 'Ubatuba vive escolhas difíceis entre crescer e preservar. Veja os fatos e os argumentos de cada lado — sem torcida.',
  simples: ['Há debates sobre **turismo e preservação**.', 'Também sobre **moradores dentro de parques**.', 'A **taxa ambiental** divide opiniões.', 'O app mostra os dois lados para você pensar.'],
  blocos: [
    ['dois', {
      tema: 'Turismo e preservação', fatos: ['A cidade recebe muitos visitantes na temporada de verão.', 'A maior parte do território está em área de parque estadual.'],
      a: { t: 'Mais turismo', itens: ['Gera empregos em hotéis, restaurantes e passeios.', 'Traz dinheiro para a cidade e para os comerciantes.', 'Valoriza a cultura local diante dos visitantes.'] },
      b: { t: 'Mais controle', itens: ['Lixo, esgoto e trânsito aumentam muito no verão.', 'Praias e trilhas lotadas sofrem com erosão e poluição.', 'Moradores reclamam de preços altos e falta de água.'] }
    }],
    ['dois', {
      tema: 'Moradores em áreas de proteção', fatos: ['Comunidades caiçaras, quilombolas e guaranis já viviam onde hoje é parque.', 'As regras do parque limitam construções, roças e corte de árvores.'],
      a: { t: 'Garantir os moradores tradicionais', itens: ['Eles chegaram antes do parque e ajudaram a conservar a mata.', 'Sem roça e pesca, a cultura desaparece.', 'A lei reconhece direitos de povos e comunidades tradicionais.'] },
      b: { t: 'Regras rígidas de proteção', itens: ['Sem limites, novas casas e loteamentos avançam sobre a mata.', 'Nem toda ocupação é tradicional: há invasões e especulação.', 'O parque protege água, encostas e espécies ameaçadas.'] }
    }],
    ['dois', {
      tema: 'Taxa de Preservação Ambiental (TPA)', fatos: ['Criada pela Lei nº 4.049/2017 e cobrada desde fevereiro de 2023 de veículos que ficam mais de 4 horas na cidade.', 'Arrecadou cerca de R$ 20 milhões em 2023, segundo reportagens.', 'Em 2026, um projeto de aumento da taxa foi retirado da Câmara para reanálise.'],
      a: { t: 'A favor da taxa', itens: ['Quem visita ajuda a pagar a limpeza e a proteção ambiental.', 'Pode diminuir o excesso de carros na alta temporada.', 'Outras cidades turísticas, como Bombinhas (SC), também cobram.'] },
      b: { t: 'Contra ou com ressalvas', itens: ['Pode afastar turistas e prejudicar o comércio.', 'Há cobrança por transparência sobre onde o dinheiro é aplicado.', 'Visitantes de cidades vizinhas também pagam.'] }
    }],
    ['dois', {
      tema: 'Saneamento e esgoto', fatos: ['O serviço de água e esgoto é da Sabesp, com contrato e plano de metas de 2019 a 2048.', 'O Marco Legal do Saneamento (Lei 14.026/2020) prevê 90% da população com coleta e tratamento de esgoto até 2033.', 'Praias perto de rios aparecem impróprias nos boletins da CETESB.'],
      a: { t: 'Acelerar as obras', itens: ['Esgoto no mar prejudica a saúde e o turismo.', 'Bairros afastados ainda dependem de fossas.', 'Investir agora evita gastos maiores com saúde depois.'] },
      b: { t: 'Cuidados com o ritmo e o custo', itens: ['Obras grandes em área de mata exigem licenças demoradas.', 'Tarifas mais altas pesam no bolso dos moradores.', 'Ocupações irregulares dificultam levar a rede a todos.'] }
    }],
    ['dois', {
      tema: 'Ocupação de encostas', fatos: ['Em fevereiro de 2023, chuvas extremas no Litoral Norte deixaram 65 mortos, quase todos em São Sebastião.', 'Ubatuba tem morros com casas em áreas de risco de deslizamento.'],
      a: { t: 'Retirar de áreas de risco', itens: ['Salva vidas em chuvas extremas, que tendem a ficar mais frequentes.', 'Permite recuperar a mata das encostas.'] },
      b: { t: 'Urbanizar e regularizar', itens: ['Muitas famílias não têm para onde ir.', 'Obras de contenção e drenagem podem tornar áreas seguras.', 'A moradia digna também é um direito.'] }
    }]
  ],
  chaves: { coisa: ['turismo', 'preservação', 'Taxa de Preservação Ambiental', 'saneamento', 'encostas'], lugar: ['Bombinhas', 'São Sebastião'], instituicao: ['Sabesp', 'CETESB'], lei: ['Marco Legal do Saneamento'] },
  perguntas: [
    ['Desde quando a TPA é cobrada em Ubatuba?', 'Fevereiro de 2023', ['1991', '2017', '1977']],
    ['Qual destes é um argumento de quem defende mais turismo?', 'Gera empregos em hotéis, restaurantes e passeios', ['Aumenta o lixo no verão', 'Lota as trilhas', 'Causa falta de água']],
    ['Que meta o Marco Legal do Saneamento prevê até 2033?', '90% da população com coleta e tratamento de esgoto', ['Acabar com todas as praias', '100% de casas de veraneio', 'Proibir o turismo']],
    ['Onde ocorreu a maior parte das mortes nas chuvas de fevereiro de 2023 no Litoral Norte?', 'São Sebastião', ['Ubatuba', 'Ilhabela', 'Paraty']],
    ['Qual empresa cuida da água e do esgoto em Ubatuba?', 'Sabesp', ['CETESB', 'Petrobras', 'Fundart']],
    ['Qual veículo paga a TPA?', 'O que fica mais de 4 horas na cidade', ['Só ônibus escolar', 'Só bicicleta', 'Nenhum']],
    ['Qual argumento é de quem defende regras rígidas nos parques?', 'Sem limites, loteamentos avançam sobre a mata', ['Sem roça a cultura desaparece', 'Os moradores chegaram antes do parque', 'A lei protege comunidades tradicionais']]
  ],
  vf: [['A página "Dois lados" mostra argumentos a favor e contra sem tomar partido.', true], ['Ubatuba ainda não cobra nenhuma taxa ambiental.', false, 'A TPA é cobrada desde fevereiro de 2023.']],
  fontes: [['Lei municipal nº 4.049/2017 — TPA', 'https://www.ubatuba.sp.gov.br/diariooficial/lei_2017_4049'], ['Band — projeto de aumento da TPA arquivado', 'https://www.band.com.br/economia/ubatuba-arquiva-projeto-de-lei-que-previa-aumento-da-tpa-entenda'], ['Prefeitura — contrato com a Sabesp: plano de metas 2019–2048', 'https://www.ubatuba.sp.gov.br/download/smma/sabesp/Anexo%20I%20-%20Plano%20de%20Metas.pdf'], ['Lei nº 14.026/2020 — Marco Legal do Saneamento', 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14026.htm'], ['Agência FAPESP — conflitos no Parque Estadual da Serra do Mar', 'https://agencia.fapesp.br/parque-estadual-da-serra-do-mar-protegeu-ambiente-mas-causou-polemica-entre-moradores/19157']]
});
