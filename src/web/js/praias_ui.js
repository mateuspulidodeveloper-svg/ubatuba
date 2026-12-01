'use strict';
/* ===== As 102 praias: lista com busca e filtros + camada no mapa real ===== */
var PR_MAR = { C: 'Mar calmo', A: 'Ondas / mar agitado', T: 'Mar de tombo', V: 'Calmo num canto, ondas no outro', S: 'Ondas na beira (skimboard)', '': 'Mar não informado' };
var PR_AC = { R: 'De carro', T: 'Só por trilha', B: 'De barco', X: 'Acesso restrito', '': 'Acesso não informado' };
var PR_COR = { C: '#2a9d8f', A: '#e76f51', T: '#f4a261', V: '#8a6fb5', S: '#e76f51', '': '#8a9a9e' };
var PR_FONTE = 'https://turismo.ubatuba.sp.gov.br/praias/';

function praiaHTML(p, i) {
  var fk = window.FOTO_PRAIA && FOTO_PRAIA[p.n] && FOTOS[FOTO_PRAIA[p.n]] ? FOTO_PRAIA[p.n] : null;
  return '<div class="pr-i' + (fk ? ' pr-com-foto' : '') + '">' + (fk ? foto(fk, 'f-praia') : '') + '<span class="pr-dot" style="background:' + PR_COR[p.m] + '"></span><div class="item-t"><b>' + esc(p.n) + '</b>' +
    '<span>' + esc(p.r) + ' · ' + esc(PR_MAR[p.m]) + ' · ' + esc(PR_AC[p.a]) + (p.ad ? ' (' + esc(p.ad) + ')' : '') + '</span>' +
    (p.x ? '<span class="pr-x">' + esc(p.x) + '</span>' : '') + '</div>' +
    (p.ll ? '<button class="pr-map" data-go="mapareal:praia' + i + '" data-push="1" aria-label="Ver no mapa">' + ic('alvo') + '</button>' : '') + '</div>';
}

PAGINAS.praias102 = {
  tit: 'Todas as 102 praias', sub: 'Do norte ao sul, segundo a Prefeitura',
  html: function () {
    var f = [['tudo', 'Todas'], ['C', 'Mar calmo'], ['A', 'Ondas'], ['T', 'Trilha'], ['B', 'Barco'], ['R', 'De carro'], ['Norte', 'Norte'], ['Centro', 'Centro'], ['Sul', 'Sul']];
    return '<div class="destaque">A Secretaria Municipal de Turismo lista <b>' + PRAIAS_TODAS.length + ' praias</b>. Aqui estão todas, do norte (Camburi) ao sul (Galhetas), com o tipo de mar e o jeito de chegar. O mar muda com o tempo: confira sempre a bandeira dos guarda-vidas.</div>' +
      '<input class="pr-busca" id="prBusca" type="search" placeholder="Buscar praia..." aria-label="Buscar praia">' +
      '<div class="pr-filtros">' + f.map(function (x, i) { return '<button class="chip pr-f' + (i ? '' : ' on') + '" data-f="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="mut" id="prN"></div><div class="lst pr-lst" id="prL"></div>' +
      '<p class="mut" style="font-size:12px">Fonte: ' + htmlFonte(['Secretaria Municipal de Turismo de Ubatuba — Praias', PR_FONTE]).replace(/^<li>|<\/li>$/g, '') + ' (consulta em ' + CONSULTA + '). Resumos escritos para o app; coordenadas do site oficial.</p>';
  },
  init: function (pg) {
    var filtro = 'tudo', busca = '';
    function mostra() {
      var nb = norm(busca), L = [];
      PRAIAS_TODAS.forEach(function (p, i) {
        if (nb && norm(p.n).indexOf(nb) < 0) return;
        if (filtro === 'C' && p.m !== 'C' && p.m !== 'V') return;
        if (filtro === 'A' && p.m !== 'A' && p.m !== 'V' && p.m !== 'S') return;
        if ((filtro === 'T' || filtro === 'B' || filtro === 'R') && p.a !== filtro) return;
        if ((filtro === 'Norte' || filtro === 'Centro' || filtro === 'Sul') && p.r !== filtro) return;
        L.push(praiaHTML(p, i));
      });
      $('#prN', pg).textContent = L.length + ' praia' + (L.length === 1 ? '' : 's');
      $('#prL', pg).innerHTML = L.join('') || '<div class="vazio">Nenhuma praia com esse filtro.</div>';
      ligarEventos($('#prL', pg));
    }
    $$('.pr-f', pg).forEach(function (b) { b.onclick = function () { filtro = b.getAttribute('data-f'); $$('.pr-f', pg).forEach(function (x) { x.classList.toggle('on', x === b); }); mostra(); }; });
    $('#prBusca', pg).oninput = function () { busca = this.value; mostra(); };
    mostra();
  }
};

/* camada de praias no mapa real: liga/desliga com um botão; foco por "mapareal:praia<i>" */
function camadaPraias(mapa, pg) {
  var g = L.layerGroup(), marc = {};
  PRAIAS_TODAS.forEach(function (p, i) {
    if (!p.ll) return;
    marc[i] = L.circleMarker(p.ll, { radius: 6, color: '#fff', weight: 2, fillColor: PR_COR[p.m], fillOpacity: 1 })
      .bindPopup('<div class="mr-pop">' + (window.FOTO_PRAIA && FOTO_PRAIA[p.n] && FOTOS[FOTO_PRAIA[p.n]] ? foto(FOTO_PRAIA[p.n], 'f-pop') : '') + '<span class="chip chip-cat" style="background:' + PR_COR[p.m] + '">Praia · ' + esc(p.r) + '</span><h3>' + esc(p.n) + '</h3><p><b>' + esc(PR_MAR[p.m]) + '</b><br>' + esc(PR_AC[p.a]) + (p.ad ? ': ' + esc(p.ad) : '') + '</p>' + (p.x ? '<p>' + esc(p.x) + '</p>' : '') + '<div class="mr-aprox ok">Posição do site da Prefeitura</div></div>', { maxWidth: 260 })
      .addTo(g);
  });
  var on = false, bt = document.createElement('button');
  bt.className = 'mr-praias btn'; bt.innerHTML = ic('onda') + 'Praias (' + Object.keys(marc).length + ')';
  function liga(v) { on = v; bt.classList.toggle('on', on); if (on) g.addTo(mapa); else mapa.removeLayer(g); }
  bt.onclick = function () { liga(!on); };
  $('.mr-vp', pg).appendChild(bt);
  return { focar: function (i) { if (!marc[i]) return false; liga(true); mapa.setView(PRAIAS_TODAS[i].ll, 15); marc[i].openPopup(); return true; } };
}
