# FlashClip: do algoritmo ao Prolog (Sherlock Holmes no Natal)

Apresentação do minicurso do grupo de Paradigmas (paradigma lógico, Prolog), feita a partir do
"Material básico FlashClip: do algoritmo ao Prolog". Parte dos 61 slides do material, com o
texto dele, e acrescenta os slides que o grupo pediu (71 ao todo). O visual é de impresso de época: página de revista vitoriana em edição de
Natal, com gravuras a traço, pastas confidenciais e o caso "A noite do crime".

Ordem pedida pelo grupo (29/11): capa, os detetives (o grupo), o que é o Prolog e quem usa,
e só depois o roteiro e a Parte 1. Os slides de "o que é" e "quem usa" vieram da Parte 2.

## Abrir

Dê dois cliques em `index.html` (abre direto do Mac, sem internet) ou sirva a pasta:

```bash
python3 -m http.server 4187 --bind 127.0.0.1
```

e abra `http://localhost:4187`.

## Atalhos

| Tecla | O que faz |
|---|---|
| `→` `Espaço` `Page Down` | Avança: primeiro as etapas do slide, depois o próximo slide |
| `←` `Page Up` | Volta |
| `Home` `End` | Primeiro e último slide |
| `O` | Organizar a ordem dos slides |
| `C` | Passar os slides pelo celular (mostra um QR code) |
| `M` | Modo foto: na capa, troca o busto em 3D pelo retrato do detetive com a coruja |
| `T` `R` | Temporizador do desafio: iniciar ou pausar, e zerar (`+` e `-` mudam 15 segundos) |
| `F` | Tela cheia |
| `?` | Ajuda |

## Mudar a ordem dos slides

Aperte `O` (ou o botão Organizar). Arraste as miniaturas, use os botões ◀ ▶ de cada uma, ou o
teclado: setas escolhem, `Espaço` pega e solta, `Alt` + setas move direto, `Enter` abre o slide.
Há "Desfazer" e "Voltar à ordem original". A ordem fica guardada no navegador em que você
organizou, no mesmo endereço (abrir pelo arquivo e abrir pelo `localhost` guardam ordens separadas).

## Quiz (opcional)

O botão Quiz abre `quiz.html`, a tela do apresentador: QR code, quem entrou, pergunta, contagem
e placar. Quem joga abre `jogar.html` pelo QR code, escolhe um apelido e responde; não precisa
de conta. As perguntas estão em `js/quiz-perguntas.js` (a primeira opção de cada uma é a certa).

## Controle pelo celular (opcional)

Aperte `C` na apresentação: aparece um QR code. O celular abre `controle.html`, com os botões
Avançar e Voltar e o nome do slide atual e do próximo.

## O que o quiz e o controle precisam

- Internet no Mac e nos celulares. As telas conversam por um serviço público de mensagens (MQTT
  sobre WebSocket), sem conta. Trafegam só o código da sala, apelidos, perguntas e respostas.
  A lista de serviços está em `js/quiz-config.js`; se o primeiro falhar, tenta o seguinte.
- As páginas do celular (`jogar.html` e `controle.html`) precisam estar em um endereço público.
  A apresentação em si pode continuar aberta do Mac: publique a pasta e cole o endereço público
  no campo que aparece junto do QR code (ou em `urlJogador`, em `js/quiz-config.js`).
- Para ensaiar sem internet, no mesmo navegador: `quiz.html?t=local` e `index.html?t=local`.

## Desafios e temporizador

São nove desafios para a turma: 1 robô, 2 tipos de dado, 3 frase em fato, 4 operadores, 5 ache o
erro, 6 complete a regra, 7 o que o Prolog responde, 8 quem estava na cozinha, e o final. As
respostas entram com a seta. Cada um tem um temporizador (`tempo: segundos` em `folha(...)`,
código em `js/temporizador.js`, estilo em `css/desafios.css`): clique no relógio ou `T` inicia e
pausa, `R` zera, e os botões que aparecem ao passar o mouse mudam o tempo e desligam o sino. O
celular também inicia, pausa e zera. Ao sair do slide, o tempo volta ao começo. Os desafios 2, 3,
4, 6 e 7 e os slides de operadores são do grupo, não do material básico.

## SWISH Prolog

O ambiente da aula é o `swish.swi-prolog.org` (antes era o ambiente próprio do grupo). São dois
slides: o do endereço, com QR code, e o da tela com as três partes, que acendem uma a uma como no
minicurso de Java. `img/swish.webp` é a tela real do site. As consultas dos slides foram rodadas lá.

## Arquivos

- `index.html`, `css/tema.css`, `css/slides.css`, `css/organizar.css`: a apresentação.
- `js/deck.js`: navegação, etapas, ordem editável. `js/arte.js`: as gravuras (SVG próprio).
- `js/slides-*.js`: o conteúdo dos 61 slides. Cada slide tem um `id` fixo; não troque os ids,
  é por eles que a ordem escolhida é guardada.
- `quiz.html`, `jogar.html`, `controle.html`, `js/quiz-*.js`, `js/controle-*.js`, `css/quiz.css`.
- `fontes/`: Besley, Libre Baskerville, IBM Plex Mono, Charm e UnifrakturCook, esta só no nome
  do jornal (SIL OFL 1.1; licenças e procedência na própria pasta).
- Layout em duas metades: do slide 1 ao 29 a página é de revista; do slide 30 ("A noite do
  crime") em diante vira jornal de época, "O Correio de Baker Street", com manchete e colunas
  (`css/jornal.css`). O layout acompanha o slide, não a posição: se você mudar a ordem, cada
  slide leva o seu.
- Gravuras geradas no Higgsfield para este projeto: os retratos de Ana, Leo e Bia e a mesa da
  festa em duas versões (com a fatia e com o prato vazio), em `img/`. São pessoas inventadas.
- Página inteira estilizada (`css/pagina.css`): em 38 slides o espaço livre da página leva uma
  estampa, isto é, uma gravura de época ligada ao assunto (ábaco no número inteiro, balança no
  decimal, gaveteiro nos tipos de dados, caixa de tipos em maiúscula e minúscula, e assim por
  diante). Ela entra como vinheta embaixo do texto, entre dois fios, ou numa coluna à direita.
  As imagens são `img/est-*.webp` (tinta com transparência, para parecer impressa no papel) e as
  medidas ficam em `js/estampas.js`. Para pôr ou trocar a estampa de um slide, use a opção
  `estampa` na chamada `folha(...)` em `js/slides-*.js`: `estampa: 'abaco'` (vinheta) ou
  `estampa: { img: 'abaco', onde: 'lado' }` (coluna). Uma gravura nova entra pelo roteiro
  `ferramentas/estampas.py`, que converte o PNG em preto e branco e refaz `js/estampas.js`.
  As estampas são só ilustração: não acrescentam texto ao material.
- A moldura das páginas de revista tem cantoneiras.
- A página inteira é um lugar, a Londres do Sherlock (`css/londres.css`, `js/londres.js`):
  - Abertura: a apresentação começa na rua, diante da porta da casa 221B, em Baker Street.
    Clicar na porta, apertar `Enter` ou a seta para a frente bate à porta e entra na capa; `Esc`
    ou "Pular a abertura" entra direto. O botão Avançar do celular também abre a porta. A
    abertura só aparece quando a apresentação abre no começo: um endereço que já aponta para
    outro slide (`#/fatos`, por exemplo) abre nele, e `?entrada=0` desliga a abertura.
  - Cenário: atrás da folha fica um panorama de Londres à noite, com neve e névoa, que anda da
    catedral até a ponte da Torre conforme os slides avançam e responde de leve ao ponteiro. A
    folha ocupa 92% da janela para o cenário aparecer também em tela cheia. Uma carruagem
    percorre a linha de progresso, embaixo.
  - Figurinhas: 36 adesivos recortados (Londres, o detetive, o caso, o Natal), em
    `img/fig-*.webp`. Cada slide leva duas ou três coladas nas bordas da folha, em lugar medido
    para não cobrir texto (em 6 slides de conteúdo largo cabe só uma, ou as duas ficam do mesmo
    lado). Clicar balança a figurinha; arrastar cola em outro lugar, só até trocar de slide.
    Quais figurinhas cada parte usa está em `GRUPOS` e `FIXAS`, no começo de `js/londres.js`.
  - As imagens (a rua da porta, o panorama e as folhas de figurinhas) foram geradas no
    Higgsfield para este projeto. `ferramentas/figurinhas.py` recorta as folhas de figurinhas e
    refaz `js/figurinhas.js`.
  - Com movimento reduzido no sistema, a abertura some sem a entrada pela porta, o cenário não
    anda e as figurinhas aparecem paradas.
- Pastas confidenciais em 3D (roteiro, suspeitos e fichas): começam fechadas, com o carimbo na
  capa, e cada seta para a frente abre uma. A do caso abre sozinha ao entrar no slide.
- `js/tres-d.js`, `js/modelo-busto.js` e `js/modelo-pizza.js`: as peças em 3D, o busto do
  detetive que gira na capa, com a coruja no ombro (a coruja é a mascote do Prolog), e a fatia
  de pizza ao lado do culpado (modelos GLB gerados no Higgsfield a partir de imagem própria,
  embutidos em base64 para abrir também direto do arquivo). Se o 3D não carregar, fica o
  desenho; na capa, fica o retrato.
- Modo foto: a tecla `M` ou o botão Foto troca o busto em 3D da capa por um retrato de estúdio
  do detetive com a coruja no ombro (`img/detetive-coruja.jpg`, gerado no Higgsfield; é uma
  pessoa inventada). A escolha fica guardada no navegador. Para abrir já em um dos dois, ponha
  `?foto=1` (retrato) ou `?foto=0` (3D) no endereço, antes do `#`. Em modo foto o modelo 3D do
  busto nem é baixado.
- `vendor/`: `mqtt.min.js` (MQTT.js 5.16.1, MIT), `qrcode.js` (qrcode-generator 1.5.2, MIT) e
  `model-viewer-umd.min.js` (@google/model-viewer 4.4.0, Apache-2.0).
- `img/ambiente-prolog.webp`: a captura do ambiente, tirada do material.

## O que foi conferido e o que não foi

Conferido no navegador (Chromium), em 20 e 21/11/2026: os 61 slides sem estouro de texto; o modo
organizar com arrasto de verdade, botões, teclado, desfazer, ordem original e ordem guardada após
recarregar; o quiz com a tela do apresentador e dois celulares simulados pelo serviço público real
(entrada, respostas, pontuação, pódio, remoção de jogador); o controle pelo celular (avançar,
voltar, slide atual). Em 21/11, depois das estampas: os 61 slides medidos de novo (nenhum texto
estourando, nenhuma imagem quebrada), a apresentação percorrida do começo ao fim e o modo
organizar aberto e fechado. O quiz e o controle não foram refeitos depois das estampas (os
arquivos deles não mudaram). Em 21/11, depois da página de Londres: a abertura pela porta com
clique, com `Enter`, com `Esc` e pelo caminho do botão Avançar do celular; as teclas da
apresentação presas enquanto a abertura está na tela; as figurinhas dos 61 slides medidas
(nenhuma sobre texto ou imagem); clicar e arrastar figurinha; o modo organizar aberto e fechado;
janela 16:9 e janela quase quadrada. Não conferido: celular de verdade lendo o QR code (depende de publicar),
Safari e Firefox, projetor, a sala cheia (o teste foi com dois jogadores), a abertura pelo
celular de verdade e o movimento reduzido por emulação do sistema.


## Cópia com simulações do SWISH

Base: https://github.com/andreybueno-git/flashclip-sherlock-natal . Mantidos o visual, os créditos e os 71 slides. Treze demonstrações exibem editor, consulta e resultado em imagens vetoriais legíveis. As imagens são simulações didáticas, não capturas de uma sessão real. Nas consultas com várias respostas, as soluções estão reunidas para explicação.
