'use strict';
/* ===== Mapa real (Leaflet + OpenStreetMap) só da área de Ubatuba, com pins da história =====
   Coordenadas: site de turismo da Prefeitura, Wikipédia/Wikidata e trilhas GPS (conferidas);
   pins marcados com aprox: true têm posição estimada a partir de distâncias e mapas (±1 km). */
var MR_LIMITES = [[-23.64, -45.33], [-23.28, -44.70]];
var MR_TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
var PINS = [
  /* história */
  { id: 'iperoig', n: 'Praia do Cruzeiro (Iperoig)', c: 'historia', ll: [-23.4322, -45.0688], k: '1554–1563', pg: 'h_iperoig', aprox: true, d: 'Onde ficava a aldeia tupinambá de Iperoig. Aqui Hans Staden viveu como prisioneiro (1554) e Anchieta ficou como refém durante a Paz de Iperoig (1563).' },
  { id: 'matriz', n: 'Igreja Matriz e Cruzeiro', c: 'historia', ll: [-23.43367, -45.07107], k: '1637 · tombada em 2018', pg: 'h_fundacao', d: 'Igreja da Exaltação da Santa Cruz, que lembra o nome da vila de 1637. Rua Dona Maria Alves, Centro.' },
  { id: 'sobrado', n: 'Sobradão do Porto', c: 'historia', ll: [-23.43249, -45.07004], k: '1846', pg: 'h_cafe', d: 'Casarão do auge do café, na Praça Anchieta, 38. Tombado pelo IPHAN e pelo Condephaat; sede da Fundart desde 1987.' },
  { id: 'paco', n: 'Paço da Nóbrega (Cadeia Velha)', c: 'historia', ll: [-23.4333, -45.0700], k: '1864 · tombado em 1985', pg: 'c_patrimonio', aprox: true, d: 'Na Praça Nóbrega: foi Câmara Municipal a partir de 1864, depois fórum e prefeitura.' },
  { id: 'lagoinha', n: 'Ruínas da Lagoinha', c: 'historia', ll: [-23.5085, -45.1996], k: '1828 · tombadas em 1985', pg: 'h_escravidao', d: 'Ruínas do engenho da Fazenda Bom Retiro, na Av. do Engenho Velho. Lembram o trabalho escravizado do século XIX.' },
  { id: 'presidio', n: 'Ruínas do presídio da Ilha Anchieta', c: 'historia', ll: [-23.5484, -45.0644], k: '1946–1955', pg: 'h_ilha_anchieta', d: 'Prisão de imigrantes japoneses (1946–48) e palco da rebelião de 20 de junho de 1952. Hoje, Parque Estadual.' },
  /* natureza */
  { id: 'anchieta', n: 'Parque Estadual da Ilha Anchieta', c: 'natureza', ll: [-23.5394, -45.0650], k: '1977', pg: 'n_mar_protegido', d: 'Maior ilha do município, protegida desde 1977. Também faz parte da Estação Ecológica Tupinambás.' },
  { id: 'tamar', n: 'Projeto TAMAR (Itaguá)', c: 'natureza', ll: [-23.4480, -45.0640], k: '1991', pg: 'h_hoje', aprox: true, d: 'Centro de visitantes da primeira base do TAMAR em área de alimentação de tartarugas.' },
  { id: 'aquario', n: 'Aquário de Ubatuba', c: 'natureza', ll: [-23.4460, -45.0660], k: '1996', pg: 'h_ciencia', aprox: true, d: 'Fundado em 1996 por oceanógrafos, no Itaguá.' },
  { id: 'iousp', n: 'Base do Instituto Oceanográfico (USP)', c: 'natureza', ll: [-23.5000, -45.1190], k: 'pesquisa', pg: 'h_ciencia', aprox: true, d: 'Base Clarimundo de Jesus, perto do Saco da Ribeira e da Enseada do Flamengo.' },
  { id: 'toninhas', n: 'Pinguim resgatado (Toninhas)', c: 'natureza', ll: [-23.4870, -45.0710], k: 'jun. 2026', pg: 'n_aves_migracao', aprox: true, d: 'Em junho de 2026, um pinguim-de-magalhães jovem foi resgatado na Praia das Toninhas.' },
  { id: 'puruba', n: 'Manguezal do rio Puruba', c: 'natureza', ll: [-23.3551, -44.9365], k: 'APA Marinha', pg: 'n_manguezal', d: 'Um dos manguezais de Ubatuba incluídos na APA Marinha do Litoral Norte.' },
  { id: 'picinguabaN', n: 'Núcleo Picinguaba', c: 'natureza', ll: [-23.3700, -44.8560], k: '1979', pg: 'n_mata', aprox: true, d: 'Único trecho do Parque Estadual da Serra do Mar que vai da serra até o mar.' },
  { id: 'corcovado', n: 'Pico do Corcovado', c: 'geografia', ll: [-23.4493, -45.1934], k: '≈1.168 m', pg: 'g_serra_rios', d: 'Cume a cerca de 1.168 m. A trilha sai do bairro do Corcovado, perto da Praia Dura, com guias.' },
  { id: 'prumirimC', n: 'Cachoeira do Prumirim', c: 'geografia', ll: [-23.3730, -44.9560], k: '≈15 m de queda', pg: 'g_serra_rios', aprox: true, d: 'À beira da Rio–Santos, a cerca de 18 km do Centro.' },
  { id: 'couves', n: 'Ilha das Couves', c: 'geografia', ll: [-23.4200, -44.8530], k: 'norte', pg: 'g_ilhas_clima', aprox: true, d: 'Água clara, visitação controlada; barcos saem de Picinguaba e da Almada.' },
  { id: 'marvirado', n: 'Ilha do Mar Virado', c: 'geografia', ll: [-23.5500, -45.1500], k: 'sul', pg: 'g_ilhas_clima', aprox: true, d: 'A oeste da Ilha Anchieta, perto da região da Maranduba.' },
  { id: 'camburiP', n: 'Praia do Camburi', c: 'geografia', ll: [-23.3703, -44.7854], k: 'divisa com Paraty', pg: 'g_praias', d: 'A praia mais ao norte, na divisa com o Rio de Janeiro.' },
  { id: 'itamambuca', n: 'Itamambuca', c: 'cultura', ll: [-23.4019, -45.0023], k: 'surfe', pg: 'c_surfe', d: 'Praia dos campeonatos de surfe, na Capital do Surfe paulista.' },
  { id: 'vermelha', n: 'Praia Vermelha do Norte', c: 'geografia', ll: [-23.4170, -45.0362], k: 'ondas', pg: 'g_praias', d: 'Ondas fortes, procurada por surfistas.' },
  { id: 'grande', n: 'Praia Grande', c: 'geografia', ll: [-23.4727, -45.0665], k: 'sul', pg: 'g_praias', d: 'Uma das praias mais movimentadas da cidade.' },
  { id: 'lazaro', n: 'Praia do Lázaro', c: 'geografia', ll: [-23.5028, -45.1363], k: 'sul', pg: 'g_praias', d: 'Praia de águas calmas, vizinha da Domingas Dias.' },
  { id: 'galhetas', n: 'Praia das Galhetas', c: 'geografia', ll: [-23.5800, -45.2550], k: 'divisa com Caraguá', pg: 'g_praias', aprox: true, d: 'A última praia de Ubatuba no sul, vizinha da Tabatinga.' },
  /* cultura e comunidades */
  { id: 'quilCamburi', n: 'Quilombo do Cambury', c: 'cultura', ll: [-23.3660, -44.7900], k: '2005', pg: 'c_quilombos', aprox: true, d: 'Comunidade quilombola reconhecida em 2005, na divisa com Paraty.' },
  { id: 'quilFazenda', n: 'Quilombo da Fazenda', c: 'cultura', ll: [-23.3650, -44.8600], k: '2006', pg: 'c_quilombos', aprox: true, d: 'Reconhecido pela Fundação Palmares em 2006, no Núcleo Picinguaba.' },
  { id: 'quilItamambuca', n: 'Quilombo Sertão de Itamambuca', c: 'cultura', ll: [-23.3850, -45.0200], k: 'centro-norte', pg: 'c_quilombos', aprox: true, d: 'Comunidade quilombola no sertão (interior) da Itamambuca.' },
  { id: 'quilCacandoca', n: 'Quilombo da Caçandoca', c: 'cultura', ll: [-23.5621, -45.2183], k: 'cerca de 890 ha', pg: 'c_quilombos', d: 'Território reconhecido pelo Incra, no sul do município.' },
  { id: 'boavista', n: 'Aldeia Boa Vista (Guarani Mbya)', c: 'cultura', ll: [-23.3650, -44.9600], k: '1987', pg: 'c_guarani', aprox: true, d: 'Terra Indígena Boa Vista do Sertão do Promirim, a cerca de 2,3 km da BR-101.' },
  { id: 'renascer', n: 'Aldeia Renascer', c: 'cultura', ll: [-23.4650, -45.1900], k: '1999', pg: 'c_guarani', aprox: true, d: 'Aldeia ao pé do Pico do Corcovado; terra em estudo pela Funai.' },
  { id: 'picinguabaV', n: 'Vila de Picinguaba', c: 'cultura', ll: [-23.3763, -44.8389], k: 'tombada em 1983', pg: 'c_caicara', d: 'Vila caiçara cujas casas foram tombadas pelo Condephaat em 1983.' },
  { id: 'almada', n: 'Festival do Camarão (Almada)', c: 'cultura', ll: [-23.3611, -44.8887], k: 'julho', pg: 'c_festas', d: 'Festival de comida caiçara no fim de julho.' },
  { id: 'mandioca', n: 'Festa da Mandioca (Sertão do Ubatumirim)', c: 'cultura', ll: [-23.3250, -44.9000], k: 'julho', pg: 'c_festas', aprox: true, d: 'Festa da roça caiçara no início de julho.' },
  { id: 'pereque', n: 'Canoas de voga (Perequê-Açu)', c: 'cultura', ll: [-23.4216, -45.0623], k: 'pesca', pg: 'c_pesca', d: 'Praia de canoas a remo e da pesca artesanal, perto do Centro.' },
  { id: 'sununga', n: 'Gruta que Chora (Sununga)', c: 'cultura', ll: [-23.5060, -45.1320], k: 'lenda', pg: 'c_lendas', aprox: true, d: 'A água pinga sem parar do teto da gruta; a lenda diz que ela "chora".' },
  { id: 'saopedro', n: 'Festa de São Pedro Pescador', c: 'cultura', ll: [-23.4340, -45.0660], k: 'fim de junho', pg: 'c_festas', aprox: true, d: 'Procissão marítima e tainha assada, no Centro.' },
  /* política */
  { id: 'camara', n: 'Centro: Prefeitura e Câmara', c: 'politica', ll: [-23.4339, -45.0708], k: 'hoje', pg: 'p_municipio', aprox: true, d: 'O Centro reúne a sede do poder municipal e os prédios históricos.' }
];

function pinIcone(P) {
  var C = CATS[P.c] || CATS.historia;
  return L.divIcon({ className: 'mr-pin-w', html: '<div class="mr-pin" style="--c:' + C.cor + '">' + ic(C.ic) + '</div>', iconSize: [34, 42], iconAnchor: [17, 40], popupAnchor: [0, -36] });
}
function popupPin(P) {
  var D = CONTEUDOS[P.pg];
  var fk = window.FOTO_PIN && FOTO_PIN[P.id];
  return '<div class="mr-pop">' + (fk && FOTOS[fk] ? foto(fk, 'f-pop') : '') + '<span class="chip chip-cat" style="background:' + CATS[P.c].cor + '">' + ic(CATS[P.c].ic) + esc(CATS[P.c].n) + '</span>' +
    '<h3>' + esc(P.n) + '</h3><div class="mr-k">' + esc(P.k) + '</div><p>' + esc(P.d) + '</p>' +
    (P.aprox ? '<div class="mr-aprox">Posição aproximada (cerca de 1 km)</div>' : '<div class="mr-aprox ok">Posição conferida em fonte</div>') +
    (D ? '<button class="btn bloco mr-abrir" data-pg="' + P.pg + '">' + ic('livro') + 'Abrir: ' + esc(D.tit) + '</button>' : '') + '</div>';
}

var MR = null;
PAGINAS.mapareal = {
  tit: 'Mapa real de Ubatuba', sub: 'Onde a história aconteceu', cheio: true,
  html: function () {
    return '<div class="mr-vp"><div id="mrMapa" class="mr-mapa"></div>' +
      '<div class="mr-filtros">' + Object.keys(CATS).map(function (c) { return '<button class="mr-f on" data-c="' + c + '" style="--c:' + CATS[c].cor + '">' + ic(CATS[c].ic) + '<span>' + esc(CATS[c].n.split(' ')[0]) + '</span></button>'; }).join('') + '</div>' +
      '<button class="mr-lista btn" id="mrLista">' + ic('lista') + 'Lista (' + PINS.length + ')</button>' +
      '<div class="mr-aviso" id="mrAviso"></div></div>';
  },
  init: function (pg, foco) {
    var el = $('#mrMapa', pg);
    if (!window.L) { el.innerHTML = '<div class="vazio">Mapa indisponível.</div>'; return; }
    var mapa = L.map(el, { maxBounds: MR_LIMITES, maxBoundsViscosity: 1, minZoom: 10, maxZoom: 18, zoomControl: false, attributionControl: true, tap: true });
    L.control.zoom({ position: 'bottomright' }).addTo(mapa);
    mapa.fitBounds([[-23.60, -45.28], [-23.33, -44.76]]);
    var erros = 0, fundo = L.tileLayer(MR_TILES, { maxZoom: 18, attribution: '&copy; colaboradores do <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(mapa);
    fundo.on('tileerror', function () {
      erros++;
      if (erros === 4) {
        var a = $('#mrAviso', pg); if (a) { a.textContent = 'Sem internet: o fundo do mapa não carregou. Os pontos continuam no lugar; conecte-se para ver as ruas e praias.'; a.classList.add('on'); a.onclick = function () { a.classList.remove('on'); }; setTimeout(function () { a.classList.remove('on'); }, 7000); }
        pg.querySelector('.mr-mapa').classList.add('sem-fundo');
        /* contorno aproximado da costa pelos pontos das praias, só como referência */
        L.polyline([[-23.3703, -44.7854], [-23.3763, -44.8389], [-23.3611, -44.8887], [-23.3360, -44.8975], [-23.3551, -44.9365], [-23.3796, -44.9571], [-23.3889, -44.9708], [-23.4019, -45.0023], [-23.4170, -45.0362], [-23.4216, -45.0623], [-23.4325, -45.0690], [-23.4727, -45.0665], [-23.5028, -45.1363], [-23.5293, -45.1658], [-23.5199, -45.1993], [-23.5419, -45.2292], [-23.5621, -45.2183]], { color: '#e8cf98', weight: 6, opacity: .9 }).addTo(mapa);
      }
    });
    /* Trópico de Capricórnio (~23° 26′ S) */
    L.polyline([[-23.4362, -45.40], [-23.4362, -44.60]], { color: '#d8402a', weight: 2, dashArray: '8 6', interactive: false }).addTo(mapa)
      .bindTooltip('Trópico de Capricórnio (≈ 23° 26′ S)', { permanent: true, direction: 'top', className: 'mr-tropico', offset: [0, -2] }).openTooltip([-23.4362, -45.25]);
    var marcas = {}, ativos = {};
    Object.keys(CATS).forEach(function (c) { ativos[c] = true; });
    PINS.forEach(function (P) {
      var m = L.marker(P.ll, { icon: pinIcone(P), title: P.n, keyboard: false }).bindPopup(popupPin(P), { maxWidth: 280, minWidth: 220, autoPanPadding: [20, 70] });
      m.on('popupopen', function (e) {
        ST.vistos['pin:' + P.id] = 1; salvar('vistos');
        var b = e.popup.getElement().querySelector('.mr-abrir');
        if (b) b.onclick = function () { ir(b.getAttribute('data-pg'), null, true); };
      });
      m.addTo(mapa); marcas[P.id] = m;
    });
    function filtrar() { PINS.forEach(function (P) { var m = marcas[P.id]; if (ativos[P.c]) { if (!mapa.hasLayer(m)) m.addTo(mapa); } else if (mapa.hasLayer(m)) mapa.removeLayer(m); }); }
    $$('.mr-f', pg).forEach(function (b) {
      b.onclick = function () { var c = b.getAttribute('data-c'); ativos[c] = !ativos[c]; b.classList.toggle('on', ativos[c]); filtrar(); };
    });
    var CP = window.camadaPraias ? camadaPraias(mapa, pg) : null;
    function focar(id) { if (CP && /^praia\d+$/.test(id)) { CP.focar(+id.slice(5)); return; } var P = PINS.filter(function (x) { return x.id === id; })[0]; if (!P) return; if (!ativos[P.c]) { ativos[P.c] = true; $('.mr-f[data-c="' + P.c + '"]', pg).classList.add('on'); filtrar(); } mapa.setView(P.ll, 15); marcas[id].openPopup(); }
    $('#mrLista', pg).onclick = function () {
      var L2 = PINS.slice().sort(function (a, b) { return b.ll[0] - a.ll[0]; });
      abrirSheet('<h2>' + ic('lista') + ' Lugares no mapa</h2><p class="mut">Do norte para o sul. Toque para ir até o ponto.</p><div class="lst">' + L2.map(function (P) {
        return '<button class="item" data-pin="' + P.id + '"><span class="mr-pin mr-pin-l" style="--c:' + CATS[P.c].cor + '">' + ic(CATS[P.c].ic) + '</span><div class="item-t"><b>' + esc(P.n) + '</b><span>' + esc(P.k) + (P.aprox ? ' · aproximada' : '') + '</span></div>' + (ST.vistos['pin:' + P.id] ? '<span class="ok-marca">' + ic('check') + '</span>' : ic('seta')) + '</button>';
      }).join('') + '</div>');
      $$('[data-pin]').forEach(function (b) { b.onclick = function () { fecharSheet(); focar(b.getAttribute('data-pin')); }; });
    };
    MR = { mapa: mapa, focar: focar };
    var vivo = true;
    setTimeout(function () { if (!vivo) return; mapa.invalidateSize(); if (foco) focar(foco); }, 80);
    aoSair(function () { vivo = false; try { mapa.off(); mapa.remove(); } catch (e) { } MR = null; });
  }
};
function pinsDaPagina(id) { return PINS.filter(function (P) { return P.pg === id; }); }
