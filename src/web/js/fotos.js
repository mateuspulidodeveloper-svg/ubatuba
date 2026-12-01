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
