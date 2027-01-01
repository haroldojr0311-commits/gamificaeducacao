# Ferramentas do portal Gamefica Ação Matemática

O site é UM só: `index.html` (login, jogos, turmas e notas, administração).
Os alunos usam `turma/jogar.html?a=CÓDIGO` (link gerado na aba "Turmas e notas").

## Como funciona a proteção
- Contas e sessões ficam no Supabase (projeto "Gamefica teste").
  - `perfis`: quem pode entrar (papel admin/assinante, ativo, validade).
  - `sessoes`: um aparelho por conta. Ao entrar em outro aparelho, o anterior é desconectado.
  - `acessos`: histórico de entradas e desconexões (aparece na aba Administração).
- Os jogos ficam CIFRADOS em `protegido/<id>.json`. Só a função `jogo` do Supabase
  (que guarda a chave privada na tabela `segredos`) consegue abrir, e só para:
  - conta ativa com a sessão válida; ou
  - aluno com o código de uma atividade aberta.
- A função `admin-contas` cria contas, troca senhas e exclui contas (só para o administrador).
- Login sem @ vira `login@contas.gamefica.example.com` (nenhum e-mail é enviado).

## Publicar um jogo novo ou atualizado
1. `node _ferramentas/proteger.mjs <id> <arquivo.html>` (embute a ponte e cifra).
2. Acrescente/atualize o item em `turma/jogos.js` (nome, tema, desc, emoji, cor; `ferramenta: true` para ferramentas).
3. Para o jogo mandar nota na turma, ele deve chamar `GAMIFICA.enviar(acertos, total, pontos)` ao terminar
   (veja `_ferramentas/ponte-portal.js`). Dentro do portal o jogo abre em "modo livre" (`#livre`) e não envia nota.

## Checklist a cada jogo, simulador ou ferramenta nova (sempre, sem esperar pedido)
1. Cifrar: `node _ferramentas/proteger.mjs <id> <arquivo.html>`.
   **Obrigatório, no mesmo momento:** salvar o HTML original no Drive do professor, em HTMLs > "Site - versões publicadas" (pasta 1nD-UoPJsIp9FTZlMKbfHyHO3qZvTplyO), com o nome `<id>.html`. Vale para item novo e para alteração. Sem isso o jogo não pode ser corrigido depois. Nunca pedir os arquivos ao professor.
2. `turma/jogos.js`: nome, tema (assunto, nunca a etapa), desc, emoji, cor, nivel (Fundamental 1, Fundamental 2, Ensino Médio, Superior),
   conteudo (obrigatório para jogos e simuladores), bncc quando houver código claro, tipo/ferramenta.
3. Conteúdo novo? Acrescentar em `ICONE_CONTEUDO` e `ORDEM_CONTEUDOS` no `index.html`.
4. Jogo e simulador atribuíveis devem chamar `GAMIFICA.enviar(acertos, total, pontos)` ao terminar.
5. Novidade em `turma/novidades.json` (data, hora, titulo, texto, link, jogo). A hora é a hora REAL da publicação no horário de Brasília: use `TZ=America/Sao_Paulo date +%H:%M` no momento do commit (nunca estimar).
6. Trocar o `?v=` do jogos.js no `index.html` e a VERSAO do `sw.js`.
7. `python3 _ferramentas/gerar_paginas.py`: gera catálogo, sitemap, contagens e rodapé e CONFERE o catálogo.
   Se aparecer "⚠ PENDÊNCIAS", corrigir antes de publicar.

## Arquivos antigos
- `portal-antigo-cifrado.html`: o portal anterior (login no navegador), guardado só como cópia de segurança.
- `portal-fonte.html`, `construir.py`, `correio.mjs`: ferramentas do portal antigo (não usadas pelo site novo).
- Ao mudar `turma/jogos.js`, troque o `?v=` na linha do `index.html` que carrega o jogos.js (evita cartão antigo no cache).
- `publicados.json`: arquivos da pasta HTMLs do professor que já foram publicados.

## Retomar o jogo depois de recarregar (aluno)
- A página do aluno guarda nome, turma e o estado da tentativa (localStorage, por atividade) e mostra "Continuar a atividade".
- Para o jogo voltar exatamente de onde parou, ele precisa chamar `GAMIFICA.salvarEstado({...})` a cada fase/pergunta e,
  ao abrir, ler `GAMIFICA.estado` (via `GAMIFICA.aoReceberAluno`). Jogos sem isso reabrem do início.
- Ao enviar a nota, a página mostra os parabéns com mensagem de incentivo conforme a nota.

## Capturas de tela dos cartões
- Imagem real da atividade em `capturas/<id>.webp` (640×400). O catálogo (`gerar_paginas.py`) usa sozinho quando o arquivo existe.
- Na página inicial e no portal, acrescente o id em `CAPTURAS` no `index.html`.
- Página "Sobre" (`sobre.html`, foto em `sobre-foto.jpg`) é gerada pelo `gerar_paginas.py`.

## Catálogo: busca e imagens de compartilhamento (nov/2026)
- O catálogo tem busca (nome, tema, conteúdo, descrição, BNCC), sem acento e aceitando singular/plural. Endereço com busca: `catalogo/?q=frações`.
- `gerar_paginas.py` cria sozinho `og/<id>.png` para quem ainda não tem imagem de compartilhamento (precisa do Pillow).
- Os cartões mostram no máximo 3 linhas de descrição; o texto completo fica na página da atividade.

## Páginas para o Google (dez/2026)
- `gerar_paginas.py` também gera `catalogo/conteudo/<tema>.html`, `catalogo/etapa/<etapa>.html` e `dicas/` (artigos), e põe tudo no sitemap.
- Conteúdo novo? Escreva o texto de apresentação dele em `INTRO_CONT` no `gerar_paginas.py` (o script avisa com ⚠ se faltar).
- Nunca usar tráfego, cliques ou buscas automáticas: é spam pelas regras do Google e derruba o site.
- Artigos de dicas: acrescente uma tupla no fim de `ARTIGOS` em `gerar_paginas.py`:
  (slug, título, tema, descrição até 160 caracteres, html do corpo, [ids de 4 a 6 jogos de turma/jogos.js], 'AAAA-MM-DD').
  O índice `dicas/` mostra os mais recentes primeiro.

## Livros digitais: zoom e tela cheia (dez/2026)
- `turma/livro-leitor.js` dá a todos os livros a pinça para zoom, o toque duplo, a tela cheia (inclusive no iPhone) e a tela de proteção sem falso alarme.
  O `index.html` (função `prepararLivro`) embute esse arquivo sozinho em todo item com id `livro-...`. Livro novo não precisa de nada a mais,
  desde que use o mesmo leitor (precisa ter `function largura(){`, `desenhar()`, `ir()`, `atual`, `#palco`, `#folha`, `#cv`, `#barra`).
- As partes das páginas seguem `livro-mnN-XX` (N de 1 a 99; 4 = Cálculo, 5 = Da Média à Decisão, 10 = Da Média ao Cuidado, 11 = Dez Dedos, Mil Ideias, 12 = A Peça que Faltava, 13 = No Limite do Lucro, 14 = A Curva que Sustenta, 15 = Antes de Ligar a Tela, 16 = A Primeira Carteira, 17 = Papelão, Barbante e Pi, 18 = Matemática em Níveis 5º ano, 19 = Matemática em Níveis 4º ano, 20 = Matemática em Níveis 3º ano, 21 = Matemática em Níveis 2º ano, 22 = Matemática em Níveis 1º ano, 23 = A Primeira Carteira, Guia do Professor; próximo livro: 24). Ao mudar o `livro-leitor.js`, aumente o `?v=` em `prepararLivro`.

## Grupos, livros, trilhas e Crie o Seu (31/12/2026)
- `window.GRUPOS` (fim de `turma/jogos.js`): itens parecidos em UM cartão (memória, Última Carta, Jornada, Cidadão, OLITEF, Saúde, QR Code). Os ids dos itens continuam em `JOGOS` e nas tarefas; nunca apagar. Capa do grupo: `capturas/<grupo>.webp`.
- Livros usam `tipo: "livro"` (aba própria) e não entram no total de atividades.
- `turma/trilhas.js`: sequências por ano e bimestre; alimenta a aba "Comece aqui" e `comece-aqui.html`. Trocar o `?v=` junto com o do jogos.js.
- `crie-o-seu`: as perguntas vão em `atividades.perguntas` (jsonb) e o aluno recebe pela função `perguntas_da_atividade(codigo)`. `turma/jogar.html` injeta em `window.__QUIZ_TAREFA`.
- Relatório por habilidade: `habilidadesDaTurma` no `index.html`; usa o campo `bncc` de cada item, por isso mantenha os códigos em dia.
- Nomes: não usar marcas de terceiros (UNO, OLITEF como título, FGV) em itens novos.
- Códigos da BNCC: textos oficiais em `_ferramentas/bncc-codigos.json` (fonte: pacote @bncc/dados 0.7.0, extraído dos arquivos do MEC). Ler o texto antes de marcar; só marcar o que o jogo realmente trabalha. O gerador acusa código inexistente. Não há habilidade da BNCC para matrizes, vetores, derivada e integral.
