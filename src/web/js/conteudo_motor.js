'use strict';
/* ===== Motor de conteúdo: cada assunto vira página a partir de dados ===== */
var PAGINAS = {};
var CONTEUDOS = {};
var ORDEM = [];      // ordem de estudo (roteiro)
var LINHA = [];      // eventos da linha do tempo {a, t, pg}
var PERGUNTAS = [];  // {p, r, e[], pg, cat}
var VF = [];         // {f, v, pg, x}
var QUEM = [];       // {r, pistas[], arte, pg}
var GLOSSARIO = [];  // {t, d, pg}
var PARES = [];      // {a: arte, n: nome, pg}
var CHAVES = [];     // palavras-chave de todas as páginas (distratores)
var CHT = {};        // palavra-chave normalizada -> tipo (pessoa, lugar, ano...)
var CHP = {};        // tipo -> palavras-chave desse tipo
var SELOS = { trad: ['trad', 'segundo a tradição'], ok: ['ok', 'confirmado'], div: ['div', 'fontes divergem'] };
var CONSULTA = 'novembro de 2026';
var CATS = {
  historia: { n: 'História', d: 'Dos sambaquis à cidade de hoje', cor: '#b5532f', arte: 'vila', ic: 'ampulheta' },
  natureza: { n: 'Natureza', d: 'Bichos, plantas, mata e mar', cor: '#1f7a4d', arte: 'saira', ic: 'folha' },
  cultura: { n: 'Cultura', d: 'Caiçaras, quilombos, guaranis e festas', cor: '#7b3fa0', arte: 'fandango', ic: 'viola' },
  geografia: { n: 'Geografia', d: 'Praias, ilhas, serra e clima', cor: '#0b5f7a', arte: 'praia', ic: 'bussola' },
  politica: { n: 'Cidade e política', d: 'Como o município funciona', cor: '#6b4a2b', arte: 'camara', ic: 'predio' }
};

function fmt(s) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/_(.+?)_/g, '<i>$1</i>')
    .replace(/\[\[(trad|ok|div)\]\]/g, function (m, k) { return '<span class="selo ' + SELOS[k][0] + '">' + SELOS[k][1] + '</span>'; });
}
function limpo(s) { return String(s).replace(/\s*\[\[(trad|ok|div)\]\]/g, '').replace(/\*\*|_/g, ''); }

function paginaConteudo(id, D) {
  D.id = id; CONTEUDOS[id] = D; ORDEM.push(id);
  var txt = [D.tit, D.intro || ''];
  (D.blocos || []).forEach(function (b) {
    var t = b[0], v = b[1];
    if (t === 'p' || t === 'intro' || t === 'destaque' || t === 'sec') txt.push(v);
    else if (t === 'lista') txt.push(v.join('. '));
    else if (t === 'cards') v.forEach(function (c) { txt.push(c.t + '. ' + (c.d || '')); if (c.arte && c.t) PARES.push({ a: c.arte, n: c.t, pg: id }); });
    else if (t === 'linha') v.forEach(function (e) { txt.push(e[0] + ': ' + e[1]); LINHA.push({ a: e[0], t: e[1], pg: id }); });
    else if (t === 'termos') v.forEach(function (e) { txt.push(e[0] + ': ' + e[1]); GLOSSARIO.push({ t: e[0], d: e[1], pg: id }); });
    else if (t === 'dois') { txt.push(v.tema); txt.push((v.fatos || []).join('. ')); txt.push(v.a.t + ': ' + v.a.itens.join('. ')); txt.push(v.b.t + ': ' + v.b.itens.join('. ')); }
    else if (t === 'tabela') v.lin.forEach(function (l) { txt.push(l.join(', ')); });
  });
  D.texto = limpo(txt.join('. ').replace(/\.\.+/g, '.'));
  (D.perguntas || []).forEach(function (q) { PERGUNTAS.push({ p: q[0], r: q[1], e: q[2], pg: id, cat: D.cat }); });
  (D.vf || []).forEach(function (q) { VF.push({ f: q[0], v: q[1], x: q[2] || '', pg: id }); });
  (D.quem || []).forEach(function (q) { QUEM.push({ r: q[0], pistas: q[1], arte: q[2], pg: id }); });
  if (D.chaves && !Array.isArray(D.chaves)) {
    var lst = [];
    Object.keys(D.chaves).forEach(function (t) {
      D.chaves[t].forEach(function (c) { lst.push(c); CHT[norm(c)] = t; CHP[t] = CHP[t] || []; if (CHP[t].indexOf(c) < 0) CHP[t].push(c); });
    });
    D.chaves = lst;
  }
  (D.chaves || []).forEach(function (c) { if (CHAVES.indexOf(c) < 0) CHAVES.push(c); });
  PAGINAS[id] = {
    tit: D.tit, sub: CATS[D.cat].n, cont: true,
    html: function () { return htmlConteudo(D); },
    init: function (pg) { initConteudo(pg, D); }
  };
}

function htmlBloco(b) {
  var t = b[0], v = b[1], h = '';
  switch (t) {
    case 'intro': return '<p class="cont-intro">' + fmt(v) + '</p>';
    case 'p': return '<p>' + fmt(v) + '</p>';
    case 'sec': return '<h2>' + esc(v) + '</h2>';
    case 'destaque': return '<div class="destaque">' + fmt(v) + '</div>';
    case 'html': return v;
    case 'lista': return '<ul>' + v.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul>';
    case 'cards':
      return '<div class="cards">' + v.map(function (c) {
        return '<div class="ccard">' + (window.fotoDoCard ? (fotoDoCard(c) ? foto(fotoDoCard(c), 'f-card') : '') : (c.arte ? arte(c.arte) : '')) + '<div class="ccard-c"><h3>' + (c.emoji ? c.emoji + ' ' : '') + esc(c.t) + '</h3>' +
          (c.sci ? '<div class="mut"><i>' + esc(c.sci) + '</i></div>' : '') + '<p>' + fmt(c.d || '') + '</p>' +
          (c.tags ? '<div class="ccard-tags">' + c.tags.map(function (g, i) { return '<span class="chip' + (i % 2 ? ' verde' : '') + '">' + esc(g) + '</span>'; }).join('') + '</div>' : '') +
          (c.onde ? '<div class="onde">' + ic('alvo') + '<span><b>Onde ver:</b> ' + esc(c.onde) + '</span></div>' : '') +
          (c.link ? '<button class="ccard-link" data-go="' + c.link + '" data-push="1">Saiba mais ›</button>' : '') + '</div></div>';
      }).join('') + '</div>';
    case 'tabela':
      return '<table class="tab"><tr>' + v.cab.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>' +
        v.lin.map(function (l) { return '<tr>' + l.map(function (c) { return '<td>' + fmt(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
    case 'barras':
      var mx = Math.max.apply(null, v.itens.map(function (i) { return i[1]; }));
      return '<div class="barras-g">' + (v.t ? '<b>' + esc(v.t) + '</b>' : '') + v.itens.map(function (i) {
        return '<div class="prog-l"><span>' + esc(i[0]) + '</span>' + barra(100 * i[1] / mx) + '<b>' + esc(i[2] || i[1]) + '</b></div>';
      }).join('') + (v.nota ? '<div class="mut" style="font-size:12px">' + esc(v.nota) + '</div>' : '') + '</div>';
    case 'linha':
      return '<div class="tl">' + v.map(function (e) { return '<div class="tl-i"><div class="tl-a">' + esc(e[0]) + '</div><p>' + fmt(e[1]) + '</p></div>'; }).join('') + '</div>';
    case 'dois':
      h = '<div class="fatos"><b>' + esc(v.tema) + '</b>' + (v.fatos ? '<ul>' + v.fatos.map(function (f) { return '<li>' + fmt(f) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
      h += '<div class="dois"><div class="dois-l"><h3>' + esc(v.a.t) + '</h3><ul>' + v.a.itens.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="dois-l b"><h3>' + esc(v.b.t) + '</h3><ul>' + v.b.itens.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></div></div>';
      return h + '<p class="mut">O app não toma partido: os dois lados aparecem para você formar a sua opinião.</p>';
    case 'termos':
      return '<dl class="termos">' + v.map(function (e) { return '<dt>' + esc(e[0]) + '</dt><dd>' + fmt(e[1]) + '</dd>'; }).join('') + '</dl>';
    case 'nota': return '<p class="mut">' + fmt(v) + '</p>';
    case 'pensar': return '<div class="pensar"><b>💭 Para pensar</b><ul>' + v.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul><span class="mut">Não há resposta certa: converse com alguém sobre isso.</span></div>';
    case 'grafico': return GRAF[v.tipo] ? GRAF[v.tipo](v) : '';
    case 'som': return '<div class="linha-btns" style="margin-bottom:12px">' + v.map(function (x) { return '<button class="btn sec2" data-som="' + x[0] + '">' + ic('som') + esc(x[1]) + '</button>'; }).join('') + '</div>';
  }
  return '';
}

function htmlFonte(f) {
  if (typeof f === 'string') return '<li>' + esc(f) + '</li>';
  return '<li>' + esc(f[0]) + (f[1] ? ' — <a href="' + esc(f[1]) + '" target="_blank" rel="noopener">' + esc(f[1].replace(/^https?:\/\/(www\.)?/, '').slice(0, 60)) + '</a>' : '') + '</li>';
}
function htmlConteudo(D) {
  var ok = ST.pgOk[D.id];
  var h = '<div class="cont">';
  var fk = window.FOTOS ? (D.foto || FOTO_PAGINA[D.id]) : null;
  var temCapa = fk && FOTOS[fk];
  if (temCapa) h += foto(fk, 'f-capa');
  h += '<div class="cont-cab' + (temCapa ? ' com-capa' : '') + '">' + (temCapa ? '' : arte(D.arte || CATS[D.cat].arte)) + '<div><span class="chip chip-cat" style="background:' + CATS[D.cat].cor + '">' + ic(CATS[D.cat].ic) + esc(CATS[D.cat].n) + '</span>' +
    (ok ? ' <span class="chip ouro">★ estudada</span>' : '') + '<h1 style="margin-top:6px">' + esc(D.tit) + '</h1>' + (D.sub ? '<div class="mut">' + esc(D.sub) + '</div>' : '') + '</div></div>';
  var simples = ST.cfg.nivel === 'simples' && D.simples;
  var pins = window.pinsDaPagina ? pinsDaPagina(D.id) : [];
  h += '<div class="linha-btns ouvir"><button class="btn sec2" data-ouvir="1">' + ic('ouvir') + '<span>Ouvir esta página</span></button>' +
    (pins.length ? '<button class="btn sec2" data-go="mapareal:' + pins[0].id + '" data-push="1">' + ic('alvo') + '<span>Ver no mapa real</span></button>' : '') + '</div>';
  if (D.simples) h += '<div class="nivel"><span class="mut">Leitura:</span><div class="seg"><button data-nivel="simples" class="' + (simples ? 'on' : '') + '">Simples</button><button data-nivel="completa" class="' + (simples ? '' : 'on') + '">Completa</button></div></div>';
  if (D.intro) h += '<p class="cont-intro">' + fmt(D.intro) + '</p>';
  if (simples) {
    h += '<div class="fatos"><b>Em poucas palavras</b><ul>' + D.simples.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></div>';
    (D.blocos || []).forEach(function (b) { if (b[0] === 'cards') h += htmlBloco(b); });
    h += '<p class="mut">Quer saber mais? Toque em <b>Completa</b> lá em cima.</p>';
  } else (D.blocos || []).forEach(function (b) { h += htmlBloco(b); });
  h += '<div class="teste" id="teste"></div>';
  h += '<div class="nota"><b>Fontes</b> <span class="mut">(consultadas em ' + CONSULTA + ')</span><ul>' + (D.fontes || []).map(htmlFonte).join('') + '</ul></div>';
  // próxima página do roteiro
  var i = ORDEM.indexOf(D.id), prox = ORDEM[i + 1];
  if (prox) h += '<button class="prox" data-go="' + prox + '">' + arte(CONTEUDOS[prox].arte || 'ilha', '').replace('class="arte ', 'style="width:48px;height:48px;border-radius:12px;flex:none" class="arte ') +
    '<div class="item-t"><span>Próxima página</span><b>' + esc(CONTEUDOS[prox].tit) + '</b></div>' + ic('seta') + '</button>';
  return h + '</div>';
}

var _falando = false;
function initConteudo(pg, D) {
  var b = $('[data-ouvir]', pg);
  _falando = false;
  if (b) b.onclick = function () {
    if (_falando) { calar(); _falando = false; b.querySelector('span').textContent = 'Ouvir esta página'; return; }
    if (falar(D.texto)) { _falando = true; b.querySelector('span').textContent = 'Parar leitura'; }
  };
  $$('[data-som]', pg).forEach(function (x) { x.onclick = function () { SOM.fandango(x.getAttribute('data-som')); toast('Exemplo sintetizado, não é gravação'); }; });
  $$('[data-nivel]', pg).forEach(function (x) { x.onclick = function () { ST.cfg.nivel = x.getAttribute('data-nivel'); salvar('cfg'); ir(D.id, null, false); }; });
  montarTeste($('#teste', pg), D);
  (window.POS_CONTEUDO || []).forEach(function (f) { try { f(pg, D); } catch (e) { } });
}

/* ---------- "Teste o que você leu": perguntas geradas do texto ---------- */
function frasesDe(D) {
  var fr = [];
  function add(s) { limpo(s).split(/(?<=[.!?])\s+/).forEach(function (f) { f = f.trim(); if (f.length > 40 && f.length < 260) fr.push(f); }); }
  if (D.intro) add(D.intro);
  (D.blocos || []).forEach(function (b) {
    if (b[0] === 'p' || b[0] === 'destaque' || b[0] === 'intro') add(b[1]);
    else if (b[0] === 'lista') b[1].forEach(add);
    else if (b[0] === 'cards') b[1].forEach(function (c) { if (c.d) add(c.d); });
    else if (b[0] === 'linha') b[1].forEach(function (e) { fr.push((/\d/.test(e[0]) ? 'Em ' + e[0] + ': ' : '') + limpo(e[1])); });
  });
  return fr;
}
function _reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function gerarTeste(D, n, rnd) {
  rnd = rnd || Math.random;
  var fr = embaralhar(frasesDe(D), rnd), qs = [], usadas = {};
  var chaves = (D.chaves || []).slice().sort(function (a, b) { return b.length - a.length; });
  for (var i = 0; i < fr.length && qs.length < n; i++) {
    var f = fr[i], alvo = null, tipo = 'palavra';
    for (var k = 0; k < chaves.length; k++) {
      var re = new RegExp('(^|[^\\wÀ-ú])(' + _reEsc(chaves[k]) + ')(?![\\wÀ-ú])', 'i');
      if (re.test(f) && !usadas[chaves[k]]) { alvo = chaves[k]; break; }
    }
    if (!alvo) { var m = f.match(/\b(1[0-9]{3}|20[0-9]{2})\b/); if (m && !usadas[m[1]]) { alvo = m[1]; tipo = 'ano'; } }
    if (!alvo) continue;
    usadas[alvo] = 1;
    var real = f.match(new RegExp(_reEsc(alvo), 'i'))[0];
    var pergunta = esc(f).replace(new RegExp(_reEsc(esc(real)), 'i'), '<mark>_____</mark>');
    var erradas;
    if (tipo === 'ano') {
      var a = +alvo, agora = new Date().getFullYear();
      erradas = embaralhar([-60, -30, -17, -12, -8, -4, 4, 8, 12, 19, 30, 45, 70], rnd).map(function (d) { return a + d; })
        .filter(function (y) { return y >= 1500 && y <= agora && y !== a; }).slice(0, 3).map(String);
    } else {
      var ok = function (c) { return norm(c) !== norm(alvo) && f.toLowerCase().indexOf(c.toLowerCase()) < 0; };
      var tipo = CHT[norm(alvo)], mesmoTipo = tipo ? (CHP[tipo] || []).filter(ok) : [];
      var generico = tipo === 'coisa' || tipo === 'conceito';
      var daPagina = (D.chaves || []).filter(function (c) { return ok(c) && (!generico || CHT[norm(c)] === tipo || CHT[norm(c)] === 'coisa' || CHT[norm(c)] === 'conceito'); });
      erradas = generico ? embaralhar(daPagina, rnd).slice(0, 3) : [];
      embaralhar(mesmoTipo, rnd).forEach(function (c) { if (erradas.length < 3 && erradas.indexOf(c) < 0) erradas.push(c); });
      if (erradas.length < 3) embaralhar(CHAVES.filter(function (c) { return ok(c) && (!tipo || !CHT[norm(c)] || CHT[norm(c)] === tipo); }), rnd).forEach(function (c) { if (erradas.length < 3 && erradas.indexOf(c) < 0) erradas.push(c); });
      if (erradas.length < 3) embaralhar(CHAVES.filter(ok), rnd).forEach(function (c) { if (erradas.length < 3 && erradas.indexOf(c) < 0) erradas.push(c); });
    }
    qs.push({ p: pergunta, r: real, e: erradas, pg: D.id, html: true });
  }
  return qs;
}

/* ---------- pergunta genérica (usada em todo o app) ---------- */
function perguntaHTML(q, rnd) {
  var ops = embaralhar([q.r].concat(q.e.slice(0, 3)), rnd);
  return '<div class="tq-f">' + (q.html ? q.p : fmt(q.p)) + '</div><div class="ops">' +
    ops.map(function (o) { return '<button class="op" data-op="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div>';
}
function ligarPergunta(el, q, cb) {
  var feito = false;
  $$('.op', el).forEach(function (b) {
    b.onclick = function () {
      if (feito) return; feito = true;
      var ok = b.getAttribute('data-op') === q.r;
      $$('.op', el).forEach(function (o) { o.disabled = true; if (o.getAttribute('data-op') === q.r) o.classList.add('certo'); });
      if (!ok) b.classList.add('errado');
      if (ok) { SOM.acerto(); vibrar(15); ganharXp(5); } else { SOM.erro(); vibrar(60); if (window.leitnerAdd) leitnerAdd(q); }
      if (cb) cb(ok);
    };
  });
}
/* filtro "_" simples para usar o mesmo formato de pergunta */
function montarTeste(el, D) {
  if (!el) return;
  var qs = gerarTeste(D, 3);
  if (qs.length < 3) qs = qs.concat(embaralhar(PERGUNTAS.filter(function (q) { return q.pg === D.id; })).slice(0, 3 - qs.length));
  if (!qs.length) { el.style.display = 'none'; return; }
  var acertos = 0, resp = 0;
  el.innerHTML = '<h2>' + ic('estrela') + ' Teste o que você leu</h2><div class="mut">Complete as frases da página. Acerte 2 de ' + qs.length + ' para ganhar a ★.</div>' +
    qs.map(function (q, i) { return '<div class="tq" data-q="' + i + '">' + perguntaHTML(q) + '</div>'; }).join('') + '<div id="tRes" style="margin-top:12px"></div>';
  qs.forEach(function (q, i) {
    ligarPergunta($('[data-q="' + i + '"]', el), q, function (ok) {
      resp++; if (ok) acertos++;
      if (resp === qs.length) {
        var r = $('#tRes', el);
        if (acertos >= Math.min(2, qs.length)) {
          var nova = !ST.pgOk[D.id];
          ST.pgOk[D.id] = 1; salvar('pgOk');
          if (nova) { ganharXp(20); ganharMoedas(10); SOM.moeda(); celebrar('★', 'Página estudada!'); }
          r.innerHTML = '<div class="destaque" style="background:var(--ok-c);border-color:var(--ok)">★ Muito bem! ' + acertos + ' de ' + qs.length + '. ' + (nova ? 'Página estudada: +20 XP e +10 moedas.' : 'Você já tinha a ★ desta página.') + '</div>';
          if (window.checarConq) checarConq();
        } else {
          r.innerHTML = '<div class="destaque" style="background:var(--erro-c);border-color:var(--erro)">' + acertos + ' de ' + qs.length + '. Releia a página e tente de novo — os erros foram para a sua revisão.</div><button class="btn sec2 bloco" id="tDeNovo">' + ic('repetir') + 'Tentar de novo</button>';
          $('#tDeNovo', r).onclick = function () { montarTeste(el, D); };
        }
      }
    });
  });
}
