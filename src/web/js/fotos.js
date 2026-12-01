'use strict';
/* ===== Fotos reais (Wikimedia Commons, licenças livres) =====
   FOTOS[chave] = { t: legenda, a: autor, l: licença, u: página no Commons }
   O arquivo fica em img/<chave>.jpg (asset do APK, servido em https://ubatuba.local/<chave>.jpg).
   Sem foto para a chave, o app continua usando a ilustração SVG. */
var FOTOS = window.FOTOS_DADOS || {};

/* chave de ilustração (arte) -> chave de foto, quando os nomes diferem */
var FOTO_DE_ARTE = {
  rStaden: 'staden', rAnchieta: 'anchieta', rNobrega: 'nobrega', rCunhambebe: 'cunhambebe', rFilipe: 'filipe',
  baleia: 'jubarte', manguezal: 'mangue', caranguejo: 'uca', sapo: 'brachycephalus', surfeOnda: 'itamambuca',
  igreja: 'matriz', cadeia: 'paco', presidio: 'presidio', vila: 'picinguaba', ilha: 'ilhaanchieta', serra: 'serra',
  mata: 'mataatlantica', praia: 'praiagrande', cafe: 'sobrado', farinha: 'mandioca', mar: 'couves'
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
  'Abelhas e vespas': 'jatai', 'Ouriço': 'ourico',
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
  h_iperoig: 'staden', h_staden: 'staden', h_tamoios: 'anchieta', h_personagens: 'anchieta', h_ciencia: 'aquario', h_hoje: 'ubatubacentro', h_seculo20: 'ubatubacentro', h_fundacao: 'matriz', h_cafe: 'sobrado', h_escravidao: 'lagoinha',
  h_ilha_anchieta: 'presidio', c_patrimonio: 'paco', c_surfe: 'itamambuca', c_comunidades: 'picinguaba', c_canoa: 'canoa',
  c_caicara: 'caicara', c_pesca: 'canoa', c_festas: 'congada', c_culinaria: 'mandioca', n_mata: 'mataatlantica', n_bichos_mata: 'saira',
  n_bichos_mar: 'tartaruga', n_vida_mar: 'tartaruga', n_manguezal: 'mangue', n_aves_migracao: 'atoba', n_ameacas: 'coralsol', n_arvores: 'guapuruvu',
  n_mar_protegido: 'ilhaanchieta', n_plantas: 'manaca', n_insetos: 'morpho', n_mais_bichos: 'bugio', n_costao_praia: 'restinga',
  g_praias: 'praiagrande', g_serra_rios: 'serra', g_trilhas: 'corcovado', g_ilhas_clima: 'couves', g_mar: 'felix', g_agua: 'prumirimcach'
};
/* pin do mapa real -> foto */
var FOTO_PIN = {
  matriz: 'matriz', sobrado: 'sobrado', paco: 'paco', lagoinha: 'lagoinha', presidio: 'presidio', anchieta: 'ilhaanchieta',
  tamar: 'tamar', aquario: 'aquario', corcovado: 'corcovado', prumirimC: 'prumirimcach', couves: 'couves', itamambuca: 'itamambuca',
  grande: 'praiagrande', lazaro: 'lazaro', picinguabaV: 'picinguaba', picinguabaN: 'picinguaba', almada: 'almada', puruba: 'puruba',
  quilCacandoca: 'cacandoca', iperoig: 'cruzeiro', camara: 'ubatubacentro', mandioca: 'ubatumirim'
};

function chaveFoto(k) { if (!k) return null; if (FOTOS[k]) return k; var m = FOTO_DE_ARTE[k]; return m && FOTOS[m] ? m : null; }
function creditoFoto(k) { var F = FOTOS[k]; return F ? 'Foto: ' + F.a + ' · ' + F.l : ''; }

/* <figure> com a foto; se o arquivo faltar, volta para a ilustração */
function foto(k, cls, artePadrao) {
  var F = FOTOS[k];
  if (!F) return artePadrao ? arte(artePadrao) : '';
  return '<figure class="foto ' + (cls || '') + '" data-foto="' + k + '"><img src="' + k + '.jpg" alt="' + esc(F.t) + '" loading="lazy" decoding="async"' +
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
    return '<p class="mut">' + n + ' fotos com licença livre do Wikimedia Commons. Toque numa foto para ampliar e ver o autor.</p>' +
      GALERIA_GRUPOS.map(function (G) {
        var ks = G[1].filter(function (k) { return FOTOS[k]; });
        if (!ks.length) return '';
        return '<h2 class="gal-h">' + esc(G[0]) + '</h2><div class="gal">' + ks.map(function (k) {
          return '<figure class="foto f-gal" data-foto="' + k + '"><img src="' + k + '.jpg" alt="' + esc(FOTOS[k].t) + '" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'sem\')"><figcaption>' + esc(FOTOS[k].t) + '</figcaption></figure>';
        }).join('') + '</div>';
      }).join('');
  }
};

/* créditos das fotos (usado na página Créditos) */
function creditosFotos() {
  var ks = Object.keys(FOTOS).sort(function (a, b) { return FOTOS[a].t.localeCompare(FOTOS[b].t); });
  if (!ks.length) return '';
  return '<h2>Fotos</h2><p class="mut">Todas do Wikimedia Commons, reduzidas para o app. Licenças: domínio público, CC0, CC BY ou CC BY-SA (a obra derivada segue a mesma licença).</p><ul class="cred-fotos">' +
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
    ks.map(function (k) { return '<figure class="foto f-faixa" data-foto="' + k + '"><img src="' + k + '.jpg" alt="' + esc(FOTOS[k].t) + '" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'sem\')"><figcaption>' + esc(FOTOS[k].t) + '</figcaption></figure>'; }).join('') + '</div>';
}

/* ---------- fotos no lugar das ilustrações ----------
   arte(k) devolve a foto real quando existe uma para a chave (ou para o que ela representa);
   só ícones abstratos (livro, leis, balança...) continuam desenhados. */
var _arteSVG = arte;
arte = function (k, extra) {
  var f = chaveFoto(k);
  if (f) return '<img class="arte foto-arte ' + (extra || '') + '" src="' + f + '.jpg" alt="' + esc(FOTOS[f].t) + '" loading="lazy" decoding="async" onerror="this.style.visibility=\'hidden\'">';
  return _arteSVG(k, extra);
};
/* foto de um card de conteúdo: só a foto do próprio item (nunca a de outro item parecido) */
function fotoDoCard(c) {
  var k = c.foto && FOTOS[c.foto] ? c.foto : (FOTO_CARD[c.t] && FOTOS[FOTO_CARD[c.t]] ? FOTO_CARD[c.t] : null);
  if (k) return k;
  /* sem mapeamento: aceita a foto da ilustração só se a legenda tiver o nome do item */
  var a = chaveFoto(c.arte), p = norm(c.t).split(/[^a-z0-9]+/)[0];
  return a && p && p.length > 3 && norm(FOTOS[a].t).indexOf(p) >= 0 ? a : null;
}
