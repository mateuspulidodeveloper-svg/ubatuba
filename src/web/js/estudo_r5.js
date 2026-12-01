'use strict';
/* ===== Rodada 5: jogo "Onde fica?", resumos para prova e atividades fora do app ===== */

/* ---------- jogo "Onde fica?" no mapa real ---------- */
JOGOS.onde = { n: 'Onde fica?', d: 'Ache o lugar certo no mapa real', a: 'mapa' };
function jogo_onde(el) {
  if (!window.L) { el.innerHTML = '<div class="vazio">Mapa indisponível neste aparelho.</div>'; return; }
  var pool = PINS.filter(function (P) { return !P.aprox; }), r = 0, pts = 0, N = 6, mapa = null, camada = null;
  if (pool.length < 8) pool = PINS.slice();
  var rodadas = embaralhar(pool).slice(0, N);
  el.innerHTML = '<div class="qz-cab"><span class="chip" id="ondeR"></span><span class="chip ouro" id="ondeP">0 pts</span></div>' +
    '<div class="card" style="padding:12px"><div class="tq-f" id="ondeQ"></div><div id="ondeMapa" class="onde-mapa"></div><div class="ops onde-ops" id="ondeOps"></div><div id="ondeX"></div></div>';
  mapa = L.map($('#ondeMapa', el), { maxBounds: MR_LIMITES, maxBoundsViscosity: 1, minZoom: 9, maxZoom: 16, zoomControl: false, attributionControl: true });
  L.tileLayer(MR_TILES, { maxZoom: 16, attribution: '&copy; OpenStreetMap' }).addTo(mapa);
  L.polyline([[-23.3703, -44.7854], [-23.3763, -44.8389], [-23.3611, -44.8887], [-23.3360, -44.8975], [-23.3551, -44.9365], [-23.3796, -44.9571], [-23.3889, -44.9708], [-23.4019, -45.0023], [-23.4170, -45.0362], [-23.4216, -45.0623], [-23.4325, -45.0690], [-23.4727, -45.0665], [-23.5028, -45.1363], [-23.5293, -45.1658], [-23.5199, -45.1993], [-23.5419, -45.2292], [-23.5621, -45.2183]], { color: '#c9a45a', weight: 4, opacity: .8, interactive: false }).addTo(mapa);
  var vivo = true;
  aoSair(function () { vivo = false; try { mapa.remove(); } catch (e) { } });
  function icone(n) { return L.divIcon({ className: 'mr-pin-w', html: '<div class="onde-n">' + n + '</div>', iconSize: [30, 30], iconAnchor: [15, 15] }); }
  function rodada() {
    if (r >= N) return fimJogo(el, 'onde', pts, N, 'Você localizou ' + pts + ' de ' + N + ' lugares.');
    var P = rodadas[r], longe = embaralhar(PINS.filter(function (x) { return x.id !== P.id && Math.abs(x.ll[0] - P.ll[0]) + Math.abs(x.ll[1] - P.ll[1]) > .05; })).slice(0, 3);
    var ops = embaralhar([P].concat(longe)), feito = false;
    $('#ondeR', el).textContent = (r + 1) + ' de ' + N;
    $('#ondeQ', el).innerHTML = 'Onde fica: <b>' + esc(P.n) + '</b>?';
    if (camada) mapa.removeLayer(camada);
    camada = L.layerGroup().addTo(mapa);
    ops.forEach(function (o, i) { L.marker(o.ll, { icon: icone(i + 1) }).addTo(camada).on('click', function () { escolher(i); }); });
    mapa.fitBounds(L.latLngBounds(ops.map(function (o) { return o.ll; })).pad(.35), { animate: false });
    $('#ondeOps', el).innerHTML = ops.map(function (o, i) { return '<button class="op" data-i="' + i + '">Ponto ' + (i + 1) + '</button>'; }).join('');
    $('#ondeX', el).innerHTML = '';
    $$('#ondeOps .op', el).forEach(function (b) { b.onclick = function () { escolher(+b.getAttribute('data-i')); }; });
    function escolher(i) {
      if (feito) return; feito = true;
      var ok = ops[i] === P, botoes = $$('#ondeOps .op', el);
      botoes.forEach(function (b, j) { b.disabled = true; if (ops[j] === P) b.classList.add('certo'); });
      if (!ok) { botoes[i].classList.add('errado'); SOM.erro(); leitnerAdd({ p: 'Onde fica: ' + P.n + '? (região)', r: P.d.split('.')[0], e: longe.map(function (x) { return x.d.split('.')[0]; }), pg: P.pg }); }
      else { pts++; SOM.acerto(); ganharXp(5); }
      $('#ondeP', el).textContent = pts + ' pts';
      mapa.setView(P.ll, 13, { animate: false });
      $('#ondeX', el).innerHTML = '<p class="mut" style="margin:10px 0">' + esc(P.d) + '</p><button class="btn bloco" id="ondeProx">Próximo ' + ic('seta') + '</button>';
      $('#ondeProx', el).onclick = function () { r++; rodada(); };
    }
  }
  setTimeout(function () { if (vivo) { mapa.invalidateSize(); rodada(); } }, 60);
}

/* ---------- resumo para prova ---------- */
PAGINAS.resumos = {
  tit: 'Resumo para prova', sub: 'Os pontos-chave de cada assunto',
  html: function () {
    return '<div class="destaque">Cada linha é o primeiro ponto do "Em poucas palavras" de uma página. Toque no título para abrir.</div>' +
      Object.keys(CATS).map(function (c) {
        var ids = ORDEM.filter(function (id) { return CONTEUDOS[id].cat === c && CONTEUDOS[id].simples; });
        return '<div class="card resumo"><h2 class="h-cat" style="--c:' + CATS[c].cor + '">' + ic(CATS[c].ic) + esc(CATS[c].n) + '</h2><ol>' +
          ids.map(function (id) { var D = CONTEUDOS[id]; return '<li><button class="gl-t" data-go="' + id + '" data-push="1">' + esc(D.tit) + '</button><br>' + fmt(D.simples[0]) + (D.simples[1] ? ' ' + fmt(D.simples[1]) : '') + '</li>'; }).join('') + '</ol></div>';
      }).join('');
  }
};

/* ---------- atividades fora do app ---------- */
var ATIVIDADES = [
  { id: 'visita', t: 'Visite um lugar histórico', d: 'Sobradão do Porto, Igreja Matriz, Ruínas da Lagoinha ou a Ilha Anchieta. Leia a página do app antes e procure três detalhes que aparecem no texto.', a: 'sobrado', go: 'mapareal' },
  { id: 'entrevista', t: 'Entreviste alguém mais velho', d: 'Pergunte: Como era Ubatuba quando você era criança? Havia luz, estrada, escola? Que festas existiam? O que mudou com a Rio–Santos? Peça licença antes de gravar.', a: 'pessoas' },
  { id: 'diario', t: 'Diário de campo', d: 'Num caderno, anote data, lugar, tempo (sol ou chuva), bichos e plantas que viu, e faça um desenho. Repita em outra estação do ano e compare.', a: 'trilha' },
  { id: 'aves', t: 'Observe aves por 15 minutos', d: 'Em silêncio, num lugar com árvores. Conte quantas aves diferentes vê e ouve. Use a página "Bichos da mata" para ajudar.', a: 'saira', go: 'n_bichos_mata' },
  { id: 'praia', t: 'Mutirão de limpeza', d: 'Com adultos, recolha lixo numa praia por 30 minutos. Separe plástico, vidro e metal e conte quantos itens de cada tipo.', a: 'tartaruga', go: 'n_ameacas' },
  { id: 'mapa', t: 'Desenhe o mapa do seu bairro', d: 'Marque sua casa, a escola, rios, morros e a praia mais próxima. Depois compare com o Mapa real do app.', a: 'mapa', go: 'mapareal' },
  { id: 'receita', t: 'Cozinhe com a família', d: 'Faça um prato caiçara, como o azul-marinho ou o pirão, com ajuda de um adulto, e pergunte de onde veio a receita da família.', a: 'azulMarinho', go: 'c_culinaria' },
  { id: 'audiencia', t: 'Assista a uma sessão da Câmara', d: 'Presencial ou pela internet. Anote um projeto discutido, como cada vereador votou e o que você achou.', a: 'camara', go: 'p_participar' }
];
PAGINAS.atividades = {
  tit: 'Atividades fora do app', sub: 'Para aprender andando pela cidade',
  html: function () {
    var feitas = lsGet('ativ', {});
    return '<p class="mut">Marque as atividades que já fez. Cada uma vale 10 moedas.</p><div class="lst">' + ATIVIDADES.map(function (A) {
      return '<div class="item ativ"><span style="width:52px;height:52px;flex:none;border-radius:14px;overflow:hidden">' + arte(A.a) + '</span><div class="item-t"><b>' + esc(A.t) + '</b><span>' + esc(A.d) + '</span>' +
        (A.go ? '<button class="sec-l" data-go="' + A.go + '" data-push="1">Abrir no app ›</button>' : '') + '</div>' +
        '<button class="ativ-ck' + (feitas[A.id] ? ' on' : '') + '" data-ativ="' + A.id + '" aria-label="Marcar como feita">' + ic('check') + '</button></div>';
    }).join('') + '</div>';
  },
  init: function (pg) {
    $$('[data-ativ]', pg).forEach(function (b) {
      b.onclick = function () {
        var f = lsGet('ativ', {}), id = b.getAttribute('data-ativ');
        if (f[id]) { delete f[id]; b.classList.remove('on'); } else { f[id] = hoje(); b.classList.add('on'); ganharMoedas(10); SOM.moeda(); celebrar('✔', 'Atividade feita!'); }
        lsSet('ativ', f);
      };
    });
  }
};
