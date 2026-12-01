'use strict';
/* 102 praias listadas pela Secretaria Municipal de Turismo (turismo.ubatuba.sp.gov.br/praias).
   Coordenadas do site; mar e acesso resumidos a partir da leitura de cada página (consulta em dezembro de 2026). */
var PRAIAS_TODAS = [
{
"n": "Praia do Ubatumirim",
"ll": [
-23.336,
-44.8975
],
"r": "Norte",
"m": "C",
"a": "R",
"ad": "estrada de terra a partir da BR-101",
"x": "Plana e rasa, com cerca de 2 km.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-ubatumirim/"
},
{
"n": "Praia da Justa",
"ll": [
-23.3363,
-44.9116
],
"r": "Norte",
"m": "C",
"a": "T",
"ad": "cerca de 10 min a partir de Ubatumirim",
"x": "Boa para banho e mergulho.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-justa/"
},
{
"n": "Praia Estaleiro do Padre",
"ll": [
-23.3445,
-44.8838
],
"r": "Norte",
"m": "C",
"a": "R",
"ad": "estrada de terra ao lado do manguezal",
"x": "Cerca de 1,5 km.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-estaleiro-do-padre/"
},
{
"n": "Praia do Puruba",
"ll": [
-23.3551,
-44.9365
],
"r": "Norte",
"m": "T",
"a": "R",
"ad": "via secundária; é preciso cruzar o rio",
"x": "Encontro dos rios Quiririm e Puruba.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-puruba/"
},
{
"n": "Praia da Taquara",
"ll": [
-23.3589,
-44.8704
],
"r": "Norte",
"m": "A",
"a": "B",
"ad": "pelo mar ou pela encosta da Praia da Fazenda",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-taquara/"
},
{
"n": "Praia da Fazenda",
"ll": [
-23.3601,
-44.8563
],
"r": "Norte",
"m": "A",
"a": "R",
"ad": "estrada de terra até a sede do Núcleo Picinguaba",
"x": "Às vezes boas ondas; bica de água doce.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-fazenda/"
},
{
"n": "Almada",
"ll": [
-23.3611,
-44.8887
],
"r": "Norte",
"m": "C",
"a": "R",
"ad": "estrada asfaltada a partir da BR-101",
"x": "Quiosques; de frente para o pôr do sol.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-almada/"
},
{
"n": "Brava da Almada",
"ll": [
-23.3633,
-44.8794
],
"r": "Norte",
"m": "A",
"a": "T",
"ad": "cerca de 20 min a partir da Praia do Engenho",
"x": "Ondas para surfe; sem estrutura.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/brava-da-almada/"
},
{
"n": "Praia do Meio",
"ll": [
-23.3634,
-44.9476
],
"r": "Norte",
"m": "C",
"a": "X",
"ad": "passagem por propriedade particular",
"x": "Mar bem calmo.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-meio/"
},
{
"n": "Praia do Engenho",
"ll": [
-23.3641,
-44.8875
],
"r": "Norte",
"m": "C",
"a": "R",
"ad": "continuação da Praia da Almada",
"x": "Cerca de 500 m.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-engenho/"
},
{
"n": "Praia Canto Itaipu",
"ll": [
-23.3642,
-44.8876
],
"r": "Norte",
"m": "C",
"a": "T",
"ad": "a pé pelo canto esquerdo do Prumirim",
"x": "Mar mais calmo que o do Prumirim.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-canto-itaipu/"
},
{
"n": "Prainha",
"ll": [
-23.3649,
-44.9481
],
"r": "Norte",
"m": "C",
"a": "T",
"ad": "trilha difícil entre o Léo e a Praia do Meio",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha/"
},
{
"n": "Laço da Cavala",
"ll": [
-23.3686,
-44.8899
],
"r": "Norte",
"m": "C",
"a": "T",
"ad": "cerca de 10 min a partir da Praia do Engenho",
"x": "Águas cristalinas.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/laco-da-cavala/"
},
{
"n": "Prainha do Camburi",
"ll": [
-23.3701,
-44.7894
],
"r": "Norte",
"m": "",
"a": "T",
"ad": "cerca de 10 min a partir do Camburi",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha-do-camburi/"
},
{
"n": "Praia do Camburi",
"ll": [
-23.3703,
-44.7854
],
"r": "Norte",
"m": "V",
"a": "R",
"ad": "via secundária; há ônibus",
"x": "Divisa com Paraty; comunidade quilombola.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-camburi/"
},
{
"n": "Brava do Camburi",
"ll": [
-23.3708,
-44.8
],
"r": "Norte",
"m": "A",
"a": "T",
"ad": "trilha íngreme de cerca de 30 min",
"x": "Procurada por surfistas; sem estrutura.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-brava-do-camburi/"
},
{
"n": "Praia do Léo",
"ll": [
-23.3715,
-44.95
],
"r": "Norte",
"m": "C",
"a": "T",
"ad": "estrada de terra e trilha",
"x": "Poucas ondas, muitas pedras.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-leo/"
},
{
"n": "Praia das Bicas",
"ll": [
-23.372,
-44.8385
],
"r": "Norte",
"m": "",
"a": "T",
"ad": "picada a partir da estrada de Picinguaba",
"x": "Tem a bica de água doce que dá o nome.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-das-bicas/"
},
{
"n": "Prainha dos Porcos",
"ll": [
-23.3756,
-44.9031
],
"r": "Norte",
"m": "C",
"a": "B",
"ad": "pelo mar",
"x": "Na baía de Ubatumirim.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha-dos-porcos/"
},
{
"n": "Praia de Picinguaba",
"ll": [
-23.3763,
-44.8389
],
"r": "Norte",
"m": "C",
"a": "R",
"ad": "estrada asfaltada até a vila",
"x": "Vila de pescadores; barcos para as ilhas.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-de-picinguaba/"
},
{
"n": "Praia do Lança",
"ll": [
-23.3792,
-44.9504
],
"r": "Norte",
"m": "",
"a": "T",
"ad": "cerca de 200 m pelas pedras",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-lanca/"
},
{
"n": "Praia do Prumirim",
"ll": [
-23.3796,
-44.9571
],
"r": "Norte",
"m": "T",
"a": "R",
"ad": "pela BR-101",
"x": "Cerca de 1,2 km.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-prumirim/"
},
{
"n": "Praia das Conchas",
"ll": [
-23.3853,
-44.9635
],
"r": "Norte",
"m": "C",
"a": "R",
"ad": "entrada curta no bairro do Prumirim",
"x": "Areia cheia de conchas.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-das-conchas/"
},
{
"n": "Praia do Félix",
"ll": [
-23.3889,
-44.9708
],
"r": "Norte",
"m": "V",
"a": "R",
"ad": "pelo condomínio, com caminhada",
"x": "Calmo no lado direito; ondas no outro.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-felix/"
},
{
"n": "Prainha do Félix",
"ll": [
-23.3929,
-44.9709
],
"r": "Norte",
"m": "",
"a": "T",
"ad": "poucos minutos pelas pedras do Félix",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha-do-felix/"
},
{
"n": "Praia Brava de Itamambuca",
"ll": [
-23.3979,
-44.9871
],
"r": "Norte",
"m": "A",
"a": "T",
"ad": "trilha difícil de cerca de 40 min a partir de Itamambuca",
"x": "Deserta, cercada de mata.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-brava-de-itamambuca/"
},
{
"n": "Praia de Itamambuca",
"ll": [
-23.4019,
-45.0023
],
"r": "Norte",
"m": "A",
"a": "R",
"ad": "pela BR-101, cruzando o rio Itamambuca",
"x": "Campeonatos de surfe nacionais e mundiais.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-de-itamambuca/"
},
{
"n": "Praia do Alto",
"ll": [
-23.4142,
-45.0231
],
"r": "Norte",
"m": "C",
"a": "T",
"ad": "trilha íngreme a partir da BR-101",
"x": "Boa para mergulho.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-alto/"
},
{
"n": "Praia da Barra Seca",
"ll": [
-23.417,
-45.0508
],
"r": "Centro",
"m": "C",
"a": "R",
"ad": "via secundária a partir da BR-101",
"x": "Vista do Centro e do Pico do Corcovado.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-barra-seca/"
},
{
"n": "Praia Vermelha do Norte",
"ll": [
-23.417,
-45.0362
],
"r": "Norte",
"m": "A",
"a": "R",
"ad": "à beira da BR-101",
"x": "Um dos melhores picos de surfe da cidade.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-vermelha-do-norte/"
},
{
"n": "Praia do Japonês",
"ll": [
-23.4204,
-44.8546
],
"r": "Norte",
"m": "C",
"a": "B",
"ad": "barco de cerca de 15 min a partir de Picinguaba",
"x": "Ótima para mergulho.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-japones/"
},
{
"n": "Praia do Perequê-açú",
"ll": [
-23.4216,
-45.0623
],
"r": "Centro",
"m": "A",
"a": "R",
"ad": "várias entradas no bairro",
"x": "Urbanizada; às vezes boas ondas.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-pereque-acu/"
},
{
"n": "Praia das Couves",
"ll": [
-23.4225,
-44.8559
],
"r": "Norte",
"m": "C",
"a": "B",
"ad": "barco de cerca de 15 min a partir de Picinguaba",
"x": "Ótima para mergulho.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha-das-couves/"
},
{
"n": "Saco da Mãe Maria",
"ll": [
-23.4225,
-45.0427
],
"r": "Norte",
"m": "A",
"a": "T",
"ad": "trilha a partir da Vermelha do Norte ou da Barra Seca",
"x": "Deserta; nascente de água doce.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/saco-da-mae-maria/"
},
{
"n": "Praia do Matarazzo",
"ll": [
-23.4313,
-45.0655
],
"r": "Centro",
"m": "C",
"a": "R",
"ad": "perto da ponte do Perequê-Açu",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-matarazzo/"
},
{
"n": "Praia do Cruzeiro (Iperoig)",
"ll": [
-23.4395,
-45.0691
],
"r": "Centro",
"m": "",
"a": "R",
"ad": "no Centro da cidade",
"x": "Toda a estrutura; a antiga Iperoig.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-iperoig-ou-cruzeiro/"
},
{
"n": "Praia do Itaguá",
"ll": [
-23.4509,
-45.0647
],
"r": "Centro",
"m": "C",
"a": "R",
"ad": "perto do trevo da Praia Grande",
"x": "Urbanizada; TAMAR e Aquário.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-itagua/"
},
{
"n": "Prainha do Cais",
"ll": [
-23.4515,
-45.0462
],
"r": "Centro",
"m": "",
"a": "T",
"ad": "contornando a encosta do Itaguá",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha-do-cais/"
},
{
"n": "Praia do Cedrinho",
"ll": [
-23.4595,
-45.0348
],
"r": "Norte",
"m": "C",
"a": "R",
"ad": "parte do caminho é de terra",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-cedrinho/"
},
{
"n": "Praia Vermelha do Centro",
"ll": [
-23.4637,
-45.049
],
"r": "Centro",
"m": "A",
"a": "R",
"ad": "via urbana a partir da BR-101",
"x": "A \"Vermelhinha\", procurada para surfe.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-vermelha-do-centro/"
},
{
"n": "Praia do Tenório",
"ll": [
-23.4649,
-45.0562
],
"r": "Centro",
"m": "A",
"a": "R",
"ad": "via urbana a partir da BR-101",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-tenorio/"
},
{
"n": "Praia Grande",
"ll": [
-23.4727,
-45.0665
],
"r": "Sul",
"m": "A",
"a": "R",
"ad": "à beira da BR-101",
"x": "Boas ondas para surfe.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-grande/"
},
{
"n": "Praia das Toninhas",
"ll": [
-23.4873,
-45.0741
],
"r": "Sul",
"m": "V",
"a": "R",
"ad": "à beira da BR-101",
"x": "Ondas no canto esquerdo (Rock Point); mais calmo no direito.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-das-toninhas/"
},
{
"n": "Praia do Perequê-Mirim",
"ll": [
-23.4892,
-45.1048
],
"r": "Sul",
"m": "C",
"a": "R",
"ad": "à beira da BR-101",
"x": "Cerca de 900 m.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/pereque-mirim/"
},
{
"n": "Praia da Enseada",
"ll": [
-23.4926,
-45.0905
],
"r": "Sul",
"m": "C",
"a": "R",
"ad": "à beira da BR-101",
"x": "Areia batida, muitas entradas.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-enseada/"
},
{
"n": "Praia da Santa Rita",
"ll": [
-23.4937,
-45.1028
],
"r": "Sul",
"m": "C",
"a": "R",
"ad": "via secundária a partir da BR-101",
"x": "Boa para banho.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-santa-rita/"
},
{
"n": "Praia da Barra",
"ll": [
-23.4952,
-45.1647
],
"r": "Sul",
"m": "C",
"a": "T",
"ad": "a pé desde a Praia Dura, cruzando o Rio Escuro",
"x": "Pequena, com muitas pedras.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-barra/"
},
{
"n": "Praia Dura",
"ll": [
-23.4952,
-45.1723
],
"r": "Sul",
"m": "A",
"a": "R",
"ad": "pela BR-101",
"x": "Às vezes boas ondas; barra do Rio Escuro.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-dura/"
},
{
"n": "Brava do Perequê-Mirim",
"ll": [
-23.4961,
-45.1115
],
"r": "Sul",
"m": "C",
"a": "R",
"ad": "entrada sinalizada na BR-101",
"x": "Pequena, com cerca de 60 m.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/brava-do-pereque-mirim/"
},
{
"n": "Prainha da Boa Vista",
"ll": [
-23.4969,
-45.1033
],
"r": "Sul",
"m": "",
"a": "X",
"ad": "por dentro de loteamento particular",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha-da-boa-vista/"
},
{
"n": "Praia da Palmira",
"ll": [
-23.4977,
-45.1546
],
"r": "Sul",
"m": "",
"a": "",
"ad": "",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-palmira/"
},
{
"n": "Praia da Domingas Dias",
"ll": [
-23.4978,
-45.1447
],
"r": "Sul",
"m": "C",
"a": "T",
"ad": "trilha curta a partir do Lázaro",
"x": "Águas calmas e cristalinas.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-domingas-dias/"
},
{
"n": "Prainha da Enseada",
"ll": [
-23.4978,
-45.083
],
"r": "Sul",
"m": "",
"a": "T",
"ad": "trilha curta no fim da rua",
"x": "Bica de água doce; começo de trilhas.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha-da-enseada/"
},
{
"n": "Praia do Codó",
"ll": [
-23.5004,
-45.1207
],
"r": "Sul",
"m": "",
"a": "X",
"ad": "precisa de autorização",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-codo/"
},
{
"n": "Praia do Lamberto",
"ll": [
-23.5008,
-45.1188
],
"r": "Sul",
"m": "",
"a": "X",
"ad": "dentro da base do Instituto Oceanográfico (USP)",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-lamberto/"
},
{
"n": "Saco da Ribeira",
"ll": [
-23.5016,
-45.1229
],
"r": "Sul",
"m": "",
"a": "R",
"ad": "via asfaltada a partir da BR-101",
"x": "Marina e saída de barcos.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/saco-da-ribeira/"
},
{
"n": "Prainha do Sul",
"ll": [
-23.5023,
-45.1726
],
"r": "Sul",
"m": "",
"a": "T",
"ad": "trilha a partir da estrada da Fortaleza",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha-do-sul/"
},
{
"n": "Praia do Godói",
"ll": [
-23.5028,
-45.0769
],
"r": "Sul",
"m": "",
"a": "T",
"ad": "cerca de 55 min a partir da Prainha da Enseada",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-godoi/"
},
{
"n": "Praia do Lázaro",
"ll": [
-23.5028,
-45.1363
],
"r": "Sul",
"m": "",
"a": "R",
"ad": "à beira da BR-101",
"x": "Muito procurada; águas limpas.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-lazaro/"
},
{
"n": "Praia Brava do Sul",
"ll": [
-23.5037,
-45.1732
],
"r": "Sul",
"m": "C",
"a": "R",
"ad": "pela estrada da Fortaleza",
"x": "Pequena e sombreada.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-brava-do-sul/"
},
{
"n": "Praia de Itapecerica",
"ll": [
-23.5039,
-45.0773
],
"r": "Sul",
"m": "",
"a": "T",
"ad": "cerca de 50 min a partir da Prainha da Enseada",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-de-itapecerica/"
},
{
"n": "Praia da Xandra",
"ll": [
-23.5048,
-45.0772
],
"r": "Sul",
"m": "",
"a": "T",
"ad": "cerca de 45 min a partir da Prainha da Enseada",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-xandra/"
},
{
"n": "Praia da Dionísia",
"ll": [
-23.5072,
-45.1109
],
"r": "Sul",
"m": "",
"a": "X",
"ad": "pelo mar ou por acesso restrito",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-dionisia/"
},
{
"n": "Praia da Ribeira",
"ll": [
-23.5072,
-45.1142
],
"r": "Sul",
"m": "C",
"a": "R",
"ad": "via secundária a partir da BR-101",
"x": "Quase sem ondas.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-ribeira/"
},
{
"n": "Praia de Fora",
"ll": [
-23.5091,
-45.0809
],
"r": "Sul",
"m": "A",
"a": "T",
"ad": "cerca de 30 min a partir da Prainha da Enseada",
"x": "Às vezes boas ondas.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-de-fora/"
},
{
"n": "Praia da Sununga",
"ll": [
-23.5095,
-45.1326
],
"r": "Sul",
"m": "S",
"a": "R",
"ad": "via secundária com muitas curvas",
"x": "Famosa pelo skimboard; Gruta que Chora.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-sununga/"
},
{
"n": "Praia Vermelha do Sul",
"ll": [
-23.5099,
-45.1734
],
"r": "Sul",
"m": "C",
"a": "R",
"ad": "pela estrada da Fortaleza",
"x": "Boa para mergulho e canoagem.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-vermelha-do-sul/"
},
{
"n": "Prainha da Vermelha",
"ll": [
-23.5126,
-45.1696
],
"r": "Sul",
"m": "",
"a": "R",
"ad": "pela estrada da Fortaleza",
"x": "Água esverdeada.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha-da-vermelha/"
},
{
"n": "Praia do Flamengo",
"ll": [
-23.5128,
-45.1104
],
"r": "Sul",
"m": "",
"a": "T",
"ad": "cerca de 15 min a partir da Ribeira",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-flamengo/"
},
{
"n": "Praia das Costas",
"ll": [
-23.5161,
-45.1662
],
"r": "Sul",
"m": "C",
"a": "R",
"ad": "pela estrada da Fortaleza",
"x": "Quase deserta, com um riacho.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-das-costas/"
},
{
"n": "Praia do Flamenguinho",
"ll": [
-23.517,
-45.1086
],
"r": "Sul",
"m": "",
"a": "X",
"ad": "propriedade particular restringe a passagem",
"x": "Pequena, com cerca de 30 m.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-flamenguinho/"
},
{
"n": "Praia das Sete Fontes",
"ll": [
-23.5197,
-45.1136
],
"r": "Sul",
"m": "T",
"a": "T",
"ad": "cerca de 15 min a partir do Flamengo",
"x": "Vista para a Ilha do Mar Virado.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-das-sete-fontes/"
},
{
"n": "Praia da Lagoinha",
"ll": [
-23.5199,
-45.1993
],
"r": "Sul",
"m": "",
"a": "R",
"ad": "à beira da BR-101",
"x": "Cerca de 3 km; começo de trilhas para o sul.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-lagoinha/"
},
{
"n": "Praia Brava da Fortaleza",
"ll": [
-23.5204,
-45.1668
],
"r": "Sul",
"m": "C",
"a": "R",
"ad": "pela estrada da Fortaleza",
"x": "Quase deserta, com um riacho.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/brava-da-fortaleza/"
},
{
"n": "Praia do Bonete",
"ll": [
-23.5271,
-45.1875
],
"r": "Sul",
"m": "C",
"a": "T",
"ad": "cerca de 30 min a partir da Lagoinha, ou de barco",
"x": "Preservada e sombreada.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-bonete/"
},
{
"n": "Praia do Peres",
"ll": [
-23.5271,
-45.1875
],
"r": "Sul",
"m": "C",
"a": "T",
"ad": "cerca de 25 min a partir da Lagoinha",
"x": "Areia escura, com pedras.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-peres/"
},
{
"n": "Praia Grande do Bonete",
"ll": [
-23.5271,
-45.1875
],
"r": "Sul",
"m": "T",
"a": "T",
"ad": "cerca de 50 min a partir da Lagoinha, ou de barco",
"x": "Comunidade de pescadores.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-grande-do-bonete/"
},
{
"n": "Praia do Sapê",
"ll": [
-23.5277,
-45.2158
],
"r": "Sul",
"m": "",
"a": "R",
"ad": "à beira da rodovia",
"x": "Para família; passeios de barco.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-sape/"
},
{
"n": "Praia da Fortaleza",
"ll": [
-23.5293,
-45.1658
],
"r": "Sul",
"m": "C",
"a": "R",
"ad": "estrada asfaltada a partir da BR-101",
"x": "Boa para mergulho no canto esquerdo.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-fortaleza/"
},
{
"n": "Prainha de Fora",
"ll": [
-23.5347,
-45.0452
],
"r": "Sul",
"m": "C",
"a": "B",
"ad": "pelo mar ou por trilha desde a Praia do Presídio",
"x": "Na Ilha Anchieta.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha-de-fora/"
},
{
"n": "Praia do Leste",
"ll": [
-23.5359,
-45.0621
],
"r": "Sul",
"m": "T",
"a": "B",
"ad": "pelo mar ou por trilha desde a Praia do Presídio",
"x": "Na Ilha Anchieta; bica de água doce.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-leste/"
},
{
"n": "Praia do Presídio",
"ll": [
-23.5387,
-45.0661
],
"r": "Sul",
"m": "C",
"a": "B",
"ad": "barco ou escuna",
"x": "Na Ilha Anchieta; ruínas do presídio.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-presidio/"
},
{
"n": "Praia das Palmas",
"ll": [
-23.538822,
-45.074018
],
"r": "Sul",
"m": "C",
"a": "B",
"ad": "pelo mar ou por trilha desde a Praia do Presídio",
"x": "Na Ilha Anchieta.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-das-palmas/"
},
{
"n": "Prainha da Deserta",
"ll": [
-23.5392,
-45.1691
],
"r": "Sul",
"m": "C",
"a": "T",
"ad": "trilha ou costeira",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha-da-deserta/"
},
{
"n": "Praia Deserta",
"ll": [
-23.5397,
-45.1705
],
"r": "Sul",
"m": "",
"a": "T",
"ad": "trilha média de cerca de 30 min",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-deserta/"
},
{
"n": "Praia do Cedro",
"ll": [
-23.5404,
-45.1661
],
"r": "Sul",
"m": "",
"a": "T",
"ad": "cerca de 40 min a partir da Grande do Bonete",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-cedro/"
},
{
"n": "Praia de Maranduba",
"ll": [
-23.5419,
-45.2292
],
"r": "Sul",
"m": "C",
"a": "R",
"ad": "à beira da BR-101",
"x": "Urbanizada; boa para família.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-de-maranduba/"
},
{
"n": "Praia do Sul",
"ll": [
-23.5461,
-45.078
],
"r": "Sul",
"m": "C",
"a": "B",
"ad": "pelo mar ou por trilha desde a Praia das Palmas",
"x": "Na Ilha Anchieta.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-sul/"
},
{
"n": "Praia da Maranduba",
"ll": [
-23.5498,
-45.2187
],
"r": "Sul",
"m": "C",
"a": "B",
"ad": "barcos a partir de Maranduba ou da Lagoinha",
"x": "Águas calmas e cristalinas.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha-da-maranduba/"
},
{
"n": "Praia do Pulso",
"ll": [
-23.5565,
-45.2201
],
"r": "Sul",
"m": "C",
"a": "R",
"ad": "estrada de terra e caminhada",
"x": "Águas mansas.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-pulso/"
},
{
"n": "Praia da Caçandoca",
"ll": [
-23.5621,
-45.2183
],
"r": "Sul",
"m": "",
"a": "R",
"ad": "estrada de terra a partir da BR-101",
"x": "Território quilombola.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-cacandoca/"
},
{
"n": "Praia da Caçandoquinha",
"ll": [
-23.5653,
-45.2154
],
"r": "Sul",
"m": "C",
"a": "X",
"ad": "propriedade particular limita a entrada",
"x": "Na enseada do Mar Virado.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-cacandoquinha/"
},
{
"n": "Praia da Raposa",
"ll": [
-23.5688,
-45.2154
],
"r": "Sul",
"m": "",
"a": "X",
"ad": "trilha que começa em propriedade particular",
"x": "Bica de água doce.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-raposa/"
},
{
"n": "Saco das Bananas",
"ll": [
-23.5818,
-45.2279
],
"r": "Sul",
"m": "C",
"a": "T",
"ad": "trilha difícil de cerca de 30 min",
"x": "Em forma de ferradura.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/saco-das-bananas/"
},
{
"n": "Praia das Galhetas",
"ll": [
-23.5819,
-45.2769
],
"r": "Sul",
"m": "",
"a": "R",
"ad": "asfalto a partir da BR-101",
"x": "A última do sul, na divisa com Caraguatatuba.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-das-galhetas/"
},
{
"n": "Praia do Simão",
"ll": [
-23.5846,
-45.2378
],
"r": "Sul",
"m": "A",
"a": "T",
"ad": "trilha média a difícil, mais de 50 min",
"x": "Procurada por surfistas; camping.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-simao/"
},
{
"n": "Praia da Figueira",
"ll": [
-23.5863,
-45.2734
],
"r": "Sul",
"m": "T",
"a": "R",
"ad": "asfalto e terra a partir da BR-101",
"x": "Às vezes ondas fortes.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-figueira/"
},
{
"n": "Praia da Lagoa",
"ll": [
-23.5898,
-45.2545
],
"r": "Sul",
"m": "",
"a": "R",
"ad": "asfalto e terra a partir da BR-101",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-lagoa/"
},
{
"n": "Praia Mansa",
"ll": [
-23.5915,
-45.2614
],
"r": "Sul",
"m": "C",
"a": "T",
"ad": "cerca de 30 min a partir da Ponta Aguda",
"x": "Deserta.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-mansa/"
},
{
"n": "Praia da Ponta Aguda",
"ll": null,
"r": "Sul",
"m": "C",
"a": "R",
"ad": "asfalto e terra a partir da BR-101",
"x": "Trilha para a Praia Mansa.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-da-ponta-aguda/"
},
{
"n": "Praia do Oeste",
"ll": null,
"r": "Sul",
"m": "",
"a": "T",
"ad": "cerca de 20 min a partir da Lagoinha",
"x": "",
"u": "https://turismo.ubatuba.sp.gov.br/praias/praia-do-oeste/"
},
{
"n": "Prainha do Prumirim",
"ll": null,
"r": "Norte",
"m": "C",
"a": "B",
"ad": "táxi-boat de poucos minutos",
"x": "Na Ilha do Prumirim.",
"u": "https://turismo.ubatuba.sp.gov.br/praias/prainha-do-prumirim/"
}
];
