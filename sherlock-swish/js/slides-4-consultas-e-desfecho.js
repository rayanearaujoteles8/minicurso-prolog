/* Consultas, a solução do caso e o fechamento. Texto fiel ao material básico do FlashClip. */
(function () {
  'use strict';
  var AMBIENTE = window.FLASHCLIP_AMBIENTE;

  function term(rotulo, src, passos, extra) {
    return bloco(src, { rotulo: rotulo, classe: 'codigo--terminal ' + (extra || ''), passos: passos });
  }
  function qa(pergunta, consulta, resposta, comentario, n) {
    return '<div class="cartao qa">' +
      '<p class="sub">Você pergunta</p><p class="qa__fala">' + pergunta + '</p>' + term('', consulta) +
      '<div class="qa__resp" data-passo="' + n + '"><p class="sub">Prolog responde</p>' +
      '<p class="qa__r">' + pl(resposta) + (comentario ? ' <span>' + comentario + '</span>' : '') + '</p></div></div>';
  }

  folha('desafio-consulta', {
    kicker: 'Desafio 7 · Consultas', titulo: 'O que o Prolog responde?', selo: 'aula', classe: 'desafio', tempo: 120,
    corpo: `
      <div class="lado lado--40 dconsulta">
        ${bloco('gosta(maria, pizza).\ngosta(joao, pizza).\ngosta(ana, salada).\n\nfeliz(X) :-\n  gosta(X, pizza).', { rotulo: 'No programa', classe: 'codigo--caderno codigo--denso' })}
        ${desafios([
          [pl('?- feliz(ana).'), pl('false')],
          [pl('?- feliz(maria).'), pl('true')],
          [pl('?- gosta(Quem, salada).'), pl('Quem = ana')],
          [pl('?- gosta(ana, Comida).'), pl('Comida = salada')]
        ], 'dlista--pilha')}
      </div>`
  });

  function par(sub, a, b, frase) {
    return '<div class="cartao grupo"><p class="sub">' + sub + '</p><div class="grupo__rostos">' + icone('retrato-' + a, 'retrato') + icone('retrato-' + b, 'retrato') + '</div><h3>' + frase + '</h3></div>';
  }
  folha('impasse', {
    estampa: 'placa',
    kicker: 'O caso · O impasse', titulo: 'O impasse', selo: 'caso',
    corpo: `
      <div class="grade g2">
        ${par('Gostam de pizza', 'ana', 'leo', 'Ana e Leo')}
        ${par('Estavam na cozinha', 'leo', 'bia', 'Leo e Bia')}
      </div>
      ${nota('E agora?', 'uma pergunta sozinha não resolve o caso.')}`
  });

  folha('regra-culpado', {
    estampa: 'algemas',
    kicker: 'O caso · Passo 2 · Regras', titulo: 'A regra do culpado', selo: 'caso',
    corpo: `
      <p class="lead">É culpado <b>SE</b> gosta de pizza <b>E</b> estava na cozinha.</p>
      ${bloco(window.FLASHCLIP_CASO.regra, { classe: 'codigo--medio' })}
      <div class="grade g3 legenda">
        <div class="cartao"><code class="pl">culpado(P)</code><span>a conclusão</span></div>
        <div class="cartao"><code class="pl simbolo">:-</code><span>quer dizer: <b>se</b></span></div>
        <div class="cartao"><code class="pl simbolo">,</code><span>quer dizer: <b>e</b></span></div>
      </div>
      <p class="leia">Leia: “P é culpado se P gosta de pizza e P estava na cozinha.”</p>`
  });

  var P = '<span class="pino t-var">P</span>';
  folha('mesma-letra', {
    estampa: 'fio',
    kicker: 'O caso · Passo 2 · Regras', titulo: 'A mesma letra, a mesma pessoa', selo: 'caso',
    etapas: 1,
    corpo: `
      <figure class="codigo codigo--medio fios"><pre><span class="ln"><span class="fio fio--1" aria-hidden="true"></span><span class="fio fio--2" aria-hidden="true"></span><span class="t-pred">culpado</span>(${P}) <span class="t-op">:-</span> <span class="t-pred">gosta</span>(${P}, pizza), <span class="t-pred">estava</span>(${P}, cozinha).</span></pre></figure>
      <p class="lead">O ${pl('P')} aparece três vezes.<br><b>É sempre a mesma pessoa.</b></p>
      ${nota('Por quê', 'tem que ser a mesma pessoa gostando de pizza e estando na cozinha.')}`
  });

  function teste(nome, gosta, estava, veredito, n) {
    var t1 = '<li class="teste teste--' + (gosta ? 'sim' : 'nao') + '">' + pl('gosta(' + nome + ', pizza)') + '<b></b></li>';
    var t2 = estava === null
      ? '<li class="teste teste--pulo"><span>nem precisa conferir a cozinha</span></li>'
      : '<li class="teste teste--' + (estava ? 'sim' : 'nao') + ' teste--2">' + pl('estava(' + nome + ', cozinha)') + '<b></b></li>';
    return '<li class="cartao deduz deduz--' + (gosta && estava ? 'culpado' : 'fora') + '" data-passo="' + n + '">' +
      icone('retrato-' + nome, 'retrato') +
      '<div><p class="deduz__quem">' + pl('Quem = ' + nome) + '</p><ul>' + t1 + t2 + '</ul><p class="deduz__v">' + veredito + '</p></div></li>';
  }
  folha('combinada', {
    kicker: 'O caso · Passo 3 · Consultas', titulo: 'Uma pergunta combinada', selo: 'caso',
    etapas: 3,
    corpo: `
      <p class="lead lead--menor">A vírgula também vale nas consultas: gosta de pizza <b>E</b> estava na cozinha.</p>
      <div class="lado lado--62 topo">
        ${term('No SWISH', '?- gosta(Quem, pizza), estava(Quem, cozinha).\nQuem = leo ;\nfalse.', [0, 2, 3], 'codigo--denso')}
        ${nota('Por quê', 'o Prolog guarda o valor de <code class="pl">Quem</code> e confere as duas pistas. Só o Leo passa nos dois testes.', ' data-passo="3"')}
      </div>
      <ol class="grade g3 deducao">
        ${teste('ana', true, false, 'descartada', 1)}
        ${teste('leo', true, true, 'passa nos dois testes', 2)}
        ${teste('bia', false, null, 'descartada', 3)}
      </ol>`
  });

  cena('resolvido', {
    titulo: 'Caso resolvido: foi o Leo',
    etapas: 1,
    corpo: `
      <div class="resolvido">
        <div class="resolvido__texto">
          <p class="kicker" data-e>Caso resolvido</p>
          <h1 data-passo="1">Foi o Leo</h1>
          <figure class="codigo codigo--terminal codigo--grande" data-e><pre><span class="ln"><span class="t-op">?-</span> <span class="t-pred">culpado</span>(<span class="t-var">Quem</span>).</span><span class="ln" data-passo="1"><span class="t-var">Quem</span> = leo.</span></pre></figure>
          <p class="sub" data-passo="1">Demos as pistas e a regra. O computador concluiu sozinho.</p>
        </div>
        <div class="resolvido__retrato" data-passo="1" aria-hidden="true">
          ${icone('retrato-leo', 'retrato')}
          <span class="carimbo">${icone('lacre')}<b>Caso<br>resolvido</b></span>
          <span class="resolvido__prova">${icone('pizza', 'resolvido__pizza')}<div class="tres-d" data-3d="pizza"></div></span>
        </div>
      </div>`
  });

  folha('desafio-final', {
    estampa: 'kit-detetive',
    kicker: 'Desafio final', titulo: 'Agora o detetive é você', selo: 'caso', classe: 'desafio', tempo: 180,
    corpo: `
      <div class="lado lado--50 topo">
        <div class="pilha">
          <p>Acrescente duas pistas com o seu nome:</p>
          ${bloco('gosta(seu_nome, pizza).\nestava(seu_nome, cozinha).', { classe: 'codigo--medio' })}
        </div>
        <div class="pilha">
          <p>Depois pergunte de novo:</p>
          ${term('', '?- culpado(Quem).', null, 'codigo--medio')}
        </div>
      </div>
      ${nota('Dica', 'nome em minúscula, sem acento e sem espaço. Use <code class="pl">_</code> para juntar palavras: <code class="pl">maria_clara</code>.')}`
  });

  folha('resultado-final', {
    estampa: 'envelopes',
    kicker: 'Desafio final · Resultado', titulo: 'A regra é a mesma, a resposta mudou', selo: 'caso', longo: true,
    corpo: `
      <div class="grade g2 antes-depois">
        <div class="cartao"><p class="sub">Antes</p>${term('', 'Quem = leo', null, 'codigo--medio')}</div>
        <div class="cartao cartao--forte"><p class="sub">Depois</p>${term('', 'Quem = leo\nQuem = seu_nome', null, 'codigo--medio')}</div>
      </div>
      ${nota('Por quê', 'ninguém mexeu na regra. Só acrescentamos pistas.')}`
  });

  folha('fechar', {
    estampa: 'violino',
    kicker: 'Para fechar', titulo: 'O que aprendemos hoje',
    corpo: `
      <ol class="fecho">
        <li><span class="num">1</span><div><h3>Fato</h3><p>Uma pista.</p></div>${bloco('gosta(ana, pizza).', { classe: 'codigo--denso' })}</li>
        <li><span class="num">2</span><div><h3>Regra</h3><p>Uma conclusão.</p></div>${bloco(window.FLASHCLIP_CASO.regra, { classe: 'codigo--denso' })}</li>
        <li><span class="num">3</span><div><h3>Consulta</h3><p>Uma pergunta.</p></div>${term('', '?- culpado(Quem).', null, 'codigo--denso')}</li>
      </ol>`
  });

  folha('obrigado', {
    kicker: 'Caso encerrado · FlashClip', titulo: 'Obrigado pela presença!',
    corpo: `
      <div class="presenca-final">
        <div class="presenca-final__texto">
          <p class="presenca-final__chamada">Antes de ir, registre<br>a sua presença.</p>
          <p>Abra a câmera do celular e <strong>aponte para o QR code.</strong></p>
          <p>Preencha o formulário de <strong>presença e avaliação</strong> e selecione o minicurso <strong>Prolog.</strong></p>
          <p class="presenca-final__despedida">Obrigado por investigar com a gente.<br>Boas festas e até a próxima!</p>
        </div>
        <figure class="presenca-final__cartao">
          <a href="https://forms.gle/wE8ge9QJqmoyEGvY9" target="_blank" rel="noopener noreferrer" aria-label="Abrir formulário de presença e avaliação"><span class="presenca-final__qr" data-qr="https://forms.gle/wE8ge9QJqmoyEGvY9"></span></a>
          <figcaption>Escaneie para registrar a presença</figcaption>
          <a class="presenca-final__link" href="https://forms.gle/wE8ge9QJqmoyEGvY9" target="_blank" rel="noopener noreferrer">forms.gle/wE8ge9QJqmoyEGvY9</a>
        </figure>
      </div>`
  });
})();
