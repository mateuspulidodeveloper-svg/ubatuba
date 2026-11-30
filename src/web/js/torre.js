'use strict';
/* ===== Torre da Memória: cada item certo vira um bloco da torre ===== */
var CORES_BLOCO = ['#b5532f', '#d39b1f', '#2f7d4f', '#0b5f7a', '#7b3fa0', '#c2577a', '#3b6fa8', '#8a6440'];
function cenaTorre(T, n) {
  /* o cenário muda com a época (torre da linha do tempo) ou com a altura */
  var it = T.itens[Math.max(0, n - 1)], ano = anoNum(it ? it.k : 0), f = n / T.itens.length;
  if (T.id === 'linha') {
    if (n === 0 || ano < 1600) return ['#9fd8b4', '#e8f5e0', 'Tempo dos Tupinambá'];
    if (ano < 1800) return ['#f1d9a6', '#fbf3e1', 'Vila colonial'];
    if (ano < 1900) return ['#e7c27a', '#f6ead0', 'Ciclo do café'];
    if (ano < 1970) return ['#9fb3c2', '#e3ebf0', 'Isolamento e presídio'];
    return ['#7cc6e4', '#e6f6fb', 'Ubatuba de hoje'];
  }
  return f < .5 ? ['#8fd0ea', '#eaf7fb', 'Manhã na costa'] : f < .9 ? ['#f2b880', '#fde9d2', 'Fim de tarde'] : ['#33406e', '#7d6ea6', 'Noite estrelada'];
}
PAGINAS.torre = {
  tit: function (id) { var T = TORRES.filter(function (t) { return t.id === id; })[0]; return T ? 'Torre: ' + T.tit : 'Torre da Memória'; },
  sub: function (id) { var T = TORRES.filter(function (t) { return t.id === id; })[0]; return T ? T.d : 'Escolha uma torre'; },
  html: function (id) {
    var T = TORRES.filter(function (t) { return t.id === id; })[0];
    if (!T) return '<div class="lst">' + TORRES.map(function (t) { return '<button class="item" data-go="torre:' + t.id + '" data-push="1">' + arte(t.arte) + '<div class="item-t"><b>' + esc(t.tit) + '</b><span>' + esc(t.d) + '</span></div>' + ic('seta') + '</button>'; }).join('') + '</div>';
    var r = ST.torres[id] || {}, total = T.itens.length;
    return '<div class="card prog-topo">' + anel(100 * (r.rec || 0) / total, 'var(--ouro)') + '<div><b>Recorde: ' + (r.rec || 0) + ' de ' + total + ' blocos</b><div class="mut">Patente: ' + patente(r.rec || 0) + (r.des ? ' · ★ desafio vencido' : '') + '</div><div class="mut">Níveis de 5 blocos com checkpoint. 3 vidas por nível.</div></div></div>' +
      '<div class="lst"><button class="btn bloco ouro" id="trJogar">' + ic('play') + 'Construir a torre</button>' +
      '<button class="btn bloco sec2" id="trCartoes">' + ic('cartas') + 'Modo Cartões (estudar antes)</button>' +
      '<button class="btn bloco sec2" id="trDesafio"' + (r.rec >= total ? '' : ' disabled') + '>' + ic('raio') + 'Fase de desafio ' + (r.rec >= total ? '(8 s por bloco)' : '(complete a torre)') + '</button></div><div id="trArea" style="margin-top:14px"></div>' + (id === 'praias' ? '<div style="margin-top:14px">' + GRAF.praias() + '</div>' : '');
  },
  init: function (pg, id) {
    var T = TORRES.filter(function (t) { return t.id === id; })[0]; if (!T) return;
    $('#trJogar', pg).onclick = function () { jogarTorre(pg, T, false); };
    $('#trDesafio', pg).onclick = function () { jogarTorre(pg, T, true); };
    $('#trCartoes', pg).onclick = function () { cartoesTorre(pg, T); };
  }
};

function blocoHTML(it, i, novo) {
  return '<div class="tr-b' + (novo ? ' novo' : '') + '" style="background:' + CORES_BLOCO[i % CORES_BLOCO.length] + ';margin-left:' + ((i * 37) % 5 - 2) * 4 + 'px">' +
    '<div class="tr-arte">' + arte(it.a) + '</div><div class="tr-placa"><b>' + esc(it.n) + '</b><span>' + esc(it.k) + '</span></div></div>';
}
function cartoesTorre(pg, T) {
  var i = 0, a = $('#trArea', pg);
  function mostra() {
    var it = T.itens[i];
    a.innerHTML = '<div class="ccard">' + arte(it.a) + '<div class="ccard-c"><span class="chip ouro">' + (i + 1) + ' de ' + T.itens.length + ' · ' + esc(it.k) + '</span><h3 style="margin-top:6px">' + esc(it.n) + '</h3><p>' + esc(it.d) + '</p>' +
      '<div class="linha-btns" style="margin-top:12px"><button class="btn sec2" id="cA"' + (i ? '' : ' disabled') + '>' + ic('voltar') + 'Anterior</button><button class="btn" id="cP">' + (i < T.itens.length - 1 ? 'Próximo' : 'Jogar') + ' ' + ic('seta') + '</button></div></div></div>';
    $('#cA', a).onclick = function () { if (i) { i--; mostra(); } };
    $('#cP', a).onclick = function () { if (i < T.itens.length - 1) { i++; mostra(); } else jogarTorre(pg, T, false); };
  }
  mostra(); a.scrollIntoView({ behavior: 'smooth' });
}

function jogarTorre(pg, T, desafio) {
  var a = $('#trArea', pg), n = 0, vidas = 3, coringas = desafio ? 0 : 2, espiar = desafio ? 0 : 1, tim = null, fim = false, total = T.itens.length;
  aoSair(function () { clearInterval(tim); fim = true; });
  function nivel() { return Math.floor(n / 5) + 1; }
  function opcoes() {
    var certo = T.itens[n], resto = T.itens.filter(function (x, j) { return j !== n && x.n !== certo.n; });
    var depois = resto.filter(function (x) { return T.itens.indexOf(x) > n; });
    var errados = embaralhar(depois).slice(0, 3);
    embaralhar(resto).forEach(function (x) { if (errados.length < 3 && errados.indexOf(x) < 0) errados.push(x); });
    return embaralhar([certo].concat(errados));
  }
  function desenha() {
    if (fim) return;
    var cena = cenaTorre(T, n);
    var blocos = T.itens.slice(0, n).map(function (it, i) { return blocoHTML(it, i, i === n - 1); }).join('');
    a.innerHTML = '<div class="tr-hud"><span class="chip">Nível ' + nivel() + ' · ' + n + '/' + total + '</span><span class="chip" style="background:var(--erro-c);color:var(--erro)">' + '❤'.repeat(vidas) + '</span>' +
      (desafio ? '<span class="chip ouro">' + ic('relogio') + '<b id="trT">8</b>s</span>' : '<button class="chip ouro" id="tr50" ' + (coringas ? '' : 'disabled') + '>50/50 ×' + coringas + '</button><button class="chip verde" id="trEsp" ' + (espiar ? '' : 'disabled') + '>Espiar ×' + espiar + '</button>') + '</div>' +
      '<div class="tr-cena" style="background:linear-gradient(180deg,' + cena[1] + ',' + cena[0] + ')"><div class="tr-epoca">' + esc(cena[2]) + '</div><div class="tr-pilha">' + blocos + '</div><div class="tr-chao"></div></div>' +
      '<div class="card" id="trQ"></div>';
    if (n >= total) return vitoria();
    var ops = opcoes(), q = $('#trQ', a);
    q.innerHTML = '<div class="tq-f"><b>' + esc(T.perg) + '</b>' + (n ? '<div class="mut">Último bloco: ' + esc(T.itens[n - 1].n) + '</div>' : '<div class="mut">Comece pela base: qual é o primeiro?</div>') + '</div><div class="ops">' +
      ops.map(function (o) { return '<button class="op" data-n="' + esc(o.n) + '">' + esc(o.n) + '<span class="op-k"></span></button>'; }).join('') + '</div>';
    var pilha = $('.tr-cena', a); pilha.scrollTop = 0;
    var b50 = $('#tr50', a), besp = $('#trEsp', a);
    if (b50) b50.onclick = function () { if (!coringas) return; coringas--; var tir = 0; $$('.op', q).forEach(function (o) { if (tir < 2 && o.getAttribute('data-n') !== T.itens[n].n) { o.style.visibility = 'hidden'; tir++; } }); b50.disabled = true; b50.textContent = '50/50 ×' + coringas; };
    if (besp) besp.onclick = function () { if (!espiar) return; espiar--; $$('.op', q).forEach(function (o) { var it = T.itens.filter(function (x) { return x.n === o.getAttribute('data-n'); })[0]; $('.op-k', o).textContent = ' · ' + it.k; }); besp.disabled = true; };
    var feito = false;
    $$('.op', q).forEach(function (o) {
      o.onclick = function () {
        if (feito) return; feito = true; clearInterval(tim);
        var ok = o.getAttribute('data-n') === T.itens[n].n;
        if (ok) { o.classList.add('certo'); n++; SOM.acerto(); vibrar(12); ganharXp(4); setTimeout(desenha, 380); }
        else { o.classList.add('errado'); erro(); }
      };
    });
    if (desafio) {
      var t = 8; tim = setInterval(function () { t--; var e = $('#trT', a); if (e) e.textContent = t; if (t <= 0) { clearInterval(tim); if (!feito) { feito = true; erro(); } } }, 1000);
    }
  }
  function erro() {
    vidas--; SOM.erro(); vibrar(80);
    leitnerAdd({ p: T.perg + (n ? ' (depois de: ' + T.itens[n - 1].n + ')' : ' (o primeiro da torre "' + T.tit + '")'), r: T.itens[n].n, e: embaralhar(T.itens.filter(function (x, j) { return j !== n; })).slice(0, 3).map(function (x) { return x.n; }) });
    if (vidas <= 0) {
      var cp = (nivel() - 1) * 5;
      salvarRec();
      a.querySelector('#trQ').innerHTML = '<div class="destaque" style="background:var(--erro-c);border-color:var(--erro)">A torre balançou! O certo era <b>' + esc(T.itens[n].n) + '</b> (' + esc(T.itens[n].k) + '). Voltando ao checkpoint do nível ' + nivel() + '.</div><button class="btn bloco" id="trCp">' + ic('repetir') + 'Recomeçar do bloco ' + (cp + 1) + '</button>';
      $('#trCp', a).onclick = function () { n = cp; vidas = 3; desenha(); };
    } else {
      setTimeout(function () {
        var q = $('#trQ', a); if (!q) return;
        q.insertAdjacentHTML('beforeend', '<div class="destaque" style="margin-top:10px">Não é esse. Restam ' + vidas + ' vida(s).</div><button class="btn bloco" id="trSeg">Tentar de novo</button>');
        $('#trSeg', a).onclick = desenha;
      }, 300);
    }
  }
  function salvarRec() {
    var r = ST.torres[T.id] || { rec: 0 };
    if (n > (r.rec || 0)) r.rec = n;
    if (desafio && n >= total) r.des = 1;
    ST.torres[T.id] = r; salvar('torres');
  }
  function vitoria() {
    fim = true; salvarRec(); ganharMoedas(desafio ? 40 : 25); ganharXp(50); SOM.moeda(); checarConq();
    $('#trQ', a).innerHTML = '<div style="text-align:center"><div style="font-size:48px">🏆</div><h2>Torre completa!</h2><p class="mut">' + total + ' blocos · patente ' + patente(total) + (desafio ? ' · desafio vencido!' : '') + '<br>+' + (desafio ? 40 : 25) + ' moedas</p><button class="btn bloco" data-go="jogos">Voltar aos jogos</button></div>';
    ligarEventos(a);
  }
  desenha(); a.scrollIntoView({ behavior: 'smooth' });
}
