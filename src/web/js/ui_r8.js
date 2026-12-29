'use strict';
/* ===== Rodada 8: interface mais enxuta, avisos em fila, dicas ancoradas, menu de ações,
   voltar ao topo, cache do mapa, configurações em grupos, cópia do progresso e esqueleto de carregamento ===== */

/* ---------- avisos em fila (um de cada vez, sem repetir) ---------- */
var _filaAvisos = [], _avisoAtivo = null;
toast = function (msg) {
  if (!msg || msg === _avisoAtivo || _filaAvisos.indexOf(msg) >= 0) return;
  _filaAvisos.push(msg); if (!_avisoAtivo) proximoAviso();
};
function proximoAviso() {
  var t = $('#toast'); _avisoAtivo = _filaAvisos.shift() || null;
  if (!_avisoAtivo || !t) { if (t) t.classList.remove('on'); return; }
  t.textContent = _avisoAtivo; t.classList.add('on');
  setTimeout(function () { t.classList.remove('on'); setTimeout(proximoAviso, 260); }, 2200);
}

/* ---------- dicas ancoradas: balão que aponta para o elemento, uma vez só ---------- */
function dica(chave, el, texto, depoisMs) {
  if (!el || lsGet('dica_' + chave, 0)) return;
  setTimeout(function () {
    if (!document.body.contains(el) || sheetAberta() || $('.balao')) return;
    lsSet('dica_' + chave, 1);
    var r = el.getBoundingClientRect(), b = document.createElement('div'), baixo = r.top < innerHeight / 2;
    b.className = 'balao ' + (baixo ? 'em-baixo' : 'em-cima'); b.setAttribute('role', 'status');
    b.innerHTML = '<span>' + texto + '</span><button aria-label="Fechar dica">Entendi</button>';
    document.body.appendChild(b);
    var x = Math.max(12, Math.min(innerWidth - b.offsetWidth - 12, r.left + r.width / 2 - b.offsetWidth / 2));
    b.style.left = x + 'px'; b.style.top = (baixo ? r.bottom + 12 : r.top - b.offsetHeight - 12) + 'px';
    b.style.setProperty('--seta', (r.left + r.width / 2 - x) + 'px');
    function fecha() { b.classList.add('sai'); setTimeout(function () { b.remove(); }, 250); }
    b.querySelector('button').onclick = fecha; setTimeout(fecha, 7000);
    $('#pg').addEventListener('scroll', fecha, { once: true, passive: true });
  }, depoisMs || 700);
}
lsSet('dicaDestq', 1); /* a dica antiga (aviso solto) dá lugar ao balão */

/* ---------- página de conteúdo: menu de ações, dicas, indicador de deslizar ---------- */
POS_CONTEUDO.push(function (pg, D) {
  var lb = $('.linha-btns.ouvir', pg); if (!lb) return;
  var mapa = $('[data-go^="mapareal"]', lb), fav = $('.bt-fav', lb), aula = $$('.btn', lb).filter(function (b) { return /Cards para aula/.test(b.textContent); })[0];
  [mapa, aula].forEach(function (b) { if (b) b.style.display = 'none'; });
  if (fav) { fav.classList.add('so-ic'); fav.setAttribute('aria-label', 'Favoritar esta página'); }
  var mais = document.createElement('button'); mais.className = 'btn sec2 so-ic bt-mais'; mais.setAttribute('aria-label', 'Mais ações'); mais.innerHTML = '<b>⋯</b>';
  lb.appendChild(mais);
  mais.onclick = function () {
    var itens = [];
    if (mapa) itens.push(['mapa', 'alvo', 'Ver no mapa real', 'Onde isso aconteceu']);
    if (window.itensDaPagina && itensDaPagina(D.id).length) { itens.push(['story', 'partilha', 'Criar story', 'Um fato confirmado desta página']); itens.push(['aula', 'lista', 'Cards para aula', 'Até 10 imagens com fonte']); }
    itens.push(['fav', 'estrela', FAVS[D.id] ? 'Tirar dos favoritos' : 'Favoritar', 'Guardar para ler depois']);
    itens.push(['teste', 'check', 'Ir para o teste', 'Perguntas do fim da página']);
    itens.push(['fontes', 'info', 'Ver fontes', 'De onde vêm as informações']);
    abrirSheet('<h2>' + esc(D.tit) + '</h2><div class="lst">' + itens.map(function (x) { return '<button class="item" data-acao="' + x[0] + '"><span class="sh-ic">' + ic(x[1]) + '</span><div class="item-t"><b>' + x[2] + '</b><span>' + x[3] + '</span></div></button>'; }).join('') + '</div>');
    $$('[data-acao]').forEach(function (b) {
      b.onclick = function () {
        var a = b.getAttribute('data-acao'); fecharSheet();
        setTimeout(function () {
          if (a === 'mapa') mapa.click();
          else if (a === 'story') { var it = itensDaPagina(D.id)[0]; abrirCriador(it[0], it[1]); }
          else if (a === 'aula') pacoteAula(D.id);
          else if (a === 'fav' && fav) fav.click();
          else if (a === 'teste') rolarPara($('#teste', pg));
          else if (a === 'fontes') rolarPara($$('.cont .nota', pg).filter(function (n) { return /^Fontes/.test(n.textContent); })[0]);
        }, 120);
      };
    });
  };
  dica('mais', mais, 'Em <b>⋯</b> você cria stories, cards para aula, vai ao teste e às fontes.', 900);
  var p1 = $('.cont > p', pg); if (p1) dica('destacar', p1, 'Toque e <b>segure</b> um parágrafo para destacá-lo. Os trechos ficam em Favoritos.', 4000);
  /* indicador de deslizar: setas nas bordas e o nome da próxima página, nas primeiras visitas */
  var n = lsGet('vistasDesl', 0);
  if (n < 4) {
    lsSet('vistasDesl', n + 1);
    var L = ORDEM.filter(function (x) { return CONTEUDOS[x].cat === D.cat; }), i = L.indexOf(D.id), prox = L[i + 1], ant = L[i - 1];
    var ind = document.createElement('div'); ind.className = 'desl-ind';
    ind.innerHTML = (ant ? '<span class="esq">‹</span>' : '') + (prox ? '<span class="dir">›</span><em>Deslize: ' + esc(CONTEUDOS[prox].tit) + '</em>' : '');
    document.body.appendChild(ind); setTimeout(function () { ind.classList.add('sai'); setTimeout(function () { ind.remove(); }, 400); }, 2600);
  }
});
function rolarPara(el) { if (el) $('#pg').scrollTo({ top: el.offsetTop - 70, behavior: movimentoReduzido() ? 'auto' : 'smooth' }); }

/* ---------- voltar ao topo ---------- */
(function () {
  var b = document.createElement('button'); b.id = 'btTopo'; b.setAttribute('aria-label', 'Voltar ao topo'); b.innerHTML = '↑';
  document.body.appendChild(b);
  b.onclick = function () { $('#pg').scrollTo({ top: 0, behavior: movimentoReduzido() ? 'auto' : 'smooth' }); };
  $('#pg').addEventListener('scroll', function () { var pg = $('#pg'); b.classList.toggle('on', pg.scrollTop > 1100 && !$('#pg').classList.contains('cheio')); }, { passive: true });
})();

/* ---------- início enxuto: faixa "Hoje" e blocos que se recolhem ---------- */
var RECOLHIDOS = lsGet('recolhidos', {});
function blocoRec(id, titulo, conteudo, link) {
  var fechado = !!RECOLHIDOS[id];
  return '<div class="rec' + (fechado ? ' fechado' : '') + '" data-rec="' + id + '"><div class="sec"><button class="rec-t" aria-expanded="' + (!fechado) + '"><h2>' + esc(titulo) + '</h2><span class="rec-seta">⌄</span></button>' +
    (link ? '<button class="sec-l" data-go="' + link[0] + '" data-push="1">' + esc(link[1]) + ' ›</button>' : '') + '</div><div class="rec-c">' + conteudo + '</div></div>';
}
PAGINAS.inicio.html = function () {
  var h = '<button class="hero hero-m" data-go="mapa" style="display:block;width:100%;text-align:left">' + previaMapa() + '<div class="hero-sombra"></div><div class="hero-c"><span class="chip ouro" style="align-self:flex-start">' + ic('ancora') + ' Mapa-jogo</span><h1>Navegue pela história de Ubatuba</h1></div></button>';
  /* faixa "Hoje": continuar, card do dia e meta, num rolar lateral */
  var hoje2 = [], u = lsGet('ultima', null);
  if (u && CONTEUDOS[u.id] && !ST.pgOk[u.id]) {
    var D = CONTEUDOS[u.id], fk = D.foto || FOTO_PAGINA[D.id];
    hoje2.push('<button class="hj" id="btContinuar">' + (fk && FOTOS[fk] ? '<img src="' + fk + '_m.jpg" alt="" style="background:' + (FOTOS[fk].c || '') + '">' : '') + '<span class="hj-r">Continuar</span><b>' + esc(D.tit) + '</b></button>');
  }
  var F = window.fatoDoDia ? fatoDoDia() : null;
  if (F) hoje2.push('<button class="hj" id="btDia">' + (F.foto && FOTOS[F.foto] ? '<img src="' + F.foto + '_m.jpg" alt="" style="background:' + (FOTOS[F.foto].c || '') + '">' : '') + '<span class="hj-r">Card do dia · compartilhar</span><b>' + esc(F.t.length > 70 ? F.t.slice(0, 68) + '…' : F.t) + '</b></button>');
  var meta = ST.cfg.meta || 5, feitas = lidasNaSemana();
  hoje2.push('<button class="hj hj-meta" data-go="metas" data-push="1">' + anel(Math.min(100, 100 * feitas / meta)) + '<span class="hj-r">Meta da semana</span><b>' + feitas + ' de ' + meta + ' páginas</b></button>');
  var dev = leitnerDevidas().length;
  hoje2.push('<button class="hj hj-ic" data-go="desafio" data-push="1">' + ic('fogo') + '<span class="hj-r">Desafio do dia</span><b>' + (ST.desafio.feito === hoje() ? 'Feito hoje ✓' : '5 perguntas') + '</b></button>');
  hoje2.push('<button class="hj hj-ic" data-go="revisao" data-push="1">' + ic('repetir') + '<span class="hj-r">Revisão</span><b>' + (dev ? dev + ' para hoje' : 'Em dia') + '</b></button>');
  h += '<div class="sec"><h2>Hoje</h2></div><div class="hoje">' + hoje2.join('') + '</div>';
  h += '<button class="item mr-card" data-go="mapareal" data-push="1"><span class="mr-card-ic">' + ic('alvo') + '</span><div class="item-t"><b>Mapa real de Ubatuba</b><span>' + PINS.length + ' lugares e ' + PRAIAS_TODAS.length + ' praias</span></div>' + ic('seta') + '</button>';
  var pv = paraVoce();
  if (pv.ids.length) h += blocoRec('paravoce', 'Para você: ' + CATS[pv.cat].n, '<div class="lst">' + pv.ids.map(itemPagina).join('') + '</div>');
  h += blocoRec('descubra', 'Descubra Ubatuba', '<div class="grade2">' + Object.keys(CATS).map(function (c) {
    return '<button class="ccard" data-go="categoria:' + c + '" data-push="1">' + (window.arteOuFoto ? arteOuFoto(FOTO_CAT[c] || CATS[c].arte) : arte(CATS[c].arte)) + '<div class="ccard-c"><h3 style="font-size:16px">' + CATS[c].n + '</h3><p>' + CATS[c].d + '</p></div></button>';
  }).join('') + '<button class="ccard" data-go="linha" data-push="1">' + arte('livro') + '<div class="ccard-c"><h3 style="font-size:16px">Linha do tempo</h3><p>De 1554 até hoje</p></div></button></div>', ['estudar', 'Tudo']);
  var ff = faixaFotos().replace(/^[\s\S]*?<div class="faixa">/, '<div class="faixa">');
  if (ff) h += blocoRec('fotos', 'Ubatuba em fotos', ff, ['galeria', 'Galeria']);
  h += blocoRec('progresso', 'Seu progresso', painelProgresso());
  h += blocoRec('bichos', 'Bichos e plantas daqui', '<div class="lst">' + ['n_bichos_mar', 'n_bichos_mata', 'n_plantas', 'n_aves_ubatuba'].map(itemPagina).join('') + '</div>', ['n_bichos_mata', 'Ver']);
  h += '<div class="nota" style="text-align:center">Conteúdo para estudo, com fontes em cada página. <button class="sec-l" data-go="creditos" data-push="1">Créditos e fontes</button></div>';
  return h;
};
var _inicioInitR7 = PAGINAS.inicio.init;
PAGINAS.inicio.init = function (pg) {
  _inicioInitR7(pg);
  $$('.rec-t', pg).forEach(function (b) {
    b.onclick = function () {
      var r = b.closest('.rec'), id = r.getAttribute('data-rec'), f = !r.classList.contains('fechado');
      r.classList.toggle('fechado', f); b.setAttribute('aria-expanded', String(!f));
      if (f) RECOLHIDOS[id] = 1; else delete RECOLHIDOS[id]; lsSet('recolhidos', RECOLHIDOS); vibrar(6);
    };
  });
  dica('recolher', $('.rec-t', pg), 'Toque no título de um bloco para <b>recolher</b> ou abrir.', 2500);
};

/* ---------- mapa real: guardar o fundo das áreas já vistas (sem baixar em massa) ---------- */
var CACHE_TILES = 'ub-tiles-v1', LIMITE_TILES = 1500;
function tileComCache(url) {
  if (!window.caches || !window.fetch) return Promise.resolve(url);
  return caches.open(CACHE_TILES).then(function (c) {
    return c.match(url).then(function (r) {
      if (r) return r.blob();
      return fetch(url, { mode: 'cors' }).then(function (resp) {
        if (!resp.ok) throw new Error('tile');
        c.put(url, resp.clone()).then(function () { if (Math.random() < .05) aparaCache(c); });
        return resp.blob();
      });
    });
  }).then(function (b) { return URL.createObjectURL(b); }, function () { return url; });
}
function aparaCache(c) { c.keys().then(function (ks) { if (ks.length > LIMITE_TILES) ks.slice(0, ks.length - LIMITE_TILES).forEach(function (k) { c.delete(k); }); }); }
if (window.L && L.TileLayer) {
  var TileCache = L.TileLayer.extend({
    createTile: function (coords, done) {
      var tile = document.createElement('img'); tile.alt = ''; tile.setAttribute('role', 'presentation');
      tileComCache(this.getTileUrl(coords)).then(function (src) {
        tile.onload = function () { done(null, tile); if (src.indexOf('blob:') === 0) setTimeout(function () { URL.revokeObjectURL(src); }, 2000); };
        tile.onerror = function (e) { done(e, tile); };
        tile.src = src;
      });
      return tile;
    }
  });
  var _tileLayer = L.tileLayer;
  L.tileLayer = function (url, op) { return url === MR_TILES ? new TileCache(url, op) : _tileLayer(url, op); };
}
var _avisoRede = avisoRede;
avisoRede = function () { _avisoRede(); var b = $('#offBar'); if (b) b.textContent = 'Sem internet: tudo funciona. No mapa real, só aparece o fundo das áreas que você já viu.'; };
window.addEventListener('online', avisoRede); window.addEventListener('offline', avisoRede);
avisoRede();

/* ---------- configurações em grupos, prévia da letra, cópia do progresso ---------- */
PAGINAS.config.html = function () {
  var c = ST.cfg;
  function seg(k, ops, padrao) { return '<div class="seg" data-k="' + k + '">' + ops.map(function (o) { return '<button data-v="' + o[0] + '" class="' + (String(c[k] == null ? padrao : c[k]) === String(o[0]) ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  function grupo(t, ic2, corpo) { return '<h2 class="cfg-g">' + ic(ic2) + ' ' + t + '</h2><div class="card">' + corpo + '</div>'; }
  return grupo('Aparência', 'config', '<div class="cfg-l"><b>Tema</b>' + seg('tema', [['auto', 'Auto'], ['claro', 'Claro'], ['escuro', 'Escuro']], 'auto') + '</div>' +
    '<div class="cfg-l" style="border:0"><b>Alto contraste</b>' + seg('contraste', [[0, 'Não'], [1, 'Sim']], 0) + '</div>') +
    grupo('Leitura', 'livro', '<div class="cfg-l"><b>Tamanho da letra</b>' + seg('fonte', [[0.9, 'P'], [1, 'M'], [1.15, 'G'], [1.3, 'GG'], [1.45, 'GGG']], 1) + '</div>' +
      '<div class="cfg-prev"><span class="mut">Prévia</span><p>Ubatuba virou vila em <b>1637</b>. Assim fica o texto das páginas.</p></div>' +
      '<div class="cfg-l" style="border:0"><b>Leitura padrão</b><div class="seg" data-kn="nivel"><button data-v="simples" class="' + (c.nivel === 'simples' ? 'on' : '') + '">Simples</button><button data-v="completa" class="' + (c.nivel !== 'simples' ? 'on' : '') + '">Completa</button></div></div>') +
    grupo('Som e voz', 'som', '<div class="cfg-l"><b>Velocidade da voz</b>' + seg('voz', [[0.8, 'Lenta'], [1, 'Normal'], [1.25, 'Rápida']], 1) + '</div>' +
      '<div class="cfg-l" style="border:0"><b>Sons</b>' + seg('som', [[1, 'Ligado'], [0, 'Desligado']], 1) + '</div><button class="btn sec2 bloco" id="cfTeste">' + ic('ouvir') + 'Testar a voz</button>') +
    grupo('Acessibilidade', 'info', '<div class="cfg-l" style="border:0"><b>Animações</b>' + seg('movimento', [[0, 'Normais'], [1, 'Reduzidas']], 0) + '</div>') +
    grupo('Seus dados', 'lista', '<p class="mut" style="margin-top:0">Para trocar de celular sem perder estrelas, moedas e favoritos.</p>' +
      '<div class="linha-btns"><button class="btn sec2" id="cfExp">' + ic('partilha') + '<span>Salvar cópia</span></button><button class="btn sec2" id="cfCod">' + ic('lista') + '<span>Copiar código</span></button></div>' +
      '<details class="cfg-imp"><summary>Restaurar uma cópia</summary><p class="mut">Cole o código copiado ou escolha o arquivo salvo.</p><textarea id="cfTxt" rows="3" class="sh-leg" placeholder="Cole o código aqui"></textarea><input type="file" id="cfArq" accept=".json,application/json"><button class="btn bloco" id="cfImp">Restaurar</button></details>' +
      '<div style="height:12px"></div><button class="btn bloco" style="background:var(--erro)" id="cfApagar">' + ic('x') + 'Apagar todo o progresso</button>');
};
var _cfgInitR7 = PAGINAS.config.init;
PAGINAS.config.init = function (pg) {
  _cfgInitR7(pg);
  $$('[data-kn="nivel"] button', pg).forEach(function (b) { b.onclick = function () { ST.cfg.nivel = b.getAttribute('data-v'); salvar('cfg'); $$('[data-kn="nivel"] button', pg).forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
  var prev = $('.cfg-prev p', pg);
  function atualizaPrev() { if (prev) prev.style.fontSize = Math.round(16 * (ST.cfg.fonte || 1)) + 'px'; }
  $$('[data-k="fonte"] button', pg).forEach(function (b) { var o = b.onclick; b.onclick = function () { o.call(b); atualizaPrev(); }; }); atualizaPrev();
  $('#cfExp', pg).onclick = function () { entregarArquivos([{ blob: new Blob([JSON.stringify(copiaProgresso(), null, 1)], { type: 'application/json' }), nome: 'ubatuba-progresso-' + hoje() + '.json' }], 'Cópia do progresso no app Ubatuba: História'); };
  $('#cfCod', pg).onclick = function () { copiarTexto(btoa(unescape(encodeURIComponent(JSON.stringify(copiaProgresso()))))); };
  $('#cfArq', pg).onchange = function () { var f = this.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { $('#cfTxt', pg).value = r.result; }; r.readAsText(f); };
  $('#cfImp', pg).onclick = function () {
    var t = $('#cfTxt', pg).value.trim(), dados = null;
    try { dados = JSON.parse(t); } catch (e) { try { dados = JSON.parse(decodeURIComponent(escape(atob(t)))); } catch (e2) { } }
    if (!dados || dados.app !== 'ubatuba' || !dados.chaves) { toast('Código ou arquivo inválido'); return; }
    abrirSheet('<h2>Restaurar cópia?</h2><p>Cópia de ' + esc(dados.data || '') + ', com ' + Object.keys(dados.chaves).length + ' itens. O progresso atual deste aparelho será substituído.</p><div class="sh-bts"><button class="btn" id="rsSim">Restaurar</button><button class="btn sec2" id="rsNao">Cancelar</button></div>');
    $('#rsNao').onclick = fecharSheet;
    $('#rsSim').onclick = function () { try { Object.keys(dados.chaves).forEach(function (k) { if (k.indexOf(PFX) === 0) localStorage.setItem(k, dados.chaves[k]); }); } catch (e) { } location.reload(); };
  };
};
function copiaProgresso() {
  var ch = {};
  try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf(PFX) === 0 && !/^ub_(semSplash|intro)$/.test(k)) ch[k] = localStorage.getItem(k); }); } catch (e) { }
  return { app: 'ubatuba', versao: 1, data: hoje(), chaves: ch };
}

/* ---------- esqueleto de carregamento nas páginas pesadas ---------- */
function esqueleto() { return '<div class="esq-b esq-t"></div>' + [1, 2, 3, 4, 5].map(function () { return '<div class="esq-l"><i></i><div><b></b><b></b></div></div>'; }).join(''); }
['galeria', 'compartilhar', 'praias102', 'album'].forEach(function (id) {
  var P = PAGINAS[id]; if (!P || P._esq) return;
  var html0 = P.html, init0 = P.init;
  P._esq = true;
  P.html = function () { return '<div class="esqueleto" aria-busy="true" aria-label="Carregando">' + esqueleto() + '</div>'; };
  P.init = function (pg, arg) {
    setTimeout(function () {
      if (PAG_ATUAL[0] !== id) return;
      var pi = $('.pg-in', pg); if (!pi) return;
      pi.innerHTML = html0(arg);
      if (init0) init0(pg, arg);
    }, 40);
  };
});

/* redesenha a página atual com as versões novas */
ir(PAG_ATUAL[0], PAG_ATUAL[1], false, true);
