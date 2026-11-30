'use strict';
/* ===== Jogos: hub e minijogos ===== */
var JOGOS = {
  pares: { n: 'Pares', d: 'Memória: desenho e nome', a: 'saira' },
  quem: { n: 'Quem sou eu?', d: 'Descubra com o menor número de pistas', a: 'anchieta' },
  antes: { n: 'Antes ou depois?', d: 'Qual aconteceu primeiro?', a: 'livro' },
  vf: { n: 'Verdadeiro ou falso', d: '10 afirmações sobre Ubatuba', a: 'balanca' },
  ordem: { n: 'Ordem cronológica', d: 'Toque do mais antigo ao mais novo', a: 'torre' },
  escreva: { n: 'Escreva a resposta', d: 'Digite (ou fale) a resposta', a: 'quiz' }
};
function anoNum(k) { var m = String(k).match(/\d{4}/); return m ? +m[0] : 0; }

PAGINAS.jogos = {
  tit: 'Jogos', sub: 'Aprenda brincando',
  html: function () {
    var h = '<button class="hero" data-go="mapa" style="display:block;width:100%;text-align:left;min-height:150px">' + arte('mapa', 'hero-img') + '<div class="hero-sombra"></div><div class="hero-c" style="padding-top:70px"><h1>Mapa-jogo</h1><p>Navegue entre as ilhas da história de Ubatuba</p></div></button>';
    h += sec('Torre da Memória') + '<div class="lst">' + TORRES.map(function (t) {
      var r = ST.torres[t.id] || {};
      return '<button class="item" data-go="torre:' + t.id + '" data-push="1">' + arte(t.arte) + '<div class="item-t"><b>' + esc(t.tit) + '</b><span>' + (r.rec ? 'Recorde ' + r.rec + '/' + t.itens.length + ' · ' + patente(r.rec) : t.itens.length + ' blocos') + '</span></div>' + ic('seta') + '</button>';
    }).join('') + '</div>';
    h += sec('Quiz', ['quiz', 'Modos']) + '<div class="grade2">' + Object.keys(MODOS).map(function (k) {
      return '<button class="card" style="margin:0;text-align:left" data-go="quiz:' + k + '" data-push="1">' + ic(MODOS[k].i) + '<h3 style="margin-top:6px">' + MODOS[k].n + '</h3><div class="mut">' + MODOS[k].d + '</div></button>';
    }).join('') + '<button class="card" style="margin:0;text-align:left" data-go="desafio" data-push="1">' + ic('fogo') + '<h3 style="margin-top:6px">Desafio do dia</h3><div class="mut">' + ST.desafio.seq + ' dia(s)</div></button></div>';
    h += sec('Minijogos') + '<div class="grade2">' + Object.keys(JOGOS).map(function (k) {
      var J = JOGOS[k], rec = ST.jogos[k];
      return '<button class="ccard" data-go="jogo:' + k + '" data-push="1">' + arte(J.a) + '<div class="ccard-c"><h3 style="font-size:16px">' + J.n + '</h3><p>' + J.d + (rec ? ' · ★ ' + rec : '') + '</p></div></button>';
    }).join('') + '</div>';
    return h;
  }
};

PAGINAS.jogo = {
  tit: function (j) { return JOGOS[j] ? JOGOS[j].n : 'Jogo'; }, sub: function (j) { return JOGOS[j] ? JOGOS[j].d : ''; },
  html: function () { return '<div id="jg"></div>'; },
  init: function (pg, j) { var f = window['jogo_' + j]; if (f) f($('#jg', pg)); }
};
function fimJogo(el, id, pts, max, msg) {
  var rec = ST.jogos[id] || 0, novo = pts > rec;
  if (novo) { ST.jogos[id] = pts; salvar('jogos'); }
  ganharMoedas(Math.max(1, Math.round(pts / 2))); ganharXp(pts);
  el.innerHTML = '<div class="card" style="text-align:center"><div style="font-size:46px">' + (pts >= max * .7 ? '🏆' : '🌊') + '</div><h2>' + pts + ' de ' + max + ' pontos</h2><p class="mut">' + (novo ? 'Novo recorde! ' : '') + (msg || '') + '</p>' +
    '<div class="linha-btns"><button class="btn sec2" id="jgDeNovo">' + ic('repetir') + 'De novo</button><button class="btn" data-go="jogos">Jogos</button></div></div>';
  ligarEventos(el); $('#jgDeNovo', el).onclick = function () { ir('jogo', id, false); };
  SOM.moeda(); checarConq();
}

/* ---------- Pares (memória) ---------- */
function jogo_pares(el) {
  var vistos = {}, base = embaralhar(PARES).filter(function (p) { if (vistos[p.n] || vistos['a' + p.a]) return false; vistos[p.n] = vistos['a' + p.a] = 1; return true; }).slice(0, 6);
  var cartas = embaralhar(base.map(function (p, i) { return { i: i, t: 'a', p: p }; }).concat(base.map(function (p, i) { return { i: i, t: 'n', p: p }; })));
  var abertas = [], achados = 0, jogadas = 0, trava = false;
  el.innerHTML = '<div class="mut" style="margin-bottom:10px">Encontre o nome de cada desenho.</div><div class="pares">' + cartas.map(function (c, k) {
    return '<button class="par" data-k="' + k + '"><div class="par-v">?</div><div class="par-f">' + (c.t === 'a' ? arte(c.p.a) : '<span>' + esc(c.p.n) + '</span>') + '</div></button>';
  }).join('') + '</div><div class="mut" id="prInfo" style="margin-top:10px">Jogadas: 0</div>';
  $$('.par', el).forEach(function (b) {
    b.onclick = function () {
      var k = +b.getAttribute('data-k'), c = cartas[k];
      if (trava || b.classList.contains('on')) return;
      b.classList.add('on'); abertas.push([b, c]); vibrar(8);
      if (abertas.length === 2) {
        jogadas++; $('#prInfo', el).textContent = 'Jogadas: ' + jogadas;
        var a = abertas[0], d = abertas[1];
        if (a[1].i === d[1].i) { a[0].classList.add('ok'); d[0].classList.add('ok'); abertas = []; achados++; SOM.acerto(); if (achados === base.length) setTimeout(function () { fimJogo(el, 'pares', Math.max(1, 18 - jogadas + 6), 18, 'Você usou ' + jogadas + ' jogadas.'); }, 700); }
        else { trava = true; SOM.erro(); setTimeout(function () { a[0].classList.remove('on'); d[0].classList.remove('on'); abertas = []; trava = false; }, 850); }
      }
    };
  });
}

/* ---------- Quem sou eu? ---------- */
function jogo_quem(el) {
  var rodadas = embaralhar(QUEM).slice(0, 5), r = 0, pts = 0;
  function rodada() {
    if (r >= rodadas.length) return fimJogo(el, 'quem', pts, rodadas.length * 3, 'Quanto menos pistas, mais pontos.');
    var Q = rodadas[r], np = 1, ops = embaralhar([Q.r].concat(embaralhar(QUEM.filter(function (x) { return x.r !== Q.r; })).slice(0, 3).map(function (x) { return x.r; })));
    function desenha() {
      el.innerHTML = '<div class="qz-cab"><span class="chip">' + (r + 1) + ' de ' + rodadas.length + '</span><span class="chip ouro">' + pts + ' pts</span></div><div class="card"><h3>Quem sou eu?</h3>' +
        Q.pistas.slice(0, np).map(function (p, i) { return '<div class="pista"><b>Pista ' + (i + 1) + '</b> ' + esc(p) + '</div>'; }).join('') +
        (np < Q.pistas.length ? '<button class="btn sec2 bloco" id="qmMais" style="margin:8px 0">' + ic('mais') + 'Mais uma pista (−1 ponto)</button>' : '') +
        '<div class="ops" style="margin-top:8px">' + ops.map(function (o) { return '<button class="op" data-op="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div><div id="qmX"></div></div>';
      var m = $('#qmMais', el); if (m) m.onclick = function () { np++; desenha(); };
      ligarPergunta(el, { p: 'Quem sou eu? ' + Q.pistas.join(' '), r: Q.r, e: ops.filter(function (o) { return o !== Q.r; }), pg: Q.pg }, function (ok) {
        if (ok) pts += 4 - np;
        if (m = $('#qmMais', el)) m.remove();
        $('#qmX', el).innerHTML = '<div style="display:flex;gap:12px;align-items:center;margin-top:12px"><div style="width:90px;flex:none">' + arte(Q.arte) + '</div><b>' + esc(Q.r) + '</b></div><button class="btn bloco" id="qmP" style="margin-top:10px">Próxima ' + ic('seta') + '</button>';
        $('#qmP', el).onclick = function () { r++; rodada(); };
      });
    }
    desenha();
  }
  rodada();
}

/* ---------- Antes ou depois? ---------- */
function jogo_antes(el) {
  var ev = TORRES[0].itens, r = 0, pts = 0, N = 8, rnd = Math.random;
  function rodada() {
    if (r >= N) return fimJogo(el, 'antes', pts, N);
    var a, b; do { a = sortear(ev, rnd); b = sortear(ev, rnd); } while (anoNum(a.k) === anoNum(b.k));
    el.innerHTML = '<div class="qz-cab"><span class="chip">' + (r + 1) + ' de ' + N + '</span><span class="chip ouro">' + pts + ' pts</span></div><h3 style="margin:6px 0 12px">O que aconteceu primeiro?</h3>' +
      '<div class="ad">' + [a, b].map(function (e, i) { return '<button class="ccard ad-b" data-i="' + i + '">' + arte(e.a) + '<div class="ccard-c"><h3 style="font-size:16px">' + esc(e.n) + '</h3><p>' + esc(e.d) + '</p><div class="ad-k"></div></div></button>'; }).join('') + '</div><div id="adX"></div>';
    $$('.ad-b', el).forEach(function (btn) {
      btn.onclick = function () {
        if (el._ok) return; el._ok = 1;
        var i = +btn.getAttribute('data-i'), esc1 = i === 0 ? a : b, outro = i === 0 ? b : a, ok = anoNum(esc1.k) < anoNum(outro.k);
        $$('.ad-b', el).forEach(function (x, j) { $('.ad-k', x).textContent = [a, b][j].k; });
        btn.classList.add(ok ? 'certo' : 'errado'); if (ok) { pts++; SOM.acerto(); } else SOM.erro();
        $('#adX', el).innerHTML = '<button class="btn bloco" id="adP" style="margin-top:12px">Próxima ' + ic('seta') + '</button>';
        $('#adP', el).onclick = function () { el._ok = 0; r++; rodada(); };
      };
    });
  }
  rodada();
}

/* ---------- Verdadeiro ou falso ---------- */
function jogo_vf(el) {
  var qs = embaralhar(VF).slice(0, 10), r = 0, pts = 0;
  function rodada() {
    if (r >= qs.length) return fimJogo(el, 'vf', pts, qs.length);
    var q = qs[r];
    el.innerHTML = '<div class="qz-cab"><span class="chip">' + (r + 1) + ' de ' + qs.length + '</span><span class="chip ouro">' + pts + ' pts</span></div><div class="card"><div class="tq-f" style="font-size:18px">' + esc(q.f) + '</div>' +
      '<div class="linha-btns"><button class="btn verde" data-v="1">' + ic('check') + 'Verdadeiro</button><button class="btn" style="background:var(--coral)" data-v="0">' + ic('x') + 'Falso</button></div><div id="vfX"></div></div>';
    $$('[data-v]', el).forEach(function (b) {
      b.onclick = function () {
        if (el._ok) return; el._ok = 1;
        var ok = (b.getAttribute('data-v') === '1') === q.v;
        if (ok) { pts++; SOM.acerto(); ganharXp(3); } else { SOM.erro(); leitnerAdd({ p: q.f + ' (verdadeiro ou falso?)', r: q.v ? 'Verdadeiro' : 'Falso', e: [q.v ? 'Falso' : 'Verdadeiro', 'Depende', 'Não se sabe'], pg: q.pg }); }
        $('#vfX', el).innerHTML = '<div class="destaque" style="margin-top:12px;background:' + (ok ? 'var(--ok-c)' : 'var(--erro-c)') + '">' + (ok ? 'Certo! ' : 'Ops! ') + 'É ' + (q.v ? 'verdadeiro' : 'falso') + '. ' + esc(q.x) + '</div><button class="btn bloco" id="vfP">Próxima ' + ic('seta') + '</button>';
        $('#vfP', el).onclick = function () { el._ok = 0; r++; rodada(); };
      };
    });
  }
  rodada();
}

/* ---------- Ordem cronológica ---------- */
function jogo_ordem(el) {
  var ev = TORRES[0].itens, r = 0, pts = 0, N = 5;
  function rodada() {
    if (r >= N) return fimJogo(el, 'ordem', pts, N * 4);
    var esc4 = [], anos = {};
    embaralhar(ev).forEach(function (e) { if (esc4.length < 4 && !anos[anoNum(e.k)]) { anos[anoNum(e.k)] = 1; esc4.push(e); } });
    var certa = esc4.slice().sort(function (a, b) { return anoNum(a.k) - anoNum(b.k); }), pos = 0, erros = 0;
    el.innerHTML = '<div class="qz-cab"><span class="chip">' + (r + 1) + ' de ' + N + '</span><span class="chip ouro">' + pts + ' pts</span></div><h3 style="margin:6px 0 12px">Toque do mais antigo ao mais recente</h3><div class="lst">' +
      esc4.map(function (e, i) { return '<button class="item od" data-i="' + i + '"><span class="od-n"></span><div class="item-t"><b>' + esc(e.n) + '</b><span>' + esc(e.d) + '</span></div></button>'; }).join('') + '</div><div id="odX"></div>';
    $$('.od', el).forEach(function (b) {
      b.onclick = function () {
        if (b.classList.contains('feito') || pos >= 4) return;
        var e = esc4[+b.getAttribute('data-i')];
        if (e === certa[pos]) { b.classList.add('feito'); $('.od-n', b).textContent = e.k; pos++; SOM.acerto(); vibrar(10); }
        else { erros++; b.classList.add('treme'); SOM.erro(); setTimeout(function () { b.classList.remove('treme'); }, 400); }
        if (pos === 4) {
          var p = Math.max(0, 4 - erros); pts += p;
          $('#odX', el).innerHTML = '<div class="destaque" style="margin-top:12px">' + (erros ? erros + ' erro(s): +' + p + ' pts' : 'Perfeito! +4 pts') + '</div><button class="btn bloco" id="odP">Próxima ' + ic('seta') + '</button>';
          $('#odP', el).onclick = function () { r++; rodada(); };
        }
      };
    });
  }
  rodada();
}

/* ---------- Escreva a resposta ---------- */
function lev(a, b) {
  var m = [], i, j; for (i = 0; i <= b.length; i++) m[i] = [i]; for (j = 0; j <= a.length; j++) m[0][j] = j;
  for (i = 1; i <= b.length; i++) for (j = 1; j <= a.length; j++) m[i][j] = Math.min(m[i - 1][j - 1] + (b[i - 1] === a[j - 1] ? 0 : 1), m[i][j - 1] + 1, m[i - 1][j] + 1);
  return m[b.length][a.length];
}
function respostaOk(dada, certa) {
  var a = norm(dada), b = norm(certa); if (!a) return false;
  if (a === b) return true;
  var bc = b.replace(/\s*\(.*\)\s*/, '').trim(); if (a === bc) return true;
  return lev(a, bc) <= (bc.length > 7 ? 2 : bc.length > 4 ? 1 : 0);
}
function jogo_escreva(el) {
  var qs = embaralhar(banco().filter(function (q) { return q.r.split(' ').length <= 3 && !/^(Os|As|O|A|Um|Uma|Porque|Por) /.test(q.r); })).slice(0, 8), r = 0, pts = 0;
  var p = ponte(), voz = false; try { voz = p && p.vozOk(); } catch (e) { }
  function rodada() {
    if (r >= qs.length) return fimJogo(el, 'escreva', pts, qs.length);
    var q = qs[r];
    el.innerHTML = '<div class="qz-cab"><span class="chip">' + (r + 1) + ' de ' + qs.length + '</span><span class="chip ouro">' + pts + ' pts</span></div><div class="card"><div class="tq-f" style="font-size:17px">' + fmt(q.p) + '</div>' +
      '<div style="display:flex;gap:8px"><input class="busca-in" id="esIn" autocomplete="off" placeholder="Sua resposta">' + (voz ? '<button class="btn sec2" id="esMic" aria-label="Falar">' + ic('mic') + '</button>' : '') + '</div>' +
      '<div class="linha-btns" style="margin-top:10px"><button class="btn" id="esOk">Responder</button><button class="btn sec2" id="esDica">Dica</button></div><div id="esX"></div></div>';
    var inp = $('#esIn', el), feito = false;
    function conferir() {
      if (feito) return; feito = true;
      var ok = respostaOk(inp.value, q.r);
      if (ok) { pts++; SOM.acerto(); ganharXp(6); } else { SOM.erro(); leitnerAdd(q); }
      $('#esX', el).innerHTML = '<div class="destaque" style="margin-top:12px;background:' + (ok ? 'var(--ok-c)' : 'var(--erro-c)') + '">' + (ok ? 'Certo!' : 'Resposta: <b>' + esc(q.r) + '</b>') + '</div><button class="btn bloco" id="esP">Próxima ' + ic('seta') + '</button>';
      $('#esP', el).onclick = function () { r++; rodada(); };
    }
    $('#esOk', el).onclick = conferir;
    inp.onkeydown = function (e) { if (e.key === 'Enter') conferir(); };
    $('#esDica', el).onclick = function () { inp.placeholder = q.r.slice(0, 2) + '… (' + q.r.length + ' letras)'; };
    var mic = $('#esMic', el);
    if (mic) mic.onclick = function () {
      window.vozResultado = function (l) { inp.value = l[0] || ''; var acha = l.filter(function (x) { return respostaOk(x, q.r); })[0]; if (acha) inp.value = acha; };
      window.vozEstado = function (s) { if (s === 'ouvindo') toast('Pode falar…'); else if (s === 'permissao') toast('Permita o microfone e toque de novo'); else if (s === 'erro') toast('Não entendi. Tente de novo.'); };
      try { ponte().ouvir(); } catch (e) { toast('Microfone indisponível'); }
    };
  }
  rodada();
}
