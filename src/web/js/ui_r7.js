'use strict';
/* ===== Rodada 7: melhorias de interface e uso =====
   Carregado DEPOIS do app.js: troca algumas funções globais (ir, abrirBusca, abrirFoto)
   por versões com mais recursos e redesenha a página atual no fim. */

/* ---------- registro de leitura (para "continuar", metas e início personalizado) ---------- */
function semanaId(d) { d = d || new Date(); var x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); var dia = x.getUTCDay() || 7; x.setUTCDate(x.getUTCDate() + 4 - dia); var a = new Date(Date.UTC(x.getUTCFullYear(), 0, 1)); return x.getUTCFullYear() + '-' + Math.ceil(((x - a) / 864e5 + 1) / 7); }
function registrarLeitura(id) {
  var L = lsGet('lidasSem', {}), s = semanaId();
  if (!L[s]) L = (function () { var n = {}; n[s] = []; return n; })();
  if (L[s].indexOf(id) < 0) L[s].push(id);
  lsSet('lidasSem', L);
}
function lidasNaSemana() { var L = lsGet('lidasSem', {}); return (L[semanaId()] || []).length; }

/* ---------- roteador com: posição de leitura, barra de progresso, confirmação ao sair de jogo ---------- */
var _irBase = ir, JOGO_ATIVO = false, _rolT = 0;
ir = function (id, arg, empilhar, forcar) {
  if (arg == null && typeof id === 'string' && id.indexOf(':') > 0) { var p = id.split(':'); id = p[0]; arg = p.slice(1).join(':'); }
  if (JOGO_ATIVO && !forcar && (PAG_ATUAL[0] === 'jogo' || PAG_ATUAL[0] === 'quiz' || PAG_ATUAL[0] === 'desafio') && !(id === PAG_ATUAL[0] && arg === PAG_ATUAL[1])) {
    confirmarSaida(function () { JOGO_ATIVO = false; ir(id, arg, empilhar, true); });
    return;
  }
  JOGO_ATIVO = false;
  _irBase(id, arg, empilhar);
  if (CONTEUDOS[id]) { lsSet('ultima', { id: id, y: 0, t: Date.now() }); registrarLeitura(id); }
  atualizarBarraLeitura();
};
App.ir = ir;
function confirmarSaida(sair) {
  abrirSheet('<h2>Sair do jogo?</h2><p>A partida ainda não terminou. Se sair agora, os pontos desta rodada não contam.</p><div class="sh-bts"><button class="btn" id="cfFica">Continuar jogando</button><button class="btn sec2" id="cfSai">Sair</button></div>');
  $('#cfFica').onclick = fecharSheet;
  $('#cfSai').onclick = function () { fecharSheet(); setTimeout(sair, 60); };
}
var _voltarBase = App.voltar;
App.voltar = function () {
  if (!sheetAberta() && !window.FECHAR_FOTO && JOGO_ATIVO && PILHA.length > 1) { confirmarSaida(function () { JOGO_ATIVO = false; _voltarBase(); }); return; }
  _voltarBase();
};
window.App = App;
/* jogo "em andamento" a partir da primeira resposta; termina em fimJogo */
var _ligarPerguntaBase = ligarPergunta;
ligarPergunta = function (el, q, cb) {
  return _ligarPerguntaBase(el, q, function (ok) {
    if (PAG_ATUAL[0] === 'jogo' || PAG_ATUAL[0] === 'quiz' || PAG_ATUAL[0] === 'desafio') JOGO_ATIVO = true;
    vibrar(ok ? 12 : 40);
    if (cb) cb(ok);
  });
};
/* qualquer resposta dentro de um jogo (botões de opção, pares, ordem...) marca a partida como em andamento */
$('#pg').addEventListener('click', function (e) {
  if (!/^(jogo|quiz|desafio)$/.test(PAG_ATUAL[0])) return;
  var b = e.target.closest('button'); if (!b || b.hasAttribute('data-go') || b.closest('.qz-fim, .fim-jogo')) return;
  if (b.closest('.op, .par, .ops, .od, .ad, [data-i], [data-op], [data-v], [data-n]') && !/de novo|jogar|voltar/i.test(b.textContent)) JOGO_ATIVO = true;
}, true);
var _fimJogoBase = fimJogo;
fimJogo = function () { JOGO_ATIVO = false; return _fimJogoBase.apply(this, arguments); };

/* barra fina de progresso de leitura, abaixo do topo */
function atualizarBarraLeitura() {
  var b = $('#lerBar'); if (!b) { b = document.createElement('div'); b.id = 'lerBar'; b.innerHTML = '<i></i>'; document.body.appendChild(b); }
  var pg = $('#pg'), on = !!CONTEUDOS[PAG_ATUAL[0]];
  b.classList.toggle('on', on);
  if (!on) return;
  var max = pg.scrollHeight - pg.clientHeight, f = max > 0 ? pg.scrollTop / max : 0;
  b.firstChild.style.width = Math.round(f * 100) + '%';
}
$('#pg').addEventListener('scroll', function () {
  atualizarBarraLeitura();
  var id = PAG_ATUAL[0];
  if (CONTEUDOS[id]) { clearTimeout(_rolT); _rolT = setTimeout(function () { lsSet('ultima', { id: id, y: $('#pg').scrollTop, t: Date.now() }); }, 300); }
}, { passive: true });

/* ---------- página de conteúdo: tempo de leitura, sumário, favoritos, destaques, compartilhar, deslizar ---------- */
var FAVS = lsGet('favs', {}), DESTAQUES = lsGet('destq', {});
var POS_CONTEUDO = window.POS_CONTEUDO || [];
window.POS_CONTEUDO = POS_CONTEUDO;
POS_CONTEUDO.push(function (pg, D) {
  var cab = $('.cont-cab', pg), palavras = String(D.texto || '').split(/\s+/).length, min = Math.max(1, Math.round(palavras / 180));
  if (cab) {
    var info = document.createElement('div'); info.className = 'ler-info';
    info.innerHTML = '<span>' + ic('relogio') + ' ' + min + ' min de leitura</span>';
    (cab.querySelector('div:last-child') || cab).appendChild(info);
  }
  /* botões: favoritar, compartilhar, cards para aula */
  var lb = $('.linha-btns.ouvir', pg);
  if (lb) {
    var fav = document.createElement('button'); fav.className = 'btn sec2 bt-fav' + (FAVS[D.id] ? ' on' : ''); fav.setAttribute('aria-pressed', FAVS[D.id] ? 'true' : 'false');
    fav.innerHTML = ic('estrela') + '<span>' + (FAVS[D.id] ? 'Favorita' : 'Favoritar') + '</span>';
    fav.onclick = function () {
      if (FAVS[D.id]) delete FAVS[D.id]; else FAVS[D.id] = Date.now();
      lsSet('favs', FAVS); var on = !!FAVS[D.id]; fav.classList.toggle('on', on); fav.setAttribute('aria-pressed', on ? 'true' : 'false');
      fav.querySelector('span').textContent = on ? 'Favorita' : 'Favoritar'; vibrar(10); toast(on ? 'Página salva nos favoritos' : 'Removida dos favoritos');
    };
    lb.appendChild(fav);
    if (window.itensDaPagina && itensDaPagina(D.id).length) {
      var sh = document.createElement('button'); sh.className = 'btn sec2'; sh.innerHTML = ic('partilha') + '<span>Cards para aula</span>';
      sh.onclick = function () { pacoteAula(D.id); }; lb.appendChild(sh);
    }
  }
  /* selos "confirmado" ganham botão de compartilhar */
  if (window.ligarSelosConfirmados) ligarSelosConfirmados(pg, D.id);
  /* sumário: seções da página + "Teste" + "Fontes" */
  var hs = $$('.cont h2', pg).filter(function (h) { return !h.closest('#teste') && !h.closest('.ccard') && !h.closest('.card'); });
  var alvos = hs.map(function (h) { return [h, h.textContent]; });
  var tst = $('#teste', pg), fts = $$('.cont .nota', pg).filter(function (n) { return /^Fontes/.test(n.textContent); })[0];
  if (tst) alvos.push([tst, 'Teste']);
  if (fts) alvos.push([fts, 'Fontes']);
  if (alvos.length >= 3 && lb) {
    var sm = document.createElement('nav'); sm.className = 'sumario'; sm.setAttribute('aria-label', 'Nesta página');
    sm.innerHTML = '<b>Nesta página</b>' + alvos.map(function (a, i) { a[0].setAttribute('data-alvo', i); return '<button data-sec="' + i + '">' + esc(a[1]) + '</button>'; }).join('');
    lb.insertAdjacentElement('afterend', sm);
    $$('[data-sec]', sm).forEach(function (b) { b.onclick = function () { var h = $('[data-alvo="' + b.getAttribute('data-sec') + '"]', pg); $('#pg').scrollTo({ top: h.offsetTop - 70, behavior: movimentoReduzido() ? 'auto' : 'smooth' }); }; });
  }
  /* destaques: toque longo num parágrafo marca ou desmarca */
  var ps = $$('.cont > p, .cont .cont-intro, .cont .destaque', pg), marc = DESTAQUES[D.id] || [];
  ps.forEach(function (p, i) {
    p.setAttribute('data-pi', i); if (marc.indexOf(i) >= 0) p.classList.add('marcado');
    var tm = null, x0 = 0, y0 = 0;
    p.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; tm = setTimeout(function () { alternarDestaque(D.id, i, p); }, 650); }, { passive: true });
    p.addEventListener('touchmove', function (e) { if (Math.abs(e.touches[0].clientX - x0) + Math.abs(e.touches[0].clientY - y0) > 10) clearTimeout(tm); }, { passive: true });
    p.addEventListener('touchend', function () { clearTimeout(tm); }, { passive: true });
    p.addEventListener('contextmenu', function (e) { e.preventDefault(); alternarDestaque(D.id, i, p); });
  });
  if (ps.length && !lsGet('dicaDestq', 0)) { lsSet('dicaDestq', 1); setTimeout(function () { toast('Dica: toque e segure num parágrafo para destacá-lo'); }, 1500); }
  /* posição salva: "continuar de onde parei" */
  if (window._RESTAURAR && _RESTAURAR.id === D.id) { var y = _RESTAURAR.y; window._RESTAURAR = null; setTimeout(function () { $('#pg').scrollTop = y; atualizarBarraLeitura(); }, 60); }
});
function alternarDestaque(id, i, p) {
  var L = DESTAQUES[id] || [], k = L.indexOf(i);
  if (k >= 0) L.splice(k, 1); else L.push(i);
  DESTAQUES[id] = L; if (!L.length) delete DESTAQUES[id]; lsSet('destq', DESTAQUES);
  p.classList.toggle('marcado', k < 0); vibrar(20); toast(k < 0 ? 'Trecho destacado (veja em Favoritos)' : 'Destaque removido');
}
/* deslizar para os lados: anterior / próxima página do mesmo assunto */
(function () {
  var x0 = null, y0 = 0, t0 = 0, pg = $('#pg');
  pg.addEventListener('touchstart', function (e) {
    x0 = null;
    if (!CONTEUDOS[PAG_ATUAL[0]] || e.touches.length > 1) return;
    if (e.target.closest('.faixa, .tab, table, canvas, .leaflet-container, .sumario, .pr-filtros, input, .seg')) return;
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now();
  }, { passive: true });
  pg.addEventListener('touchend', function (e) {
    if (x0 == null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) < 90 || Math.abs(dy) > 45 || Date.now() - t0 > 600) return;
    var id = PAG_ATUAL[0], cat = CONTEUDOS[id].cat, L = ORDEM.filter(function (x) { return CONTEUDOS[x].cat === cat; }), i = L.indexOf(id), alvo = L[i + (dx < 0 ? 1 : -1)];
    if (!alvo) { toast(dx < 0 ? 'Última página deste assunto' : 'Primeira página deste assunto'); return; }
    vibrar(8); ir(alvo, null, false);
    var pi = $('.pg-in'); if (pi && !movimentoReduzido()) { pi.classList.add(dx < 0 ? 'vem-dir' : 'vem-esq'); }
  }, { passive: true });
})();

/* ---------- página de favoritos e destaques ---------- */
PAGINAS.favoritos = {
  tit: 'Favoritos', sub: 'Páginas salvas e trechos destacados',
  html: function () {
    var ids = Object.keys(FAVS).filter(function (id) { return CONTEUDOS[id]; }).sort(function (a, b) { return FAVS[b] - FAVS[a]; });
    var h = sec('Páginas favoritas');
    h += ids.length ? '<div class="lst">' + ids.map(itemPagina).join('') + '</div>' : vazioGuia('estrela', 'Nenhuma página favorita ainda', 'Abra uma página e toque em "Favoritar" para guardá-la aqui.', 'estudar', 'Ir para Estudar');
    var ds = Object.keys(DESTAQUES).filter(function (id) { return CONTEUDOS[id]; });
    h += sec('Trechos destacados');
    if (!ds.length) h += vazioGuia('lista', 'Nenhum trecho destacado', 'Numa página, toque e segure um parágrafo para destacá-lo.');
    else ds.forEach(function (id) {
      var D = CONTEUDOS[id], tx = [];
      if (D.intro) tx.push(D.intro);
      (D.blocos || []).forEach(function (b) { if (b[0] === 'p' || b[0] === 'destaque') tx.push(b[1]); });
      h += '<div class="card"><button class="sec-l" data-go="' + id + '" data-push="1">' + esc(D.tit) + ' ›</button>' + DESTAQUES[id].map(function (i) { return tx[i] ? '<p class="marcado">' + fmt(tx[i]) + '</p>' : ''; }).join('') + '</div>';
    });
    return h;
  }
};
function vazioGuia(icone, t, d, go, rot) {
  return '<div class="vazio-guia">' + ic(icone) + '<b>' + esc(t) + '</b><span>' + esc(d) + '</span>' + (go ? '<button class="btn sec2" data-go="' + go + '">' + esc(rot) + '</button>' : '') + '</div>';
}

/* ---------- tela inicial: continuar, card do dia, meta da semana, para você ---------- */
var _inicioBase = PAGINAS.inicio.html;
PAGINAS.inicio.html = function () {
  var h = _inicioBase(), extra = '';
  var u = lsGet('ultima', null);
  if (u && CONTEUDOS[u.id] && !ST.pgOk[u.id]) {
    var D = CONTEUDOS[u.id], fk = D.foto || (window.FOTO_PAGINA && FOTO_PAGINA[D.id]);
    extra += '<button class="item continuar" id="btContinuar">' + (fk && FOTOS[fk] ? '<img class="arte foto-arte" src="' + fk + '_m.jpg" alt="" style="background:' + (FOTOS[fk].c || '') + '">' : arte(D.arte)) +
      '<div class="item-t"><span>Continuar de onde parei</span><b>' + esc(D.tit) + '</b></div>' + ic('seta') + '</button>';
  }
  if (window.fatoDoDia) {
    var F = fatoDoDia();
    extra += '<div class="card dia">' + (F.foto && FOTOS[F.foto] ? '<img src="' + F.foto + '_m.jpg" alt="" class="dia-f" style="background:' + (FOTOS[F.foto].c || '') + '">' : '') +
      '<div class="dia-c"><span class="chip ouro">Card do dia</span><p>' + esc(F.t) + '</p><span class="mut">Fonte: ' + esc(F.fonte || '') + '</span>' +
      '<div class="linha-btns"><button class="btn" id="btDia">' + ic('partilha') + '<span>Compartilhar</span></button><button class="btn sec2" data-go="compartilhar" data-push="1">Mais animações</button></div></div></div>';
  }
  var meta = ST.cfg.meta || 5, feitas = lidasNaSemana();
  extra += '<button class="card meta" data-go="metas" data-push="1">' + anel(Math.min(100, 100 * feitas / meta)) + '<div><h3>Meta da semana</h3><div class="mut">' + feitas + ' de ' + meta + ' páginas lidas' + (feitas >= meta ? ' · meta cumprida! 🎉' : '') + '</div></div></button>';
  var pv = paraVoce();
  if (pv.ids.length) extra += sec('Para você: ' + CATS[pv.cat].n) + '<div class="lst">' + pv.ids.map(itemPagina).join('') + '</div>';
  var i = h.indexOf('<button class="item mr-card"');
  return i > 0 ? h.slice(0, i) + extra + h.slice(i) : extra + h;
};
PAGINAS.inicio.init = function (pg) {
  var c = $('#btContinuar', pg);
  if (c) c.onclick = function () { var u = lsGet('ultima', null); window._RESTAURAR = u; ir(u.id, null, true); };
  var d = $('#btDia', pg); if (d) d.onclick = function () { abrirCriador('sabia', fatoDoDia().id); };
  lembreteMeta();
};
/* categoria mais lida -> próximas páginas ainda sem ★ */
function paraVoce() {
  var cont = {};
  Object.keys(ST.visitas).forEach(function (id) { if (CONTEUDOS[id]) cont[CONTEUDOS[id].cat] = (cont[CONTEUDOS[id].cat] || 0) + ST.visitas[id]; });
  var cat = Object.keys(cont).sort(function (a, b) { return cont[b] - cont[a]; })[0];
  if (!cat) return { cat: null, ids: [] };
  return { cat: cat, ids: ORDEM.filter(function (id) { return CONTEUDOS[id].cat === cat && !ST.pgOk[id]; }).slice(0, 3) };
}

/* ---------- metas semanais ---------- */
PAGINAS.metas = {
  tit: 'Meta da semana', sub: 'Páginas lidas de segunda a domingo',
  html: function () {
    var meta = ST.cfg.meta || 5, feitas = lidasNaSemana(), hist = lsGet('lidasSem', {});
    return '<div class="card" style="text-align:center">' + anel(Math.min(100, 100 * feitas / meta)) + '<h2>' + feitas + ' de ' + meta + '</h2><p class="mut">páginas diferentes lidas nesta semana</p></div>' +
      '<div class="card"><div class="cfg-l" style="border:0"><b>Minha meta</b><div class="seg" id="mtSeg">' + [3, 5, 10, 15].map(function (n) { return '<button data-v="' + n + '" class="' + (n === meta ? 'on' : '') + '">' + n + '</button>'; }).join('') + '</div></div>' +
      '<div class="cfg-l" style="border:0"><b>Lembrete ao abrir o app</b><div class="seg" id="mtLem"><button data-v="1" class="' + (ST.cfg.lembrete !== 0 ? 'on' : '') + '">Ligado</button><button data-v="0" class="' + (ST.cfg.lembrete === 0 ? 'on' : '') + '">Desligado</button></div></div>' +
      '<p class="mut" style="font-size:13px">O lembrete aparece dentro do app, a partir de quinta-feira, se a meta ainda não foi cumprida.</p></div>' +
      (Object.keys(hist).length ? '' : vazioGuia('livro', 'Comece a semana lendo uma página', 'Cada página diferente que você abre conta para a meta.', 'estudar', 'Escolher uma página'));
  },
  init: function (pg) {
    $$('#mtSeg button', pg).forEach(function (b) { b.onclick = function () { ST.cfg.meta = +b.getAttribute('data-v'); salvar('cfg'); ir('metas', null, false); }; });
    $$('#mtLem button', pg).forEach(function (b) { b.onclick = function () { ST.cfg.lembrete = +b.getAttribute('data-v'); salvar('cfg'); ir('metas', null, false); }; });
  }
};
function lembreteMeta() {
  if (ST.cfg.lembrete === 0) return;
  var hoje2 = new Date(), dia = hoje2.getDay() || 7, chave = semanaId() + ':' + dia;
  if (dia < 4 || lsGet('lembrou', '') === chave) return;
  var meta = ST.cfg.meta || 5, f = lidasNaSemana();
  if (f >= meta) return;
  lsSet('lembrou', chave);
  setTimeout(function () { toast('Faltam ' + (meta - f) + ' página(s) para a meta da semana'); }, 1200);
}

/* ---------- busca: sugestões, recentes e resultados em bichos, praias, pessoas e lugares ---------- */
abrirBusca = function () {
  var c = abrirSheet('<h2>' + ic('busca') + ' Buscar</h2><input class="busca-in" id="bIn" type="search" placeholder="Ex.: Anchieta, tartaruga, Félix, quilombo" autocomplete="off" aria-label="Buscar no app"><div id="bRes" style="margin-top:12px"></div>');
  var inp = $('#bIn', c), res = $('#bRes', c), rec = lsGet('buscasRec', []);
  setTimeout(function () { try { inp.focus(); } catch (e) { } }, 250);
  function inicio() {
    var sug = ['Anchieta', 'Tartaruga', 'Café', 'Quilombo', 'Praia do Félix', 'Saíra', 'Ilha Anchieta', 'Caiçara'];
    res.innerHTML = (rec.length ? '<b class="mut">Buscas recentes</b><div class="sug">' + rec.map(function (r) { return '<button class="chip" data-q="' + esc(r) + '">' + ic('repetir') + esc(r) + '</button>'; }).join('') + '</div>' : '') +
      '<b class="mut">Sugestões</b><div class="sug">' + sug.map(function (r) { return '<button class="chip" data-q="' + esc(r) + '">' + esc(r) + '</button>'; }).join('') + '</div>';
    $$('[data-q]', res).forEach(function (b) { b.onclick = function () { inp.value = b.getAttribute('data-q'); inp.oninput(); }; });
  }
  function guardar(q) { rec = [q].concat(rec.filter(function (x) { return x !== q; })).slice(0, 6); lsSet('buscasRec', rec); }
  var tm = null;
  inp.oninput = function () {
    var bruto = inp.value.trim(), q = norm(bruto); if (q.length < 2) { inicio(); return; }
    clearTimeout(tm); tm = setTimeout(function () { guardar(bruto); }, 1500);
    var r = [];
    function add(peso, html) { r.push([peso, html]); }
    ORDEM.forEach(function (id) {
      var D = CONTEUDOS[id], t = norm(D.texto), i = t.indexOf(q); if (i < 0) return;
      add(norm(D.tit).indexOf(q) >= 0 ? 0 : 3, '<button class="item" data-go="' + id + '" data-push="1">' + arte(D.arte) + '<div class="item-t"><b>' + esc(D.tit) + '</b><span>…' + esc(D.texto.substr(Math.max(0, i - 40), 120)) + '…</span></div></button>');
      (D.blocos || []).forEach(function (b) {
        if (b[0] !== 'cards') return;
        b[1].forEach(function (cd) {
          if (norm(cd.t).indexOf(q) < 0 && norm(cd.sci || '').indexOf(q) < 0) return;
          var tipo = D.cat === 'natureza' ? 'Bicho ou planta' : id === 'h_personagens' ? 'Pessoa' : 'Destaque';
          var fk = window.fotoDoCard ? fotoDoCard(cd) : null;
          add(1, '<button class="item" data-go="' + id + '" data-push="1">' + (fk ? '<img class="arte foto-arte" src="' + fk + '_m.jpg" alt="" style="background:' + (FOTOS[fk].c || '') + '">' : arte(cd.arte || D.arte)) + '<div class="item-t"><b>' + esc(cd.t) + '</b><span>' + tipo + (cd.sci ? ' · ' + esc(cd.sci) : '') + ' · ' + esc(D.tit) + '</span></div></button>');
        });
      });
    });
    PRAIAS_TODAS.forEach(function (p, i) { if (norm(p.n).indexOf(q) >= 0) add(1, '<button class="item" data-go="mapareal:praia' + i + '" data-push="1"><span class="pr-dot" style="background:' + PR_COR[p.m] + ';margin:0 8px"></span><div class="item-t"><b>' + esc(p.n) + '</b><span>Praia · ' + esc(p.r) + ' · ' + esc(PR_MAR[p.m]) + '</span></div></button>'); });
    PINS.forEach(function (P) { if (norm(P.n).indexOf(q) >= 0) add(1, '<button class="item" data-go="mapareal:' + P.id + '" data-push="1"><span class="chip">' + ic('alvo') + '</span><div class="item-t"><b>' + esc(P.n) + '</b><span>No mapa real · ' + esc(P.k) + '</span></div></button>'); });
    GLOSSARIO.forEach(function (g) { if (norm(g.t).indexOf(q) >= 0) add(0, '<button class="item" data-go="' + g.pg + '" data-push="1"><span class="chip ouro">termo</span><div class="item-t"><b>' + esc(g.t) + '</b><span>' + esc(g.d) + '</span></div></button>'); });
    r.sort(function (a, b) { return a[0] - b[0]; });
    var vis = {}; r = r.filter(function (x) { if (vis[x[1]]) return false; vis[x[1]] = 1; return true; });
    res.innerHTML = r.length ? '<div class="mut" style="margin-bottom:6px">' + r.length + ' resultado(s)</div><div class="lst">' + r.slice(0, 30).map(function (x) { return x[1]; }).join('') + '</div>' : vazioGuia('busca', 'Nada encontrado para "' + bruto + '"', 'Tente outra palavra, sem acento ou só o começo do nome.');
  };
  inicio();
};
$('#bBusca').onclick = abrirBusca;
$('#bBusca').setAttribute('aria-label', 'Buscar');
$('#bVoltar').setAttribute('aria-label', 'Voltar');

/* ---------- foto em tela cheia: deslizar entre fotos e zoom com pinça ---------- */
abrirFoto = function (k, lista) {
  if (!FOTOS[k]) return;
  lista = lista || $$('figure.foto[data-foto]', $('#pg')).map(function (f) { return f.getAttribute('data-foto'); }).filter(function (x, i, a) { return a.indexOf(x) === i; });
  if (lista.indexOf(k) < 0) lista = [k];
  var i = lista.indexOf(k), d = document.createElement('div'); d.className = 'lbox'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Foto em tela cheia');
  d.innerHTML = '<div class="lbox-img"><img alt=""></div><div class="lbox-c"></div>' +
    (lista.length > 1 ? '<button class="lbox-n ant" aria-label="Foto anterior">‹</button><button class="lbox-n prox2" aria-label="Próxima foto">›</button>' : '') +
    '<button class="lbox-x" aria-label="Fechar">✕</button>';
  var im = $('img', d), cap = $('.lbox-c', d), z = { s: 1, x: 0, y: 0 };
  function aplicar() { im.style.transform = 'translate(' + z.x + 'px,' + z.y + 'px) scale(' + z.s + ')'; }
  function mostrar(j) {
    i = (j + lista.length) % lista.length; var F = FOTOS[lista[i]];
    im.src = lista[i] + '.jpg'; im.alt = F.t; im.parentNode.style.background = F.c || '#000'; z = { s: 1, x: 0, y: 0 }; aplicar();
    var origem = /inaturalist/.test(F.u || '') ? 'iNaturalist' : 'Wikimedia Commons';
    cap.innerHTML = '<b>' + esc(F.t) + '</b><span>' + esc(F.a) + ' · ' + esc(F.l) + '</span><span class="mut">' + origem + (lista.length > 1 ? ' · ' + (i + 1) + ' de ' + lista.length : '') + '</span>';
  }
  function fechar() { d.classList.remove('on'); setTimeout(function () { d.remove(); }, 220); FECHAR_FOTO = null; }
  $('.lbox-x', d).onclick = fechar;
  if (lista.length > 1) { $('.ant', d).onclick = function (e) { e.stopPropagation(); mostrar(i - 1); }; $('.prox2', d).onclick = function (e) { e.stopPropagation(); mostrar(i + 1); }; }
  /* gestos: 1 dedo desliza (troca de foto ou move a foto ampliada); 2 dedos = pinça; toque duplo = zoom */
  var t0 = null, pin = null, ultimoToque = 0;
  d.addEventListener('touchstart', function (e) {
    if (e.touches.length === 2) { var a = e.touches[0], b = e.touches[1]; pin = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), s: z.s }; t0 = null; }
    else { t0 = { x: e.touches[0].clientX, y: e.touches[0].clientY, zx: z.x, zy: z.y }; }
  }, { passive: true });
  d.addEventListener('touchmove', function (e) {
    if (pin && e.touches.length === 2) { var a = e.touches[0], b = e.touches[1]; z.s = Math.max(1, Math.min(5, pin.s * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / pin.d)); aplicar(); }
    else if (t0 && z.s > 1) { z.x = t0.zx + e.touches[0].clientX - t0.x; z.y = t0.zy + e.touches[0].clientY - t0.y; aplicar(); }
  }, { passive: true });
  d.addEventListener('touchend', function (e) {
    if (pin) { if (e.touches.length < 2) pin = null; if (z.s <= 1.02) { z = { s: 1, x: 0, y: 0 }; aplicar(); } return; }
    if (!t0) return;
    var dx = e.changedTouches[0].clientX - t0.x, dy = e.changedTouches[0].clientY - t0.y;
    if (z.s === 1 && Math.abs(dx) > 60 && Math.abs(dy) < 60 && lista.length > 1) mostrar(i + (dx < 0 ? 1 : -1));
    else if (z.s === 1 && dy > 110 && Math.abs(dx) < 60) fechar();
    else if (Math.abs(dx) + Math.abs(dy) < 10) {
      if (Date.now() - ultimoToque < 300) { z = z.s > 1 ? { s: 1, x: 0, y: 0 } : { s: 2.5, x: 0, y: 0 }; aplicar(); ultimoToque = 0; }
      else ultimoToque = Date.now();
    }
    t0 = null;
  }, { passive: true });
  d.addEventListener('dblclick', function () { z = z.s > 1 ? { s: 1, x: 0, y: 0 } : { s: 2.5, x: 0, y: 0 }; aplicar(); });
  document.body.appendChild(d); mostrar(i);
  requestAnimationFrame(function () { d.classList.add('on'); });
  FECHAR_FOTO = fechar;
};

/* ---------- galeria com filtros ---------- */
var _galBase = PAGINAS.galeria.html;
PAGINAS.galeria.html = function () {
  var f = [['tudo', 'Todas']].concat(GALERIA_GRUPOS.map(function (g, i) { return ['g' + i, g[0]]; }));
  return '<div class="pr-filtros gal-f">' + f.map(function (x, i) { return '<button class="chip pr-f' + (i ? '' : ' on') + '" data-gf="' + x[0] + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>' + _galBase();
};
PAGINAS.galeria.init = function (pg) {
  var hs = $$('.gal-h', pg), gs = $$('.gal', pg);
  $$('[data-gf]', pg).forEach(function (b) {
    b.onclick = function () {
      var v = b.getAttribute('data-gf');
      $$('[data-gf]', pg).forEach(function (x) { x.classList.toggle('on', x === b); });
      hs.forEach(function (h, i) { var nome = h.textContent, gi = GALERIA_GRUPOS.map(function (g) { return g[0]; }).indexOf(nome), on = v === 'tudo' || v === 'g' + gi; h.style.display = on ? '' : 'none'; if (gs[i]) gs[i].style.display = on ? '' : 'none'; });
    };
  });
};

/* ---------- configurações: tamanho da letra, contraste, movimento ---------- */
var _cfgHtml = PAGINAS.config.html;
PAGINAS.config.html = function () {
  var c = ST.cfg, h = _cfgHtml();
  function seg(k, ops) { return '<div class="seg" data-k="' + k + '">' + ops.map(function (o) { return '<button data-v="' + o[0] + '" class="' + (String(c[k] == null ? o[2] : c[k]) === String(o[0]) ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  h = h.replace(/<div class="cfg-l" style="border:0"><b>Tamanho da letra<\/b>[\s\S]*?<\/div><\/div><\/div>/, '<div class="cfg-l"><b>Tamanho da letra</b>' + seg('fonte', [[0.9, 'P'], [1, 'M', 1], [1.15, 'G'], [1.3, 'GG'], [1.45, 'GGG']]) + '</div>' +
    '<div class="cfg-l"><b>Alto contraste</b>' + seg('contraste', [[0, 'Não', 0], [1, 'Sim']]) + '</div>' +
    '<div class="cfg-l" style="border:0"><b>Animações</b>' + seg('movimento', [[0, 'Normais', 0], [1, 'Reduzidas']]) + '</div></div>');
  return h;
};
var _cfgInit = PAGINAS.config.init;
PAGINAS.config.init = function (pg) { _cfgInit(pg); $$('.seg button', pg).forEach(function (b) { var o = b.onclick; b.onclick = function () { o.call(b); aplicarAcessibilidade(); }; }); };
function movimentoReduzido() { return ST.cfg.movimento === 1 || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
function aplicarAcessibilidade() {
  var r = document.documentElement;
  r.classList.toggle('contraste', ST.cfg.contraste === 1);
  r.classList.toggle('reduz', movimentoReduzido());
}
aplicarAcessibilidade();
var _toast = $('#toast'); if (_toast) { _toast.setAttribute('role', 'status'); _toast.setAttribute('aria-live', 'polite'); }

/* ---------- retorno ao usuário: vibração nos sons de acerto, erro e moeda ---------- */
['acerto', 'erro', 'moeda'].forEach(function (k) { var f = SOM[k]; SOM[k] = function () { vibrar(k === 'erro' ? 45 : k === 'moeda' ? 15 : 12); return f.apply(SOM, arguments); }; });

/* ---------- aviso de sem internet ---------- */
function avisoRede() {
  var b = $('#offBar'); if (!b) { b = document.createElement('div'); b.id = 'offBar'; b.setAttribute('role', 'status'); document.body.appendChild(b); }
  var off = navigator.onLine === false;
  b.textContent = 'Sem internet: tudo funciona, menos o fundo do mapa real.';
  b.classList.toggle('on', off);
  b.onclick = function () { b.classList.remove('on'); };
  if (off) setTimeout(function () { b.classList.remove('on'); }, 6000);
}
window.addEventListener('online', avisoRede); window.addEventListener('offline', avisoRede); avisoRede();

/* ---------- mapa-jogo: tutorial no primeiro uso e brilho no toque ---------- */
var _mapaInit = PAGINAS.mapa.init;
PAGINAS.mapa.init = function (pg) {
  _mapaInit(pg);
  var vp = $('#arqVp', pg);
  vp.addEventListener('pointerdown', function (e) {
    if (e.target.closest('.arq-b, .arq-mini')) return;
    var r = vp.getBoundingClientRect(), o = document.createElement('i'); o.className = 'toque-brilho';
    o.style.left = (e.clientX - r.left) + 'px'; o.style.top = (e.clientY - r.top) + 'px'; vp.appendChild(o);
    setTimeout(function () { o.remove(); }, 600);
  });
  if (!lsGet('tutMapa', 0)) tutorialMapa(pg);
};
function tutorialMapa(pg) {
  var passos = [['Arraste com um dedo', 'para passear pelo mapa. Use dois dedos ou os botões + e − para aproximar.'], ['Toque numa ilha', 'para ver os prédios e o que estudar nela.'], ['Toque em "Navegar"', 'e o seu barco viaja até a ilha. No caminho, uma pergunta de bordo vale moedas!']], n = 0;
  var d = document.createElement('div'); d.className = 'tut'; $('#arqVp', pg).appendChild(d);
  function mostra() {
    d.innerHTML = '<div class="tut-b"><span class="chip ouro">' + (n + 1) + ' de 3</span><b>' + passos[n][0] + '</b><p>' + passos[n][1] + '</p><div class="sh-bts"><button class="btn sec2" id="tutPula">Pular</button><button class="btn" id="tutOk">' + (n < 2 ? 'Próximo' : 'Começar') + '</button></div></div>';
    $('#tutOk', d).onclick = function () { n++; if (n > 2) fim(); else mostra(); };
    $('#tutPula', d).onclick = fim;
  }
  function fim() { lsSet('tutMapa', 1); d.remove(); }
  d.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
  mostra();
}

/* ---------- mapa real: agrupar pins próximos e "perto de mim" ---------- */
var _mrInit = PAGINAS.mapareal.init;
PAGINAS.mapareal.init = function (pg, foco) {
  _mrInit(pg, foco);
  if (!MR || !window.L) return;
  var mapa = MR.mapa, grupo = L.layerGroup().addTo(mapa), escondidos = [];
  /* em zoom afastado, pins a menos de 34 px viram um círculo com o número; tocar aproxima */
  function agrupar() {
    grupo.clearLayers(); escondidos.forEach(function (m) { m.setOpacity(1); m.options.interactive = true; }); escondidos = [];
    if (mapa.getZoom() >= 13) return;
    var ms = []; mapa.eachLayer(function (l) { if (l instanceof L.Marker && l.options.title && l.options.icon && /mr-pin/.test(l.options.icon.options.className || '')) ms.push(l); });
    var usados = {};
    ms.forEach(function (m, i) {
      if (usados[i]) return;
      var p = mapa.latLngToContainerPoint(m.getLatLng()), junto = [m];
      ms.forEach(function (n, j) { if (j <= i || usados[j]) return; if (p.distanceTo(mapa.latLngToContainerPoint(n.getLatLng())) < 34) { junto.push(n); usados[j] = 1; } });
      if (junto.length < 2) return;
      usados[i] = 1;
      junto.forEach(function (x) { x.setOpacity(0); escondidos.push(x); });
      var b = L.latLngBounds(junto.map(function (x) { return x.getLatLng(); }));
      /* cor do assunto que predomina no grupo; tamanho cresce com a quantidade */
      var cont = {}; junto.forEach(function (x) { var P = PINS.filter(function (pp) { return pp.n === x.options.title; })[0]; if (P) cont[P.c] = (cont[P.c] || 0) + 1; });
      var cat = Object.keys(cont).sort(function (a2, b2) { return cont[b2] - cont[a2]; })[0], cor = cat && CATS[cat] ? CATS[cat].cor : '#0f4c5c', tam = Math.min(58, 34 + junto.length * 4);
      L.marker(b.getCenter(), { icon: L.divIcon({ className: 'mr-grupo-w', html: '<div class="mr-grupo" style="--c:' + cor + ';width:' + tam + 'px;height:' + tam + 'px">' + junto.length + '</div>', iconSize: [tam, tam], iconAnchor: [tam / 2, tam / 2] }), keyboard: false, title: junto.length + ' lugares: toque para aproximar' })
        .on('click', function () { mapa.fitBounds(b.pad(.6), { maxZoom: 14 }); }).addTo(grupo);
    });
  }
  mapa.on('zoomend', agrupar); setTimeout(agrupar, 120);
  /* perto de mim */
  var bt = document.createElement('button'); bt.className = 'mr-perto btn'; bt.innerHTML = ic('bussola') + 'Perto de mim';
  $('.mr-vp', pg).appendChild(bt);
  bt.onclick = function () {
    function listar(ll) {
      var todos = PINS.map(function (P) { return { n: P.n, ll: P.ll, go: 'mapareal:' + P.id, s: P.k }; }).concat(PRAIAS_TODAS.filter(function (p) { return p.ll; }).map(function (p) { return { n: p.n, ll: p.ll, go: 'mapareal:praia' + PRAIAS_TODAS.indexOf(p), s: 'Praia · ' + PR_MAR[p.m] }; }));
      todos.forEach(function (x) { x.km = distKm(ll, x.ll); });
      todos.sort(function (a, b) { return a.km - b.km; });
      L.circleMarker(ll, { radius: 9, color: '#fff', weight: 3, fillColor: '#2a7ac0', fillOpacity: 1 }).addTo(grupo).bindTooltip('Você está aqui');
      abrirSheet('<h2>' + ic('bussola') + ' Perto de você</h2><div class="lst">' + todos.slice(0, 8).map(function (x) { return '<button class="item" data-perto="' + x.go + '"><div class="item-t"><b>' + esc(x.n) + '</b><span>' + esc(x.s) + '</span></div><span class="chip">' + (x.km < 1 ? Math.round(x.km * 1000) + ' m' : x.km.toFixed(1).replace('.', ',') + ' km') + '</span></button>'; }).join('') + '</div><p class="mut" style="font-size:13px">Distância em linha reta.</p>');
      $$('[data-perto]').forEach(function (b) { b.onclick = function () { fecharSheet(); var id = b.getAttribute('data-perto').split(':')[1]; MR.focar(id); }; });
    }
    function manual() {
      toast('Toque no mapa no lugar onde você está');
      mapa.once('click', function (e) { listar([e.latlng.lat, e.latlng.lng]); });
    }
    if (!navigator.geolocation) return manual();
    var feito = false, tm = setTimeout(function () { if (!feito) { feito = true; manual(); } }, 7000);
    navigator.geolocation.getCurrentPosition(function (p) {
      if (feito) return; feito = true; clearTimeout(tm);
      var ll = [p.coords.latitude, p.coords.longitude];
      if (!MR_LIMITES || !L.latLngBounds(MR_LIMITES).pad(.2).contains(ll)) { toast('Você parece estar fora de Ubatuba: toque no mapa num ponto de referência'); return manual(); }
      mapa.setView(ll, 13); listar(ll);
    }, function () { if (!feito) { feito = true; clearTimeout(tm); manual(); } }, { timeout: 6500, maximumAge: 60000 });
  };
};
function distKm(a, b) { var R = 6371, r = Math.PI / 180, dl = (b[0] - a[0]) * r, dn = (b[1] - a[1]) * r, x = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dn / 2) * Math.sin(dn / 2); return 2 * R * Math.asin(Math.sqrt(x)); }

/* ---------- atalhos nas páginas Estudar e Progresso ---------- */
var _estHtml = PAGINAS.estudar.html;
PAGINAS.estudar.html = function () {
  var h = _estHtml(), add = '<button class="card" style="text-align:left;margin:0" data-go="favoritos" data-push="1">' + ic('estrela') + '<h3 style="margin-top:6px">Favoritos</h3><div class="mut">' + Object.keys(FAVS).length + ' páginas · ' + Object.keys(DESTAQUES).length + ' com destaques</div></button>' +
    '<button class="card" style="text-align:left;margin:0" data-go="compartilhar" data-push="1">' + ic('partilha') + '<h3 style="margin-top:6px">Compartilhar</h3><div class="mut">Animações curtas</div></button>';
  return h.replace('<button class="card" style="text-align:left;margin:0" data-go="roteiro"', add + '<button class="card" style="text-align:left;margin:0" data-go="roteiro"');
};
['favoritos', 'compartilhar', 'metas'].forEach(function (k) { ABA_DE[k] = k === 'metas' ? 'progresso' : 'estudar'; });

/* redesenha a página atual com as versões novas */
ir(PAG_ATUAL[0], PAG_ATUAL[1], false, true);
