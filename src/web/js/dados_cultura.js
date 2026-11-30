'use strict';
/* ===== Conteúdo: CULTURA e POLÍTICA ===== */

paginaConteudo('c_caicara', {
  cat: 'cultura', tit: 'Quem são os caiçaras', sub: 'O povo do mar e da mata', arte: 'caicara',
  intro: 'Caiçara é o morador tradicional do litoral do Paraná, de São Paulo e do sul do Rio de Janeiro. A cultura caiçara mistura heranças indígenas, portuguesas e africanas.',
  blocos: [
    ['p', 'Os **caiçaras** aprenderam com os indígenas a fazer **canoas**, a plantar **mandioca** e a conhecer a mata. Dos portugueses vieram a religião católica, a viola e muitas festas. Os africanos trouxeram ritmos, saberes e resistência.'],
    ['p', 'A vida caiçara tradicional combinava a **pesca** com a **roça**. Muita coisa era feita em **mutirão**: vizinhos se juntavam para plantar, puxar a rede ou construir uma casa, e no fim havia festa.'],
    ['sec', 'Saberes caiçaras'],
    ['cards', [
      { t: 'Canoa de um pau só', arte: 'uba', d: 'Canoa cavada num único tronco de árvore. Fazer uma canoa é um saber passado de pai para filho.', tags: ['pesca'] },
      { t: 'Casa de farinha', arte: 'farinha', d: 'Onde a mandioca é ralada, prensada e torrada até virar farinha.', tags: ['roça'] },
      { t: 'Pesca artesanal', arte: 'cerco', d: 'Redes de espera, tarrafa, linha e o **cerco flutuante**, armadilha de rede fixa no mar.', tags: ['pesca'], link: 'c_pesca' },
      { t: 'Fandango e ciranda', arte: 'fandango', d: 'Bailes com viola, rabeca e batida de tamancos.', tags: ['música'], link: 'c_festas' }
    ]],
    ['destaque', 'Hoje muitos caiçaras vivem do turismo, mas lutam para manter seus territórios, a pesca artesanal e as tradições.'],
    ['termos', [['Caiçara', 'Morador tradicional do litoral do PR, SP e sul do RJ.'], ['Mutirão', 'Trabalho coletivo entre vizinhos, sem pagamento, com festa no final.']]]
  ],
  chaves: ['caiçaras', 'canoas', 'mandioca', 'mutirão', 'pesca', 'roça', 'casa de farinha', 'viola'],
  perguntas: [
    ['O que é um mutirão?', 'Trabalho coletivo entre vizinhos, com festa no final', ['Um tipo de canoa', 'Uma rede de pesca', 'Um prato com banana']],
    ['De quem os caiçaras herdaram o saber de fazer canoas e plantar mandioca?', 'Dos indígenas', ['Dos franceses', 'Dos japoneses', 'Dos holandeses']],
    ['Onde a mandioca vira farinha?', 'Na casa de farinha', ['No cerco flutuante', 'Na Câmara', 'No sobradão']]
  ],
  vf: [['A cultura caiçara mistura heranças indígenas, portuguesas e africanas.', true], ['Caiçara é o nome de um peixe.', false, 'Caiçara é o morador tradicional do litoral.']],
  quem: [['Caiçara', ['Moro no litoral há gerações.', 'Vivo da pesca e da roça.', 'Danço fandango e faço farinha de mandioca.'], 'caicara']],
  fontes: ['DIEGUES, Antonio Carlos (org.). Enciclopédia Caiçara. NUPAUB/USP', 'Prefeitura de Ubatuba / Fundart — cultura caiçara', 'IPHAN — Fandango Caiçara (registro como patrimônio imaterial)']
});

paginaConteudo('c_pesca', {
  cat: 'cultura', tit: 'Pesca e canoas', sub: 'Canoa caiçara, cerco flutuante e tainha', arte: 'cerco',
  intro: 'A pesca é o coração da vida caiçara. Em Ubatuba, técnicas indígenas, portuguesas e japonesas se misturaram.',
  blocos: [
    ['p', 'A **canoa caiçara** é feita de um único tronco. Árvores de madeira leve, como o **guapuruvu**, eram usadas para isso. Hoje o corte de árvores nativas é controlado por lei.'],
    ['p', 'O **cerco flutuante** é uma armadilha feita de redes presas ao fundo e boias na superfície. Os peixes entram e não acham a saída. Estudos de pesca contam que essa técnica foi trazida ao litoral norte paulista por **imigrantes japoneses**, no século XX.'],
    ['p', 'No outono e no inverno, os pescadores ficam de olho nos cardumes de **tainha**. Na pesca de **arrasto de praia**, muita gente ajuda a puxar a rede para a areia.'],
    ['sec', 'Ferramentas da pesca'],
    ['termos', [['Tarrafa', 'Rede redonda jogada com as mãos.'], ['Rede de espera', 'Rede deixada parada no mar por horas.'], ['Cerco flutuante', 'Armadilha fixa de redes e boias.'], ['Arrasto de praia', 'Rede levada de canoa e puxada da areia.'], ['Defeso', 'Época em que a pesca de uma espécie é proibida.']]],
    ['destaque', 'A pesca artesanal convive com a pesca industrial e com regras ambientais. Respeitar o defeso garante peixe e camarão para o futuro.']
  ],
  chaves: ['canoa caiçara', 'guapuruvu', 'cerco flutuante', 'imigrantes japoneses', 'tainha', 'arrasto de praia', 'Tarrafa', 'defeso'],
  perguntas: [
    ['Quem trouxe o cerco flutuante ao litoral norte paulista, segundo estudos de pesca?', 'Imigrantes japoneses', ['Os jesuítas', 'Os franceses', 'Os tropeiros']],
    ['Como se chama a rede redonda jogada com as mãos?', 'Tarrafa', ['Cerco', 'Espinhel', 'Puçá']],
    ['Que tipo de pesca reúne muita gente puxando a rede para a areia?', 'Arrasto de praia', ['Pesca de linha', 'Mergulho', 'Pesca de espinhel']]
  ],
  vf: [['A canoa caiçara é feita de um único tronco.', true], ['O cerco flutuante é uma rede jogada com as mãos.', false, 'Essa é a tarrafa; o cerco é uma armadilha fixa.']],
  fontes: ['DIEGUES, A. C. — estudos sobre pesca artesanal (NUPAUB/USP)', 'Instituto de Pesca de SP — pesca no litoral norte', 'Fundação Florestal — comunidades tradicionais do Núcleo Picinguaba']
});

paginaConteudo('c_festas', {
  cat: 'cultura', tit: 'Música, dança e festas', sub: 'Fandango, ciranda, congada e São Pedro', arte: 'fandango',
  intro: 'Em Ubatuba, as festas misturam fé, música e trabalho. Muitas nasceram dos mutirões e das festas de santo.',
  blocos: [
    ['cards', [
      { t: 'Fandango caiçara', arte: 'fandango', d: 'Baile com viola, rabeca e pandeiro. Nas danças "batidas", os homens marcam o ritmo com tamancos. O IPHAN registrou o Fandango Caiçara como Patrimônio Cultural do Brasil em 2012.', tags: ['música', 'patrimônio'] },
      { t: 'Ciranda', arte: 'ciranda', d: 'Dança de roda dos bailes caiçaras, com versos cantados.', tags: ['dança'] },
      { t: 'Congada', arte: 'congada', d: 'Tradição afro-brasileira de cortejo, música e dança, ligada a festas de santos como São Benedito, presente em cidades do litoral norte.', tags: ['afro-brasileira'] },
      { t: 'Festa de São Pedro Pescador', arte: 'saoPedro', d: 'Em junho, festa do padroeiro dos pescadores, com procissão de barcos enfeitados pelo mar.', tags: ['29 de junho', 'mar'] }
    ]],
    ['sec', 'Calendário'],
    ['tabela', { cab: ['Quando', 'O quê'], lin: [['29 de junho', 'Dia de São Pedro: festa do padroeiro dos pescadores'], ['28 de outubro', 'Aniversário de Ubatuba (vila desde 1637)'], ['Outono e inverno', 'Temporada da tainha']] }],
    ['destaque', 'O app não reproduz letras de música. Para conhecer as canções, procure grupos de fandango e ciranda da região e o acervo da Fundart.']
  ],
  chaves: ['Fandango caiçara', 'viola', 'rabeca', 'tamancos', 'IPHAN', 'Ciranda', 'Congada', 'São Benedito', 'São Pedro'],
  perguntas: [
    ['Em que ano o IPHAN registrou o Fandango Caiçara como Patrimônio Cultural do Brasil?', '2012', ['1637', '1952', '1991']],
    ['Que instrumento de corda, parecido com um violino, toca no fandango?', 'Rabeca', ['Berimbau', 'Sanfona', 'Cavaquinho']],
    ['Qual santo é o padroeiro dos pescadores?', 'São Pedro', ['São Jorge', 'Santo Antônio', 'São Bento']],
    ['Nas danças "batidas" do fandango, o ritmo é marcado com:', 'Tamancos', ['Palmas apenas', 'Tambores de lata', 'Remos']]
  ],
  vf: [['A Festa de São Pedro Pescador tem procissão de barcos.', true], ['A congada é uma tradição japonesa.', false, 'É uma tradição afro-brasileira.']],
  fontes: ['IPHAN — Registro do Fandango Caiçara (2012)', 'Fundart — Fundação de Arte e Cultura de Ubatuba', 'Prefeitura de Ubatuba — calendário de eventos']
});

paginaConteudo('c_culinaria', {
  cat: 'cultura', tit: 'Comida caiçara', sub: 'Azul-marinho, farinha e peixe', arte: 'azulMarinho',
  intro: 'A cozinha caiçara usa o que vem do mar e da roça: peixe, banana, mandioca e frutas da mata.',
  blocos: [
    ['cards', [
      { t: 'Azul-marinho', arte: 'azulMarinho', d: 'O prato mais famoso: peixe cozido com **banana verde**. Segundo a tradição, a banana verde cozida na panela de ferro fica azulada — daí o nome.', tags: ['prato típico'] },
      { t: 'Farinha de mandioca', arte: 'farinha', d: 'Feita na casa de farinha. Acompanha quase tudo: peixe, feijão, café.', tags: ['roça'] },
      { t: 'Peixe seco e salgado', arte: 'peixe', d: 'Antes da geladeira, salgar e secar o peixe era o jeito de guardar comida.', tags: ['conserva'] },
      { t: 'Polpa de juçara', arte: 'jucara', d: 'Os frutos da palmeira juçara dão uma polpa roxa parecida com o açaí, sem precisar cortar a palmeira.', tags: ['mata'] }
    ]],
    ['destaque', 'Usar o fruto da juçara, em vez do palmito, ajuda a manter a palmeira viva e gera renda para as comunidades.']
  ],
  chaves: ['Azul-marinho', 'banana verde', 'panela de ferro', 'farinha', 'juçara', 'açaí', 'peixe'],
  perguntas: [
    ['Qual é o prato caiçara de peixe com banana verde?', 'Azul-marinho', ['Moqueca baiana', 'Barreado', 'Tacacá']],
    ['Segundo a tradição, por que o prato se chama azul-marinho?', 'A banana verde fica azulada na panela de ferro', ['Porque é servido num prato azul', 'Porque leva tinta de polvo', 'Porque é comido no mar']],
    ['O fruto de qual palmeira dá uma polpa parecida com o açaí?', 'Juçara', ['Coqueiro', 'Jerivá', 'Dendezeiro']]
  ],
  vf: [['O azul-marinho leva banana verde.', true], ['Para fazer polpa de juçara é preciso cortar a palmeira.', false, 'A polpa vem dos frutos; a palmeira continua viva.']],
  quem: [['Azul-marinho', ['Sou um prato caiçara.', 'Levo peixe e banana verde.', 'Dizem que fico azulado na panela de ferro.'], 'azulMarinho']],
  fontes: ['Fundart / Prefeitura de Ubatuba — culinária caiçara', 'DIEGUES, A. C. (org.). Enciclopédia Caiçara. NUPAUB/USP']
});

paginaConteudo('c_quilombos', {
  cat: 'cultura', tit: 'Quilombos de Ubatuba', sub: 'Caçandoca, Fazenda, Cambury e Sertão de Itamambuca', arte: 'quilombo',
  intro: 'Ubatuba tem comunidades quilombolas: famílias descendentes de pessoas africanas escravizadas que formaram e mantêm seus territórios.',
  blocos: [
    ['p', 'Na época do café e dos engenhos, havia fazendas com pessoas **escravizadas** no litoral norte. Depois da abolição, em 1888, e mesmo antes, famílias negras formaram comunidades em áreas afastadas, vivendo da roça e da pesca.'],
    ['p', 'A **Constituição de 1988** garantiu às comunidades **remanescentes de quilombos** o direito à propriedade de suas terras. O reconhecimento passa por órgãos como a **Fundação Cultural Palmares**, o **Itesp** (em São Paulo) e o **Incra**.'],
    ['sec', 'Comunidades reconhecidas'],
    ['cards', [
      { t: 'Cambury', arte: 'quilombo', d: 'No extremo norte, na divisa com Paraty. Reconhecida como quilombo em 2005. Fica dentro do Parque da Serra do Mar.', tags: ['norte'] },
      { t: 'Fazenda (Picinguaba)', arte: 'quilombo', d: 'Reconhecida pela Fundação Cultural Palmares em 2006 e pelo Itesp. Vive no Núcleo Picinguaba.', tags: ['norte'] },
      { t: 'Sertão de Itamambuca', arte: 'quilombo', d: 'Aparece na lista de quilombos reconhecidos do estado; o processo de território segue no Incra.', tags: ['centro-norte'] },
      { t: 'Caçandoca', arte: 'quilombo', d: 'No sul do município. O Incra reconheceu o território da comunidade.', tags: ['sul'] }
    ]],
    ['destaque', 'Os quilombos de Ubatuba mantêm roças, pesca, festas e a memória dos antepassados — e enfrentam pressões da especulação imobiliária.'],
    ['termos', [['Quilombo', 'Comunidade formada por pessoas negras que resistiram à escravidão; hoje, também seus descendentes e territórios.'], ['Itesp', 'Fundação Instituto de Terras do Estado de São Paulo.'], ['Incra', 'Instituto Nacional de Colonização e Reforma Agrária, que titula territórios quilombolas.']]]
  ],
  linha: [['2005', 'A comunidade do Cambury é reconhecida como quilombo.'], ['2006', 'A comunidade da Fazenda (Picinguaba) é reconhecida pela Fundação Cultural Palmares.']],
  chaves: ['Caçandoca', 'Cambury', 'Fazenda', 'Sertão de Itamambuca', 'Fundação Cultural Palmares', 'Itesp', 'Incra', 'Constituição de 1988', 'escravizadas'],
  perguntas: [
    ['Qual lei garantiu às comunidades quilombolas o direito às suas terras?', 'Constituição de 1988', ['Lei Áurea', 'Lei de Terras de 1850', 'Código Florestal']],
    ['Qual quilombo de Ubatuba fica na divisa com Paraty?', 'Cambury', ['Caçandoca', 'Sertão de Itamambuca', 'Maranduba']],
    ['Qual quilombo fica no sul de Ubatuba?', 'Caçandoca', ['Cambury', 'Fazenda', 'Picinguaba']],
    ['Em que ano a comunidade da Fazenda foi reconhecida pela Fundação Palmares?', '2006', ['1888', '1977', '2014']]
  ],
  vf: [['Caçandoca é uma comunidade quilombola de Ubatuba.', true], ['Os quilombos de Ubatuba ficam todos no Centro.', false, 'Ficam no norte (Cambury, Fazenda), no Sertão de Itamambuca e no sul (Caçandoca).']],
  fontes: ['Alesp — "Incra reconhece território da Comunidade da Caçandoca"', 'Prefeitura de Ubatuba — Relatório do Conselho Municipal de Povos e Comunidades Tradicionais', 'TRE-SP — audiência pública "Quilombos e aldeias de Ubatuba" (2023)', 'Incra — editais de territórios quilombolas de SP']
});

paginaConteudo('c_guarani', {
  cat: 'cultura', tit: 'Os Guarani de Ubatuba', sub: 'Terra Indígena Boa Vista do Sertão do Promirim', arte: 'aldeia',
  intro: 'No norte de Ubatuba vivem famílias Guarani Mbya, na Terra Indígena Boa Vista do Sertão do Promirim, dentro da Mata Atlântica.',
  blocos: [
    ['p', 'A **Terra Indígena Boa Vista do Sertão do Promirim** é dos **Guarani Mbya**. A área foi homologada pelo **Decreto nº 94.220, de 14 de abril de 1987**, e fica dentro do **Parque Estadual da Serra do Mar**.'],
    ['p', 'A Prefeitura cita as aldeias **Boa Vista**, **Akaray Mirim** e **Rio Bonito**, todas na região norte. A aldeia Boa Vista fica no bairro do **Prumirim**, a poucos quilômetros da BR-101.'],
    ['sec', 'Cultura guarani'],
    ['cards', [
      { t: 'Língua guarani', arte: 'aldeia', d: 'As crianças aprendem o guarani mbya em casa e na escola da aldeia.', tags: ['língua'] },
      { t: 'Casa de reza', arte: 'oca', d: 'A **opy** é a casa de reza, centro da vida espiritual da comunidade.', tags: ['espiritualidade'] },
      { t: 'Artesanato', arte: 'mata', d: 'Cestos, colares de sementes e bichinhos esculpidos em madeira, vendidos aos visitantes.', tags: ['arte'] },
      { t: 'Corais', arte: 'pessoas', d: 'Grupos de canto das aldeias guarani se apresentam em escolas e eventos.', tags: ['música'] }
    ]],
    ['termos', [['Homologar', 'Confirmar oficialmente os limites de uma terra indígena.'], ['Opy', 'Casa de reza guarani.'], ['Tekoa', 'Palavra guarani para aldeia, o lugar onde se vive o modo de ser guarani.']]]
  ],
  linha: [['1987', 'Homologada a Área Indígena Boa Vista do Sertão do Promirim, dos Guarani Mbya.']],
  chaves: ['Guarani Mbya', 'Boa Vista do Sertão do Promirim', '1987', 'Prumirim', 'opy', 'Akaray Mirim', 'Rio Bonito', 'Parque Estadual da Serra do Mar'],
  perguntas: [
    ['Qual povo indígena vive na TI Boa Vista do Sertão do Promirim?', 'Guarani Mbya', ['Tupinambá', 'Pataxó', 'Kaingang']],
    ['Como se chama a casa de reza guarani?', 'Opy', ['Oca', 'Taba', 'Maloca']],
    ['Em que ano a área indígena Boa Vista foi homologada?', '1987', ['1563', '1952', '2012']]
  ],
  vf: [['A TI Boa Vista fica no norte de Ubatuba.', true], ['Os Guarani de Ubatuba falam alemão.', false, 'Falam guarani mbya (e português).']],
  quem: [['Guarani Mbya', ['Vivemos no norte de Ubatuba, dentro da mata.', 'Nossa casa de reza se chama opy.', 'Nossa terra foi homologada em 1987.'], 'aldeia']],
  fontes: ['Decreto nº 94.220, de 14/04/1987 — homologa a Área Indígena Boa Vista do Sertão do Promirim', 'Instituto Socioambiental — Terras Indígenas no Brasil: TI Boa Vista do Sertão do Promirim', 'Prefeitura de Ubatuba — Relatório do Conselho de Povos e Comunidades Tradicionais']
});

/* ---------------- POLÍTICA ---------------- */
paginaConteudo('p_municipio', {
  cat: 'politica', tit: 'Como a cidade funciona', sub: 'Prefeitura, Câmara, Lei Orgânica e orçamento', arte: 'camara',
  intro: 'Ubatuba é um município: tem prefeito, vereadores, leis próprias e um orçamento votado todo ano.',
  blocos: [
    ['cards', [
      { t: 'Prefeitura (Executivo)', arte: 'vila', d: 'O **prefeito** e o vice são eleitos pelo voto para 4 anos. A Prefeitura cuida de escolas de educação infantil e fundamental, postos de saúde, coleta de lixo, ruas e turismo.', tags: ['executivo'] },
      { t: 'Câmara Municipal (Legislativo)', arte: 'camara', d: 'Os **vereadores** fazem as leis municipais, aprovam o orçamento e fiscalizam o prefeito.', tags: ['legislativo'] },
      { t: 'Conselhos municipais', arte: 'pessoas', d: 'Grupos com moradores e governo que discutem saúde, meio ambiente, cultura e comunidades tradicionais.', tags: ['participação'] }
    ]],
    ['sec', 'As leis da cidade'],
    ['p', 'A **Lei Orgânica** é como a "constituição" do município: diz como funcionam a Prefeitura e a Câmara. Abaixo dela vêm as leis municipais, como o **Plano Diretor**, que define onde se pode construir.'],
    ['sec', 'O caminho do dinheiro'],
    ['linha', [['PPA', 'Plano Plurianual: metas para 4 anos.'], ['LDO', 'Lei de Diretrizes Orçamentárias: prioridades do próximo ano.'], ['LOA', 'Lei Orçamentária Anual: quanto entra e quanto se gasta em cada área.']]],
    ['destaque', 'A lista completa de prefeitos e intendentes ainda **não entrou** neste app, porque não foi possível conferi-la com fontes oficiais. Consulte a Câmara Municipal ou a Fundart.'],
    ['termos', [['Executivo', 'Poder que governa e executa as leis (Prefeitura).'], ['Legislativo', 'Poder que faz as leis e fiscaliza (Câmara).'], ['Plano Diretor', 'Lei que organiza o crescimento da cidade.']]]
  ],
  chaves: ['prefeito', 'vereadores', 'Lei Orgânica', 'Plano Diretor', 'Câmara Municipal', 'PPA', 'LDO', 'LOA', 'conselhos'],
  perguntas: [
    ['Quem faz as leis municipais e fiscaliza o prefeito?', 'Os vereadores, na Câmara Municipal', ['O governador', 'O juiz da comarca', 'O Projeto TAMAR']],
    ['Qual lei funciona como a "constituição" do município?', 'Lei Orgânica', ['Plano Diretor', 'LOA', 'Código Florestal']],
    ['Qual lei diz quanto a cidade vai gastar em cada área no ano?', 'LOA (Lei Orçamentária Anual)', ['PPA', 'Lei Orgânica', 'Estatuto da Cidade']],
    ['Qual lei define onde se pode construir na cidade?', 'Plano Diretor', ['Lei Orgânica', 'LDO', 'Lei Áurea']]
  ],
  vf: [['O mandato do prefeito é de 4 anos.', true], ['A Câmara Municipal é o Poder Executivo.', false, 'A Câmara é o Legislativo; a Prefeitura é o Executivo.']],
  fontes: ['Constituição Federal de 1988, arts. 29 a 31 e 165', 'Câmara Municipal de Ubatuba — Lei Orgânica do Município', 'Prefeitura de Ubatuba — portal da transparência']
});

paginaConteudo('p_debates', {
  cat: 'politica', tit: 'Dois lados', sub: 'Debates sobre o futuro de Ubatuba', arte: 'balanca',
  intro: 'Ubatuba vive escolhas difíceis entre crescer e preservar. Veja os fatos e os argumentos de cada lado — sem torcida.',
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
      tema: 'Taxa ambiental para visitantes', fatos: ['Algumas cidades turísticas cobram taxa de preservação ambiental de veículos de fora, como Bombinhas (SC).', 'A ideia é discutida em cidades do litoral paulista.'],
      a: { t: 'A favor da taxa', itens: ['Quem visita ajuda a pagar a limpeza e a proteção ambiental.', 'Pode diminuir o excesso de carros na alta temporada.'] },
      b: { t: 'Contra a taxa', itens: ['Pode afastar turistas e prejudicar o comércio.', 'Há dúvidas sobre onde o dinheiro seria aplicado.', 'Moradores de cidades vizinhas também pagariam.'] }
    }]
  ],
  chaves: ['turismo', 'preservação', 'parque', 'comunidades tradicionais', 'taxa de preservação ambiental', 'Bombinhas', 'especulação'],
  perguntas: [
    ['Qual cidade é citada como exemplo de cobrança de taxa de preservação ambiental?', 'Bombinhas (SC)', ['Ubatuba (SP)', 'Manaus (AM)', 'Brasília (DF)']],
    ['Qual destes é um argumento de quem defende mais turismo?', 'Gera empregos em hotéis, restaurantes e passeios', ['Aumenta o lixo no verão', 'Lota as trilhas', 'Causa falta de água']]
  ],
  vf: [['A página "Dois lados" mostra argumentos a favor e contra sem tomar partido.', true]],
  fontes: ['Fundação Florestal — Plano de manejo do PESM e participação das comunidades', 'Agência FAPESP — conflitos no Parque Estadual da Serra do Mar', 'Prefeitura de Bombinhas — Taxa de Preservação Ambiental']
});
