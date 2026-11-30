# Ubatuba: História

App Android de estudo sobre **Ubatuba (SP)** e o litoral norte paulista: história, bichos, plantas, cultura caiçara, quilombos, Guarani, geografia e política local. A interface é uma página HTML única que roda num WebView, empacotada como backup do **Sketchware Pro** (`.swb`).

## O que o app tem

- **38 páginas de conteúdo**, cada uma com pelo menos 8 perguntas e com as fontes no rodapé (com link e data da consulta):
  - **História (13):** antes de 1500, Hans Staden, Confederação dos Tamoios, Paz de Iperoig, a vila de 1637, escravidão e tráfico ilegal (com as Ruínas da Lagoinha), o porto do café, a decadência e a estância balneária, o presídio da Ilha Anchieta (com os presos japoneses de 1946–48), os japoneses e o cerco flutuante, a Rio–Santos e os parques, a Ubatuba de hoje (TAMAR, Aquário, Capital do Surfe, taxa ambiental) e a ciência no mar.
  - **Natureza (6):** Mata Atlântica, bichos da mata, bichos do mar, plantas, ameaças (coral-sol, lixo, tráfico de aves) e áreas protegidas (APA Marinha, Estação Ecológica Tupinambás).
  - **Geografia (5):** praias de norte a sul, Ubatuba em números (IBGE), ilhas e chuva, serra e cachoeiras, e balneabilidade (CETESB).
  - **Cultura (10):** caiçaras, fala caiçara, pesca, festas e calendário, comida e receitas, lendas, artesanato, patrimônio tombado, quilombos e Guarani.
  - **Política (4):** prefeitos desde 1947, como a cidade funciona, o orçamento e "Dois lados", com 5 debates.
- **Selos de confiança** no texto: "confirmado", "segundo a tradição" e "fontes divergem".
- **Leitura Simples ou Completa** em toda página, além de "Ouvir esta página" e do teste "Teste o que você leu". As alternativas erradas são do mesmo tipo da resposta (pessoa com pessoa, lugar com lugar).
- **Mapa-jogo 2.5D**: Porto do Centro e 7 ilhas temáticas com 29 marcos, barco, estaleiro, pergunta de bordo e bandeira dourada.
- **Torre da Memória com 6 torres:** linha do tempo (37 blocos), praias de norte a sul (24), quilombos e aldeias, prefeitos em ordem, festas no calendário e patrimônios tombados.
- **Estudo:** linha do tempo, revisão espaçada, desafio do dia e quiz com 311 perguntas.
- **Minijogos:** Pares, Quem sou eu?, Antes ou depois?, Verdadeiro ou falso, Ordem cronológica e Escreva a resposta.
- **Progresso:** painel no Início, roteiro completo, conquistas, modo escuro e busca.

Todas as ilustrações são SVG desenhadas no próprio app; as fotos reais ficam para uma próxima rodada.

**Limitações conhecidas:**
- As datas dos prefeitos de 1964 a 1973 divergem entre as fontes. O mandato 2009–2012 foi conferido em documentos da Prefeitura, não no TSE.
- A torre de bairros não foi feita: não encontrei uma lista oficial de bairros em ordem.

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
