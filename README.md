# Ubatuba: História

App Android de estudo sobre **Ubatuba (SP)** e o litoral norte paulista: história, bichos, plantas, cultura caiçara, quilombos, Guarani, geografia e política local. A interface é uma página HTML única que roda num WebView, empacotada como backup do **Sketchware Pro** (`.swb`).

## O que o app tem

- **24 páginas de conteúdo** com fontes no rodapé de cada uma:
  - **História:** antes de 1500, Hans Staden, Confederação dos Tamoios, Paz de Iperoig, a vila de 1637, o porto do café, a decadência, o presídio da Ilha Anchieta, a Rio–Santos e os parques, e a Ubatuba de hoje.
  - **Natureza:** Mata Atlântica, bichos da mata, bichos do mar e plantas.
  - **Geografia:** praias, ilhas, Trópico de Capricórnio e chuva.
  - **Cultura:** caiçaras, pesca, festas, comida, quilombos e os Guarani.
  - **Política:** como a cidade funciona e a página "Dois lados", com debates locais.
- **Em toda página:** botão "Ouvir esta página" e um teste "Teste o que você leu", com perguntas tiradas do próprio texto. Quem acerta 2 de 3 ganha uma ★.
- **Mapa-jogo 2.5D** (botão dourado no centro da barra), com o Porto do Centro e 7 ilhas temáticas e 29 marcos desenhados.
  - Você navega com o seu barco pelas rotas. No meio da viagem há uma pergunta de bordo.
  - No estaleiro você compra barcos novos com moedas.
  - O teste de cada ilha dá a bandeira dourada.
  - Ondas e gaivotas são geradas pelo próprio aparelho.
- **Torre da Memória** com 3 torres: linha do tempo, praias de norte a sul, e quilombos e aldeias.
  - Tem níveis com checkpoint, modo Cartões, fase de desafio, coringas e patentes.
- **Estudo:** linha do tempo, revisão espaçada (caixas de Leitner), desafio do dia com sequência de dias, e quiz nos modos clássico, contra o relógio e maratona.
- **Minijogos:** Pares, Quem sou eu?, Antes ou depois?, Verdadeiro ou falso, Ordem cronológica e Escreva a resposta (dá para responder falando).
- **Progresso:** painel no Início com o próximo passo, Roteiro completo com filtros, conquistas, modo escuro e busca global.

Todas as ilustrações são SVG desenhadas no próprio app. Esta versão **não tem fotos reais**, porque o acesso ao Wikimedia Commons não estava liberado. A **lista de prefeitos** também ficou de fora: não foi possível conferi-la com fontes oficiais.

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
