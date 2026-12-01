'use strict';
/* ===== Estudo: categorias, linha do tempo, revisão espaçada, desafio do dia, quiz ===== */
var LIMPAR = [];  // funções chamadas ao sair da página (timers etc.)
function aoSair(f) { LIMPAR.push(f); }

function addDias(d, n) { var x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); }

/* ---------- banco de perguntas ---------- */
var _banco = null;
function banco() {
  if (_banco) return _banco;
  var b = PERGUNTAS.slice();
  var ev = TORRES[0].itens.filter(function (e) { return /^\d{4}$/.test(e.k); });
  ev.forEach(function (e) {
    var outros = embaralhar(ev.filter(function (x) { return x.k !== e.k; }), _R(e.n)).slice(0, 3).map(function (x) { return x.k; });
    b.push({ p: 'Em que ano: ' + e.n + ' — ' + e.d.replace(/\.$/, '') + '?', r: e.k, e: outros, pg: e.pg, cat: CONTEUDOS[e.pg] ? CONTEUDOS[e.pg].cat : 'historia' });
  });
  _banco = b; return b;
}

/* ---------- revisão espaçada (caixas de Leitner) ---------- */
var LEIT_DIAS = [0, 0, 1, 3, 7, 21];
function qid(q) { return 'q' + hashStr(q.p + '|' + q.r); }
function leitnerAdd(q) {
  var id = qid(q);
  ST.leitner[id] = { b: 1, t: hoje(), q: { p: q.p, r: q.r, e: q.e, pg: q.pg || '', html: !!q.html } };
  salvar('leitner');
}
function leitnerDevidas() { var h = hoje(); return Object.keys(ST.leitner).filter(function (id) { return ST.leitner[id].t <= h; }); }
function leitnerResp(q, ok) {
  var id = qid(q), e = ST.leitner[id]; if (!e) return;
  if (ok) { e.b = Math.min(5, e.b + 1); e.t = addDias(hoje(), LEIT_DIAS[e.b]); } else { e.b = 1; e.t = hoje(); }
  salvar('leitner');
}

/* ---------- motor de quiz ---------- */
function rodarQuiz(el, o) {
  var i = 0, acertos = 0, erros = 0, fim = false, resta = o.tempo || 0, tim = null, qs = o.qs.slice();
  function cab() {
    var h = '<div class="qz-cab">';
    if (o.modo === 'relogio') h += '<span class="chip ouro">' + ic('relogio') + ' <b id="qzT">' + resta + '</b>s</span>';
    else if (o.modo === 'maratona') h += '<span class="chip" style="background:var(--erro-c);color:var(--erro)">' + '❤'.repeat(Math.max(0, 3 - erros)) + '<span style="opacity:.3">' + '❤'.repeat(Math.min(3, erros)) + '</span></span>';
    else h += '<span class="chip">' + (i + 1) + ' de ' + qs.length + '</span>';
    return h + '<span class="chip verde">' + ic('check') + ' ' + acertos + '</span></div>';
  }
  function prox() {
    if (fim) return;
    if (i >= qs.length) { if (o.modo === 'maratona' || o.modo === 'relogio') qs = qs.concat(embaralhar(o.qs)); else return acabar(); }
    var q = qs[i];
    el.innerHTML = cab() + '<div class="card qz">' + perguntaHTML(q) + '<div class="qz-x"></div></div>';
    ligarPergunta($('.qz', el), q, function (ok) {
      if (ok) acertos++; else erros++;
      if (o.aoResp) o.aoResp(q, ok);
      i++;
      if (o.modo === 'maratona' && erros >= 3) { setTimeout(acabar, 900); return; }
      if (o.modo === 'relogio') { setTimeout(prox, 550); return; }
      var x = $('.qz-x', el);
      x.innerHTML = '<div style="height:10px"></div>' + (q.pg && CONTEUDOS[q.pg] && !ok ? '<button class="btn sec2 bloco" data-go="' + q.pg + '" data-push="1" style="margin-bottom:8px">' + ic('livro') + 'Rever: ' + esc(CONTEUDOS[q.pg].tit) + '</button>' : '') +
        '<button class="btn bloco" id="qzProx">' + (i >= qs.length ? 'Ver resultado' : 'Próxima') + ' ' + ic('seta') + '</button>';
      ligarEventos(x);
      $('#qzProx', el).onclick = prox;
    });
  }
  function acabar() {
    if (fim) return; fim = true; clearInterval(tim);
    var tot = o.modo === 'relogio' || o.modo === 'maratona' ? acertos : qs.length;
    var res = o.fim ? o.fim(acertos, i) : null;
    el.innerHTML = '<div class="card" style="text-align:center">' + arte(acertos >= tot * .7 ? 'saoPedro' : 'quiz', '').replace('class="arte', 'style="max-width:220px;margin:0 auto 10px" class="arte') +
      '<h2>' + (o.modo === 'relogio' ? acertos + ' acertos em ' + o.tempo + 's' : o.modo === 'maratona' ? acertos + ' acertos seguidos' : acertos + ' de ' + tot) + '</h2>' +
      '<p class="mut">' + (res || (acertos >= tot * .7 ? 'Excelente! Você está craque em Ubatuba.' : 'Os erros foram para a sua revisão. Continue!')) + '</p>' +
      '<div class="linha-btns"><button class="btn sec2" id="qzDeNovo">' + ic('repetir') + 'De novo</button><button class="btn" data-go="jogos">Jogos</button></div></div>';
    ligarEventos(el);
    var b = $('#qzDeNovo', el); if (b) b.onclick = function () { ir(PAG_ATUAL[0], PAG_ATUAL[1], false); };
    checarConq();
  }
  if (o.modo === 'relogio') {
    tim = setInterval(function () { resta--; var t = $('#qzT', el); if (t) t.textContent = resta; if (resta <= 0) acabar(); }, 1000);
    aoSair(function () { clearInterval(tim); fim = true; });
  }
  prox();
}

/* ---------- páginas ---------- */
function progressoCat(cat) {
  var ids = ORDEM.filter(function (id) { return CONTEUDOS[id].cat === cat; });
  var v = 0; ids.forEach(function (id) { if (ST.visitas[id]) v += .5; if (ST.pgOk[id]) v += .5; });
  return ids.length ? 100 * v / ids.length : 0;
}
function itemPagina(id) {
  var D = CONTEUDOS[id], ok = ST.pgOk[id], vis = ST.visitas[id];
  return '<button class="item" data-go="' + id + '" data-push="1">' + arte(D.arte || 'ilha') + '<div class="item-t"><b>' + esc(D.tit) + '</b><span>' + esc(D.sub || '') + '</span></div>' +
    '<span class="fim">' + (ok ? '<span class="estrela">' + ic('estrela') + '</span>' : vis ? '<span class="ok-marca">' + ic('check') + '</span>' : ic('seta')) + '</span></button>';
}

PAGINAS.estudar = {
  tit: 'Estudar', sub: 'Páginas, linha do tempo e revisão',
  html: function () {
    var dev = leitnerDevidas().length, dd = ST.desafio.feito === hoje();
    var h = '<div class="grade2">' +
      '<button class="card" style="text-align:left;margin:0" data-go="roteiro" data-push="1">' + ic('lista') + '<h3 style="margin-top:6px">Roteiro completo</h3><div class="mut">Tudo em ordem</div></button>' +
      '<button class="card" style="text-align:left;margin:0" data-go="linha" data-push="1">' + ic('calendario') + '<h3 style="margin-top:6px">Linha do tempo</h3><div class="mut">1554 → hoje</div></button>' +
      '<button class="card" style="text-align:left;margin:0" data-go="revisao" data-push="1">' + ic('repetir') + '<h3 style="margin-top:6px">Revisão</h3><div class="mut">' + (dev ? dev + ' para hoje' : 'Nada pendente') + '</div></button>' +
      '<button class="card" style="text-align:left;margin:0" data-go="desafio" data-push="1">' + ic('fogo') + '<h3 style="margin-top:6px">Desafio do dia</h3><div class="mut">' + (dd ? 'Feito! ' : '5 perguntas · ') + ST.desafio.seq + ' dia(s)</div></button>' +
      '<button class="card" style="text-align:left;margin:0" data-go="mapareal" data-push="1">' + ic('alvo') + '<h3 style="margin-top:6px">Mapa real</h3><div class="mut">' + PINS.length + ' lugares</div></button>' +
      '<button class="card" style="text-align:left;margin:0" data-go="glossario" data-push="1">' + ic('letra') + '<h3 style="margin-top:6px">Glossário</h3><div class="mut">Todos os termos</div></button>' +
      '<button class="card" style="text-align:left;margin:0" data-go="resumos" data-push="1">' + ic('lista') + '<h3 style="margin-top:6px">Resumo para prova</h3><div class="mut">Pontos-chave</div></button>' +
      '<button class="card" style="text-align:left;margin:0" data-go="atividades" data-push="1">' + ic('bandeira') + '<h3 style="margin-top:6px">Atividades</h3><div class="mut">Fora do app</div></button>' +
      '<button class="card" style="text-align:left;margin:0" data-go="trilhas" data-push="1">' + ic('bandeira') + '<h3 style="margin-top:6px">Trilhas prontas</h3><div class="mut">Roteiros de estudo</div></button>' +
      '<button class="card" style="text-align:left;margin:0" data-go="galeria" data-push="1">' + ic('onda') + '<h3 style="margin-top:6px">Galeria de fotos</h3><div class="mut">Ubatuba em imagens</div></button>' +
      '<button class="card" style="text-align:left;margin:0" data-go="album" data-push="1">' + ic('estrela') + '<h3 style="margin-top:6px">Álbum de figurinhas</h3><div class="mut">Colecione as fotos</div></button>' +
      '<button class="card" style="text-align:left;margin:0" data-go="parecidos" data-push="1">' + ic('busca') + '<h3 style="margin-top:6px">Parecidos</h3><div class="mut">Não confunda</div></button>' +
      '<button class="card" style="text-align:left;margin:0" data-go="ontem" data-push="1">' + ic('ampulheta') + '<h3 style="margin-top:6px">Ontem e hoje</h3><div class="mut">Antes e depois</div></button>' +
      '</div>';
    Object.keys(CATS).forEach(function (c) {
      var ids = ORDEM.filter(function (id) { return CONTEUDOS[id].cat === c; });
      h += sec(CATS[c].n, ['categoria:' + c, Math.round(progressoCat(c)) + '%']).replace('<h2>', '<h2 class="h-cat" style="--c:' + CATS[c].cor + '">' + ic(CATS[c].ic)) + '<div class="lst">' + ids.map(itemPagina).join('') + '</div>';
    });
    return h;
  }
};
PAGINAS.categoria = {
  tit: function (c) { return CATS[c] ? CATS[c].n : 'Categoria'; }, sub: function (c) { return CATS[c] ? CATS[c].d : ''; },
  html: function (c) {
    var C = CATS[c]; if (!C) return '<div class="vazio">Categoria não encontrada.</div>';
    var ids = ORDEM.filter(function (id) { return CONTEUDOS[id].cat === c; });
    return '<div class="cat-cab" style="background:' + C.cor + '">' + arte(C.arte) + '<div><h2>' + ic(C.ic) + ' ' + esc(C.n) + '</h2><div style="opacity:.9;font-size:14px">' + esc(C.d) + '</div><div style="margin-top:8px">' + barra(progressoCat(c)) + '</div></div></div>' +
      '<div class="lst">' + ids.map(itemPagina).join('') + '</div>';
  }
};
PAGINAS.linha = {
  tit: 'Linha do tempo', sub: 'Toque num momento para abrir a página',
  html: function () {
    var it = TORRES[0].itens, cont = EPOCAS.map(function () { return 0; });
    it.forEach(function (e) { cont[epocaDe(e.k)]++; });
    return '<div class="linha-btns" style="margin-bottom:14px"><button class="btn ouro" data-go="torre:linha" data-push="1">' + ic('torre') + 'Torre da linha do tempo</button></div>' +
      '<div class="epocas">' + EPOCAS.map(function (E, i) { return '<button class="epoca" data-ep="' + i + '" style="background:' + E.cor + '"><b>' + esc(E.n) + '</b><span>' + E.de + (E.ate < 2100 ? '–' + E.ate : '–hoje') + '</span><i>' + cont[i] + '</i></button>'; }).join('') + '</div>' +
      '<div class="filtros" style="margin-top:8px"><button class="filtro on" data-ep="-1">Todas as épocas</button></div>' +
      '<div class="tl">' + it.map(function (e) {
        var ep = epocaDe(e.k);
        return '<button class="tl-i" data-epi="' + ep + '" data-go="' + e.pg + '" data-push="1" style="border-left:5px solid ' + EPOCAS[ep].cor + '"><div class="tl-a">' + esc(e.k) + '</div><b>' + esc(e.n) + '</b><p class="mut">' + esc(e.d) + '</p></button>';
      }).join('') + '</div>';
  },
  init: function (pg) {
    $$('[data-ep]', pg).forEach(function (b) {
      b.onclick = function () {
        var ep = b.getAttribute('data-ep');
        $$('.epoca', pg).forEach(function (x) { x.classList.toggle('apagada', ep !== '-1' && x.getAttribute('data-ep') !== ep); });
        $('.filtro', pg).classList.toggle('on', ep === '-1');
        $$('.tl-i', pg).forEach(function (x) { x.style.display = ep === '-1' || x.getAttribute('data-epi') === ep ? '' : 'none'; });
      };
    });
  }
};
PAGINAS.revisao = {
  tit: 'Revisão', sub: 'Revisão espaçada: o que você errou volta no dia certo',
  html: function () {
    var dev = leitnerDevidas(), tot = Object.keys(ST.leitner).length;
    var caixas = [1, 2, 3, 4, 5].map(function (b) { return Object.keys(ST.leitner).filter(function (id) { return ST.leitner[id].b === b; }).length; });
    var h = '<div class="card"><b>Suas caixas</b><div class="mut" style="margin-bottom:6px">Cada acerto sobe a pergunta de caixa e ela volta mais tarde (hoje, 1, 3, 7 e 21 dias).</div>' +
      caixas.map(function (n, i) { return '<div class="prog-l"><span>Caixa ' + (i + 1) + '</span>' + barra(tot ? 100 * n / tot : 0) + '<b>' + n + '</b></div>'; }).join('') + '</div>';
    if (!dev.length) return h + '<div class="vazio">' + ic('check') + '<p>Nenhuma revisão para hoje.<br>Os erros de quizzes e testes aparecem aqui.</p><button class="btn" data-go="quiz:classico" data-push="1">Fazer um quiz</button></div>';
    return h + '<div id="rvQ"></div>';
  },
  init: function (pg) {
    var el = $('#rvQ', pg); if (!el) return;
    var qs = leitnerDevidas().slice(0, 15).map(function (id) { return ST.leitner[id].q; });
    rodarQuiz(el, {
      qs: qs, modo: 'revisao',
      aoResp: function (q, ok) { leitnerResp(q, ok); },
      fim: function (a) { ST.jogos.revisou = 1; salvar('jogos'); ganharMoedas(a); return 'Revisão feita! +' + a + ' moedas.'; }
    });
  }
};
PAGINAS.desafio = {
  tit: 'Desafio do dia', sub: '5 perguntas novas por dia',
  html: function () {
    var d = ST.desafio, feito = d.feito === hoje();
    return '<div class="card prog-topo"><div style="font-size:40px">🔥</div><div><b style="font-size:20px">' + d.seq + ' dia(s) seguidos</b><div class="mut">' + (feito ? 'Desafio de hoje concluído. Volte amanhã!' : 'Responda hoje para manter a sequência.') + '</div></div></div>' +
      (feito ? '<button class="btn bloco" data-go="jogos">Ver outros jogos</button>' : '<div id="dsQ"></div>');
  },
  init: function (pg) {
    var el = $('#dsQ', pg); if (!el) return;
    var r = _R('dia' + hoje()), qs = embaralhar(banco(), r).slice(0, 5);
    rodarQuiz(el, {
      qs: qs, modo: 'desafio',
      fim: function (a) {
        var d = ST.desafio, ontem = addDias(hoje(), -1);
        d.seq = d.feito === ontem ? d.seq + 1 : 1; d.feito = hoje(); salvar('desafio');
        ganharMoedas(5 + a * 2); ganharXp(10);
        return 'Sequência: ' + d.seq + ' dia(s). +' + (5 + a * 2) + ' moedas.';
      }
    });
  }
};
var MODOS = {
  classico: { n: 'Clássico', d: '10 perguntas, sem pressa', i: 'livro' },
  relogio: { n: 'Contra o relógio', d: 'Quantas em 60 segundos?', i: 'relogio' },
  maratona: { n: 'Maratona', d: 'Até errar 3 vezes', i: 'fogo' }
};
PAGINAS.quiz = {
  tit: function (m) { return MODOS[m] ? 'Quiz: ' + MODOS[m].n : 'Quiz'; }, sub: function (m) { return MODOS[m] ? MODOS[m].d : 'Escolha um modo'; },
  html: function (m) {
    if (!MODOS[m]) return '<div class="lst">' + Object.keys(MODOS).map(function (k) {
      var rec = ST.quiz.rec[k];
      return '<button class="item" data-go="quiz:' + k + '" data-push="1"><span style="width:52px;height:52px;border-radius:14px;background:var(--mar-c);color:var(--mar);display:grid;place-items:center">' + ic(MODOS[k].i) + '</span><div class="item-t"><b>' + MODOS[k].n + '</b><span>' + MODOS[k].d + (rec ? ' · recorde ' + rec : '') + '</span></div>' + ic('seta') + '</button>';
    }).join('') + '</div>';
    return '<div id="qzA"></div>';
  },
  init: function (pg, m) {
    if (!MODOS[m]) return;
    var qs = embaralhar(banco());
    rodarQuiz($('#qzA', pg), {
      qs: m === 'classico' ? qs.slice(0, 10) : qs, modo: m, tempo: 60,
      fim: function (a) {
        var rec = ST.quiz.rec[m] || 0, txt = '';
        if (a > rec) { ST.quiz.rec[m] = a; salvar('quiz'); txt = 'Novo recorde! '; }
        ganharMoedas(a); return txt + '+' + a + ' moedas.';
      }
    });
  }
};
