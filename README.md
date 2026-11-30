# Ubatuba: História

App Android de estudo sobre **Ubatuba (SP)** e o litoral norte paulista: história, bichos, plantas, cultura caiçara, quilombos, Guarani, geografia e política local. A interface é uma página HTML única que roda num WebView, empacotada como backup do **Sketchware Pro** (`.swb`).

## O que o app tem

- **45 páginas de conteúdo**, cada uma com pelo menos 8 perguntas, leitura Simples ou Completa, "Ouvir esta página", selos de confiança ("confirmado", "segundo a tradição", "fontes divergem") e fontes com link e data de consulta:
  - **História (14):** do tempo antes de 1500 até a Ubatuba de hoje, incluindo escravidão e tráfico ilegal, os japoneses, ciência no mar e **personagens** (Cunhambebe, Staden, Anchieta, Nóbrega, Jordão Homem da Costa, Stevenné, Ciccillo Matarazzo, Flavia Pascoal, Filipe Toledo).
  - **Natureza (8):** mata, bichos da mata e do mar, plantas, ameaças, áreas protegidas, **visitantes do mar** (pinguins e baleias, com o telefone de resgate) e **manguezal**. Os cartões dizem onde ver cada bicho.
  - **Geografia (5):** praias, números do IBGE, ilhas e chuva, serra e cachoeiras, balneabilidade.
  - **Cultura (12):** caiçaras, fala caiçara, pesca, festas (com exemplo sintetizado do ritmo do fandango), comida, lendas, artesanato, patrimônio, quilombos, Guarani, **surfe** e **línguas e nomes de lugares**.
  - **Política (6):** prefeitos, como a cidade funciona, orçamento, **linha do tempo das leis**, **como participar** e "Dois lados", com 6 debates (inclui a revisão do Plano Diretor).
- **Mapa real de Ubatuba** (Leaflet + OpenStreetMap), limitado à área do município:
  - 36 pins de história, natureza, cultura, geografia e política, com filtros por categoria e lista do norte para o sul;
  - linha do Trópico de Capricórnio;
  - cada pin abre a página correspondente, e as páginas têm o botão "Ver no mapa real";
  - as coordenadas vêm do site de turismo da Prefeitura, da Wikipédia/Wikidata ou de trilhas GPS; quando são estimadas, o pin avisa "posição aproximada";
  - o fundo do mapa precisa de internet; sem ela, os pins aparecem sobre um contorno simples da costa.
- **"Para pensar"** em 30 páginas: perguntas abertas para conversar, sem resposta certa.
- **Gráficos:**
  - chuva mês a mês e população nos censos;
  - mapa esquemático das 24 praias, que acendem conforme a Torre;
  - corte "da serra ao mar";
  - linha do tempo com faixas de épocas que funcionam como filtro.
- **Ilustrações novas:** preguiça, jararaca, atobá, mero, coral-sol, baleia-de-bryde, pinguim, manguezal e retratos estilizados dos personagens.
- **Mapa-jogo 2.5D:**
  - Porto e 9 ilhas, entre elas as novas **Ilha da Conservação** e **Praça da Cidadania**;
  - 36 marcos, incluindo as Ruínas da Lagoinha e o Paço da Nóbrega;
  - minimapa, dia, noite e chuva;
  - celebração ao ganhar a bandeira e ao comprar um barco.
- **Torre da Memória com 7 torres:** linha do tempo (37 blocos), praias (24), quilombos e aldeias, prefeitos, festas, patrimônios e **"Quem veio antes?"**.
- **Estudo:**
  - 368 perguntas, 131 de verdadeiro ou falso e 43 de "Quem sou eu?";
  - revisão espaçada, desafio do dia;
  - **trilhas prontas**: "Ubatuba em 1 hora", "Para a prova de História", "Natureza para crianças" e "Cidadão de Ubatuba";
  - **glossário com busca**.
- **Minijogos:** Pares, Quem sou eu?, **Que bicho é este?**, Antes ou depois?, Verdadeiro ou falso, Ordem cronológica e Escreva a resposta.
- **Acabamento:** tela de abertura, ícone novo, ícones por categoria, transições de ida e volta, celebração ao ganhar ★, contraste revisado no modo escuro e **tamanho da letra** nas Configurações.

As ilustrações são SVG desenhadas no app. **Fotos reais** dependem de liberar o acesso ao Wikimedia Commons no ambiente.

**Limitações conhecidas:**
- **Sem valor oficial publicado:** o total da LOA 2026, o percentual de esgoto coletado, a data do asfalto da SP-125 e a data da Lei Orgânica não foram encontrados nas fontes consultadas.
- **Bairros:** não há lista oficial de bairros em ordem, por isso não existe a torre de bairros.
- **Prefeitos:** as datas de 1964 a 1973 divergem entre as fontes. Os mandatos de 2009 a 2016 foram conferidos em documentos da Prefeitura, mas não no TSE.
- **Depoimentos de moradores:** não incluídos, porque não há gravações autorizadas.

## Como gerar

```bash
pip install cryptography      # Pillow só para regerar o ícone
python3 tools/build.py
```

O build gera:

- `dist/ubatuba.html`: abra no navegador para testar. Sem a ponte Android, o app usa alternativas, como `speechSynthesis` para a voz.
- `dist/Ubatuba-Historia.swb`: o backup do Sketchware Pro.

## Como importar no Sketchware Pro (no celular)

1. Copie `Ubatuba-Historia.swb` para o celular.
2. No Sketchware Pro, toque em **Restaurar backup** e escolha o arquivo.
3. Abra o projeto **Ubatuba História** (pacote `com.ubatuba.historia`) e toque em **Run** para compilar o APK.

O backup já vem pronto. Ele tem a tela `main` com o WebView `webview1`, o View Binding ligado e o código Android no bloco "add source directly" do `onCreate`. Também traz a classe `UbatubaPonte.java` (no Java Manager), o `ubatuba.html` (no Asset Manager), as permissões e o ícone.

## Estrutura

```
src/web/index.html          página com <link> e <script src> (o build embute tudo)
src/web/css/                estilos (fontes Inter e Playfair Display em src/web/fonts)
src/web/js/                 base, arte, motor de conteúdo, dados_*, estudo, jogos, torre, mapa, app
src/web/img/                imagens e sons (viram assets do APK)
sketchware/                 código Android (onCreate + UbatubaPonte.java) e ícone
tools/build.py              gera o HTML único e o .swb
dist/                       saída
```

## Fontes do conteúdo

IBGE, Assembleia Legislativa de SP, decretos estaduais de 1977 e 1979, Fundação Florestal, Projeto TAMAR, IPHAN, Incra, Instituto Socioambiental, Revista de História (USP), revista Dilemas (UFRJ), FGV, Unesp, Prefeitura de Ubatuba e Fundart. A lista completa está na página **Créditos e fontes** do app. Onde há dúvida, o texto diz "segundo a tradição" ou omite a informação.
