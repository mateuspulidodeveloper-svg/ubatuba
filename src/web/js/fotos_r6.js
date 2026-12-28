'use strict';
/* ===== Rodada 6: jogos com fotos, álbum de figurinhas, "parecidos" e "ontem e hoje" ===== */

/* fotos usadas em cada página (capa + cards) */
function fotosDaPagina(id) {
  var D = CONTEUDOS[id], out = [];
  function add(k) { if (k && FOTOS[k] && out.indexOf(k) < 0) out.push(k); }
  add(D.foto || FOTO_PAGINA[id]);
  (D.blocos || []).forEach(function (b) { if (b[0] === 'cards') b[1].forEach(function (c) { add(c.foto && FOTOS[c.foto] ? c.foto : chaveFoto(c.arte)); }); });
  return out;
}

/* ---------- "Que bicho é este?" passa a usar foto quando houver ---------- */
function jogo_bicho(el) {
  var pool = [], vis = {};
  ORDEM.forEach(function (id) {
    if (CONTEUDOS[id].cat !== 'natureza') return;
    CONTEUDOS[id].blocos.forEach(function (b) {
      if (b[0] !== 'cards') return;
      b[1].forEach(function (c) {
        var f = c.foto && FOTOS[c.foto] ? c.foto : chaveFoto(c.arte), temArte = c.arte && ARTE[c.arte] && ARTE[c.arte][1];
        if (!f && !temArte) return;
        if (vis[c.t]) return; vis[c.t] = 1;
        pool.push({ n: c.t, a: c.arte, f: f, sci: c.sci, pg: id });
      });
    });
  });
  var comFoto = pool.filter(function (x) { return x.f; });
  var qs = embaralhar(comFoto.length >= 8 ? comFoto : pool).slice(0, 8), r = 0, pts = 0;
  function rodada() {
    if (r >= qs.length) return fimJogo(el, 'bicho', pts, qs.length);
    var q = qs[r], ops = embaralhar([q.n].concat(embaralhar(pool.filter(function (x) { return x.n !== q.n; })).slice(0, 3).map(function (x) { return x.n; })));
    var img = q.f ? '<figure class="foto f-jogo" data-foto="' + q.f + '"><img src="' + q.f + '.jpg" alt="Foto para adivinhar" onerror="this.parentNode.classList.add(\'sem\')"></figure>' : '<div style="max-width:280px;margin:0 auto 12px">' + arte(q.a) + '</div>';
    el.innerHTML = '<div class="qz-cab"><span class="chip">' + (r + 1) + ' de ' + qs.length + '</span><span class="chip ouro">' + pts + ' pts</span></div><div class="card">' + img + '<div class="tq-f"><b>Que bicho ou planta é este?</b></div><div class="ops">' +
      ops.map(function (o) { return '<button class="op" data-op="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div><div id="bcX"></div></div>';
    ligarPergunta(el, { p: 'Que bicho ou planta é este? (' + (q.f ? 'foto' : 'desenho') + ' de ' + q.n + ')', r: q.n, e: ops.filter(function (o) { return o !== q.n; }), pg: q.pg }, function (ok) {
      if (ok) pts++;
      $('#bcX', el).innerHTML = (q.sci ? '<p class="mut" style="margin-top:10px">Nome científico: <i>' + esc(q.sci) + '</i></p>' : '') + (q.f ? '<p class="mut" style="font-size:12px">' + esc(creditoFoto(q.f)) + '</p>' : '') + '<button class="btn bloco" id="bcP" style="margin-top:10px">Próxima ' + ic('seta') + '</button>';
      $('#bcP', el).onclick = function () { r++; rodada(); };
    });
  }
  rodada();
}

/* ---------- "Onde foi tirada esta foto?" ---------- */
JOGOS.fotolugar = { n: 'Onde foi esta foto?', d: 'Reconheça lugares de Ubatuba', a: 'praia' };
function jogo_fotolugar(el) {
  var pool = PINS.filter(function (P) { return FOTO_PIN[P.id] && FOTOS[FOTO_PIN[P.id]]; }), vis = {};
  pool = pool.filter(function (P) { var f = FOTO_PIN[P.id]; if (vis[f]) return false; vis[f] = 1; return true; });
  if (pool.length < 4) { el.innerHTML = '<div class="vazio">Fotos de lugares ainda não disponíveis neste pacote.</div>'; return; }
  var qs = embaralhar(pool).slice(0, Math.min(6, pool.length)), r = 0, pts = 0;
  function rodada() {
    if (r >= qs.length) return fimJogo(el, 'fotolugar', pts, qs.length, 'Você reconheceu ' + pts + ' de ' + qs.length + ' lugares.');
    var P = qs[r], f = FOTO_PIN[P.id];
    var ops = embaralhar([P.n].concat(embaralhar(PINS.filter(function (x) { return x.id !== P.id && FOTO_PIN[x.id] !== f; })).slice(0, 3).map(function (x) { return x.n; })));
    el.innerHTML = '<div class="qz-cab"><span class="chip">' + (r + 1) + ' de ' + qs.length + '</span><span class="chip ouro">' + pts + ' pts</span></div><div class="card">' +
      '<figure class="foto f-jogo" data-foto="' + f + '"><img src="' + f + '.jpg" alt="Foto de um lugar de Ubatuba" onerror="this.parentNode.classList.add(\'sem\')"></figure>' +
      '<div class="tq-f"><b>Onde foi tirada esta foto?</b></div><div class="ops">' + ops.map(function (o) { return '<button class="op" data-op="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div><div id="flX"></div></div>';
    ligarPergunta(el, { p: 'Onde foi tirada esta foto? (' + FOTOS[f].t + ')', r: P.n, e: ops.filter(function (o) { return o !== P.n; }), pg: P.pg }, function (ok) {
      if (ok) pts++;
      $('#flX', el).innerHTML = '<p class="mut" style="margin-top:10px">' + esc(P.d) + '</p><div class="linha-btns"><button class="btn sec2" data-go="mapareal:' + P.id + '" data-push="1">' + ic('alvo') + '<span>Ver no mapa</span></button><button class="btn" id="flP">Próxima ' + ic('seta') + '</button></div>';
      ligarEventos($('#flX', el));
      $('#flP', el).onclick = function () { r++; rodada(); };
    });
  }
  rodada();
}

/* ---------- álbum de figurinhas ---------- */
function albumFigurinhas() {
  var lista = [], vis = {};
  ORDEM.forEach(function (id) { fotosDaPagina(id).forEach(function (k) { if (!vis[k]) { vis[k] = 1; lista.push({ k: k, pg: id }); } }); });
  return lista;
}
PAGINAS.album = {
  tit: 'Álbum de figurinhas', sub: 'Estude uma página e ganhe as fotos dela',
  html: function () {
    var L = albumFigurinhas(), tem = L.filter(function (x) { return ST.pgOk[x.pg]; }).length;
    if (!L.length) return '<div class="vazio">Sem fotos neste pacote.</div>';
    return '<div class="card alb-cab">' + anel(100 * tem / L.length) + '<div><h2 style="margin:0">' + tem + ' de ' + L.length + '</h2><div class="mut">Termine o teste de uma página (★) para colar as figurinhas dela.</div></div></div>' +
      '<div class="alb">' + L.map(function (x, i) {
        var ok = ST.pgOk[x.pg];
        return ok ? '<figure class="foto f-alb" data-foto="' + x.k + '" style="background:' + (FOTOS[x.k].c || '') + '"><img src="' + x.k + '_m.jpg" alt="' + esc(FOTOS[x.k].t) + '" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'sem\')"><figcaption>' + (i + 1) + '. ' + esc(FOTOS[x.k].t) + '</figcaption></figure>'
          : '<button class="alb-vazia" data-go="' + x.pg + '" data-push="1"><b>' + (i + 1) + '</b><span>' + esc(CONTEUDOS[x.pg].tit) + '</span></button>';
      }).join('') + '</div>';
  }
};

/* ---------- parecidos, mas diferentes ---------- */
var PARECIDOS = [
  { t: 'Tartarugas marinhas', fs: ['tartaruga', 'cabecuda', 'depente'], ns: ['Tartaruga-verde', 'Tartaruga-cabeçuda', 'Tartaruga-de-pente'],
    d: ['**Verde:** cabeça pequena e arredondada; adulta come algas. É a mais vista em Ubatuba.', '**Cabeçuda:** cabeça grande e casco marrom-avermelhado; come caranguejos e moluscos.', '**De pente:** bico fino e curvo, como de gavião; placas do casco sobrepostas.'], pg: 'n_bichos_mar' },
  { t: 'Gaivota ou trinta-réis?', fs: ['gaivota', 'trintareis'], ns: ['Gaivotão', 'Trinta-réis-de-bico-vermelho'],
    d: ['**Gaivotão:** grande, dorso preto, bico amarelo com mancha vermelha; anda na areia e segue barcos.', '**Trinta-réis:** menor e leve, boné preto, bico vermelho e cauda bifurcada; mergulha de cabeça.'], pg: 'n_aves_ubatuba' },
  { t: 'Caranguejos do mangue', fs: ['guaiamum', 'uca'], ns: ['Guaiamum', 'Caranguejo-uçá'],
    d: ['**Guaiamum:** azul-acinzentado, uma garra bem maior que a outra; vive em tocas na terra firme da borda do mangue. Ameaçado.', '**Uçá:** marrom-azulado, patas com pelos; vive na lama do mangue.'], pg: 'n_manguezal' },
  { t: 'Macacos da Serra do Mar', fs: ['bugio', 'muriqui'], ns: ['Bugio-ruivo', 'Muriqui'],
    d: ['**Bugio:** ruivo ou marrom; ronco fortíssimo que se ouve de longe; come folhas.', '**Muriqui:** o maior macaco das Américas, pelo amarelo-acinzentado, braços longos. Vive na Serra do Mar; em Ubatuba, a presença não foi confirmada [[div]].'], pg: 'n_mais_bichos' },
  { t: 'Abelha nativa ou europeia?', fs: ['jatai'], ns: ['Jataí'],
    d: ['**Jataí:** pequena, amarelada, **sem ferrão**; faz entrada de cera em forma de tubinho. Nativa.', '**Abelha-europeia (Apis):** maior, listrada, **com ferrão**; trazida de fora do Brasil.'], pg: 'n_insetos' },
  { t: 'Cobras: jararaca ou coral?', fs: ['jararaca', 'coralcobra'], ns: ['Jararaca', 'Coral-verdadeira'],
    d: ['**Jararaca:** marrom com desenhos em "V" invertido; camufla nas folhas.', '**Coral:** anéis vermelhos, pretos e brancos. Há falsas-corais parecidas: **não tente diferenciar**.'], pg: 'n_trilha_bichos' }
];
PAGINAS.parecidos = {
  tit: 'Parecidos, mas diferentes', sub: 'Aprenda a não confundir',
  html: function () {
    return PARECIDOS.map(function (P) {
      var fs = P.fs.map(function (f, i) { return FOTOS[f] ? '<div class="par-i">' + foto(f, 'f-par') + '<b>' + esc(P.ns[i] || FOTOS[f].t) + '</b></div>' : ''; }).join('');
      return '<div class="card par"><h2 style="margin-top:0">' + esc(P.t) + '</h2>' + (fs ? '<div class="par-g">' + fs + '</div>' : '') +
        '<ul>' + P.d.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul><button class="sec-l" data-go="' + P.pg + '" data-push="1">Abrir a página ›</button></div>';
    }).join('');
  }
};

/* ---------- ontem e hoje ---------- */
var ONTEM_HOJE = [
  { t: 'Iperoig, 1554 → Centro de Ubatuba', a: 'tupinamba', b: 'ubatubacentro', d: 'A gravura de Theodor de Bry, feita a partir do relato de Hans Staden, mostra a vida dos Tupinambá. Hoje, onde ficava Iperoig, está o Centro histórico.', pg: 'h_iperoig' },
  { t: 'O porto do café → Centro histórico', a: 'portoantigo', b: 'sobrado', d: 'No século XIX, o café descia a serra e embarcava no porto do Centro. O Sobradão do Porto, de 1846, é desse tempo.', pg: 'h_cafe' },
  { t: 'Vila antiga → cidade turística', a: 'ubatubaantiga', b: 'praiagrande', d: 'Depois das estradas (SP-125 e Rio–Santos), Ubatuba virou destino de veraneio e cresceu em direção às praias.', pg: 'h_estradas' },
  { t: 'Presídio → parque', a: 'presidio', b: 'ilhaanchieta', d: 'A Ilha Anchieta foi presídio até 1955. Desde 1977 é Parque Estadual.', pg: 'h_ilha_anchieta' }
];
PAGINAS.ontem = {
  tit: 'Ontem e hoje', sub: 'O mesmo lugar em épocas diferentes',
  html: function () {
    var L = ONTEM_HOJE.filter(function (x) { return FOTOS[x.a] || FOTOS[x.b]; });
    if (!L.length) return '<div class="vazio">Sem fotos neste pacote.</div>';
    return '<p class="mut">Imagens antigas (gravuras e fotos em domínio público) ao lado de fotos recentes. Toque para ampliar.</p>' + L.map(function (x) {
      return '<div class="card par"><h2 style="margin-top:0">' + esc(x.t) + '</h2><div class="par-g">' +
        (FOTOS[x.a] ? '<div class="par-i">' + foto(x.a, 'f-par') + '<b>Ontem</b></div>' : '') + (FOTOS[x.b] ? '<div class="par-i">' + foto(x.b, 'f-par') + '<b>Hoje</b></div>' : '') +
        '</div><p>' + esc(x.d) + '</p><button class="sec-l" data-go="' + x.pg + '" data-push="1">Abrir a página ›</button></div>';
    }).join('');
  }
};
