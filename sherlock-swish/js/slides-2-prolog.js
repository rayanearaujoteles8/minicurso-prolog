/* Parte 2 do material: introdução ao Prolog (fatos). Texto fiel ao material básico do FlashClip. */
(function () {
  'use strict';
  var AMBIENTE = 'swish.swi-prolog.org';   /* o grupo trocou o ambiente próprio pelo SWISH (30/11) */
  window.FLASHCLIP_AMBIENTE = AMBIENTE;

  cena('parte2', {
    titulo: 'Parte 2: Introdução ao Prolog',
    corpo: `
      <div class="parte">
        <span class="parte__emblema" data-e>${icone('guirlanda')}<b>2</b></span>
        <div class="parte__texto">
          <p class="kicker" data-e>Parte 2</p>
          <h1 data-e>Introdução ao Prolog</h1>
          <span class="floreio" data-e>${icone('floreio')}</span>
          <p class="sub" data-e>Dar pistas e regras a um detetive e deixar o computador descobrir a resposta.</p>
        </div>
        ${ARTE.gravura({ w: 1700, h: 300, classe: 'parte__faixa', lua: [300, 92, 58], torre: .78, semente: 221 })}
      </div>`
  });

  folha('ambiente', {
    kicker: 'Mão na massa · Onde vamos escrever', titulo: 'SWISH Prolog', classe: 'folha--swish',
    corpo: `
      <p class="lead">Um ambiente pronto, direto no navegador. <b>Sem instalar nada.</b></p>
      <div class="endereco">
        <p class="rotulo">Abra no navegador</p>
        <p class="endereco__url">${AMBIENTE}</p>
        <span class="qr endereco__qr" data-qr="https://${AMBIENTE}/"></span>
      </div>
      <ol class="grade g3 endereco__passos">
        <li><span class="num">1</span><p>Abra o link no navegador.</p></li>
        <li><span class="num">2</span><p>Clique em <b>Program</b> para abrir o caderno.</p></li>
        <li><span class="num">3</span><p>Para perguntar, clique em <b>Run!</b></p></li>
      </ol>`
  });

  /* O mesmo formato do slide "Editor, execução e resultado" do minicurso de Java. */
  folha('ambiente-tela', {
    kicker: 'Mão na massa · SWISH Prolog', titulo: 'Onde escrever, perguntar e ver a resposta', longo: true,
    corpo: `
      <div class="swish swish--guia">
        <figure class="swish__tela"><img src="img/swish.webp" width="2000" height="1200" alt="Tela do SWISH com três áreas destacadas: 1, à esquerda, escreva fatos e regras; 2, embaixo à direita, faça sua pergunta e clique em Run; 3, acima da pergunta, veja a resposta.">
          <i class="swish__alvo swish__alvo--1"><b>1 · Fatos e regras</b></i>
          <i class="swish__alvo swish__alvo--2"><b>2 · Sua pergunta</b></i>
          <i class="swish__alvo swish__alvo--3"><b>3 · Sua resposta</b></i>
        </figure>
        <div class="swish__partes">
          <div class="cartao parte-1"><h3>1 · Escreva aqui</h3><p>Aqui você coloca os <strong>fatos e as regras.</strong></p></div>
          <div class="cartao parte-2"><h3>2 · Pergunte aqui</h3><p>Aqui você faz a <strong>sua pergunta.</strong> Depois, clique em <strong>Run!</strong></p></div>
          <div class="cartao parte-3"><h3>3 · Veja aqui</h3><p>Aqui aparece a <strong>resposta do Prolog.</strong></p></div>
        </div>
      </div>`
  });

  /* Primeiro print: o Hello World que "tira a maldição" de quem começa uma linguagem nova. */
  folha('desafio-hello', {
    kicker: 'Desafio · Primeiro print', titulo: 'Quebre a maldição do Hello World', selo: 'aula', classe: 'desafio', tempo: 90,
    corpo: `
      <p class="lead">Diz a lenda: quem começa uma linguagem nova sem escrever <b>Hello World</b> fica amaldiçoado. No SWISH, faça o Prolog mostrar essa frase na tela.</p>
      ${nota('Dica', '<code class="pl">writeln</code> mostra um texto na tela e já pula para a linha de baixo. O texto vai entre aspas simples.')}
      <div class="lado lado--50 topo">
        <div class="pilha" data-passo="1">
          <p class="sub">Na pergunta (2)</p>
          <figure class="codigo codigo--terminal codigo--medio"><pre><span class="ln"><span class="t-op">?-</span> <span class="t-pred">writeln</span><span class="t-pt">(</span>'Hello World'<span class="t-pt">).</span></span></pre></figure>
        </div>
        <div class="pilha" data-passo="2">
          <p class="sub">Na resposta (3)</p>
          ${bloco('Hello World\ntrue.', { classe: 'codigo--terminal codigo--medio', cru: true })}
        </div>
      </div>`
  });

  folha('fatos', {
    estampa: 'caderno',
    kicker: 'Prolog · Fatos', titulo: 'Construindo fatos',
    corpo: `
      <p class="lead">Um fato é uma <b>verdade absoluta</b> que você conta para o computador, como escrever anotações num caderno.</p>
      <p>A estrutura básica de um fato segue sempre este formato:</p>
      ${bloco('predicado(argumento1, argumento2).', { classe: 'codigo--grande' })}`
  });

  folha('estrutura', {
    estampa: 'relogio',
    kicker: 'Prolog · Fatos', titulo: 'Destrinchando a estrutura',
    corpo: `
      <figure class="codigo codigo--grande anatomia"><pre><span class="ln"><span class="parte-f pf1">predicado</span>(<span class="parte-f pf2">argumento1, argumento2</span>)<span class="parte-f pf3">.</span></span></pre></figure>
      <div class="grade g3">
        <div class="cartao an1" data-passo="1"><h3><code class="pl">predicado</code></h3><p>A relação ou a categoria. Ex.: <code class="pl">gosta</code>, <code class="pl">pai</code>, <code class="pl">gato</code>.</p></div>
        <div class="cartao an2" data-passo="2"><h3><code class="pl">argumentos</code></h3><p>Os elementos envolvidos. Ex.: <code class="pl">maria</code>, <code class="pl">pizza</code>.</p></div>
        <div class="cartao an3" data-passo="3"><h3>ponto final</h3><p>Obrigatório! Todo fato termina com um ponto, igual a uma frase finalizada.</p></div>
      </div>`
  });

  function ff(frase, fato, n) {
    return '<li><span class="ff__frase">' + frase + '</span><span class="ff__seta" aria-hidden="true"></span><span class="ff__fato" data-passo="' + n + '">' + pl(fato) + '</span></li>';
  }
  folha('frase-fato', {
    estampa: 'gato',
    kicker: 'Fatos · Exemplos práticos', titulo: 'Da frase ao fato', selo: 'aula',
    corpo: `
      <ul class="ff">
        ${ff('Maria gosta de pizza', 'gosta(maria, pizza).', 1)}
        ${ff('O Carlos é pai da Ana', 'pai(carlos, ana).', 2)}
        ${ff('O céu é azul', 'cor(ceu, azul).', 3)}
        ${ff('O Garfield é um gato', 'gato(garfield).', 4)}
      </ul>`
  });

  folha('maiuscula', {
    estampa: 'tipos-moveis',
    kicker: 'Fatos · Maiúsculas e minúsculas', titulo: 'Maiúscula ou minúscula?', selo: 'aula',
    corpo: `
      <p class="lead">No Prolog, o uso de maiúsculas e minúsculas faz toda a diferença.</p>
      <div class="grade g2">
        <div class="cartao">
          <p class="sub">Começou com minúscula</p>
          <p class="amostras amostras--atomo"><code>maria</code><code>pizza</code><code>carlos</code></p>
          <p>O Prolog entende que é um <b>nome fixo</b>: um dado real, um fato.</p>
        </div>
        <div class="cartao">
          <p class="sub">Começou com maiúscula</p>
          <p class="amostras amostras--var"><code>Maria</code><code>X</code><code>Pessoa</code></p>
          <p>O Prolog entende que é uma <b>variável</b>: uma incógnita que ele precisa descobrir.</p>
        </div>
      </div>`
  });

  /* Pedido do grupo (Rayane): falar sobre comentário em Prolog. O caderno do caso já abre com um. */
  function ln(html) { return '<span class="ln">' + html + '</span>'; }
  folha('comentarios', {
    kicker: 'Prolog · Comentários', titulo: 'Anotações que o Prolog ignora', selo: 'aula',
    corpo: `
      <p class="lead">Um <b>comentário</b> é um recado para quem lê o código. O Prolog pula esse trecho e não o executa.</p>
      <div class="lado lado--40 comentarios">
        <ul class="pilha">
          <li class="cartao"><h3><code class="pl">%</code> uma linha</h3><p>Tudo o que vem depois do <code class="pl">%</code>, até o fim da linha, é comentário.</p></li>
          <li class="cartao"><h3><code class="pl">/* … */</code> várias linhas</h3><p>Tudo o que fica entre <code class="pl">/*</code> e <code class="pl">*/</code> é comentário, mesmo ocupando várias linhas.</p></li>
        </ul>
        <figure class="codigo codigo--medio"><figcaption class="codigo__rotulo">No caderno</figcaption><pre>${[
          ln('<span class="t-c">% Caderno do caso: A noite do crime</span>'),
          ln('&nbsp;'),
          ln('<span class="t-pred">gosta</span><span class="t-pt">(</span>ana<span class="t-pt">,</span> pizza<span class="t-pt">).</span>  <span class="t-c">% pista 1</span>'),
          ln('&nbsp;'),
          ln('<span class="t-c">/* Onde cada um estava</span>'),
          ln('<span class="t-c">   na noite da festa */</span>'),
          ln('<span class="t-pred">estava</span><span class="t-pt">(</span>leo<span class="t-pt">,</span> cozinha<span class="t-pt">).</span>')
        ].join('')}</pre></figure>
      </div>`
  });

  folha('desafio-fatos', {
    kicker: 'Desafio 3 · Fatos', titulo: 'Transforme a frase em fato', selo: 'aula', classe: 'desafio', tempo: 120,
    corpo: '<p class="lead">Escreva cada frase em Prolog. Cuidado com as minúsculas e o ponto final.</p>' + desafios([
      ['A Júlia gosta de música', pl('gosta(julia, musica).')],
      ['O Rex é um cachorro', pl('cachorro(rex).')],
      ['O Paulo é pai da Lia', pl('pai(paulo, lia).')],
      ['A grama é verde', pl('cor(grama, verde).')]
    ])
  });

  /* Operadores numéricos: tabela que o Pedro mandou. Todos os exemplos foram rodados no SWI-Prolog. */
  function op(simbolo, nome, conta) {
    return '<tr><th scope="row">' + pl(simbolo, true) + '</th><td>' + nome + '</td><td>' + pl(conta, true) + ' <b class="op__v">true</b></td></tr>';
  }
  folha('operadores', {
    kicker: 'Prolog · Operadores numéricos', titulo: 'Operadores de comparação aritmética', longo: true,
    corpo: `
      <p>Estes operadores <b>avaliam os dois lados</b> como expressões aritméticas antes de comparar.</p>
      <table class="op"><thead><tr><th>Operador</th><th>Significado</th><th>Exemplo em Prolog</th></tr></thead><tbody>
        ${op('=:=', 'Matematicamente igual', '2 + 3 =:= 5.')}
        ${op('=\\=', 'Matematicamente diferente', '2 + 3 =\\= 6.')}
        ${op('<', 'Menor que', '3 + 1 < 10.')}
        ${op('>', 'Maior que', '10 > 2 * 3.')}
        ${op('=<', 'Menor ou igual a <em>(é ' + pl('=<', true) + ', não ' + pl('<=', true) + ')</em>', '5 =< 5.')}
        ${op('>=', 'Maior ou igual a', '8 >= 5.')}
      </tbody></table>`
  });

  folha('operadores-igual', {
    kicker: 'Prolog · Operadores numéricos', titulo: 'Igual na conta ou igual na forma?', longo: true,
    corpo: `
      <div class="comparacao-clara">
        <article class="comparacao-clara__painel">
          <h3>Faz a conta</h3>
          <p class="comparacao-clara__intro">Primeiro calcula: <strong>2 + 3 vira 5.</strong></p>
          <div class="comparacao-clara__exemplo"><p>Os valores são iguais?</p><div>${pl('2 + 3 =:= 5.', true)}<b class="comparacao-clara__resultado">true</b></div></div>
          <div class="comparacao-clara__exemplo"><p>Os valores são diferentes?</p><div>${pl('2 + 3 =\\= 5.', true)}<b class="comparacao-clara__resultado comparacao-clara__resultado--nao">false</b></div></div>
        </article>
        <article class="comparacao-clara__painel">
          <h3>Não faz a conta</h3>
          <p class="comparacao-clara__intro">Compara os termos: <strong>2 + 3 e 5.</strong></p>
          <div class="comparacao-clara__exemplo"><p>Os termos podem unificar?</p><div>${pl('2 + 3 = 5.', true)}<b class="comparacao-clara__resultado comparacao-clara__resultado--nao">false</b></div></div>
          <div class="comparacao-clara__exemplo"><p>Os termos não unificam?</p><div>${pl('2 + 3 \\= 5.', true)}<b class="comparacao-clara__resultado">true</b></div></div>
        </article>
      </div>
      <p class="comparacao-clara__lembrete"><strong>Lembre:</strong> os operadores aritméticos calculam; <code>=</code> e <code>\\=</code> não calculam.</p>`
  });

  folha('desafio-operadores', {
    kicker: 'Desafio 4 · Operadores', titulo: 'true ou false?', classe: 'desafio', tempo: 90,
    corpo: '<p class="lead">O que o Prolog responde em cada linha?</p>' + desafios([
      [pl('4 * 2 =:= 8.', true), '<b class="op__v">true</b> 8 é igual a 8'],
      [pl('10 =\\= 5 + 5.', true), '<b class="op__v op__v--nao">false</b> 10 e 10 são iguais'],
      [pl('7 =< 7.', true), '<b class="op__v">true</b> menor <em>ou igual</em>'],
      [pl('3 * 3 > 10.', true), '<b class="op__v op__v--nao">false</b> 9 não é maior que 10'],
      [pl('6 = 4 + 2.', true), '<b class="op__v op__v--nao">false</b> o = não faz a conta']
    ])
  });

  folha('dois-tipos', {
    estampa: 'carimbos',
    kicker: 'Antes de começar', titulo: 'Dois tipos de slide',
    corpo: `
      <div class="grade g2 tipos-selo">
        <div class="cartao"><span class="selo selo--aula">Exemplo de aula</span><p>Explica um conceito com personagens soltos, como Maria, Carlos e Garfield. Não faz parte do caso.</p></div>
        <div class="cartao"><span class="selo selo--caso">A noite do crime</span><p>É a atividade central. As pistas são sempre as mesmas, do começo ao fim da aula.</p></div>
      </div>
      ${nota('Dica', 'procure o selo no canto superior direito de cada slide.')}`
  });
})();
