'use strict';
/* ===== Fotos reais (Wikimedia Commons, licenças livres) =====
   FOTOS[chave] = { t: legenda, a: autor, l: licença, u: página no Commons }
   O arquivo fica em img/<chave>.jpg (asset do APK, servido em https://ubatuba.local/<chave>.jpg).
   Sem foto para a chave, o app continua usando a ilustração SVG. */
var FOTOS = window.FOTOS_DADOS || {};

/* chave de ilustração (arte) -> chave de foto, quando os nomes diferem */
var FOTO_DE_ARTE = {
  rStaden: 'staden', rAnchieta: 'anchieta', rNobrega: 'nobrega', rCunhambebe: 'cunhambebe', rFilipe: 'filipe', rCiccillo: 'ciccillo',
  baleia: 'jubarte', manguezal: 'mangue', caranguejo: 'uca', sapo: 'brachycephalus', surfeOnda: 'itamambuca', surfe: 'itamambuca',
  igreja: 'matriz', cruz: 'matriz', cadeia: 'paco', presidio: 'presidio', vila: 'picinguaba', ilha: 'couves', serra: 'serra',
  mata: 'mataatlantica', praia: 'praiagrande', farinha: 'casafarinha', mar: 'couves', uba: 'canoa', caicara: 'caicara',
  coralSol: 'coralsol', camara: 'camara', azulMarinho: 'azulmarinho', saoPedro: 'saopedro', quilombo: 'cacandoca', aldeia: 'boavista',
  oca: 'opy', cerco: 'redepesca', fandango: 'fandango2', peixe: 'tainha', fundo: 'ourico', figueira: 'jequitiba', parque: 'presidio',
  trilha: 'sete', anchieta: 'anchieta', tamar: 'tamar', aquario: 'aquario', sobrado: 'sobrado', congada: 'congada'
};

/* título do card -> foto do próprio item */
var FOTO_CARD = {
  'Muitas canoas': 'canoa', 'Manuel da Nóbrega': 'nobrega', 'José de Anchieta': 'anchieta', 'Sobradão do Porto': 'sobrado', 'Paço da Nóbrega': 'paco',
  'Ruínas do presídio': 'presidio', 'Natureza da ilha': 'presidiopraia', 'Capital do Surfe': 'itamambuca', 'Projeto TAMAR': 'tamar', 'Coral-sol': 'coralsol',
  'Cunhambebe': 'cunhambebe', 'Hans Staden': 'staden', 'Ciccillo Matarazzo': 'ciccillo', 'Filipe Toledo': 'filipe', 'Igreja Matriz': 'matriz',
  'Floresta da encosta': 'mataatlantica', 'Restinga': 'restinga', 'Manguezal': 'mangue', 'Costão rochoso': 'costao',
  'Saíra-sete-cores': 'saira', 'Tucano-de-bico-verde': 'tucano', 'Araponga': 'araponga', 'Quati': 'quati', 'Jararaca': 'jararaca',
  'Sapinhos-pingo-de-ouro': 'brachycephalus', 'Baleia-jubarte': 'jubarte', 'Gaivotão': 'gaivota', 'Fragata': 'fragata', 'Tainha': 'tainha',
  'Mero': 'mero', 'Cavalo-marinho': 'cavalo', 'Guaiamum': 'guaiamum', 'Palmito-juçara': 'jucara', 'Guapuruvu': 'guapuruvu', 'Quaresmeira': 'quaresmeira',
  'Manacá-da-serra': 'manaca', 'Bromélias': 'bromelia', 'Orquídeas': 'orquidea', 'Embaúba': 'embauba', 'Mangue-vermelho': 'mangue', 'Mandioca': 'mandioca',
  'Palmito ilegal': 'jucara', 'Ocupação de encostas': 'encosta', 'Pinguim-de-magalhães': 'pinguim', 'Trinta-réis': 'trintareis', 'Caranguejo-uçá': 'uca',
  'Paca': 'paca', 'Morcegos': 'morcego', 'Jiboia': 'jiboia', 'Coral-verdadeira': 'coralcobra', 'Teiú': 'teiu', 'Pererecas de bromélia': 'perereca',
  'Robalo': 'robalo', 'Garoupa': 'garoupa', 'Polvo': 'polvo', 'Ouriço-do-mar': 'ourico', 'Estrela-do-mar': 'estrela', 'Coral-cérebro': 'coralcerebro',
  'Jataí': 'jatai', 'Uruçu': 'urucu', 'Borboleta-azul': 'morpho', 'Jequitibá': 'jequitiba', 'Ipê': 'ipe', 'Cambuci': 'cambucifruta', 'Pitanga': 'pitanga',
  'Araçá': 'araca', 'Aroeira-vermelha': 'aroeira', 'Xaxim': 'xaxim', 'Tiê-sangue': 'tiesangue', 'Tangará': 'tangara', 'Sabiá-una': 'sabiauna',
  'Beija-flor-de-fronte-violeta': 'beijaflor', 'Jacuaçu': 'jacuacu', 'Maitaca-verde': 'maritaca', 'Tesourão': 'fragata', 'Trinta-réis-de-bico-vermelho': 'trintareis',
  'Garça-branca-grande': 'garca', 'Martim-pescador-grande': 'martim', 'Bem-te-vi': 'bemtevi', 'Aranha-armadeira': 'armadeira', 'Peixe-borboleta': 'borboletapeixe',
  'Sargentinho': 'sargentinho', 'Frade': 'frade', 'Budião': 'budiao', 'Grumixama': 'grumixama', 'Uvaia': 'uvaia', 'Cambucá': 'cambuca', 'Juçara': 'jucara',
  'Abelhas e vespas': 'jatai', 'Ouriço': 'ourico', 'Lontra': 'lontra', 'Preguiça-comum': 'preguica', 'Muriqui': 'muriqui', 'Artesanato': 'cestaria', 'Festa do Divino': 'congada',
  'Canoa de um pau só': 'canoa', 'Casa de farinha': 'casafarinha', 'Fala caiçara': 'caicara', 'Fandango e ciranda': 'fandango2', 'Fandango caiçara': 'fandango2',
  'Congada': 'congada', 'Azul-marinho': 'azulmarinho', 'Farinha de mandioca': 'farinhamandioca', 'Tainha assada': 'tainhaassada', 'Polpa de juçara': 'jucara',
  'A Gruta que Chora': 'sununga', 'Os seres da mata': 'mataatlantica', 'Canoas e remos': 'canoa', 'Cestaria': 'cestaria', 'Redes de pesca': 'redepesca',
  'Ruínas da Lagoinha': 'lagoinha', 'Ilha Anchieta': 'presidio', 'Cambury': 'camburi', 'Fazenda (Picinguaba)': 'fazenda', 'Caçandoca': 'cacandoca',
  'Casa de reza': 'opy', 'Itamambuca': 'itamambuca', 'Santa Cruz': 'matriz', 'São Pedro Pescador': 'saopedro', 'Picinguaba': 'picinguaba', 'Almada': 'almada',
  'Ubatumirim': 'ubatumirim', 'Puruba': 'puruba', 'Enseada': 'enseada', 'Perequê-Açu': 'perequeacu', 'Museu Washington de Oliveira': 'museuwashington',
  '"Duas viagens ao Brasil"': 'tupinamba', 'Ilha do Mar Virado': 'marvirado', 'Ilha das Couves': 'couves', 'Ilha do Prumirim': 'ilhaprumirim',
  'Cachoeira do Prumirim': 'prumirimcach', 'Rios que descem da serra': 'rioindaia', 'Trilha das Sete Praias': 'sete', 'Pico do Corcovado': 'corcovado',
  'Prefeitura (Executivo)': 'prefeitura', 'Câmara Municipal (Legislativo)': 'camara', 'Sessões da Câmara': 'camara', 'Mesa Diretora': 'camara'
};
/* página -> foto do cabeçalho */
var FOTO_PAGINA = {
  h_origens: 'tupinamba', h_staden: 'staden', h_tamoios: 'cunhambebe', h_iperoig: 'anchieta', h_fundacao: 'matriz', h_escravidao: 'lagoinha',
  h_cafe: 'sobrado', h_isolamento: 'picinguaba', h_ilha_anchieta: 'presidio', h_japoneses: 'presidiopraia', h_estradas: 'ubatubavista',
  h_hoje: 'ubatubacentro', h_ciencia: 'aquario', h_personagens: 'anchieta', h_seculo18: 'lagoinha', h_seculo20: 'ubatubacentro', h_recentes: 'ubatubavista',
  n_mata: 'mataatlantica', n_bichos_mata: 'bugio', n_bichos_mar: 'tartaruga', n_plantas: 'manaca', n_ameacas: 'coralsol', n_mar_protegido: 'presidio',
  n_aves_migracao: 'atoba', n_manguezal: 'mangue', n_mais_bichos: 'paca', n_vida_mar: 'sargentinho', n_insetos: 'morpho', n_arvores: 'guapuruvu',
  n_costao_praia: 'costao', n_calendario: 'jubarte', n_aves_ubatuba: 'tiesangue', n_trilha_bichos: 'jararaca', n_mergulho: 'couves', n_frutas: 'grumixama',
  c_caicara: 'caicara', c_fala: 'caicara', c_pesca: 'canoa', c_festas: 'congada', c_culinaria: 'tainhaassada', c_lendas: 'sununga', c_artesanato: 'cestaria',
  c_patrimonio: 'paco', c_quilombos: 'cacandoca', c_guarani: 'cestaria', c_surfe: 'itamambuca', c_linguas: 'tupinamba', c_religiosidade: 'matriz',
  c_canoa: 'canoa', c_comunidades: 'canoa', c_saberes: 'aroeira', c_arte: 'museuwashington',
  g_praias: 'praiagrande', g_numeros: 'ubatubavista', g_ilhas_clima: 'couves', g_serra_rios: 'serra', g_balneabilidade: 'enseada', g_bairros: 'ubatubavista',
  g_agua: 'prumirimcach', g_trilhas: 'prumirimcach', g_economia: 'sobrado', g_mar: 'felix', g_clima_futuro: 'restinga', g_guia_praias: 'felix',
  p_prefeitos: 'paco', p_municipio: 'ubatubacentro', p_orcamento: 'ubatubacentro', p_debates: 'ubatubacentro', p_leis: 'paco', p_participar: 'ubatubacentro',
  p_camara: 'paco', p_governo: 'ubatubacentro', p_eleicoes: 'ubatubacentro', p_tpa: 'ubatubavista'
};
/* pin do mapa real -> foto */
var FOTO_PIN = {
  iperoig: 'cruzeiro', matriz: 'matriz', sobrado: 'sobrado', paco: 'paco', lagoinha: 'lagoinha', presidio: 'presidiopraia', anchieta: 'presidio',
  tamar: 'tamar', aquario: 'aquario', puruba: 'puruba', picinguabaN: 'fazenda', corcovado: 'serra', prumirimC: 'prumirimcach',
  marvirado: 'marvirado', camburiP: 'camburi', itamambuca: 'itamambuca', vermelha: 'vermelha', grande: 'praiagrande', lazaro: 'lazaro',
  galhetas: 'galhetas', quilCamburi: 'camburi', quilFazenda: 'fazenda', quilCacandoca: 'cacandoca', boavista: 'boavista', picinguabaV: 'picinguaba',
  almada: 'almada', mandioca: 'ubatumirim', pereque: 'perequeacu', sununga: 'sununga', saopedro: 'saopedro', camara: 'ubatubacentro', couves: 'couves',
  seteprais: 'fortaleza', enseada: 'enseada', fortaleza: 'fortaleza', toninhas: 'toninhas', iousp: 'ribeira'
};
/* praia da lista das 102 -> foto */
var FOTO_PRAIA = {
  'Almada': 'almada', 'Praia da Caçandoca': 'cacandoca', 'Praia da Domingas Dias': 'domingas', 'Praia da Enseada': 'enseada', 'Praia da Fazenda': 'fazenda',
  'Praia da Fortaleza': 'fortaleza', 'Praia da Lagoinha': 'lagoinhapraia', 'Praia de Maranduba': 'maranduba', 'Praia da Maranduba': 'maranduba',
  'Praia da Santa Rita': 'santarita', 'Praia da Sununga': 'sununga', 'Praia das Couves': 'couves', 'Praia das Galhetas': 'galhetas',
  'Praia das Toninhas': 'toninhas', 'Praia de Itamambuca': 'itamambuca', 'Praia de Picinguaba': 'picinguabapraia', 'Praia do Camburi': 'camburi',
  'Praia do Cedro': 'cedro', 'Praia do Félix': 'felix', 'Praia do Flamengo': 'flamengo', 'Praia do Cruzeiro (Iperoig)': 'cruzeiro', 'Praia do Itaguá': 'itagua',
  'Praia do Lázaro': 'lazaro', 'Praia do Perequê-açú': 'perequeacu', 'Praia do Perequê-Mirim': 'pereque_mirim', 'Praia do Presídio': 'presidiopraia',
  'Praia do Prumirim': 'prumirim', 'Praia do Puruba': 'puruba', 'Praia do Sapê': 'sape', 'Praia do Tenório': 'tenorio', 'Praia do Ubatumirim': 'ubatumirim',
  'Praia Dura': 'dura', 'Praia Grande': 'praiagrande', 'Praia Vermelha do Centro': 'vermelhacentro', 'Praia Vermelha do Norte': 'vermelha',
  'Saco da Ribeira': 'ribeira', 'Praia da Barra Seca': 'barraseca', 'Prainha do Prumirim': 'ilhaprumirim'
};

function chaveFoto(k) { if (!k) return null; if (FOTOS[k]) return k; var m = FOTO_DE_ARTE[k]; return m && FOTOS[m] ? m : null; }
function creditoFoto(k) { var F = FOTOS[k]; return F ? 'Foto: ' + F.a + ' · ' + F.l : ''; }

/* <figure> com a foto; se o arquivo faltar, volta para a ilustração */
function foto(k, cls, artePadrao) {
  var F = FOTOS[k];
  if (!F) return artePadrao ? arte(artePadrao) : '';
  var mini = /f-card|f-gal|f-faixa|f-alb|f-par|f-praia|f-pop/.test(cls || '');
  return '<figure class="foto ' + (cls || '') + '" data-foto="' + k + '" style="background:' + (F.c || '') + '"><img src="' + k + (mini ? '_m' : '') + '.jpg" alt="' + esc(F.t) + '" loading="lazy" decoding="async"' +
    ' onerror="this.parentNode.classList.add(\'sem\')"><figcaption>' + esc(F.a) + ' · ' + esc(F.l) + '</figcaption></figure>';
}

/* ilustração ou foto, para cards */
function arteOuFoto(k, cls) { var f = chaveFoto(k); return f ? foto(f, cls || 'f-card') : arte(k); }

/* foto em tela cheia ao tocar */
function abrirFoto(k) {
  var F = FOTOS[k]; if (!F) return;
  var d = document.createElement('div');
  d.className = 'lbox';
  d.innerHTML = '<img src="' + k + '.jpg" alt="' + esc(F.t) + '"><div class="lbox-c"><b>' + esc(F.t) + '</b><span>' + esc(F.a) + ' · ' + esc(F.l) +
    '</span><span class="mut">Wikimedia Commons</span></div><button class="lbox-x" aria-label="Fechar">✕</button>';
  d.onclick = function () { d.classList.remove('on'); setTimeout(function () { d.remove(); }, 220); FECHAR_FOTO = null; };
  document.body.appendChild(d);
  requestAnimationFrame(function () { d.classList.add('on'); });
  FECHAR_FOTO = function () { d.onclick(); };
}
var FECHAR_FOTO = null;
document.addEventListener('click', function (e) {
  var f = e.target.closest && e.target.closest('figure.foto[data-foto]');
  if (f && !f.classList.contains('sem') && !e.target.closest('button,[data-go]')) abrirFoto(f.getAttribute('data-foto'));
});

/* ---------- galeria ---------- */
var GALERIA_GRUPOS = [
  ['Lugares e história', ['sobrado', 'matriz', 'paco', 'lagoinha', 'presidio', 'ilhaanchieta', 'picinguaba', 'ubatubacentro', 'cruzeiro', 'tamar', 'aquario', 'staden', 'anchieta', 'nobrega', 'cunhambebe']],
  ['Praias, serra e ilhas', ['praiagrande', 'itamambuca', 'felix', 'lazaro', 'almada', 'enseada', 'maranduba', 'cacandoca', 'puruba', 'ubatumirim', 'couves', 'serra', 'corcovado', 'prumirimcach', 'mataatlantica', 'restinga', 'mangue']],
  ['Bichos', ['saira', 'tucano', 'araponga', 'bugio', 'quati', 'jaguatirica', 'preguica', 'paca', 'lontra', 'jararaca', 'brachycephalus', 'morpho', 'jatai', 'tartaruga', 'boto', 'jubarte', 'bryde', 'pinguim', 'gaivota', 'fragata', 'atoba', 'tainha', 'mero', 'camarao', 'cavalo', 'polvo', 'ourico', 'uca', 'guaiamum', 'coralsol']],
  ['Plantas', ['jucara', 'guapuruvu', 'quaresmeira', 'manaca', 'embauba', 'ipe', 'xaxim', 'bromelia', 'pitanga', 'cambuci', 'mandioca']],
  ['Cultura', ['canoa', 'fandango', 'congada', 'folia', 'filipe']]
];
PAGINAS.galeria = {
  tit: 'Galeria de fotos', sub: 'Ubatuba em imagens reais',
  html: function () {
    var n = Object.keys(FOTOS).length;
    if (!n) return '<div class="vazio">Nenhuma foto neste pacote.</div>';
    return '<p class="mut">' + n + ' fotos com licença livre (Wikimedia Commons e iNaturalist). Toque numa foto para ampliar, deslize para ver as outras e use dois dedos para dar zoom.</p>' +
      GALERIA_GRUPOS.map(function (G) {
        var ks = G[1].filter(function (k) { return FOTOS[k]; });
        if (!ks.length) return '';
        return '<h2 class="gal-h">' + esc(G[0]) + '</h2><div class="gal">' + ks.map(function (k) {
          return '<figure class="foto f-gal" data-foto="' + k + '" style="background:' + (FOTOS[k].c || '') + '"><img src="' + k + '_m.jpg" alt="' + esc(FOTOS[k].t) + '" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'sem\')"><figcaption>' + esc(FOTOS[k].t) + '</figcaption></figure>';
        }).join('') + '</div>';
      }).join('');
  }
};

/* créditos das fotos (usado na página Créditos) */
function creditosFotos() {
  var ks = Object.keys(FOTOS).sort(function (a, b) { return FOTOS[a].t.localeCompare(FOTOS[b].t); });
  if (!ks.length) return '';
  return '<h2>Fotos</h2><p class="mut">Do Wikimedia Commons e do iNaturalist, reduzidas para o app. Licenças: domínio público, CC0, CC BY ou CC BY-SA (a obra derivada segue a mesma licença).</p><ul class="cred-fotos">' +
    ks.map(function (k) { var F = FOTOS[k]; return '<li><b>' + esc(F.t) + '</b>: ' + esc(F.a) + ' · ' + esc(F.l) + ' — <a href="' + esc(F.u) + '" target="_blank" rel="noopener">ver no Commons</a></li>'; }).join('') + '</ul>';
}

/* foto de cada categoria na tela inicial */
var FOTO_CAT = { historia: 'sobrado', natureza: 'saira', cultura: 'canoa', geografia: 'praiagrande', politica: 'paco' };

/* faixa de fotos na tela inicial (rolagem horizontal) */
function faixaFotos() {
  var ks = ['couves', 'ubatubacentro', 'sobrado', 'saira', 'picinguaba', 'tartaruga', 'matriz', 'serra', 'itamambuca', 'quaresmeira', 'canoa', 'jubarte', 'lagoinha'].filter(function (k) { return FOTOS[k]; });
  Object.keys(FOTOS).forEach(function (k) { if (ks.indexOf(k) < 0 && ks.length < 12) ks.push(k); });
  if (ks.length < 3) return '';
  return sec('Ubatuba em fotos', ['galeria', 'Galeria']) + '<div class="faixa">' +
    ks.map(function (k) { return '<figure class="foto f-faixa" data-foto="' + k + '" style="background:' + (FOTOS[k].c || '') + '"><img src="' + k + '_m.jpg" alt="' + esc(FOTOS[k].t) + '" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'sem\')"><figcaption>' + esc(FOTOS[k].t) + '</figcaption></figure>'; }).join('') + '</div>';
}

/* ---------- fotos no lugar das ilustrações ----------
   arte(k) devolve a foto real quando existe uma para a chave (ou para o que ela representa);
   só ícones abstratos (livro, leis, balança...) continuam desenhados. */
var _arteSVG = arte;
arte = function (k, extra) {
  var f = chaveFoto(k);
  if (f) return '<img class="arte foto-arte ' + (extra || '') + '" style="background:' + (FOTOS[f].c || '') + '" src="' + f + '_m.jpg" alt="' + esc(FOTOS[f].t) + '" loading="lazy" decoding="async" onerror="this.style.visibility=\'hidden\'">';
  return _arteSVG(k, extra);
};
/* foto de um card de conteúdo: só a foto do próprio item (nunca a de outro item parecido) */
function nomeTokens(s) { return norm(s).split(/[^a-z0-9]+/).filter(function (w) { return w && ['de', 'do', 'da', 'dos', 'das', 'e'].indexOf(w) < 0; }).slice(0, 2); }
function fotoDoCard(c) {
  var k = c.foto && FOTOS[c.foto] ? c.foto : (FOTO_CARD[c.t] && FOTOS[FOTO_CARD[c.t]] ? FOTO_CARD[c.t] : null);
  if (k) return k;
  /* sem mapeamento: aceita a foto da ilustração só se a legenda tiver o nome do item */
  /* sem mapeamento: só aceita foto cuja legenda comece pelo MESMO nome (até duas palavras),
     para "Baleia-de-bryde" não pegar a foto da jubarte, por exemplo */
  var tk = nomeTokens(c.t); if (!tk.length || tk[0].length < 4) return null;
  function casa(k) { var lt = nomeTokens(FOTOS[k].t); for (var i = 0; i < tk.length; i++) if (lt[i] !== tk[i]) return false; return true; }
  var a = chaveFoto(c.arte); if (a && casa(a)) return a;
  for (var k in FOTOS) if (casa(k)) return k;
  return null;
}
