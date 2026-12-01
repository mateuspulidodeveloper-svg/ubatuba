'use strict';
/* ===== Roteador, Início, Progresso, Roteiro, Busca e inicialização ===== */
var PILHA = [];
var PAG_ATUAL = ['inicio', null];
var ABAS = [['inicio', 'Início', 'casa'], ['estudar', 'Estudar', 'livro'], ['mapa', 'Mapa', 'ancora'], ['jogos', 'Jogos', 'jogo'], ['progresso', 'Progresso', 'grafico']];
var ABA_DE = { praias102: 'estudar', galeria: 'estudar', album: 'estudar', parecidos: 'estudar', ontem: 'estudar', resumos: 'estudar', atividades: 'estudar', mapareal: 'inicio', inicio: 'inicio', estudar: 'estudar', trilhas: 'estudar', glossario: 'estudar', categoria: 'estudar', linha: 'estudar', revisao: 'estudar', desafio: 'jogos', roteiro: 'estudar', mapa: 'mapa', jogos: 'jogos', quiz: 'jogos', jogo: 'jogos', torre: 'jogos', progresso: 'progresso', creditos: 'progresso', config: 'progresso' };

function valor(v, arg) { return typeof v === 'function' ? v(arg) : (v || ''); }
function ir(id, arg, empilhar) {
  if (arg == null && id.indexOf(':') > 0) { var p = id.split(':'); id = p[0]; arg = p.slice(1).join(':'); }
  var P = PAGINAS[id]; if (!P) { toast('Página não encontrada'); return; }
  LIMPAR.forEach(function (f) { try { f(); } catch (e) { } }); LIMPAR = [];
  calar(); if (sheetAberta()) fecharSheet();
  if (empilhar) PILHA.push([id, arg]); else if (PILHA.length) PILHA[PILHA.length - 1] = [id, arg]; else PILHA = [[id, arg]];
  PAG_ATUAL = [id, arg];
  ST.visitas[id] = (ST.visitas[id] || 0) + 1; salvar('visitas');
  if (arg != null) { ST.vistos[id + ':' + arg] = 1; salvar('vistos'); }
  var pg = $('#pg');
  pg.className = 'pg' + (P.cheio ? ' cheio' : '');
  pg.style.zoom = P.cheio ? 1 : (ST.cfg.fonte || 1);
  pg.innerHTML = '<div class="pg-in' + (VOLTANDO ? ' volta' : '') + '">' + P.html(arg) + '</div>'; VOLTANDO = false;
  pg.scrollTop = 0;
  $('#tTit').textContent = valor(P.tit, arg); $('#tSub').textContent = valor(P.sub, arg);
  $('#bVoltar').classList.toggle('oculto', PILHA.length <= 1);
  var aba = ABA_DE[id] || (CONTEUDOS[id] ? 'estudar' : 'inicio');
  $$('.aba').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === aba); });
  ligarEventos(pg);
  if (P.init) P.init(pg, arg);
  checarConq();
}
function irAba(id) { PILHA = [['inicio', null]]; if (id === 'inicio') ir('inicio', null, false); else ir(id, null, true); }
function ligarEventos(root) {
  if (!root || (root.closest && root.closest('[data-lig]'))) return;
  root.setAttribute('data-lig', '1');
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]'); if (!b || !root.contains(b)) return;
    e.preventDefault(); vibrar(6);
    var go = b.getAttribute('data-go');
    if (go === 'mapa' || ABAS.some(function (a) { return a[0] === go; })) { irAba(go); return; }
    ir(go, null, b.getAttribute('data-push') === '1');
  });
}
var _sairT = 0, VOLTANDO = false;
var App = {
  ir: ir,
  voltar: function () {
    if (window.FECHAR_FOTO) { FECHAR_FOTO(); return; }
    if (sheetAberta()) { fecharSheet(); return; }
    if (PILHA.length > 1) { PILHA.pop(); var t = PILHA[PILHA.length - 1]; VOLTANDO = true; ir(t[0], t[1], false); return; }
    if (PAG_ATUAL[0] !== 'inicio') { irAba('inicio'); return; }
    var p = ponte();
    if (p) { if (Date.now() - _sairT < 2000) p.sair(); else { _sairT = Date.now(); toast('Toque de novo em Voltar para sair'); } }
  }
};
window.App = App;

/* ---------- progresso ---------- */
function progressoGeral() {
  var ids = ORDEM, c = 0; ids.forEach(function (id) { if (ST.visitas[id]) c += .5; if (ST.pgOk[id]) c += .5; });
  var pc = c / ids.length;
  var pt = TORRES.reduce(function (s, t) { var r = ST.torres[t.id]; return s + Math.min(1, (r ? r.rec : 0) / t.itens.length); }, 0) / TORRES.length;
  var pm = (Object.keys(ST.mapa.visit).length / ILHAS.length + Object.keys(ST.mapa.band).length / ILHAS.length) / 2;
  var pj = Object.keys(JOGOS).filter(function (k) { return ST.jogos[k]; }).length / Object.keys(JOGOS).length;
  return Math.round(100 * (pc * .6 + pt * .15 + pm * .15 + pj * .1));
}
function proximoPasso() {
  var i, id;
  for (i = 0; i < ORDEM.length; i++) { id = ORDEM[i]; if (!ST.visitas[id]) return { go: id, t: 'Ler: ' + CONTEUDOS[id].tit, a: CONTEUDOS[id].arte }; }
  for (i = 0; i < ORDEM.length; i++) { id = ORDEM[i]; if (!ST.pgOk[id]) return { go: id, t: 'Ganhar a ★ em: ' + CONTEUDOS[id].tit, a: CONTEUDOS[id].arte }; }
  for (i = 0; i < TORRES.length; i++) { var r = ST.torres[TORRES[i].id]; if (!r || r.rec < TORRES[i].itens.length) return { go: 'torre:' + TORRES[i].id, t: 'Completar a torre: ' + TORRES[i].tit, a: 'torre' }; }
  for (i = 0; i < ILHAS.length; i++) if (!ST.mapa.band[ILHAS[i].id]) return { go: 'mapa', t: 'Bandeira dourada em: ' + ILHAS[i].n, a: 'mapa' };
  return { go: 'jogos', t: 'Tudo feito! Bata seus recordes nos jogos', a: 'torre' };
}
function painelProgresso() {
  var p = progressoGeral(), px = proximoPasso();
  return '<div class="card"><div class="prog-topo">' + anel(p) + '<div style="flex:1"><h3>Progresso do app</h3><div class="mut">' + Object.keys(ST.pgOk).length + ' de ' + ORDEM.length + ' páginas com ★</div></div></div>' +
    Object.keys(CATS).map(function (c) { var v = progressoCat(c); return '<div class="prog-l"><span>' + CATS[c].n + '</span>' + barra(v) + '<b>' + Math.round(v) + '%</b></div>'; }).join('') +
    '<div class="stat"><div><b>' + ST.xp + '</b><span>XP</span></div><div><b>' + ST.moedas + '</b><span>moedas</span></div><div><b>' + Object.keys(ST.mapa.band).length + '</b><span>bandeiras</span></div><div><b>' + ST.desafio.seq + '</b><span>dias</span></div></div>' +
    '<button class="prox" data-go="' + px.go + '" data-push="1"><span style="width:44px;height:44px;flex:none;border-radius:12px;overflow:hidden">' + arte(px.a || 'ilha') + '</span><div class="item-t"><span>Próximo passo</span><b>' + esc(px.t) + '</b></div>' + ic('seta') + '</button></div>';
}

/* ---------- páginas gerais ---------- */
PAGINAS.inicio = {
  tit: 'Ubatuba: História', sub: 'Litoral norte de São Paulo',
  html: function () {
    var h = '<button class="hero" data-go="mapa" style="display:block;width:100%;text-align:left">' + previaMapa() + '<div class="hero-sombra"></div><div class="hero-c"><span class="chip ouro" style="align-self:flex-start">' + ic('ancora') + ' Mapa-jogo</span><h1>Navegue pela história de Ubatuba</h1><p>Ilhas temáticas, marcos históricos e o seu barco caiçara.</p></div></button>';
    h += '<button class="item mr-card" data-go="mapareal" data-push="1"><span class="mr-card-ic">' + ic('alvo') + '</span><div class="item-t"><b>Mapa real de Ubatuba</b><span>' + PINS.length + ' lugares onde a história aconteceu</span></div>' + ic('seta') + '</button>';
    h += faixaFotos();
    h += painelProgresso();
    var dev = leitnerDevidas().length;
    h += '<div class="grade2"><button class="card" style="margin:0;text-align:left" data-go="desafio" data-push="1">' + ic('fogo') + '<h3 style="margin-top:6px">Desafio do dia</h3><div class="mut">' + (ST.desafio.feito === hoje() ? 'Feito hoje ✓' : '5 perguntas') + '</div></button>' +
      '<button class="card" style="margin:0;text-align:left" data-go="revisao" data-push="1">' + ic('repetir') + '<h3 style="margin-top:6px">Revisão</h3><div class="mut">' + (dev ? dev + ' para hoje' : 'Em dia') + '</div></button></div>';
    h += sec('Descubra Ubatuba', ['estudar', 'Tudo']) + '<div class="grade2">' + Object.keys(CATS).map(function (c) {
      return '<button class="ccard" data-go="categoria:' + c + '" data-push="1">' + (window.arteOuFoto ? arteOuFoto(FOTO_CAT[c] || CATS[c].arte) : arte(CATS[c].arte)) + '<div class="ccard-c"><h3 style="font-size:16px">' + CATS[c].n + '</h3><p>' + CATS[c].d + '</p></div></button>';
    }).join('') + '<button class="ccard" data-go="linha" data-push="1">' + arte('livro') + '<div class="ccard-c"><h3 style="font-size:16px">Linha do tempo</h3><p>De 1554 até hoje</p></div></button></div>';
    h += sec('Bichos e plantas daqui', ['n_bichos_mata', 'Ver']) + '<div class="lst">' + ['n_bichos_mar', 'n_bichos_mata', 'n_plantas'].map(itemPagina).join('') + '</div>';
    h += '<div class="nota" style="text-align:center">Conteúdo para estudo, com fontes em cada página. <button class="sec-l" data-go="creditos" data-push="1">Créditos e fontes</button></div>';
    return h;
  }
};
PAGINAS.progresso = {
  tit: 'Progresso', sub: 'Sua jornada por Ubatuba',
  html: function () {
    var h = painelProgresso();
    h += '<div class="lst"><button class="item" data-go="roteiro" data-push="1"><span style="width:52px;height:52px;border-radius:14px;background:var(--mar-c);color:var(--mar);display:grid;place-items:center">' + ic('lista') + '</span><div class="item-t"><b>Roteiro completo</b><span>Tudo, item por item, em ordem</span></div>' + ic('seta') + '</button>' +
      '<button class="item" data-go="config" data-push="1"><span style="width:52px;height:52px;border-radius:14px;background:var(--mar-c);color:var(--mar);display:grid;place-items:center">' + ic('config') + '</span><div class="item-t"><b>Configurações</b><span>Tema, voz e som</span></div>' + ic('seta') + '</button>' +
      '<button class="item" data-go="creditos" data-push="1"><span style="width:52px;height:52px;border-radius:14px;background:var(--mar-c);color:var(--mar);display:grid;place-items:center">' + ic('info') + '</span><div class="item-t"><b>Créditos e fontes</b><span>De onde vêm as informações</span></div>' + ic('seta') + '</button></div>';
    h += sec('Conquistas') + '<div class="conq">' + CONQUISTAS.map(function (c) { return '<div class="' + (ST.conq[c.id] ? '' : 'off') + '"><i>' + c.i + '</i>' + esc(c.n) + '</div>'; }).join('') + '</div>';
    h += sec('Torres') + '<div class="card">' + TORRES.map(function (t) { var r = ST.torres[t.id] || {}; return '<div class="prog-l"><span>' + esc(t.tit) + '</span>' + barra(100 * (r.rec || 0) / t.itens.length) + '<b>' + (r.rec || 0) + '/' + t.itens.length + '</b></div>'; }).join('') + '</div>';
    return h;
  }
};
function itensRoteiro() {
  var L = [];
  ORDEM.forEach(function (id) { var D = CONTEUDOS[id]; L.push({ go: id, t: D.tit, s: CATS[D.cat].n, a: D.arte, ok: !!ST.pgOk[id], meio: !!ST.visitas[id] }); });
  TORRES.forEach(function (t) { var r = ST.torres[t.id] || {}; L.push({ go: 'torre:' + t.id, t: 'Torre: ' + t.tit, s: 'Torre da Memória', a: t.arte, ok: r.rec >= t.itens.length, meio: !!r.rec }); });
  ILHAS.forEach(function (I) { L.push({ go: 'mapa', t: 'Bandeira: ' + I.n, s: 'Mapa-jogo', a: 'mapa', ok: !!ST.mapa.band[I.id], meio: !!ST.mapa.visit[I.id] }); });
  Object.keys(JOGOS).forEach(function (k) { L.push({ go: 'jogo:' + k, t: JOGOS[k].n, s: 'Minijogo', a: JOGOS[k].a, ok: !!ST.jogos[k], meio: false }); });
  return L;
}
PAGINAS.roteiro = {
  tit: 'Roteiro completo', sub: 'Tudo o que o app tem, em ordem',
  html: function () {
    return '<div class="filtros"><button class="filtro on" data-f="tudo">Tudo</button><button class="filtro" data-f="falta">Falta estudar</button><button class="filtro" data-f="feito">Feito</button></div><div class="lst" id="rtL"></div>';
  },
  init: function (pg) {
    var L = itensRoteiro();
    function mostra(f) {
      var X = L.filter(function (x) { return f === 'tudo' || (f === 'feito' ? x.ok : !x.ok); });
      $('#rtL', pg).innerHTML = X.length ? X.map(function (x, i) {
        return '<button class="item" data-go="' + x.go + '" data-push="1"><span class="od-n" style="width:40px">' + (L.indexOf(x) + 1) + '</span><div class="item-t"><b>' + esc(x.t) + '</b><span>' + esc(x.s) + '</span></div><span class="fim">' + (x.ok ? '<span class="estrela">' + ic('estrela') + '</span>' : x.meio ? '<span class="ok-marca">' + ic('check') + '</span>' : '') + '</span></button>';
      }).join('') : '<div class="vazio">Nada aqui ainda.</div>';
    }
    $$('.filtro', pg).forEach(function (b) { b.onclick = function () { $$('.filtro', pg).forEach(function (x) { x.classList.toggle('on', x === b); }); mostra(b.getAttribute('data-f')); }; });
    mostra('tudo');
  }
};
PAGINAS.creditos = {
  tit: 'Créditos e fontes', sub: 'De onde vêm as informações',
  html: function () {
    var fontes = {}; ORDEM.forEach(function (id) { (CONTEUDOS[id].fontes || []).forEach(function (f) { fontes[typeof f === 'string' ? f : f[0]] = f; }); });
    return (window.creditosFotos ? '<div class="card">' + creditosFotos() + '</div>' : '') + CREDITOS.map(function (c) { return '<div class="card"><h3>' + esc(c[0]) + '</h3><p class="mut" style="margin:4px 0 0">' + esc(c[1]) + '</p></div>'; }).join('') +
      sec('Todas as fontes citadas') + '<div class="card nota" style="margin-top:0;border:0"><div class="mut">Consultadas em ' + CONSULTA + '.</div><ul>' + Object.keys(fontes).sort().map(function (k) { return htmlFonte(fontes[k]); }).join('') + '</ul></div>';
  }
};
PAGINAS.config = {
  tit: 'Configurações', sub: 'Tema, voz e som',
  html: function () {
    var c = ST.cfg;
    function seg(k, ops) { return '<div class="seg" data-k="' + k + '">' + ops.map(function (o) { return '<button data-v="' + o[0] + '" class="' + (String(c[k]) === String(o[0]) ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
    return '<div class="card"><div class="cfg-l"><b>Tema</b>' + seg('tema', [['auto', 'Auto'], ['claro', 'Claro'], ['escuro', 'Escuro']]) + '</div>' +
      '<div class="cfg-l"><b>Velocidade da voz</b>' + seg('voz', [[0.8, 'Lenta'], [1, 'Normal'], [1.25, 'Rápida']]) + '</div>' +
      '<div class="cfg-l"><b>Sons</b>' + seg('som', [[1, 'Ligado'], [0, 'Desligado']]) + '</div>' +
      '<div class="cfg-l" style="border:0"><b>Tamanho da letra</b>' + seg('fonte', [[0.9, 'A-'], [1, 'A'], [1.15, 'A+'], [1.3, 'A++']]) + '</div></div>' +
      '<button class="btn sec2 bloco" id="cfTeste">' + ic('ouvir') + 'Testar a voz</button><div style="height:24px"></div>' +
      '<button class="btn bloco" style="background:var(--erro)" id="cfApagar">' + ic('x') + 'Apagar todo o progresso</button>';
  },
  init: function (pg) {
    $$('.seg', pg).forEach(function (s) {
      $$('button', s).forEach(function (b) {
        b.onclick = function () {
          var k = s.getAttribute('data-k'), v = b.getAttribute('data-v'); ST.cfg[k] = k === 'tema' ? v : +v; salvar('cfg');
          $$('button', s).forEach(function (x) { x.classList.toggle('on', x === b); }); aplicarTema();
          if (k === 'fonte') $('#pg').style.zoom = ST.cfg.fonte;
        };
      });
    });
    $('#cfTeste', pg).onclick = function () { falar('Bem-vindo a Ubatuba, terra de muitas canoas.'); };
    var n = 0; $('#cfApagar', pg).onclick = function () {
      n++; if (n < 2) { toast('Toque de novo para confirmar'); return; }
      try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf(PFX) === 0) localStorage.removeItem(k); }); } catch (e) { }
      location.reload();
    };
  }
};
function aplicarTema() {
  var t = ST.cfg.tema;
  if (t === 'auto') document.documentElement.removeAttribute('data-tema'); else document.documentElement.setAttribute('data-tema', t);
}

/* ---------- busca global ---------- */
function abrirBusca() {
  var c = abrirSheet('<h2>' + ic('busca') + ' Buscar</h2><input class="busca-in" id="bIn" placeholder="Ex.: Anchieta, tartaruga, café, quilombo" autocomplete="off"><div id="bRes" style="margin-top:12px"></div>');
  var inp = $('#bIn', c), res = $('#bRes', c);
  setTimeout(function () { try { inp.focus(); } catch (e) { } }, 250);
  inp.oninput = function () {
    var q = norm(inp.value); if (q.length < 2) { res.innerHTML = ''; return; }
    var r = [];
    ORDEM.forEach(function (id) {
      var D = CONTEUDOS[id], t = norm(D.texto), i = t.indexOf(q); if (i < 0) return;
      var trecho = D.texto.substr(Math.max(0, i - 40), 120);
      r.push([norm(D.tit).indexOf(q) >= 0 ? 0 : 1, '<button class="item" data-go="' + id + '" data-push="1">' + arte(D.arte) + '<div class="item-t"><b>' + esc(D.tit) + '</b><span>…' + esc(trecho) + '…</span></div></button>']);
    });
    GLOSSARIO.forEach(function (g) { if (norm(g.t).indexOf(q) >= 0) r.push([0, '<button class="item" data-go="' + g.pg + '" data-push="1"><span class="chip ouro">termo</span><div class="item-t"><b>' + esc(g.t) + '</b><span>' + esc(g.d) + '</span></div></button>']); });
    r.sort(function (a, b) { return a[0] - b[0]; });
    res.innerHTML = r.length ? '<div class="lst">' + r.slice(0, 20).map(function (x) { return x[1]; }).join('') + '</div>' : '<div class="vazio">Nada encontrado para "' + esc(inp.value) + '".</div>';
  };
}

/* ---------- boas-vindas ---------- */
function boasVindas() {
  if (lsGet('intro', 0)) return;
  abrirSheet('<div style="text-align:center">' + arte('praia', '').replace('class="arte', 'style="max-width:260px;margin:0 auto 8px" class="arte') + '<h2>Bem-vindo a Ubatuba!</h2><p>Estude a história, os bichos, as plantas e a cultura do litoral norte de São Paulo.</p></div>' +
    '<div class="lst"><div class="item">' + ic('livro') + '<div class="item-t"><b>Páginas com fontes</b><span>Leia, ouça e ganhe ★ no teste do fim.</span></div></div>' +
    '<div class="item">' + ic('ancora') + '<div class="item-t"><b>Mapa-jogo</b><span>Navegue de barco entre ilhas temáticas.</span></div></div>' +
    '<div class="item">' + ic('torre') + '<div class="item-t"><b>Torre da Memória</b><span>Memorize datas, praias e comunidades.</span></div></div></div>' +
    '<button class="btn bloco ouro" id="bvOk" style="margin-top:14px">Começar</button>', function () { lsSet('intro', 1); });
  $('#bvOk').onclick = fecharSheet;
}

/* ---------- inicialização ---------- */
(function iniciar() {
  aplicarTema();
  var ordemCat = Object.keys(CATS);
  ORDEM.sort(function (a, b) { return ordemCat.indexOf(CONTEUDOS[a].cat) - ordemCat.indexOf(CONTEUDOS[b].cat); });
  $('#abas').innerHTML = ABAS.map(function (a) {
    return a[0] === 'mapa' ? '<button class="aba-meio" data-tab="mapa" aria-label="Mapa-jogo">' + ic(a[2]) + '</button>' : '<button class="aba" data-tab="' + a[0] + '">' + ic(a[2]) + '<span>' + a[1] + '</span></button>';
  }).join('');
  $$('#abas [data-tab]').forEach(function (b) { b.onclick = function () { vibrar(6); irAba(b.getAttribute('data-tab')); }; });
  $('#bVoltar').innerHTML = ic('voltar'); $('#bVoltar').onclick = App.voltar;
  $('#bBusca').innerHTML = ic('busca'); $('#bBusca').onclick = abrirBusca;
  /* o clique "fantasma" do mesmo toque que abriu a folha (ex.: toque numa ilha do mapa) não pode fechá-la */
  $('#veu').onclick = function () { if (Date.now() - _sheetT > 450) fecharSheet(); };
  ligarEventos($('#sheetC'));
  atualizarMoedas();
  /* arrastar a folha para baixo fecha */
  var sy = null; $('#sheet').addEventListener('touchstart', function (e) { sy = $('#sheetC').scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  $('#sheet').addEventListener('touchend', function (e) { if (sy != null && e.changedTouches[0].clientY - sy > 90) fecharSheet(); sy = null; }, { passive: true });
  ir('inicio', null, false);
  boasVindas();
  setTimeout(function () { var s = $('#splash'); if (s) { s.classList.add('sai'); setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 500); } }, lsGet('semSplash', 0) ? 0 : 650);
})();
