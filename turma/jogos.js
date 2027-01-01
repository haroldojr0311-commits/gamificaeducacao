// Catálogo do portal Gamifica Educação.
// Os arquivos dos jogos ficam CIFRADOS na pasta protegido/ (só o servidor abre).
// Para incluir um jogo novo: node _ferramentas/proteger.mjs <id> <arquivo.html> e acrescente um item aqui.
// cor: amarelo | coral | verde | azul | lilas | laranja
// ferramenta: true = aparece só para quem tem conta (não vira atividade de turma).
// bncc: códigos de habilidade da BNCC (Matemática) atendidos.
// tipo: "simulador" | "ferramenta" (aba onde aparece; sem tipo = Jogos). conteudo: agrupa os jogos na aba Jogos.
window.JOGOS = {
  "crie-o-seu": {
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Crie o Seu: jogos com as suas perguntas",
    tema: "Suas perguntas, qualquer matéria",
    desc: "Escreva as suas perguntas, ou cole do Word e do Excel, e use em 4 jogos: Quiz, Corrida, Caixas surpresa e Ligar os pares. Frações, potências e raízes aparecem como no livro. Dá para atribuir à turma, com explicação de cada erro, revisão no final e nota.",
    emoji: "✍️", cor: "amarelo",
    conteudo: "Desafios"
  },
  "missao-bhaskara": {
    conteudo: "Álgebra",
    bncc: ["EF09MA09"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Missão Bhaskara: os 3 cofres",
    tema: "Equação do 2º grau",
    desc: "Cada equação do 2º grau tranca um cofre com 4 travas: achar a, b e c, calcular o delta, ver quantas raízes existem e usar a fórmula de Bhaskara. São 3 cofres, do fácil ao difícil, com dica, segunda chance, resolução passo a passo e laboratório da parábola.",
    emoji: "🔐", cor: "laranja", ferramenta: false
  },
  "corrida-taxi-funcao-afim": {
    conteudo: "Funções e trigonometria",
    bncc: ["EF09MA06", "EM13MAT302", "EM13MAT401", "EM13MAT501"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Corrida de Táxi: Função Afim",
    tema: "Função do 1º grau",
    desc: "Mude a bandeirada e o preço por km, dirija o táxi e veja a reta nascer no gráfico. Compare duas empresas, descubra qual é a mais barata e resolva 12 desafios com nota: calcular a corrida, montar a função e decidir.",
    emoji: "🚕", cor: "amarelo", ferramenta: false,
    tipo: "simulador"
  },
  "brasil-em-blocos": {
    conteudo: "Geografia",
    bncc: ["EF04GE05"],
    nivel: ["Fundamental 1", "Fundamental 2"],
    nome: "Brasil em Blocos",
    tema: "Regiões, estados e capitais",
    desc: "O mapa do Brasil virou 27 blocos coloridos. O aluno toca no mapa para achar as regiões, os estados e as capitais em 15 desafios, com dica e correção na hora. Tem também um mapa falado para explorar antes de jogar.",
    emoji: "🗺️", cor: "verde", ferramenta: false
  },
  "balanca-quimica": {
    conteudo: "Química",
    bncc: ["EF09CI02", "EM13CNT101"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Balança Química",
    tema: "Balanceamento de equações químicas",
    desc: "Nenhum átomo some e nenhum aparece: aumente e diminua as moléculas até os dois lados ficarem iguais. Conte átomos, balanceie reações e chegue à fotossíntese, com as moléculas desenhadas e uma tabela que mostra o que falta.",
    emoji: "⚗️", cor: "verde", ferramenta: false
  },
  "my-day-in-english": {
    conteudo: "Língua Inglesa",
    bncc: ["EF06LI17", "EF06LI19"],
    nivel: ["Fundamental 2"],
    nome: "My Day in English",
    tema: "Rotina diária e presente simples",
    desc: "Do despertador à hora de dormir, tudo em inglês: ouça a pronúncia, reconheça as ações do dia, escolha o verbo certo e monte frases completas. São 12 desafios com nota e um dicionário falado com 16 ações.",
    emoji: "🌅", cor: "lilas", ferramenta: false
  },
  "redacao-em-apuros": {
    conteudo: "Língua Portuguesa",
    bncc: ["EF67LP32", "EF06LP11"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Redação em Apuros",
    tema: "Ortografia, crase e concordância",
    desc: "O jornal da escola vai fechar e o aluno é o revisor. Mas ou mais, mal ou mau, há ou a, os quatro porquês, crase e concordância, com truques simples para decidir e a caça à palavra errada nas frases.",
    emoji: "📰", cor: "coral", ferramenta: false
  },
  "central-encontros-mmc-mdc": {
    conteudo: "Números e operações",
    bncc: ["EF06MA06", "EF07MA01"],
    nivel: ["Fundamental 2"],
    nome: "Central dos Encontros: MMC e MDC",
    tema: "MMC e MDC",
    desc: "Dois ônibus saem juntos: quando se encontram de novo? Veja o MMC na linha do tempo, reparta materiais sem sobra com o MDC e aprenda a saber qual dos dois usar em cada problema. São 12 desafios com nota e laboratório.",
    emoji: "🚌", cor: "azul", ferramenta: false
  },
  "escala-terremotos-logaritmo": {
    conteudo: "Funções e trigonometria",
    bncc: ["EM13MAT305"],
    nivel: ["Ensino Médio", "Superior"],
    nome: "Escala dos Terremotos: Logaritmo",
    tema: "Logaritmo",
    desc: "Compare dois tremores e descubra por que um ponto a mais na magnitude balança o chão 10 vezes mais. O logaritmo aparece como uma contagem de multiplicações, com laboratório, explicação do zero e 12 desafios com nota.",
    emoji: "🌋", cor: "coral", ferramenta: false,
    tipo: "simulador"
  },
  "painel-matrizes": {
    conteudo: "Álgebra",
    nivel: ["Ensino Médio", "Superior"],
    nome: "Painel de Matrizes",
    tema: "Matrizes",
    desc: "Toda tela é uma matriz de pontos: acenda luzes com 0 e 1, gire, espelhe e inverta a imagem. Depois leia posições, some, transponha e multiplique linha com coluna, com as cores mostrando cada passo.",
    emoji: "🟩", cor: "verde", ferramenta: false
  },
  "gerador-listas": {
    conteudo: "Gerar materiais",
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Gerador de Listas de Exercícios",
    tema: "Ferramenta do professor",
    desc: "Escolha entre 20 habilidades de Matemática da BNCC, do 6º ano ao Ensino Médio, e a lista sai pronta para imprimir ou salvar em PDF. Até 4 versões com números diferentes, dificuldade do básico ao avançado e gabarito com resolução.",
    emoji: "📋", cor: "laranja", ferramenta: true,
    tipo: "ferramenta"
  },
  "livro-matematica-em-niveis-6": {
    conteudo: "Livros digitais",
    bncc: ["EF06MA01", "EF06MA02", "EF06MA03", "EF06MA04", "EF06MA05", "EF06MA06", "EF06MA07", "EF06MA08", "EF06MA09", "EF06MA10", "EF06MA11", "EF06MA12", "EF06MA13", "EF06MA14", "EF06MA15", "EF06MA16", "EF06MA17", "EF06MA18", "EF06MA19", "EF06MA20", "EF06MA21", "EF06MA22", "EF06MA23", "EF06MA24", "EF06MA25", "EF06MA26", "EF06MA27", "EF06MA28", "EF06MA29", "EF06MA30", "EF06MA31", "EF06MA32", "EF06MA33", "EF06MA34"],
    nivel: ["Fundamental 2"],
    nome: "Livro: Matemática em Níveis — 6º ano",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo do 6º ano do Ensino Fundamental, com 176 páginas: 19 capítulos sobre sistema de numeração, operações, potenciação, igualdade, múltiplos e divisores, frações, decimais, porcentagem, razão e partilha, ângulos, polígonos, plano cartesiano, prismas e pirâmides, medidas, área e volume, probabilidade, tabelas, gráficos e fluxogramas. Explicações simples, exemplos resolvidos, exercícios em 4 níveis, questões no estilo SAEB, SARESP, Prova Paulista e OBMEP, simulado geral com 60 questões, formulário, tabuada e respostas comentadas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📙", cor: "laranja", ferramenta: true,
    tipo: "livro"
  },
  "livro-matematica-em-niveis-7": {
    conteudo: "Livros digitais",
    bncc: ["EF07MA01", "EF07MA02", "EF07MA03", "EF07MA04", "EF07MA05", "EF07MA06", "EF07MA07", "EF07MA08", "EF07MA09", "EF07MA10", "EF07MA11", "EF07MA12", "EF07MA13", "EF07MA14", "EF07MA15", "EF07MA16", "EF07MA17", "EF07MA18", "EF07MA19", "EF07MA20", "EF07MA21", "EF07MA22", "EF07MA23", "EF07MA24", "EF07MA25", "EF07MA26", "EF07MA27", "EF07MA28", "EF07MA29", "EF07MA30", "EF07MA31", "EF07MA32", "EF07MA33", "EF07MA34", "EF07MA35", "EF07MA36", "EF07MA37"],
    nivel: ["Fundamental 2"],
    nome: "Livro: Matemática em Níveis — 7º ano",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo do 7º ano do Ensino Fundamental, com 192 páginas: 22 capítulos sobre mmc e mdc, números inteiros, frações, números racionais, porcentagem, razão e proporção, regra de três, sequências, equações do 1º grau, fluxogramas, ângulos, triângulos, polígonos regulares, circunferência e o número π, simetria, área, volume, probabilidade, média, pesquisa e gráfico de setores. Explicações simples, exemplos resolvidos, exercícios em 4 níveis, questões no estilo SAEB, SARESP, Prova Paulista e OBMEP, simulado geral com 60 questões, formulário, tabuada e respostas comentadas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📕", cor: "coral", ferramenta: true,
    tipo: "livro"
  },
  "livro-matematica-em-niveis-8": {
    conteudo: "Livros digitais",
    bncc: ["EF08MA01", "EF08MA02", "EF08MA03", "EF08MA04", "EF08MA05", "EF08MA06", "EF08MA07", "EF08MA08", "EF08MA09", "EF08MA10", "EF08MA11", "EF08MA12", "EF08MA13", "EF08MA14", "EF08MA15", "EF08MA16", "EF08MA17", "EF08MA18", "EF08MA19", "EF08MA20", "EF08MA21", "EF08MA22", "EF08MA23", "EF08MA24", "EF08MA25", "EF08MA26", "EF08MA27"],
    nivel: ["Fundamental 2"],
    nome: "Livro: Matemática em Níveis — 8º ano",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo do 8º ano do Ensino Fundamental, com 184 páginas: 24 capítulos sobre potências, notação científica, raízes, dízimas e fração geratriz, porcentagem, lucro e prejuízo, contagem, expressões algébricas, monômios e polinômios, equação com duas incógnitas, sistemas de equações, equações do tipo ax² = b, sequências, grandezas proporcionais, congruência de triângulos, quadriláteros, mediatriz e bissetriz, polígonos regulares, transformações geométricas, área, volume, probabilidade, média, moda e mediana, gráficos e pesquisa por amostra. Explicações simples, exemplos resolvidos, exercícios em 4 níveis, questões no estilo SAEB, SARESP, Prova Paulista e OBMEP, simulado geral com 60 questões, formulário, tabuada e respostas comentadas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📗", cor: "azul", ferramenta: true,
    tipo: "livro"
  },
  "livro-matematica-em-niveis-9": {
    conteudo: "Livros digitais",
    bncc: ["EF09MA01", "EF09MA02", "EF09MA03", "EF09MA04", "EF09MA05", "EF09MA06", "EF09MA07", "EF09MA08", "EF09MA09", "EF09MA10", "EF09MA11", "EF09MA12", "EF09MA13", "EF09MA14", "EF09MA15", "EF09MA16", "EF09MA17", "EF09MA18", "EF09MA19", "EF09MA20", "EF09MA21", "EF09MA22", "EF09MA23"],
    nivel: ["Fundamental 2"],
    nome: "Livro: Matemática em Níveis — 9º ano",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo do 9º ano do Ensino Fundamental, com 188 páginas: 26 capítulos sobre números irracionais e reais, potências e raízes, notação científica, porcentagens sucessivas e juros compostos, velocidade e densidade, proporção e escala, produtos notáveis, fatoração, equação do 2º grau, fórmula de Bhaskara, funções, função afim, função quadrática, retas paralelas, teorema de Tales, semelhança de triângulos, relações métricas, teorema de Pitágoras, distância e ponto médio, ângulos na circunferência, polígonos regulares, vistas e perspectiva, volume de prismas e cilindros, probabilidade, gráficos e pesquisa. Explicações simples, exemplos resolvidos, exercícios em 4 níveis, questões no estilo SAEB, SARESP, Prova Paulista e OBMEP, simulado geral com 60 questões, formulário, tabuada e respostas comentadas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📒", cor: "amarelo", ferramenta: true,
    tipo: "livro"
  },
  "livro-calculo-da-teoria-a-pratica": {
    conteudo: "Livros digitais",
    bncc: [],
    nivel: ["Superior"],
    nome: "Livro: Cálculo Diferencial e Integral — da Teoria à Prática",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo de Cálculo Diferencial e Integral para cursos de Engenharia, com 160 páginas: 17 capítulos que começam pela base (frações, equações e funções) e chegam a limites, derivadas, máximos e mínimos, taxas relacionadas, integrais, substituição, integração por partes, áreas, volumes e trabalho. Explicações simples com muitas figuras, exemplos resolvidos passo a passo, exercícios em 4 níveis, situações-problema das Engenharias Civil, Mecânica, de Produção, Elétrica, de Computação, Química e Ambiental, formulário e respostas comentadas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📕", cor: "coral", ferramenta: true,
    tipo: "livro"
  },
  "livro-da-media-a-decisao": {
    conteudo: "Livros digitais",
    bncc: [],
    nivel: ["Superior"],
    nome: "Livro: Da Média à Decisão — Estatística Descritiva para Ciências Sociais Aplicadas",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo de Estatística Descritiva para cursos de gestão, negócios e comunicação, com 160 páginas: 17 capítulos que começam pela base (frações, porcentagem e arredondamento) e passam por coleta de dados, tabelas de frequência, gráficos, média, mediana, moda, quartis, boxplot, desvio padrão, coeficiente de variação, tabelas cruzadas, correlação, reta de tendência e números-índice. Cálculos à mão e depois no Excel, muitas figuras, exemplos resolvidos passo a passo, exercícios em 4 níveis, situações de Administração, Contábeis, Economia, Relações Internacionais, Publicidade, Relações Públicas, Logística, Marketing e outros cursos, formulário, glossário e respostas comentadas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📗", cor: "verde", ferramenta: true,
    tipo: "livro"
  },
  "livro-da-media-ao-cuidado": {
    conteudo: "Livros digitais",
    bncc: [],
    nivel: ["Superior"],
    nome: "Livro: Da Média ao Cuidado — Bioestatística Descritiva para a Área da Saúde",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo de Bioestatística Descritiva para os cursos da área da saúde, com 168 páginas: 18 capítulos que começam pela base (frações, porcentagem e taxas) e passam por coleta de dados e ética, tabelas de frequência, gráficos, média, mediana, moda, quartis, percentis, boxplot, desvio padrão, coeficiente de variação, tabelas cruzadas, risco relativo, correlação, reta de tendência, indicadores de saúde (prevalência, incidência, mortalidade e letalidade) e testes diagnósticos (sensibilidade e especificidade). Cálculos à mão e depois no Excel, muitas figuras, exemplos resolvidos passo a passo, exercícios em 4 níveis, situações de Enfermagem, Fisioterapia, Educação Física, Farmácia, Nutrição, Biomedicina, Medicina Veterinária e Ciências Biológicas, formulário, glossário e respostas comentadas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "🧬", cor: "azul", ferramenta: true,
    tipo: "livro"
  },
  "livro-dez-dedos-mil-ideias": {
    conteudo: "Livros digitais",
    bncc: [],
    nivel: ["Superior"],
    nome: "Livro: Dez Dedos, Mil Ideias — Matemática para o Curso de Pedagogia",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo de Matemática para o curso de Pedagogia, com 172 páginas e 18 capítulos. Cada capítulo tem duas partes: na primeira, o futuro professor aprende a matemática e entende o porquê das regras; na segunda, aprende a ensiná-la às crianças da Educação Infantil e do 1º ao 5º ano. Construção do número, sistema decimal, quatro operações, resolução de problemas, frações, decimais, porcentagem, medidas, tempo e dinheiro, geometria, perímetro e área, padrões, gráficos e probabilidade, educação financeira, jogos, inclusão e avaliação. Traz exemplos resolvidos, exercícios em 4 níveis, análise de erros das crianças, oficinas, quadros para planejar, mapa da BNCC, glossário e respostas comentadas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "🖐️", cor: "azul", ferramenta: true,
    tipo: "livro"
  },
  "livro-a-peca-que-faltava": {
    conteudo: "Livros digitais",
    bncc: [],
    nivel: ["Superior"],
    nome: "Livro: A Peça que Faltava — Nivelamento em Matemática",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo de nivelamento em Matemática para o Ensino Superior, com 148 páginas e 15 capítulos, pensado para 15 encontros de 2 horas. Serve para qualquer curso: Engenharias, Ciências Sociais Aplicadas, Saúde, Licenciaturas e Computação. Começa com um teste de entrada, que mostra quais capítulos estudar, e termina com um teste de saída, que mede o avanço. Operações e sinais, frações, decimais, potências, notação científica, raízes, regra de três, porcentagem, unidades de medida, expressões, produtos notáveis e fatoração, equações, sistemas, gráficos, funções, áreas, volumes e Pitágoras. Traz exemplos resolvidos, exercícios em 4 níveis, problemas de todas as áreas, Excel, quadros de consulta, glossário e respostas comentadas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "🧩", cor: "azul", ferramenta: true,
    tipo: "livro"
  },
  "livro-no-limite-do-lucro": {
    conteudo: "Livros digitais",
    bncc: [],
    nivel: ["Superior"],
    nome: "Livro: No Limite do Lucro — Cálculo para Ciências Sociais Aplicadas",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo de Cálculo para os cursos de Ciências Sociais Aplicadas, com 160 páginas e 17 capítulos. Começa com custo, receita e lucro do 1º e do 2º grau, oferta, demanda, ponto de equilíbrio e juros. Depois, vêm limites, derivadas e integrais, sempre com problemas de negócios: custo marginal, lucro máximo, lote ideal, elasticidade, excedentes e valor do dinheiro no tempo. Traz exemplos resolvidos, exercícios em 4 níveis, gráficos, laboratórios de Excel, projetos, quadros de consulta, glossário e respostas comentadas. Para Administração, Ciências Contábeis, Economia, Marketing, Logística e outros cursos. Leitura exclusiva para assinantes, direto no site.",
    emoji: "🧾", cor: "coral", ferramenta: true,
    tipo: "livro"
  },
  "livro-a-curva-que-sustenta": {
    conteudo: "Livros digitais",
    bncc: [],
    nivel: ["Superior"],
    nome: "Livro: A Curva que Sustenta — Estatística para as Engenharias",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo de Estatística para os cursos de Engenharia, com 168 páginas e 18 capítulos. Começa com tabelas, gráficos, média e desvio padrão. Depois, vêm probabilidade, Bayes, confiabilidade de sistemas, binomial, Poisson, curva normal, exponencial e Weibull. Termina com intervalo de confiança, testes de hipóteses, ANOVA, regressão, cartas de controle e capacidade. As contas são feitas à mão e depois no Excel e no RStudio. Traz exemplos resolvidos, exercícios em 4 níveis, problemas de sete Engenharias, projetos, tabelas z e t, glossário e respostas comentadas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "🌉", cor: "lilas", ferramenta: true,
    tipo: "livro"
  },
  "livro-antes-de-ligar-a-tela": {
    conteudo: "Livros digitais",
    bncc: [],
    nivel: ["Superior"],
    nome: "Livro: Antes de Ligar a Tela — Tecnologia na Educação",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo de tecnologia na educação para estudantes de todas as licenciaturas, com 168 páginas e 16 capítulos. Explica o que é tecnologia e como se aprende com ela, a BNCC e a BNCC Computação, as leis da educação digital e do celular e as regras para a inteligência artificial na escola. Depois, ensina a planejar aulas, criar slides e vídeos, usar metodologias ativas, jogos e simuladores, incluir todos os alunos, proteger dados e avaliar. Traz quadros com 41 autores, casos comentados, questões em 4 níveis, atividades prontas, fichas, glossário, respostas comentadas e um simulado de concurso com 40 questões. Leitura exclusiva para assinantes, direto no site.",
    emoji: "💡", cor: "azul", ferramenta: true,
    tipo: "livro"
  },
  "livro-a-primeira-carteira": {
    conteudo: "Livros digitais",
    bncc: [],
    nivel: ["Ensino Médio"],
    nome: "Livro: A Primeira Carteira — Educação Financeira",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo de educação financeira para o Ensino Médio, com 140 páginas e 16 capítulos. Bia e Caio ganham o primeiro dinheiro, se enrolam com o cartão, desconfiam de um golpe e montam uma carteira de investimentos. O estudante resolve cada problema com eles: orçamento, metas, juros simples e compostos, reserva, inflação, Selic, PIB, contas da casa, financiamentos, seguros, impostos, holerite, previdência, renda fixa, ações, apostas e criptomoedas. Traz exemplos passo a passo, 132 exercícios em três níveis, 66 questões inéditas no estilo das olimpíadas de educação financeira, simulado comentado, glossário e respostas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "👛", cor: "laranja", ferramenta: true,
    tipo: "livro"
  },
  "livro-a-primeira-carteira-guia-do-professor": {
    conteudo: "Livros digitais",
    bncc: [],
    nivel: ["Ensino Médio"],
    nome: "Guia do Professor: A Primeira Carteira",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O guia que acompanha o livro A Primeira Carteira, com 64 páginas. Para cada um dos 16 capítulos traz o plano de cada aula com os minutos, as ideias que não podem faltar, os erros que os alunos costumam cometer, uma atividade com movimento, adaptações para quem precisa de mais apoio e as respostas comentadas. Tem ainda o mapa das aulas, o mapa dos temas de olimpíada, comentários do simulado e critérios para avaliar os projetos. Use junto com o livro do aluno. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📒", cor: "laranja", ferramenta: true,
    tipo: "livro"
  },
  "livro-papelao-barbante-e-pi": {
    conteudo: "Livros digitais",
    bncc: [],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Livro: Papelão, Barbante e Pi — 30 experimentos",
    tema: "Livro digital do Prof. Haroldo",
    desc: "Trinta experimentos de Matemática para fazer com papelão, barbante, canudo, feijão e garrafa, em 144 páginas ilustradas. Cada experimento traz a lista de materiais, o custo, os cuidados, o passo a passo com desenho em cada etapa, a Matemática por trás e um exemplo resolvido. Há Torre de Hanói, cartas que adivinham, balança de cabide, pêndulo, Pitágoras com areia, tangram, elipse, caleidoscópio, cones, ponte de macarrão, fita de Möbius, relógio de sol, tábua de Galton, π com palitos e muito mais. Para o professor, há dicas e as habilidades da BNCC. Leitura exclusiva para assinantes, direto no site.",
    emoji: "🧵", cor: "azul", ferramenta: true,
    tipo: "livro"
  },
  "livro-matematica-em-niveis-5ano": {
    conteudo: "Livros digitais",
    bncc: ["EF05MA01", "EF05MA02", "EF05MA03", "EF05MA04", "EF05MA05", "EF05MA06", "EF05MA07", "EF05MA08", "EF05MA09", "EF05MA10", "EF05MA11", "EF05MA12", "EF05MA13", "EF05MA14", "EF05MA15", "EF05MA16", "EF05MA17", "EF05MA18", "EF05MA19", "EF05MA20", "EF05MA21", "EF05MA22", "EF05MA23", "EF05MA24", "EF05MA25"],
    nivel: ["Fundamental 1"],
    nome: "Livro: Matemática em Níveis — 5º ano",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo do 5º ano do Ensino Fundamental, com 240 páginas: 21 capítulos sobre números grandes, quatro operações, contagem de possibilidades, igualdade, frações, decimais, porcentagem, proporção, coordenadas, sólidos, polígonos e ângulos, ampliação, medidas, perímetro e área, volume, probabilidade, tabelas e gráficos. Cada capítulo começa com uma experiência com as mãos e traz explicação com desenhos, exemplos passo a passo, exercícios em 4 níveis, um jogo, treino nos estilos SAEB e SARESP e uma atividade para casa. Tem ainda simulado com 40 questões, respostas explicadas, tabuada, glossário e certificado. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📘", cor: "azul", ferramenta: true,
    tipo: "livro"
  },
  "livro-matematica-em-niveis-4ano": {
    conteudo: "Livros digitais",
    bncc: ["EF04MA01", "EF04MA02", "EF04MA03", "EF04MA04", "EF04MA05", "EF04MA06", "EF04MA07", "EF04MA08", "EF04MA09", "EF04MA10", "EF04MA11", "EF04MA12", "EF04MA13", "EF04MA14", "EF04MA15", "EF04MA16", "EF04MA17", "EF04MA18", "EF04MA19", "EF04MA20", "EF04MA21", "EF04MA22", "EF04MA23", "EF04MA24", "EF04MA25", "EF04MA26", "EF04MA27", "EF04MA28"],
    nivel: ["Fundamental 1"],
    nome: "Livro: Matemática em Níveis — 4º ano",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo do 4º ano do Ensino Fundamental, com 212 páginas: 20 capítulos sobre números até dezenas de milhar, quatro operações, tabuada, combinações, sequências, igualdade, frações, décimos e centésimos, dinheiro, caminhos, retas, sólidos, ângulos retos, simetria, medidas, horas, temperatura, área, chance, tabelas e gráficos. Cada capítulo começa com uma experiência com as mãos e traz explicação com desenhos, exemplos passo a passo, exercícios em 4 níveis, um jogo, treino nos estilos SAEB e SARESP e uma atividade para casa. Tem ainda simulado com 40 questões, respostas explicadas, tabuada, dinheiro para recortar, glossário e certificado. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📘", cor: "coral", ferramenta: true,
    tipo: "livro"
  },
  "livro-matematica-em-niveis-3ano": {
    conteudo: "Livros digitais",
    bncc: ["EF03MA01", "EF03MA02", "EF03MA03", "EF03MA04", "EF03MA05", "EF03MA06", "EF03MA07", "EF03MA08", "EF03MA09", "EF03MA10", "EF03MA11", "EF03MA12", "EF03MA13", "EF03MA14", "EF03MA15", "EF03MA16", "EF03MA17", "EF03MA18", "EF03MA19", "EF03MA20", "EF03MA21", "EF03MA22", "EF03MA23", "EF03MA24", "EF03MA25", "EF03MA26", "EF03MA27", "EF03MA28"],
    nivel: ["Fundamental 1"],
    nome: "Livro: Matemática em Níveis — 3º ano",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo do 3º ano do Ensino Fundamental, com 192 páginas: 19 capítulos sobre números até 9.999, reta numérica, adição, subtração, multiplicação, tabuadas, divisão, metade e terça parte, sequências, igualdade, mapas, sólidos, figuras planas, medidas, área, horas, dinheiro, chance, tabelas e gráficos. Cada capítulo começa com uma experiência com as mãos e traz explicação com desenhos, exemplos passo a passo, exercícios em 4 níveis, um jogo, treino para as avaliações e uma atividade para casa. Tem ainda simulado com 30 questões, respostas, tabuada, dinheiro para recortar, glossário e certificado. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📘", cor: "lilas", ferramenta: true,
    tipo: "livro"
  },
  "livro-matematica-em-niveis-2ano": {
    conteudo: "Livros digitais",
    bncc: ["EF02MA01", "EF02MA02", "EF02MA03", "EF02MA04", "EF02MA05", "EF02MA06", "EF02MA07", "EF02MA08", "EF02MA09", "EF02MA10", "EF02MA11", "EF02MA12", "EF02MA13", "EF02MA14", "EF02MA15", "EF02MA16", "EF02MA17", "EF02MA18", "EF02MA19", "EF02MA20", "EF02MA21", "EF02MA22", "EF02MA23"],
    nivel: ["Fundamental 1"],
    nome: "Livro: Matemática em Níveis — 2º ano",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo do 2º ano do Ensino Fundamental, com 152 páginas: 16 capítulos sobre números até 999, comparação, adição, subtração, contas com troca, grupos iguais, dobro e metade, sequências, caminhos e plantas, sólidos, figuras planas, medidas, calendário e relógio, dinheiro, chance, tabelas e gráficos. Letra bem grande, frases curtas, muitos desenhos e espaço para escrever e desenhar. Cada capítulo tem uma experiência com as mãos, exemplos, exercícios em 4 níveis, um jogo, questões de marcar X e uma atividade para casa. Traz ainda respostas, cartões, dominó e dinheiro para recortar, glossário e certificado. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📘", cor: "azul", ferramenta: true,
    tipo: "livro"
  },
  "livro-matematica-em-niveis-1ano": {
    conteudo: "Livros digitais",
    bncc: ["EF01MA01", "EF01MA02", "EF01MA03", "EF01MA04", "EF01MA05", "EF01MA06", "EF01MA07", "EF01MA08", "EF01MA09", "EF01MA10", "EF01MA11", "EF01MA12", "EF01MA13", "EF01MA14", "EF01MA15", "EF01MA16", "EF01MA17", "EF01MA18", "EF01MA19", "EF01MA20", "EF01MA21", "EF01MA22"],
    nivel: ["Fundamental 1"],
    nome: "Livro: Matemática em Níveis — 1º ano",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo do 1º ano do Ensino Fundamental, com 116 páginas: 15 capítulos sobre números, contagem, comparação, juntar e tirar, números até 100, padrões, localização, sólidos, figuras planas, medidas, dias e meses, dinheiro, chance, tabelas e gráficos. As páginas da criança estão em letra maiúscula, com frases bem curtas e muitos desenhos para contar, ligar, pintar e traçar. Cada capítulo tem uma experiência com as mãos, exercícios em 4 níveis, um jogo e uma atividade para casa. Traz ainda respostas, cartões e dinheiro para recortar, treino de números, desafios de férias e certificado. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📘", cor: "verde", ferramenta: true,
    tipo: "livro"
  },
  "livro-matematica-em-niveis-1": {
    conteudo: "Livros digitais",
    bncc: ["EM13MAT101", "EM13MAT102", "EM13MAT103", "EM13MAT307", "EM13MAT308", "EM13MAT401", "EM13MAT402", "EM13MAT503"],
    nivel: ["Ensino Médio"],
    nome: "Livro: Matemática em Níveis — 1ª série",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo da 1ª série do Ensino Médio, com 116 páginas: 16 capítulos sobre números reais, intervalos e fração geratriz, potenciação e radiciação, razão e proporção, porcentagem e medidas, equações do 1º e do 2º grau, Teorema de Pitágoras, áreas, função afim, função quadrática, gráficos e tabelas. Explicações simples, exemplos resolvidos, exercícios em 4 níveis, situações-problema no padrão SAEB, SARESP, Prova Paulista e ENEM, simulado geral com 50 questões, formulário e respostas comentadas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📘", cor: "lilas", ferramenta: true,
    tipo: "livro"
  },
  "livro-matematica-em-niveis-2": {
    conteudo: "Livros digitais",
    bncc: ["EM13MAT101", "EM13MAT303", "EM13MAT304", "EM13MAT305", "EM13MAT307", "EM13MAT308", "EM13MAT309", "EM13MAT313", "EM13MAT507", "EM13MAT508"],
    nivel: ["Ensino Médio"],
    nome: "Livro: Matemática em Níveis — 2ª série",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo da 2ª série do Ensino Médio, com 112 páginas: 16 capítulos sobre potências e notação científica, equações, produtos notáveis e fatoração, função exponencial, logaritmo, PA, PG, juros simples e compostos, semelhança, áreas, poliedros e vistas, área de superfície e volumes. Explicações simples, exemplos resolvidos, exercícios em 4 níveis, situações-problema no padrão SAEB, SARESP, Prova Paulista e ENEM, simulado geral com 44 questões, formulário e respostas comentadas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📗", cor: "verde", ferramenta: true,
    tipo: "livro"
  },
  "livro-matematica-em-niveis-3": {
    conteudo: "Livros digitais",
    bncc: ["EM13MAT301", "EM13MAT302", "EM13MAT306", "EM13MAT307", "EM13MAT308", "EM13MAT310", "EM13MAT311", "EM13MAT312", "EM13MAT314", "EM13MAT316", "EM13MAT506"],
    nivel: ["Ensino Médio"],
    nome: "Livro: Matemática em Níveis — 3ª série",
    tema: "Livro digital do Prof. Haroldo",
    desc: "O livro completo da 3ª série do Ensino Médio, com 124 páginas: 15 capítulos sobre equações, sistemas lineares, contagem, probabilidade, trigonometria, proporcionalidade, estatística e áreas, com 2 capítulos de revisão para o Provão Paulista. Explicações simples, exemplos resolvidos, exercícios em 4 níveis, situações-problema no padrão SAEB, SARESP, Prova Paulista e ENEM, simulado geral com 30 questões, formulário e respostas comentadas. Leitura exclusiva para assinantes, direto no site.",
    emoji: "📖", cor: "azul", ferramenta: true,
    tipo: "livro"
  },
  "doces-da-tabuada": {
    conteudo: "Números e operações",
    bncc: ["EF03MA03", "EF03MA07", "EF04MA06", "EF06MA03"],
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Doces da Tabuada",
    tema: "Tabuada",
    desc: "Jogo de juntar doces para treinar a tabuada: aparece uma conta, como 3 × 4, e o aluno junta 3 doces com o resultado, 12. São 44 fases em um mapa colorido, 4 para cada tabuada do 1 ao 10 e 4 com todas misturadas, com contador de jogadas, estrelas, doces especiais, dica desenhada e explicação de cada erro.",
    emoji: "🍬", cor: "coral", ferramenta: false
  },
  "leitor-qrcode": {
    conteudo: "Sorteios e dinâmicas",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Leitor de QR Code",
    tema: "Ferramenta do professor",
    desc: "Leia QR Codes pela câmera do celular, tablet ou computador (ou a partir de uma foto), com lanterna, troca de câmera e histórico. Crie seus próprios códigos com legenda e cores e monte uma caça ao tesouro: cada pista vira um cartão numerado para baixar ou imprimir.",
    emoji: "🔳", cor: "coral", ferramenta: true,
    tipo: "ferramenta"
  },
  "missao-pefm-lingua-inglesa": {
    nivel: ["Superior"],
    nome: "Missão PEFM-SP: Língua Inglesa",
    tema: "Concurso SEDUC-SP 2026 · PEFM Língua Inglesa",
    desc: "Game para professores de Inglês estudarem as 20 questões específicas e a discursiva do concurso SEDUC-SP (Edital 01/2026, banca FGV): 209 questões inéditas nos 6 eixos do edital mais BNCC e autores (Krashen, Vygotsky, Canale & Swain, Kachru, Jenkins, Kumaravadivelu, Willis), com 12 textos-base, Raio-X de cada alternativa, marca-texto e lupa. Questões e alternativas sorteadas a cada rodada, simulado de 20 questões com cronômetro, trilha com mini-aulas e selos, Desafio Relâmpago com combo, Laboratório do Erro, 10 discursivas com resposta-modelo e painel com CSV. Material independente, sem vínculo com a banca nem com a SEDUC-SP.",
    emoji: "🌐", cor: "verde",
    conteudo: "Formação docente e concursos"
  },
  "missao-pefm-arte": {
    nivel: ["Superior"],
    nome: "Missão PEFM-SP: Arte",
    tema: "Concurso SEDUC-SP 2026 · PEFM Arte",
    desc: "Game para professores de Arte estudarem as 20 questões específicas (Bloco II) do concurso SEDUC-SP (Edital 01/2026, banca FGV): 55 questões inéditas nos 5 eixos do edital (Artes Visuais, Dança, Música, Teatro e Sistema das Artes/Pedagogia), com diagramas (círculo cromático, kinesfera, palcos, ondas sonoras, partitura gráfica, Abordagem Triangular) e Autópsia do Distrator. Simulado de 20 questões com cronômetro e marcação de revisão, Ateliê com 5 selos, Laboratório Cultura do Erro, Desafio Relâmpago com combo e painel com radar e relatório CSV. Material independente, sem vínculo com a banca nem com a SEDUC-SP.",
    emoji: "🎨", cor: "laranja",
    conteudo: "Formação docente e concursos"
  },
  "missao-fgv-ciencias-see-sp": {
    nivel: ["Superior"],
    nome: "Missão Ciências: Trilha SEE-SP 2026",
    tema: "Concurso SEDUC-SP 2026 · Professor de Ciências",
    desc: "Game completo para o concurso SEE-SP (Edital 01/2026, Professor de Ensino Fundamental e Médio – Ciências, banca FGV), agora unindo os dois games de Ciências: 193 questões inéditas estilo FGV com gabarito comentado, pegadinhas, dicas e gráficos, em 8 planetas que cobrem toda a apostila (Gestão, Metodologias e Inclusão, Bibliografia obrigatória, Matéria, Energia, Vida e Saúde, Ecologia, Terra e Universo). Visual espacial com XP, patentes, ofensiva e medalhas, Desafio Relâmpago de 60 s, Revisão Turbo com repetição espaçada, diagnóstico com alerta de foco, simulado de 30 questões em 90 min com nota de corte e relatório exportável. Material independente, sem vínculo com a banca nem com a SEDUC-SP.",
    emoji: "🧪", cor: "azul",
    conteudo: "Formação docente e concursos"
  },
  "missao-pefm-lingua-portuguesa": {
    nivel: ["Superior"],
    nome: "Missão PEFM-SP: Língua Portuguesa",
    tema: "Concurso SEDUC-SP 2026 · Bloco II e discursiva",
    desc: "Game para professores de Língua Portuguesa estudarem as 20 questões específicas e a prova discursiva do concurso SEDUC-SP (edital 01/2026, banca FGV). São 151 questões inéditas com textos-base, tirinhas e gráficos, Raio-X de cada alternativa, marca-texto e lupa, simulado de 20 questões com cronômetro, trilha por eixos com selos, Laboratório do Erro, Desafio Relâmpago, 12 propostas de discursiva com resposta-modelo e painel de desempenho com exportação CSV. Material independente, sem vínculo com a banca nem com a SEDUC-SP.",
    emoji: "✍️", cor: "coral",
    conteudo: "Formação docente e concursos"
  },
  "missao-aprovacao-seduc-sp": {
    nivel: ["Superior"],
    nome: "Missão Aprovação SEDUC-SP: Gestão de Sala de Aula",
    tema: "Concurso SEDUC-SP 2026 · Bloco I",
    desc: "Game para professores estudarem a parte comum do concurso SEDUC-SP (edital 01/2026, banca FGV): Lemov (Aula nota 10 3.0), Willingham, Wiggins & McTighe e Weinstein. Trilha com mini-aulas e macetes, 227 questões no estilo FGV (o game prioriza as que você ainda não viu), simulado cronometrado com relatório por autor, 44 cenas para identificar a técnica e 56 flashcards. Material independente, sem vínculo com a banca nem com a SEDUC-SP.",
    emoji: "🎓", cor: "lilas",
    conteudo: "Formação docente e concursos"
  },
  "missao-pefm-sp-matematica": {
    nivel: ["Superior"],
    nome: "Missão PEFM-SP: Matemática",
    tema: "Concurso SEDUC-SP 2026 · PEFM Matemática",
    desc: "Game para o concurso SEDUC-SP (Edital 01/2026, PEFM – Matemática, banca FGV): 50 questões inéditas em 4 eixos do Bloco II (números, álgebra e funções, geometria e medidas, dados e combinatória), com figuras, gráficos e modelagem no estilo FGV. Simulado oficial de 20 questões com cronômetro, nota de corte e desempate, Trilha de domínio com selos, Cultura do Erro, Sprint FGV, rascunho digital, calculadora, autópsia do distrator e relatório de estudo. Material independente, sem vínculo com a banca nem com a SEDUC-SP.",
    emoji: "➗", cor: "azul",
    conteudo: "Formação docente e concursos"
  },
  "aventura-do-pi": {
    bncc: ["EF07MA31", "EF07MA33", "EF08MA19"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Aventura do Pi",
    tema: "Geometria plana",
    desc: "Jogo de plataforma com 7 mundos: pule, quebre blocos e abra os portões calculando perímetro e área das figuras planas. No primeiro portão o aluno lembra a fórmula; nos outros, aplica em uma conta.",
    emoji: "🥧", cor: "laranja",
    conteudo: "Geometria plana"
  },
  "dossie-geometrico": {
    bncc: ["EF06MA17", "EF06MA18"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Dossiê Geométrico",
    tema: "Figuras e sólidos",
    desc: "O aluno vira investigador: abre pistas e descobre qual é a figura geométrica em até 60 segundos por caso. Cada pista custa pontos, então vale pensar antes. Dá para jogar sozinho ou em dupla.",
    emoji: "🕵️", cor: "coral",
    conteudo: "Geometria plana"
  },
  "projeto-omega": {
    bncc: ["EF07MA18", "EF07MA32", "EF08MA08", "EF08MA09", "EF09MA14"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Projeto Ômega",
    tema: "Escape room",
    desc: "O laboratório foi trancado! Resolva os enigmas e destrave as 4 portas antes que o tempo acabe. O professor escolhe a turma (7º, 8º ou 9º ano) e o tempo; caem equações, sequências, área, perímetro e sistemas.",
    emoji: "🔐", cor: "lilas",
    conteudo: "Desafios"
  },
  "olitef-2026-nivel-3": {
    bncc: ["EM13MAT104", "EM13MAT203", "EM13MAT303"],
    nivel: ["Ensino Médio"],
    nome: "Treino para a OLITEF · Nível 3",
    tema: "Preparação para a OLITEF (Ensino Médio)",
    desc: "Game baseado no Caderno do Estudante Nível 3 da OLITEF 2026 (\"pés no chão e cabeça nas estrelas\"): 4 fases (Ganhar, Gastar e Guardar, Dívidas, Investir) e 3 missões (Educação Financeira Básica, Renda Fixa, Renda Variável). Pé-de-Meia, jovem aprendiz, CET, publicidade e cartão de crédito; laboratórios de plano de compra, à vista × parcelado, porcentagem e juros simples × compostos; mini-jogo Renda Fixa ou Variável. No fim, simulado de 20 questões com 5 alternativas, do fácil ao difícil, como na prova. Material independente, sem vínculo com a organização da olimpíada.",
    emoji: "🌠", cor: "azul",
    conteudo: "Educação Financeira"
  },
  "olitef-2026-nivel-2": {
    bncc: ["EF08MA04", "EF09MA05"],
    nivel: ["Fundamental 2"],
    nome: "Treino para a OLITEF · Nível 2",
    tema: "Preparação para a OLITEF (8º e 9º anos)",
    desc: "Game baseado no Caderno do Estudante Nível 2 da OLITEF 2026, com os conselhos da Vó Sabina: 4 fases (Ganhar, Gastar e Guardar, Dívidas, Investir) e 3 missões (Educação Financeira Básica, Renda Fixa, Renda Variável). Laboratórios de plano de compra, porcentagem e juros simples × compostos, mini-jogo Renda Fixa ou Variável, moedas, estrelas e combo. No fim, simulado de 20 questões com 5 alternativas, do fácil ao difícil, como na prova. Material independente, sem vínculo com a organização da olimpíada.",
    emoji: "🎮", cor: "lilas",
    conteudo: "Educação Financeira"
  },
  "olitef-2026-nivel-1": {
    bncc: ["EF06MA13", "EF07MA02"],
    nivel: ["Fundamental 2"],
    nome: "Treino para a OLITEF · Nível 1",
    tema: "Preparação para a OLITEF (6º e 7º anos)",
    desc: "Mapa do tesouro baseado no Caderno do Estudante Nível 1 da OLITEF 2026: 4 fases (Ganhar, Gastar e Guardar, Dívidas, Investir) e 3 missões (Educação Financeira Básica, Renda Fixa, Renda Variável) com pistas, laboratórios de porcentagem e juros simples × compostos, mini-jogo Renda Fixa ou Variável, moedas, estrelas e combo. No fim, o Baú Final: simulado de 20 questões com 5 alternativas, do fácil ao difícil, como na prova. Material independente, sem vínculo com a organização da olimpíada.",
    emoji: "🧰", cor: "amarelo",
    conteudo: "Educação Financeira"
  },
  "forca-financeira": {
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Forca Financeira",
    tema: "Educação Financeira",
    desc: "Descubra termos de educação financeira pela dica, antes que as moedas acabem. Cada acerto rende saldo, cada erro custa uma moeda, e dá para comprar uma letra quando apertar.",
    emoji: "💰", cor: "verde",
    conteudo: "Educação Financeira"
  },
  "jornada-financeira-parte-1": {
    bncc: ["EF09MA05", "EM13MAT104", "EM13MAT203"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Jornada Financeira · Parte 1",
    tema: "Metas, inflação e proteção",
    desc: "Fases 1 a 4 (cerca de 11 atividades sorteadas, nota própria): sonho, meta e planejamento, inflação com o supermercado do tempo, reserva de emergência e seguro, risco, retorno e prazo. O aluno escolhe um personagem.",
    emoji: "🎯", cor: "amarelo",
    conteudo: "Educação Financeira"
  },
  "jornada-financeira-parte-2": {
    bncc: ["EF09MA05", "EM13MAT203", "EM13MAT303"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Jornada Financeira · Parte 2",
    tema: "Investimentos e juros compostos",
    desc: "Fases 5 a 9 (nota própria): escolher entre poupança, CDB e ações, simulador de juros compostos, simulação com dado e moeda, ajustes de estratégia e revisão do plano até a meta caber.",
    emoji: "📈", cor: "verde",
    conteudo: "Educação Financeira"
  },
  "jornada-financeira-parte-3": {
    bncc: ["EM13MAT203", "EM13MAT303"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Jornada Financeira · Parte 3",
    tema: "Trajetória e trilha final",
    desc: "Fases 10 a 13 (nota própria): a vida financeira do personagem como narrativa, linha do tempo, tela de apresentação com reflexão do Projeto de Vida e trilha final de 8 questões sorteadas.",
    emoji: "🏁", cor: "laranja",
    conteudo: "Educação Financeira"
  },
  "missao-cidadao-consciente-parte-1": {
    bncc: ["EF09MA05", "EM13MAT104", "EM13MAT203"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Missão Cidadão Consciente · Parte 1",
    tema: "Ética, CET, golpes e segurança",
    desc: "Missões 1 a 4 (cerca de 12 atividades sorteadas, nota própria): dilemas éticos, comparador de empréstimos com CET, detetive de golpes e medidor de senha forte.",
    emoji: "🕵️", cor: "azul",
    conteudo: "Educação Financeira"
  },
  "missao-cidadao-consciente-parte-2": {
    bncc: ["EM13MAT203"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Missão Cidadão Consciente · Parte 2",
    tema: "Dados, consumo e meio ambiente",
    desc: "Missões 5 a 8 (nota própria): LGPD e Open Finance, caça aos gatilhos dos anúncios, critérios ASG e greenwashing, escolhas de consumo e a conta da garrafa reutilizável.",
    emoji: "🌱", cor: "verde",
    conteudo: "Educação Financeira"
  },
  "missao-cidadao-consciente-parte-3": {
    bncc: ["EM13MAT106", "EM13MAT203", "EM13MAT311"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Missão Cidadão Consciente · Parte 3",
    tema: "Bets, cidadania e trilha final",
    desc: "Missões 9 a 13 (nota própria): simulador de apostas e perda média, psicologia financeira, cidadania financeira, diagnóstico do bairro com cartaz de campanha e trilha final de 8 questões sorteadas.",
    emoji: "🎰", cor: "lilas",
    conteudo: "Educação Financeira"
  },
  "missao-cidadao-consciente": {
    bncc: ["EF09MA05", "EM13MAT104", "EM13MAT106", "EM13MAT203", "EM13MAT311"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Missão Cidadão Consciente (completo)",
    tema: "Ética, golpes e consumo consciente",
    desc: "Versão completa (13 missões, até 3 atividades sorteadas por missão). O aluno é o Agente da Vila Horizonte e cuida de três medidores (Confiança, Segurança e Planeta). Dilemas éticos, comparador de empréstimos com CET, detetive de golpes, medidor de senha, LGPD e Open Finance, caça aos gatilhos de anúncios, critérios ASG e greenwashing, simulador de apostas, psicologia financeira, cidadania financeira, diagnóstico do bairro com cartaz de campanha e trilha final de 8 questões sorteadas. Calculadora flutuante. Para tarefas menores, use as Partes 1, 2 e 3.",
    emoji: "🕵️", cor: "azul",
    conteudo: "Educação Financeira"
  },
  "jornada-financeira": {
    bncc: ["EF09MA05", "EM13MAT104", "EM13MAT203", "EM13MAT303"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Jornada Financeira: Construindo o Futuro (completo)",
    tema: "Metas, inflação e investimentos",
    desc: "Versão completa (13 fases, até 3 atividades sorteadas por fase). O aluno escolhe um personagem e cuida da vida financeira dele. Sonho, meta e planejamento, inflação, reserva de emergência e seguro, risco e retorno, renda fixa e variável, simulador de juros compostos, simulação com dado e moeda, ajustes no plano, narrativa da trajetória e trilha final de 8 questões sorteadas, com resolução. Para tarefas menores, use as Partes 1, 2 e 3.",
    emoji: "🧭", cor: "amarelo",
    conteudo: "Educação Financeira"
  },
  "orcamento-em-familia": {
    bncc: ["EM13MAT203"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Orçamento em Família",
    tema: "Educação Financeira",
    desc: "Cuide do dinheiro de uma família por 6 meses: contas, imprevistos, golpes e ranking.",
    emoji: "🏠", cor: "verde",
    conteudo: "Educação Financeira"
  },
  "invasao-alienigena": {
    bncc: ["EF06MA13", "EF07MA02", "EF08MA04"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Invasão Alienígena",
    tema: "Porcentagem",
    desc: "Calcule porcentagens para defender a Terra dos invasores. São 5 missões com treino antes, 2 chefões, dicas, radar de ajuda e relatório no final.",
    emoji: "👾", cor: "azul",
    conteudo: "Proporção e porcentagem"
  },
  "encaixe-dos-angulos": {
    bncc: ["EF06MA18", "EF07MA24", "EF07MA27"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Encaixe dos Ângulos",
    tema: "Ângulos de figuras planas e espaciais",
    desc: "Como as molduras impressas em 3D: o aluno encaixa peças vermelhas (ângulos internos) e verdes (ângulos externos) nos cantos de figuras planas e nas faces de sólidos girando em 3D (cubo, pirâmide, prisma hexagonal), depois leva as peças para o anel e descobre que a soma dos internos é (n − 2) · 180° e a dos externos é sempre 360°. Seis fases, pontos, estrelas, medalhas, chefão final e atividade de fixação.",
    emoji: "📐", cor: "coral",
    conteudo: "Geometria plana"
  },
  "parque-das-formas-areas": {
    bncc: ["EF07MA31", "EF07MA32", "EF07MA33", "EF08MA19", "EM13MAT307"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Parque das Formas: Áreas de Figuras Planas",
    tema: "Áreas de figuras planas",
    desc: "Estúdio com 7 figuras (quadrado, retângulo, triângulo qualquer, equilátero e retângulo, paralelogramo, trapézio isósceles e retângulo, losango e círculo com raio e diâmetro): mexa nas medidas, veja a figura crescer e diminuir e veja a fórmula e o cálculo ao vivo, com malha de quadradinhos e comparação visual que mostra por que cada fórmula funciona. Arena com 10 desafios em 4 níveis (básico, pegadinhas, avançado com conversão de unidades e medida que falta, e resolução de problemas no estilo Saeb, SARESP, Provão Paulista e ENEM, do fácil ao difícil), feedback que explica o erro do aluno, combo, XP, medalhas e diagnóstico por figura.",
    emoji: "🎡", cor: "amarelo",
    conteudo: "Geometria plana"
  },
  "sete-leis-fundamentais": {
    bncc: ["EF07MA04", "EF08MA01", "EF08MA02", "EF09MA03"],
    nivel: ["Fundamental 2", "Ensino Médio", "Superior"],
    nome: "7 Leis Fundamentais da Matemática",
    tema: "Sinais, potências, raízes e ordem das operações",
    desc: "Laboratório com simuladores ao vivo das 7 leis (sinais, expoentes, distributiva, raízes, comutativa, associativa e hierarquia das operações), Arena de Treino com questões que nunca se repetem, feedback que mostra o erro do aluno, modo Sobrevivência, diagnóstico por lei e folha A4 com gabarito.",
    emoji: "⚖️", cor: "azul",
    conteudo: "Números e operações",
    tipo: "simulador"
  },
  "missao-moda-media-mediana": {
    bncc: ["EF07MA35", "EF08MA25", "EM13MAT316"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Missão MMM: Moda, Média e Mediana",
    tema: "Medidas de tendência central",
    desc: "Seis fases passo a passo para quem tem dificuldade: o aluno conta, ordena e digita os valores para achar moda, mediana, média simples e média ponderada, decide qual medida usar e enfrenta o Robô Bagunça. Pontos, estrelas, medalhas e relatório final.",
    emoji: "📊", cor: "verde",
    conteudo: "Estatística e probabilidade"
  },
  "estatistica-agrupados": {
    bncc: ["EF08MA24", "EF08MA25", "EM13MAT316", "EM13MAT406"],
    nivel: ["Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Laboratório Estatístico",
    tema: "Estatística",
    desc: "Roteiro completo e escolhido pelo professor ou aluno: média, moda, rol e mediana, tabelas de frequência, medidas da tabela, histograma e polígono, desvio médio, variância, desvio padrão e coeficiente de variação.",
    emoji: "📊", cor: "amarelo",
    conteudo: "Estatística e probabilidade"
  },
  "detetive-da-parabola": {
    bncc: ["EM13MAT402", "EM13MAT503"],
    nivel: ["Ensino Médio", "Superior"],
    nome: "Detetive da Parábola",
    tema: "Função do 2º grau",
    desc: "Olhe o gráfico e responda: onde a parábola corta o eixo y (c), para onde abre a boca e quanto sobe no degrau do vértice (a) e quanto vale o b trocando um ponto na fórmula. São 6 gráficos com 3 perguntas cada, alternativas para clicar, explicação de cada erro e nota de 0 a 10.",
    emoji: "🔎", cor: "lilas",
    conteudo: "Funções e trigonometria"
  },
  "laboratorio-de-funcoes": {
    bncc: ["EM13MAT302", "EM13MAT402", "EM13MAT503"],
    nivel: ["Ensino Médio", "Superior"],
    nome: "Laboratório de Funções",
    tema: "Função do 2º grau",
    desc: "Desvende a parábola passo a passo: descubra os coeficientes, calcule o discriminante, as raízes e o vértice e construa o gráfico. Cada acerto vale pontos, e a turma disputa o ranking.",
    emoji: "📈", cor: "azul",
    conteudo: "Funções e trigonometria"
  },
  "laboratorio-de-exponenciais": {
    bncc: ["EM13MAT303", "EM13MAT304"],
    nivel: ["Ensino Médio", "Superior"],
    nome: "Laboratório de Exponenciais",
    tema: "Função exponencial",
    desc: "Crescimento, juros compostos e meia-vida: mude os controles, veja o gráfico e vença o desafio.",
    emoji: "🧪", cor: "verde",
    conteudo: "Funções e trigonometria"
  },
  "geometria-espacial-3d": {
    bncc: ["EF06MA17"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Missão Geometria Espacial 3D",
    tema: "Geometria espacial",
    desc: "Gire os sólidos em 3D, descubra seus nomes e conte vértices, arestas e faces em uma missão espacial. Tem modo estudo para aprender antes, ranking e área do professor.",
    emoji: "🧊", cor: "lilas",
    conteudo: "Geometria espacial"
  },
  "show-da-proporcao": {
    bncc: ["EF07MA17", "EF08MA13", "EF09MA08", "EM13MAT314"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Show da Proporção",
    tema: "Proporcionalidade",
    desc: "Show de perguntas sobre proporção e regra de três valendo um milhão. Errou? O aluno recebe uma dica e tem segunda chance, e o jogo continua até a 16ª pergunta. Tem treino antes de valer nota, 4 ajudas e resolução passo a passo.",
    emoji: "🎤", cor: "amarelo",
    conteudo: "Proporção e porcentagem"
  },
  "uno-potenciacao": {
    bncc: ["EF08MA01"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Última Carta: Potências",
    tema: "Potências",
    desc: "Jogo de cartas contra o Prof. Robô ou com um colega: jogue pela cor ou pelo valor, como 2⁴ sobre 16. Colocar a potência sobre o seu resultado vale o dobro. Tem dicas e tabela de consulta.",
    emoji: "🃏", cor: "coral",
    conteudo: "Números e operações"
  },
  "uno-radiciacao": {
    bncc: ["EF08MA02"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Última Carta: Raízes",
    tema: "Raízes",
    desc: "Jogo de cartas contra o Prof. Robô ou com um colega: jogue pela cor ou pelo valor, como √49 sobre 7. Colocar a raiz sobre o seu resultado vale o dobro. Tem perguntas relâmpago, dicas e tabela de consulta.",
    emoji: "🃏", cor: "verde",
    conteudo: "Números e operações"
  },
  "uno-fracoes-decimais": {
    bncc: ["EF06MA08"],
    nivel: ["Fundamental 1", "Fundamental 2"],
    nome: "Última Carta: Frações e Decimais",
    tema: "Frações",
    desc: "Jogo de cartas contra o Prof. Robô ou com um colega: jogue pela cor ou pelo valor, como ½ sobre 0,5. Colocar a fração sobre o seu decimal vale o dobro. Tem dicas e tabela de consulta.",
    emoji: "🃏", cor: "laranja",
    conteudo: "Números e operações"
  },
  "roda-gigante": {
    bncc: ["EM13MAT306"],
    nivel: ["Ensino Médio", "Superior"],
    nome: "Roda-Gigante Trigonométrica",
    tema: "Trigonometria",
    desc: "Gire a roda-gigante e veja o seno e o cosseno na altura da cabine, com o gráfico se formando ao lado. Tem exploração livre, desafio e exercícios.",
    emoji: "🎡", cor: "lilas",
    conteudo: "Funções e trigonometria"
  },
  "leitor-gabaritos": {
    conteudo: "Avaliação e notas",
    nivel: ["Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Leitor de Gabaritos",
    tema: "Ferramenta do professor",
    desc: "Corrija provas de papel com a câmera do celular: cadastre a turma e o gabarito (digitado, colado ou por arquivo), aponte para o cartão-resposta e veja a nota. Usa o mesmo cartão do Gerador de Provas.",
    emoji: "📷", cor: "azul", ferramenta: true,
    tipo: "ferramenta"
  },
  "mapa-da-sala": {
    conteudo: "Organização da sala",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Mapa da Sala",
    tema: "Ferramenta do professor",
    desc: "Coloque os nomes dos alunos da turma e monte o mapa da sala: carteiras individuais, duplas produtivas ou grupos (por nível ou mistos). Troque de lugar com um toque, baixe a imagem com os nomes ou imprima.",
    emoji: "🗺️", cor: "verde", ferramenta: true,
    tipo: "ferramenta"
  },
  "urna-eletronica": {
    conteudo: "Estatística e probabilidade",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Urna Eletrônica",
    tema: "Simulador",
    desc: "Simule uma votação na sala: teclado numérico, voto em branco, corrige e confirma, com zerésima no começo e boletim de urna no final. Configure os candidatos e use em eleições de turma ou em projetos.",
    emoji: "🗳️", cor: "amarelo", ferramenta: true,
    tipo: "simulador"
  },
  "laboratorio-probabilidade": {
    conteudo: "Estatística e probabilidade",
    bncc: ["EF06MA30", "EF07MA34", "EF08MA22", "EM13MAT511"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Laboratório de Probabilidade",
    tema: "Probabilidade",
    desc: "Lance dados e moedas, sorteie cartas e monte urnas: compare o observado com o teórico e calcule probabilidades com a urna, a árvore e seis missões.",
    emoji: "🎲", cor: "lilas", ferramenta: true,
    tipo: "simulador"
  },
  "caca-palavras": {
    conteudo: "Gerar materiais",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Caça-Palavras Gerador",
    tema: "Ferramenta do professor",
    desc: "Cole um texto, gere a grade de palavras-chave e imprima com ou sem gabarito.",
    emoji: "🔤", cor: "lilas", ferramenta: true,
    tipo: "ferramenta"
  },
  "gerador-qrcode": {
    conteudo: "Gerar materiais",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Gerador de QR Code",
    tema: "Ferramenta",
    desc: "Crie QR Codes com links ou textos e baixe a imagem em PNG.",
    emoji: "🔳", cor: "coral", ferramenta: true,
    tipo: "ferramenta"
  },
  "derivada-integral": {
    conteudo: "Cálculo",
    nivel: ["Superior"],
    nome: "Derivada e Integral",
    tema: "Cálculo",
    desc: "Veja a reta secante virar tangente quando h se aproxima de zero e a integral definida aparecer como área. São 7 funções com aplicações reais, animação e pontos para arrastar no gráfico.",
    emoji: "∫", cor: "azul", ferramenta: true,
    tipo: "simulador"
  },
  "simulador-pitagoras-trigonometria": {
    bncc: ["EF09MA14", "EM13MAT308"],
    conteudo: "Funções e trigonometria",
    nivel: ["Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Pitágoras e Trigonometria na Vida Real",
    tema: "Triângulo retângulo em situações reais",
    desc: "Cenas realistas em 2D e 3D (gire e aproxime a câmera), com medidas de verdade: decolagem com altímetro, resgate dos bombeiros com escada (regra 4:1), rampa em escala real pela NBR 9050 e altura de árvore com teodolito e visão pela luneta. Seno, cosseno, tangente e Pitágoras passo a passo, com desafio final.",
    emoji: "✈️", cor: "azul",
    tipo: "simulador"
  },
  "simulador-vetores": {
    conteudo: "Geometria analítica",
    nivel: ["Ensino Médio", "Superior"],
    nome: "Vetores no Plano e no Espaço",
    tema: "Geometria Analítica",
    desc: "Arraste vetores no plano, gire o espaço em 3D e veja soma, subtração, produto escalar e vetorial acontecendo. Tem atividade com 9 questões.",
    emoji: "🧭", cor: "azul",
    tipo: "simulador"
  },
  "sorteador": {
    conteudo: "Sorteios e dinâmicas",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Sorteador de Alunos e Grupos",
    tema: "Ferramenta do professor",
    desc: "Sorteie quem responde (sem repetir) e forme grupos com líder em um toque.",
    emoji: "🎲", cor: "verde", ferramenta: true,
    tipo: "ferramenta"
  },
  "roleta": {
    conteudo: "Sorteios e dinâmicas",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Roleta da Sala",
    tema: "Ferramenta do professor",
    desc: "Gire a roleta para sortear alunos, perguntas ou palavras. Com som, sem repetir e sala simulada.",
    emoji: "🎡", cor: "lilas", ferramenta: true,
    tipo: "ferramenta"
  },
  "calculadora-notas": {
    conteudo: "Avaliação e notas",
    nivel: ["Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Calculadora de Notas e Médias",
    tema: "Ferramenta do professor",
    desc: "Escolha as avaliações e os pesos, cole os nomes, digite as notas e veja quem foi aprovado. Copie a coluna de médias de uma vez para o Excel ou Google Planilhas e use o Modo Digitação para lançar as notas na SED sem se perder na lista.",
    emoji: "🧮", cor: "azul", ferramenta: true,
    tipo: "ferramenta"
  },
  "controle-universal": {
    conteudo: "Organização da sala",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Controle Universal da Sala (app Android)",
    tema: "Ferramenta do professor",
    desc: "App Android que transforma o celular com infravermelho em controle de TV, projetor e ar-condicionado de mais de 100 marcas, como o Mi Remote.",
    emoji: "🎛️", cor: "azul", ferramenta: true,
    tipo: "ferramenta"
  },
  "cronometro": {
    conteudo: "Organização da sala",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Cronômetro de Atividades",
    tema: "Ferramenta do professor",
    desc: "Contagem regressiva grande para projetar, com tempos prontos de 30 segundos a 45 minutos, botão de mais 1 minuto, cores de alerta, aviso quando falta 1 minuto e alarme no fim. Também funciona como cronômetro.",
    emoji: "⏱️", cor: "laranja", ferramenta: true,
    tipo: "ferramenta"
  },
  "bingo": {
    conteudo: "Sorteios e dinâmicas",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Bingo Matemático",
    tema: "Ferramenta do professor",
    desc: "Sorteie contas no telão com narração de locutor; os alunos calculam e marcam a resposta na cartela impressa.",
    emoji: "🎯", cor: "coral", ferramenta: true,
    tipo: "ferramenta"
  },
  "geoplano": {
    bncc: ["EF04MA19", "EF04MA21", "EF07MA31", "EF08MA19", "EF09MA14"],
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Geoplano Digital",
    tema: "Geometria plana",
    desc: "Estique elásticos nos pinos: área, perímetro, Pitágoras e simetria, com 10 desafios.",
    emoji: "📐", cor: "laranja",
    tipo: "simulador", conteudo: "Geometria plana"
  },
  "domino-equivalencias": {
    bncc: ["EF05MA06", "EF06MA08"],
    nivel: ["Fundamental 1", "Fundamental 2"],
    nome: "Dominó de Equivalências",
    tema: "Frações, decimais e %",
    desc: "Dominó contra o robô: encaixe frações, decimais, porcentagens e desenhos que valem o mesmo.",
    emoji: "🁫", cor: "azul",
    conteudo: "Números e operações"
  },
  "cofre-combinacoes": {
    bncc: ["EF08MA03", "EM13MAT310"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Cofre das Combinações",
    tema: "Análise combinatória",
    desc: "Abra 10 cofres resolvendo problemas de princípio multiplicativo, fatorial, permutação, arranjo e combinação.",
    emoji: "🔐", cor: "lilas",
    conteudo: "Estatística e probabilidade"
  },
  "escada-progressoes": {
    bncc: ["EM13MAT507", "EM13MAT508"],
    nivel: ["Ensino Médio"],
    nome: "Escada das Progressões",
    tema: "PA e PG",
    desc: "Suba 10 degraus resolvendo PA e PG: próximo termo, razão, termo geral, soma e problemas do dia a dia.",
    emoji: "🪜", cor: "amarelo",
    conteudo: "Álgebra"
  },
  "batalha-naval": {
    bncc: ["EF05MA15", "EF06MA16", "EF09MA16"],
    nivel: ["Fundamental 1", "Fundamental 2"],
    nome: "Batalha Naval Cartesiana",
    tema: "Plano cartesiano",
    desc: "Batalha naval contra o robô: leia e localize pontos (x, y), com radar de distância e ponto médio.",
    emoji: "🚢", cor: "azul",
    conteudo: "Geometria plana"
  },
  "balanca-equacoes": {
    bncc: ["EF06MA14", "EF07MA18"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Balança das Equações",
    tema: "Equações do 1º grau",
    desc: "Equilibre a balança fazendo a mesma operação nos dois lados até deixar o x sozinho.",
    emoji: "⚖️", cor: "verde",
    conteudo: "Álgebra"
  },
  "missao-trigonometria": {
    bncc: ["EM13MAT308"],
    nivel: ["Ensino Médio"],
    nome: "Missão Trigonometria",
    tema: "Seno, cosseno e tangente",
    desc: "Meça prédios, rampas, escadas e pipas usando o triângulo retângulo e os ângulos notáveis.",
    emoji: "📐", cor: "azul",
    conteudo: "Funções e trigonometria"
  },
  "supermercado-inteligente": {
    bncc: ["EF06MA13", "EF07MA02", "EF09MA07"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Supermercado Inteligente",
    tema: "Preço por unidade, desconto e troco",
    desc: "Compare embalagens, calcule descontos, promoções leve 3 pague 2 e o troco certo.",
    emoji: "🛒", cor: "verde",
    conteudo: "Educação Financeira"
  },
  "armadilha-cartao": {
    bncc: ["EM13MAT203", "EM13MAT303"],
    nivel: ["Ensino Médio", "Superior"],
    nome: "Armadilha do Cartão",
    tema: "Juros compostos",
    desc: "Cada aluno recebe salário, fatura, limite e juros diferentes e decide por 6 meses: pagar tudo, o mínimo, parcelar ou atrasar. Imprevistos, tentações, desafio de cálculo a cada mês e Desafio Final com 10 questões sorteadas. Relatório para imprimir, PDF ou Word.",
    emoji: "💳", cor: "lilas",
    conteudo: "Educação Financeira",
    tipo: "simulador"
  },
  "geoar-solidos-ar": {
    bncc: ["EF06MA17"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "GeoAR · Sólidos na Sua Sala",
    tema: "Geometria espacial",
    desc: "Sólidos geométricos em realidade aumentada: veja, gire e conte faces, arestas e vértices na sua sala. Com fórmulas e desafios.",
    emoji: "🧊", cor: "verde",
    tipo: "simulador", conteudo: "Geometria espacial"
  },
  "bioar-biologia-ar": {
    bncc: ["EF06CI05"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "BioAR · Biologia em Realidade Aumentada",
    tema: "Biologia celular",
    desc: "Células, DNA, vírus, bactérias, neurônio e hemácia em 3D: gire, corte, use o raio-X e toque nas estruturas para ver o nome e a função. Tem quiz de 10 perguntas com nota.",
    emoji: "🧬", cor: "verde",
    tipo: "simulador", conteudo: "Biologia celular"
  },
  "corpo-humano-interativo": {
    bncc: ["EF05CI06", "EF05CI07", "EF06CI09"],
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Corpo Humano 3D",
    tema: "Sistemas do corpo humano",
    desc: "Corpo humano em 3D feito com modelos anatômicos reais: gire, aproxime e toque em qualquer órgão para a câmera chegar perto. O coração bate, os pulmões respiram e o sangue circula. Tem camadas (pele, músculos e ossos), coração por dentro, jornadas do oxigênio e do alimento, Modo Aula, missões e desafio final com nota.",
    emoji: "🫀", cor: "coral",
    tipo: "simulador", conteudo: "Corpo humano"
  },

  "demo-porcentagem": {
    nivel: ["Fundamental 2"],
    nome: "Quiz de teste",
    tema: "Porcentagem",
    desc: "Jogo curto (5 perguntas) para você testar o envio de notas.",
    emoji: "🧪", cor: "azul",
    conteudo: "Proporção e porcentagem"
  },
  "montador-de-provas": {
    conteudo: "Avaliação e notas",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Gerador de Provas",
    tema: "Ferramenta do professor",
    desc: "Digite ou cole as questões e a prova sai formatada em 2 colunas, com cabeçalho, versões A, B, C e D (alternativas embaralhadas), gabarito e o cartão-resposta idêntico ao do Leitor de Gabaritos, para corrigir a prova pelo Leitor.",
    emoji: "📄", cor: "azul", ferramenta: true,
    tipo: "ferramenta"
  },
  "gerador-sudoku": {
    conteudo: "Gerar materiais",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Gerador de Sudoku",
    tema: "Ferramenta do professor",
    desc: "Gere folhas de Sudoku para imprimir em 4 níveis (fácil, médio, difícil e especialista), com gabarito e 4 jogos por folha A4.",
    emoji: "🧩", cor: "verde", ferramenta: true,
    tipo: "ferramenta"
  },
  "campeonato-tarefas": {
    conteudo: "Sorteios e dinâmicas",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Campeonato de Tarefas",
    tema: "Ferramenta do professor",
    desc: "Marcador de tarefas das turmas com tabela de classificação estilo campeonato, pódio, nota final e exportação em Word e Excel.",
    emoji: "🏆", cor: "amarelo", ferramenta: true,
    tipo: "ferramenta"
  },
  "jogo-dama": {
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Dama · Campeonato",
    tema: "Jogo de estratégia",
    desc: "Dama para dois jogadores ou contra a máquina em 3 níveis, com relógio por jogador e campeonato com chaveamento, sorteio, partida única ou melhor de três.",
    emoji: "♟️", cor: "coral", ferramenta: false, conteudo: "Jogos de tabuleiro"
  },
  "jogo-xadrez": {
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Xadrez · Campeonato",
    tema: "Jogo de estratégia",
    desc: "Xadrez com peças em 3D: partida rápida, contra a máquina em 3 níveis e campeonato com chaveamento, sorteio e melhor de três.",
    emoji: "♞", cor: "azul", ferramenta: false, conteudo: "Jogos de tabuleiro"
  },
  "jogo-hanoi": {
    bncc: ["EF08MA11"],
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Torre de Hanói",
    tema: "Matemática",
    desc: "Jogo de Torre de Hanói em 3D, com a história da lenda, a matemática por trás (recursão e 2ⁿ − 1), gráfico e desafios com pontuação.",
    emoji: "🗼", cor: "verde", ferramenta: false, conteudo: "Desafios"
  },
  "laboratorio-medidas": {
    bncc: ["EF03MA19", "EF03MA20", "EF05MA19", "EF06MA24"],
    nivel: ["Fundamental 1", "Fundamental 2"],
    nome: "Laboratório das Medidas",
    tema: "Unidades de medida e conversões",
    desc: "Três bancadas interativas: régua de 15 cm com lupa para medir em mm e cm, balança de dois pratos para equilibrar com pesos e jarra medidora de 2 L para encher até a medida certa. Em todas, a escada das unidades mostra degrau por degrau por que se multiplica ou divide por 10, 100 e 1 000. Desafio final com problemas no estilo Saeb, SARESP e Prova Paulista, resolução comentada, medalhas e atividade com gabarito.",
    emoji: "⚖️", cor: "verde", ferramenta: false, conteudo: "Grandezas e medidas"
  },
  "sistemas-lineares": {
    bncc: ["EF08MA07", "EF08MA08", "EM13MAT301"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Ponto de Encontro: Sistemas Lineares",
    tema: "Sistemas lineares 2×2",
    desc: "Duas retas, duas equações: a solução é o ponto de encontro. Explicação interativa (equação, sistema, gráfico, substituição, adição e classificação) e trilha de 6 níveis do básico ao avançado: é solução?, encontro no gráfico, substituição, adição direta, adição com multiplicação e SPD/SPI/SI. Desafio final com problemas no estilo Saeb, SARESP, Prova Paulista e Enem, passo a passo em cada resposta, gráfico da solução, medalhas e atividade com gabarito.",
    emoji: "🔀", cor: "coral", ferramenta: false, conteudo: "Álgebra"
  },
  "elevador-inteiros": {
    bncc: ["EF07MA03", "EF07MA04"],
    nivel: ["Fundamental 2"],
    nome: "Elevador dos Inteiros 3D",
    tema: "Números inteiros",
    desc: "O prédio é uma reta numérica em pé: andares acima do térreo são positivos e os subsolos, negativos. Em 3D, o aluno aperta o botão do andar da resposta e vê o elevador subir e descer andar por andar. 4 fases e 20 viagens: localizar e comparar inteiros, somar e subtrair, regra de sinais (− (−4) = sobe 4) e problemas com duas viagens. Dicas, sequência de acertos, revisão dos erros e desafio no caderno com gabarito.",
    emoji: "🛗", cor: "laranja", ferramenta: false, conteudo: "Números e operações"
  },
  "investcity": {
    bncc: ["EF07MA02", "EF09MA05", "EM13MAT203"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "InvestCity 2.5D",
    tema: "Ativos, passivos e juros compostos",
    desc: "Banco Imobiliário de Educação Financeira em tabuleiro 2.5D: compre e melhore imóveis (ativos), fuja das tentações (passivos), monte a Reserva que rende 5% por volta e enfrente golpes do Pix e imprevistos. 14 desafios de porcentagem e juros com resolução, contra a CPU ou em dupla, e desafio final com gabarito.",
    emoji: "🏦", cor: "azul", ferramenta: false, conteudo: "Educação Financeira"
  },
  "tangram-3d": {
    bncc: ["EF04MA21", "EF06MA07", "EF07MA32"],
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Tangram 3D",
    tema: "Figuras, frações e áreas",
    desc: "Monte 11 figuras com as 7 peças em 3D (casa, barco, peixe, gato, foguete e até o quadrado clássico), descubra a fração e a área de cada peça em 8 perguntas e crie figuras livres. Com dicas, estrelas e pontuação.",
    emoji: "🧩", cor: "coral", ferramenta: false, conteudo: "Geometria plana"
  },
  "fazenda-contagem": {
    bncc: ["EF01MA01", "EF01MA02"],
    nivel: ["Fundamental 1"],
    nome: "Fazenda da contagem",
    tema: "Contagem",
    desc: "Conte os animais da fazenda e toque no número certo. Três fases, de 1 a 5, de 1 a 10 e de 6 a 15.",
    emoji: "🐄", cor: "amarelo", ferramenta: false, conteudo: "Números e operações"
  },
  "corrida-dezenas": {
    bncc: ["EF01MA07", "EF02MA04"],
    nivel: ["Fundamental 1"],
    nome: "Corrida das dezenas",
    tema: "Dezenas e unidades",
    desc: "Monte o número com o material dourado (barras de 10 e cubinhos de 1), confira no quadro de valor de lugar e leve o corredor até a chegada.",
    emoji: "🏃", cor: "verde", ferramenta: false, conteudo: "Números e operações"
  },
  "monte-desenho": {
    bncc: ["EF01MA14", "EF02MA15"],
    nivel: ["Fundamental 1"],
    nome: "Monte o desenho",
    tema: "Figuras planas",
    desc: "Descubra quadrado, retângulo, triângulo e círculo e monte um desenho com eles. Perguntas e desenhos diferentes a cada partida (casinha, foguete, barco, robô e parque).",
    emoji: "🔷", cor: "azul", ferramenta: false, conteudo: "Geometria plana"
  },
  "relogio-horas": {
    bncc: ["EF03MA23"],
    nivel: ["Fundamental 1"],
    nome: "Relógio das horas",
    tema: "Horas e relógio",
    desc: "Ajuste o relógio de ponteiros para as horas em ponto e meia hora pedidas.",
    emoji: "⏰", cor: "lilas", ferramenta: false, conteudo: "Grandezas e medidas"
  },
  "quebra-cabeca-soma": {
    bncc: ["EF01MA06", "EF02MA05"],
    nivel: ["Fundamental 1"],
    nome: "Quebra-cabeça da soma",
    tema: "Adição",
    desc: "Escolha duas peças que somam o número pedido. Cinco rodadas, de 5 a 15, com a conta montada na tela e dica quando falta ou passa.",
    emoji: "🧩", cor: "coral", ferramenta: false, conteudo: "Números e operações"
  },
  "cartesiano-desenhos": {
    bncc: ["EF05MA15", "EF06MA16"],
    nome: "Plano Cartesiano · Desenhos",
    tema: "Plano cartesiano",
    desc: "Localize pontos pelas coordenadas (x, y) e descubra figuras ligando os pontos. Crie seu próprio desenho e imprima a atividade para os alunos.",
    emoji: "📍", cor: "azul", ferramenta: false, conteudo: "Geometria plana", nivel: ["Fundamental 1", "Fundamental 2"]
  },
  "memoria-horas": {
    bncc: ["EF03MA23"],
    nome: "Memória das horas",
    tema: "Horas e relógio",
    desc: "Encontre o par: a hora escrita e o relógio que mostra essa hora. Até 18 pares, com meias horas, pontos, espiada e recorde.",
    emoji: "🧠", cor: "lilas", ferramenta: false, conteudo: "Grandezas e medidas", nivel: ["Fundamental 1"]
  },
  "memoria-areas": {
    bncc: ["EF07MA31", "EF08MA19"],
    nome: "Memória das áreas",
    tema: "Áreas de figuras planas",
    desc: "Relacione 12 figuras planas às fórmulas da área, do quadrado ao setor circular, com legenda do que significa cada letra.",
    emoji: "📐", cor: "coral", ferramenta: false, conteudo: "Geometria plana", nivel: ["Fundamental 2", "Ensino Médio"]
  },
  "memoria-fracoes-equivalentes": {
    bncc: ["EF05MA04", "EF06MA07"],
    nome: "Memória das frações equivalentes",
    tema: "Frações equivalentes",
    desc: "Grupos de três frações equivalentes, como 1/2, 2/4 e 4/8. Até 12 grupos (36 cartas).",
    emoji: "🧠", cor: "verde", ferramenta: false, conteudo: "Números e operações", nivel: ["Fundamental 1", "Fundamental 2"]
  },
  "memoria-fracao-decimal-porcentagem": {
    bncc: ["EF05MA06", "EF06MA08"],
    nome: "Memória: fração, decimal e %",
    tema: "Frações, decimais e porcentagem",
    desc: "Junte fração, decimal e porcentagem do mesmo valor, como 1/4, 0,25 e 25%. Até 12 grupos (36 cartas).",
    emoji: "🧠", cor: "amarelo", ferramenta: false, conteudo: "Proporção e porcentagem", nivel: ["Fundamental 1", "Fundamental 2"]
  },
  "memoria-potencia-valor": {
    bncc: ["EF08MA01"],
    nome: "Memória das potências",
    tema: "Potências",
    desc: "Relacione cada potência ao seu valor, como 2³ com 8. Até 20 pares.",
    emoji: "🧠", cor: "azul", ferramenta: false, conteudo: "Números e operações", nivel: ["Fundamental 2", "Ensino Médio"]
  },
  "memoria-raiz-valor": {
    bncc: ["EF08MA02"],
    nome: "Memória das raízes",
    tema: "Raízes quadradas",
    desc: "Relacione cada raiz quadrada ao seu valor, de √1 a √400. Até 20 pares.",
    emoji: "🧠", cor: "lilas", ferramenta: false, conteudo: "Números e operações", nivel: ["Fundamental 2", "Ensino Médio"]
  },
  "memoria-equacao-solucao": {
    bncc: ["EF07MA18"],
    nome: "Memória das equações",
    tema: "Equações do 1º grau",
    desc: "Relacione cada equação do 1º grau ao valor de x, com soluções de 1 a 20. Até 20 pares.",
    emoji: "🧠", cor: "coral", ferramenta: false, conteudo: "Álgebra", nivel: ["Fundamental 2", "Ensino Médio"]
  },
  "quiz-halloween": {
    nome: "Quiz Assombrado · Halloween",
    tema: "Quiz de Halloween",
    desc: "15 desafios de matemática com tema de Halloween no estilo quiz de auditório: tempo, pontos por rapidez, bônus de sequência, explicações e ranking.",
    emoji: "🎃", cor: "coral", ferramenta: false, conteudo: "Desafios", nivel: ["Fundamental 2"]
  },
  "gamifica-cards": {
    conteudo: "Ao vivo com a turma",
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Gamifica Cards",
    tema: "Ferramenta do professor",
    desc: "A alternativa brasileira ao Plickers: quiz com cartões impressos em que o celular do professor lê as respostas da turma (alunos sem celular e sem internet). Anexe perguntas do Word, Excel ou texto e a app monta os slides e os relatórios. Projete pelo celular ou pelo computador (gamificaeducacao.com.br/tela).",
    emoji: "🃏", cor: "lilas", ferramenta: true,
    tipo: "ferramenta"
  },
  "tabuada-turbo": {
    bncc: ["EF03MA03", "EF04MA04"],
    nome: "Tabuada Turbo",
    tema: "Tabuada",
    desc: "Treine a tabuada de multiplicação e de divisão: treino com dica de bolinhas, contra o relógio (60 s), duelo para dois jogadores e ranking da turma, com cronômetro por aluno, pódio e impressão do resultado.",
    emoji: "✖️", cor: "amarelo", ferramenta: false, conteudo: "Números e operações", nivel: ["Fundamental 1", "Fundamental 2"]
  },
  "potencia-raiz-turbo": {
    bncc: ["EF08MA01", "EF08MA02"],
    nome: "Potência e Raiz Turbo",
    tema: "Potenciação e radiciação",
    desc: "Treine quadrados, cubos, potências e raízes quadradas e cúbicas: treino com dica e tabela de apoio, contra o relógio (60 s), duelo para dois jogadores e ranking da turma com cronômetro, pódio e impressão.",
    emoji: "🔺", cor: "lilas", ferramenta: false, conteudo: "Números e operações", nivel: ["Fundamental 2", "Ensino Médio"]
  },
  "quiz-ao-vivo": {
    conteudo: "Ao vivo com a turma",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Gamifica Live (Quiz ao vivo)",
    tema: "Quiz em tempo real",
    desc: "Toda a emoção do Kahoot, feita para a sua sala: você projeta, os alunos respondem pelo celular em gamificaeducacao.com.br/vivo com um código. Cinco tipos de pergunta (múltipla escolha, verdadeiro ou falso, resposta numérica, ordenar etapas e enquete), fórmulas como no livro, música, ranking animado, pódio e relatório da turma. Crie seus quizzes ou importe de planilha.",
    emoji: "⚡", cor: "lilas", ferramenta: true
  },
  "calculadora-cientifica": {
    conteudo: "Números e operações",
    bncc: ["EF06MA03", "EF07MA02", "EF09MA14", "EM13MAT303"],
    nivel: ["Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Calculadoras: Comum, Científica e Financeira",
    tema: "Uso da calculadora e matemática financeira",
    desc: "Três calculadoras em uma: a Comum, para as contas do dia a dia; a Científica, inspirada na mais usada nas escolas, com visor que mostra frações, potências e raízes como no livro; e a Financeira no estilo HP 12c (RPN), com n, i, PV, PMT, FV, NPV e IRR e exemplos guiados que apertam as teclas com você. Tem 💡 Explica as teclas e Desafio com 10 missões que envia a nota.",
    emoji: "🧮", cor: "amarelo",
    tipo: "simulador"
  },
  "calculadora-grafica": {
    conteudo: "Funções e trigonometria",
    bncc: ["EF09MA06", "EM13MAT302", "EM13MAT306", "EM13MAT401", "EM13MAT402"],
    nivel: ["Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Calculadora Gráfica",
    tema: "Funções",
    desc: "Digite qualquer função e mexa nos controles deslizantes (a, b, c…) para ver o gráfico mudar. Modelos de afim, quadrática, cúbica, exponencial, logarítmica, modular, seno, cosseno, tangente, raiz e hipérbole, com raízes, vértice e tabela de valores.",
    emoji: "📈", cor: "azul", ferramenta: true,
    tipo: "simulador"
  },
  "fracoes-visuais": {
    conteudo: "Números e operações",
    bncc: ["EF05MA03", "EF05MA04", "EF05MA05", "EF06MA07", "EF06MA10"],
    nivel: ["Fundamental 1", "Fundamental 2"],
    nome: "Frações Visuais",
    tema: "Frações",
    desc: "Simulador com pizzas e barras: compare frações (com reta numérica), descubra equivalentes cortando os pedaços, some e subtraia passo a passo com MMC. Termina com um desafio de 10 questões.",
    emoji: "🍕", cor: "laranja", ferramenta: false,
    tipo: "simulador"
  },
  "material-dourado": {
    conteudo: "Números e operações",
    bncc: ["EF02MA04", "EF03MA01", "EF03MA02", "EF03MA05", "EF06MA02"],
    nivel: ["Fundamental 1", "Fundamental 2"],
    nome: "Material Dourado e Ábaco",
    tema: "Sistema de numeração",
    desc: "Monte números com cubinhos, barras, placas e cubo (ou no ábaco) e veja o valor posicional. Faça adição com reserva e subtração com empréstimo passo a passo, junto com a conta armada. Termina com desafio.",
    emoji: "🟨", cor: "amarelo", ferramenta: false,
    tipo: "simulador"
  },
  "lousa-geometria": {
    bncc: ["EF06MA27", "EF07MA24", "EF08MA15", "EF08MA17"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Lousa de Geometria",
    tema: "Construções geométricas",
    desc: "Régua, compasso e transferidor na tela, com ímã nos pontos e cruzamentos. 6 construções guiadas com correção automática: triângulo equilátero, mediatriz, bissetriz, ângulo de 60°, triângulo 3-4-5 e soma dos ângulos do triângulo.",
    emoji: "📐", cor: "verde", ferramenta: false,
    tipo: "simulador", conteudo: "Geometria plana"
  },
  "enquete-ao-vivo": {
    conteudo: "Ao vivo com a turma",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Enquete e Nuvem de Palavras Ao Vivo",
    tema: "Enquete em tempo real",
    desc: "Estilo Mentimeter: os alunos respondem anônimos pelo celular em gamificaeducacao.com.br/enquete e o resultado aparece no projetor na hora. Múltipla escolha, nuvem de palavras, escala de 1 a 5 e mural de respostas, com filtro de palavrões.",
    emoji: "📊", cor: "azul", ferramenta: true,
    tipo: "ferramenta"
  },
  "fichas-tabuada": {
    bncc: ["EF03MA03", "EF03MA05", "EF04MA04"],
    nivel: ["Fundamental 1", "Fundamental 2"],
    nome: "Fichas de Tabuada e Cálculo Mental",
    tema: "Ferramenta do professor",
    desc: "Gere fichas para imprimir: tabuadas, número que falta, tabela pitagórica, adição e subtração mental, dobro e metade, ×÷ por 10/100/1000, porcentagem, expressões, potências e raízes. Várias versões, letra grande e gabarito separado.",
    emoji: "🖨️", cor: "lilas", ferramenta: true, tipo: "ferramenta", conteudo: "Gerar materiais"
  },
  "ligar-classificar": {
    bncc: ["EF08MA01", "EF08MA02", "EF09MA03"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Ligar e Classificar: Potências e Raízes",
    tema: "Potenciação e radiciação",
    desc: "Ligue colunas (potências, raízes, propriedades, bases negativas e frações) e arraste cartões para categorias (quadrado perfeito, mesmo valor, sinal, raiz exata). Com combo, estrelas e dicas. Tem editor para criar o seu jogo de qualquer matéria.",
    emoji: "🔗", cor: "lilas", ferramenta: false, conteudo: "Números e operações"
  },
  "mural-eletronico": {
    conteudo: "Ao vivo com a turma",
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Mural Eletrônico",
    tema: "Mural colaborativo",
    desc: "Mural da turma no estilo Padlet: texto, imagem, áudio, vídeo, links e arquivos, com comentários, reações, código de acesso, QR Code, PDF e modo apresentação. Os alunos postam pelo celular, sem criar conta.",
    emoji: "📌", cor: "amarelo", ferramenta: true,
    tipo: "ferramenta", link: "/mural/"
  },
  "planificacao-solidos": {
    bncc: ["EF03MA14", "EF04MA17", "EF05MA16", "EF06MA17", "EM13MAT309"],
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Planificação de Sólidos",
    tema: "Geometria espacial",
    desc: "15 sólidos em 3D (cubo, paralelepípedo, prismas, pirâmides, os 5 de Platão, cilindro e cone) que abrem e fecham animados. Mude as medidas, veja faces, vértices, arestas, Euler, área e volume, e imprima a planificação com abas para montar. Tem desafio.",
    emoji: "🧊", cor: "azul", ferramenta: false,
    tipo: "simulador", conteudo: "Geometria espacial"
  },
  "ilha-tesouros-matematicos": {
    nivel: ["Fundamental 1", "Fundamental 2"],
    bncc: ["EF03MA06", "EF03MA07", "EF03MA08", "EF04MA03"],
    nome: "Aventura na Ilha dos Tesouros Matemáticos",
    tema: "Problemas das 4 operações",
    desc: "Situações do dia a dia com adição, subtração, multiplicação e divisão: 8 praias com desenhos para contar, dica, leitura em voz alta e explicação de cada erro, e o Desafio do Baú com resposta digitada. 3 níveis, estrelas, alto contraste e resolução com conta armada.",
    emoji: "🏝️", cor: "verde", ferramenta: false, conteudo: "Números e operações"
  },
  "lojinha-troco": {
    nivel: ["Fundamental 1", "Fundamental 2"],
    bncc: ["EF02MA20", "EF03MA24", "EF04MA25", "EF05MA07"],
    nome: "Lojinha do Troco",
    tema: "Sistema monetário",
    desc: "Dinheiro de brinquedo com cédulas e moedas: conte quanto tem no balcão, pague a conta certinha, dê o troco com o dinheiro do caixa e calcule o troco de várias compras. 4 níveis com dicas e estrelas.",
    emoji: "🏪", cor: "verde", ferramenta: false, conteudo: "Educação Financeira"
  },
  "financiamento-sac-price": {
    nivel: ["Ensino Médio", "Superior"],
    bncc: ["EM13MAT203", "EM13MAT303"],
    nome: "Financiamento: SAC × Price",
    tema: "Sistemas de amortização",
    desc: "Digite valor, taxa (ao mês ou ao ano) e parcelas: veja lado a lado o SAC e a Price, com tabela de amortização, gráfico de juros e amortização, saldo devedor e planilha. Desafio de 8 questões que envia a nota.",
    emoji: "🏦", cor: "lilas", ferramenta: false,
    tipo: "simulador", conteudo: "Educação Financeira"
  },
  "calculadora-imc": {
    conteudo: "Saúde e bem-estar",
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Simulador de IMC",
    tema: "Saúde e Educação Física",
    desc: "Calcule o IMC, veja a classificação da OMS e a faixa de massa adequada. Tem passo a passo, desafio e atividade.",
    emoji: "⚖️", cor: "azul", ferramenta: true,
    tipo: "simulador"
  },
  "calculo-proteina": {
    conteudo: "Saúde e bem-estar",
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Simulador de Proteína Diária",
    tema: "Saúde e Educação Física",
    desc: "Descubra quantos gramas de proteína por dia e como dividir nas refeições, conforme massa e objetivo.",
    emoji: "🥩", cor: "laranja", ferramenta: true,
    tipo: "simulador"
  },
  "calculo-agua": {
    conteudo: "Saúde e bem-estar",
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Simulador de Hidratação",
    tema: "Saúde e Educação Física",
    desc: "Calcule quanta água beber por dia, com exercício e clima, e acompanhe os copos do seu dia.",
    emoji: "💧", cor: "verde", ferramenta: true,
    tipo: "simulador"
  },
  "pitagoras-agua-3d": {
    bncc: ["EF09MA13", "EF09MA14", "EM13MAT308"],
    conteudo: "Geometria plana",
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Pitágoras em 3D: encha os quadrados",
    tema: "Teorema de Pitágoras",
    desc: "Veja em 3D a água dos quadrados dos catetos caber exatamente no quadrado da hipotenusa. Gire a cena, teste triângulos e vença 8 desafios.",
    emoji: "🌊", cor: "azul", ferramenta: true,
    tipo: "simulador"
  },
  "tesouro-das-integrais": {
    nivel: ["Ensino Médio", "Superior"],
    nome: "Tesouro das Integrais",
    tema: "Integral definida",
    desc: "Aventura em 10 fases: resolva integrais definidas passo a passo, ganhe estrelas e suba no ranking. Gera relatório em Word, PDF e Excel.",
    emoji: "🧭", cor: "lilas",
    conteudo: "Cálculo"
  },
  "linha-do-tempo-3d": {
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Linha do Tempo 3D",
    tema: "História",
    desc: "Viaje em 3D por 6 estações da história: do mundo moderno ao mundo atual. Leia, entenda causas e consequências e resolva os desafios para desbloquear a próxima.",
    emoji: "⏳", cor: "amarelo",
    conteudo: "História"
  },
  "caso-1889-mesa-historiador": {
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Mesa do Historiador: 8 casos",
    tema: "História do Brasil e do mundo",
    desc: "Investigue 8 casos da história com imagens e documentos: separe causas e consequências, ganhe pontos, e receba sua nota de 0 a 10 no final.",
    emoji: "📁", cor: "coral",
    conteudo: "História"
  },
  "construtor-de-volumes": {
    bncc: ["EF05MA21", "EF07MA30"],
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Construtor de Volumes",
    tema: "Volume de sólidos",
    desc: "Monte construções em 3D, como no Minecraft, e descubra o volume: cada bloco vale 1 cm³. 4 fases, pontuação e nota de 0 a 10.",
    emoji: "🧱", cor: "verde",
    conteudo: "Geometria espacial"
  },
  "cidade-das-formas-explorador-3d": {
    bncc: ["EF02MA14", "EF03MA13"],
    nivel: ["Fundamental 1", "Fundamental 2"],
    nome: "Cidade das Formas: Explorador 3D",
    tema: "Sólidos geométricos",
    desc: "Gire construções da cidade em 3D e descubra cubo, paralelepípedo, cilindro, cone e esfera. Conte as partes chatas e descubra quais peças rolam, em uma missão com vidas e pontos.",
    emoji: "🏙️", cor: "azul",
    conteudo: "Geometria espacial"
  },
  "compasso-que-fecha": {
    bncc: ["EF06MA07", "EF06MA10"],
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Compasso que Fecha",
    tema: "Frações e figuras musicais",
    desc: "Monte compassos com semibreve, mínima, semínima e colcheia e ouça cada figura. O compasso só vale quando a soma fecha exatamente 1.",
    emoji: "🎼", cor: "lilas",
    conteudo: "Números e operações"
  },
  "semelhanca-piramide-3d": {
    bncc: ["EF09MA12", "EF09MA14", "EM13MAT308"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Teorema de Tales: a Altura da Pirâmide",
    tema: "Teorema de Tales e semelhança de triângulos",
    desc: "Refaça a experiência de Tales de Mileto no Egito: veja os raios de sol paralelos, compare a sombra da estaca com a da pirâmide 3D e descubra a altura. Depois, desafios com razão de semelhança.",
    emoji: "🔺", cor: "laranja",
    conteudo: "Geometria plana"
  },
  "integral-na-gestao": {
    nivel: ["Superior"],
    nome: "Integral na Gestão",
    tema: "Integral definida (aplicações em Administração, Economia e Contabilidade)",
    desc: "Dois modos com a lista de exercícios de integral definida: questões 1 a 10 (exercícios de cálculo) e questões 11 a 20 (situações-problema de CSA: custo, receita, lucro, excedente, assinaturas, vendas). Escolha a integral, ache a antiderivada e calcule vendo a área no gráfico. Pontos, combo, estrelas e nota enviada ao professor.",
    emoji: "📈", cor: "azul", conteudo: "Cálculo"
  },
  "integral-em-passos": {
    nivel: ["Ensino Médio", "Superior"],
    nome: "Integral em Passos",
    tema: "Integral definida passo a passo",
    desc: "Calcule integrais definidas em 4 passos: início e fim do intervalo, primitiva, F(b) − F(a) e o valor final. Ganhe XP, combo e entre no ranking.",
    emoji: "📐", cor: "azul",
    conteudo: "Cálculo"
  },
  "mercadinho-3d-pro": {
    bncc: ["EF03MA24", "EF04MA25", "EF05MA06", "EF07MA02"],
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Mercadinho 3D PRO: Troco, Compras e Educação Financeira",
    tema: "Dinheiro e porcentagem",
    desc: "Monte compras no mercadinho em 3D, dê troco, cumpra orçamentos e calcule ofertas. Três níveis: valores inteiros, centavos e porcentagem.",
    emoji: "🛒", cor: "verde",
    conteudo: "Educação Financeira"
  },
  "missao-educatec": {
    nivel: ["Superior"],
    nome: "Missão EducaTec: a Escola do Futuro",
    tema: "Educação e Tecnologia",
    desc: "Acenda as 6 salas da escola: tecnologias na educação, o dia do professor, gestão escolar, teorias e TICs (SAMR, TPACK), aplicativos e dados com LGPD. Termina no Grande Conselho de Classe, com tempo e 3 vidas.",
    emoji: "🏫", cor: "azul",
    conteudo: "Educação e Tecnologia"
  },
  "tradutor-libras": {
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Tradutor de LIBRAS",
    tema: "Inclusão e Acessibilidade",
    desc: "Digite ou fale qualquer texto e veja o avatar 3D traduzir para Língua Brasileira de Sinais (LIBRAS) em tempo real. Inclui glossário de palavras do cotidiano escolar e matemática. Powered by VLibras / UFPB.",
    emoji: "🤟", cor: "verde",
    tipo: "ferramenta",
    ferramenta: true,
    conteudo: "Inclusão"
  },
  "sistema-solar-3d": {
    bncc: ["EF08CI12", "EF08CI13", "EF09CI14", "EM13CNT204"],
    nivel: ["Fundamental 2", "Ensino Médio", "Superior"],
    nome: "Sistema Solar 3D",
    tema: "Planetas, Lua, Estações e Eclipses",
    desc: "Viaje pelo Sistema Solar em 3D: veja as fases da Lua, eclipses, estações do ano e as Leis de Kepler, alterne entre escala didática e proporcional e calcule seu peso e sua idade em cada astro. Inclui 5 missões com pontuação.",
    emoji: "🪐", cor: "azul",
    tipo: "simulador",
    conteudo: "Astronomia"
  },
  "show-da-matematica": {
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Show da Matemática",
    tema: "Acaso, padrões e fractais",
    desc: "Cinco experimentos animados para passar na TV da feira de ciências: Tabuleiro de Galton, tabuada no círculo, girassol de Fibonacci, π pela chuva de pontos e Triângulo de Sierpinski. Roda sozinho, com música, narração e QR Code.",
    emoji: "🎪", cor: "lilas",
    tipo: "simulador",
    ferramenta: true,
    conteudo: "Estatística e probabilidade"
  },
  "simulador-optica": {
    bncc: ["EM13CNT301", "EM13CNT302"],
    nivel: ["Ensino Médio", "Superior"],
    nome: "Simulador de Óptica",
    tema: "Espelhos, Refração e Lentes",
    desc: "Explore espelhos planos e esféricos, refração de luz com a Lei de Snell e lentes convergentes/divergentes. Simulações interativas com raios, cálculo automático pela Equação de Gauss e quiz final.",
    emoji: "🔭", cor: "azul",
    tipo: "simulador",
    conteudo: "Física"
  },
  "soap-express-esf": {
    nivel: ["Superior"],
    nome: "SOAP Express ESF",
    tema: "Saúde na Atenção Primária",
    desc: "Gerador de evolução de enfermagem no padrão SOAP para o e-SUS APS. Escolha os achados com cliques, marque condutas e códigos CIAP-2 e copie o texto pronto. Linhas de cuidado: Hiperdia, Puericultura, Preventivo e Acolhimento.",
    emoji: "🩺", cor: "coral",
    tipo: "ferramenta",
    ferramenta: true,
    conteudo: "Saúde e bem-estar"
  },
  "rota-neon": {
    bncc: ["EF07MA02", "EF09MA05", "EM13MAT203", "EM13MAT303"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Rota Neon: Cidade Solar",
    tema: "Conceitos e cálculos de Educação Financeira",
    desc: "Dirija em 3D por uma cidade neon ao pôr do sol, siga a seta e o minimapa até cada cliente e responda perguntas de Educação Financeira: orçamento, receita e despesa, poupança, desconto, juros simples e compostos, inflação, cartão de crédito e golpes. São 44 tipos de pergunta, 15 por turno, que mudam a cada partida. A cada nível anoitece. Tem modo leve para aparelhos mais simples.",
    emoji: "🏎️", cor: "lilas",
    conteudo: "Educação Financeira"
  },
  "operacao-blindagem-wald": {
    bncc: ["EM13MAT102", "EM13MAT106"],
    nivel: ["Ensino Médio", "Superior"],
    nome: "Operação Blindagem: o Caso Abraham Wald",
    tema: "Viés de sobrevivência e probabilidade condicional",
    desc: "Uma história real da 2ª Guerra: os aviões voltam cheios de furos e você decide onde colocar o aço. Depois descobre o raciocínio do matemático Abraham Wald, conta aviões com números simples, simula 400 aviões e aprende a diferença entre P(A | R) e P(R | A). Tem XP, patentes, conquistas, sons e desafio final com 6 questões.",
    emoji: "✈️", cor: "verde",
    conteudo: "Estatística e probabilidade",
    tipo: "simulador"
  },
  "math-runner": {
    bncc: ["EF06MA05", "EF07MA02", "EF07MA18", "EF09MA05", "EM13MAT303"],
    nivel: ["Fundamental 2", "Ensino Médio"],
    nome: "Math Runner: Pista Infinita",
    tema: "Cálculo rápido e Educação Financeira",
    desc: "Corrida neon em 3 pistas: leia a pergunta e vá para a pista da resposta certa antes do portão chegar. Trilhas de Matemática (primos, potências, raízes, equações, frações, geometria), Educação Financeira (desconto, juros simples e compostos, regra 50-30-20, inflação) e Misto. Tem 3 ritmos, combo, músicas e, no final, a revisão de cada erro com a resolução passo a passo.",
    emoji: "🏃", cor: "azul",
    conteudo: "Números e operações"
  },
  "desafio-provao-paulista-2026": {
    bncc: ["EM13MAT104", "EM13MAT301", "EM13MAT302", "EM13MAT304", "EM13MAT307", "EM13MAT308", "EM13MAT309", "EM13MAT310", "EM13MAT314", "EM13MAT316", "EM13MAT503", "EM13MAT507"],
    nivel: ["Ensino Médio"],
    nome: "Desafio Provão Paulista 2026: Arena Matemática",
    tema: "Simulado Provão Paulista e SARESP (3ª série)",
    desc: "Simulado gamificado com os 18 descritores de Matemática do Provão Paulista e do SARESP: 72 questões no banco e um gerador que cria questões novas a cada rodada. 4 modos (Simulado Completo, Maratona, Treino por Eixo e Turbo contra o relógio), dica do professor, eliminar 2 erradas, combo, XP, figuras com as medidas, resolução passo a passo com a pegadinha de cada questão e boletim por eixo para imprimir.",
    emoji: "🏆", cor: "amarelo",
    conteudo: "Desafios"
  },
  "cruza-contas": {
    bncc: ["EF04MA04", "EF04MA13", "EF04MA15", "EF05MA11"],
    nivel: ["Fundamental 1", "Fundamental 2", "Ensino Médio"],
    nome: "Cruza-Contas: o Mural de Azulejos",
    tema: "Quatro operações e número desconhecido",
    desc: "Cruzadinha de contas: arraste ou toque na peça que completa cada conta, sabendo que o número do cruzamento serve para as duas. São 5 murais, da soma até 20 às quatro operações com sinais escondidos. A cada acerto o mural de azulejos ganha cor. Tem dica pela operação inversa, explicação do erro, treino sem nota com murais sempre novos e revisão no final.",
    emoji: "🧩", cor: "azul",
    conteudo: "Números e operações"
  },
};
/* Itens parecidos aparecem em UM cartão só; o professor escolhe dentro dele. Os ids continuam valendo (tarefas e links antigos). */
window.GRUPOS = {
 "jogo-da-memoria": {
  "nome": "Jogo da Memória da Matemática",
  "tema": "7 conteúdos para escolher",
  "desc": "Encontre os pares e revise o conteúdo que você escolher: áreas, equações do 1º grau, frações equivalentes, fração com decimal e porcentagem, horas, potências ou raízes.",
  "emoji": "🧠",
  "cor": "lilas",
  "conteudo": "Números e operações",
  "itens": [
   "memoria-horas",
   "memoria-fracoes-equivalentes",
   "memoria-fracao-decimal-porcentagem",
   "memoria-potencia-valor",
   "memoria-raiz-valor",
   "memoria-equacao-solucao",
   "memoria-areas"
  ],
  "capa": "memoria-horas"
 },
 "ultima-carta": {
  "nome": "Última Carta",
  "tema": "3 baralhos: frações, potências e raízes",
  "desc": "Jogo de cartas contra o Prof. Robô ou com um colega. Jogue pela cor ou pelo valor e fique sem cartas primeiro. Escolha o baralho: frações e decimais, potências ou raízes.",
  "emoji": "🃏",
  "cor": "coral",
  "conteudo": "Números e operações",
  "itens": [
   "uno-fracoes-decimais",
   "uno-potenciacao",
   "uno-radiciacao"
  ],
  "capa": "uno-potenciacao"
 },
 "trilha-jornada-financeira": {
  "nome": "Jornada Financeira",
  "tema": "3 partes ou o jogo completo",
  "desc": "Metas, inflação, investimentos e juros compostos em uma jornada com fases. Atribua uma parte por aula, cada uma com a sua nota, ou use o jogo completo.",
  "emoji": "🚀",
  "cor": "amarelo",
  "conteudo": "Educação Financeira",
  "itens": [
   "jornada-financeira-parte-1",
   "jornada-financeira-parte-2",
   "jornada-financeira-parte-3",
   "jornada-financeira"
  ],
  "capa": "jornada-financeira"
 },
 "trilha-cidadao-consciente": {
  "nome": "Missão Cidadão Consciente",
  "tema": "3 partes ou o jogo completo",
  "desc": "Golpes, CET, dados pessoais, consumo e apostas: decisões do dia a dia com ética e segurança. Atribua uma parte por aula, cada uma com a sua nota, ou use o jogo completo.",
  "emoji": "🛡️",
  "cor": "verde",
  "conteudo": "Educação Financeira",
  "itens": [
   "missao-cidadao-consciente-parte-1",
   "missao-cidadao-consciente-parte-2",
   "missao-cidadao-consciente-parte-3",
   "missao-cidadao-consciente"
  ],
  "capa": "missao-cidadao-consciente"
 },
 "treino-olitef": {
  "nome": "Treino para a OLITEF",
  "tema": "Níveis 1, 2 e 3",
  "desc": "Preparação para a olimpíada de educação financeira: fases com pistas e laboratórios e, no fim, um simulado de 20 questões. Escolha o nível da sua turma. Material independente, sem vínculo com a organização da olimpíada.",
  "emoji": "🗺️",
  "cor": "azul",
  "conteudo": "Educação Financeira",
  "itens": [
   "olitef-2026-nivel-1",
   "olitef-2026-nivel-2",
   "olitef-2026-nivel-3"
  ],
  "capa": "olitef-2026-nivel-1"
 },
 "laboratorio-de-saude": {
  "nome": "Laboratório de Saúde",
  "tema": "IMC, proteína e hidratação",
  "desc": "Três simuladores que ligam contas simples à saúde e à Educação Física. Escolha entre IMC, proteína diária e hidratação.",
  "emoji": "🍎",
  "cor": "coral",
  "conteudo": "Saúde e bem-estar",
  "tipo": "simulador",
  "itens": [
   "calculadora-imc",
   "calculo-proteina",
   "calculo-agua"
  ],
  "capa": "calculadora-imc"
 },
 "qr-code": {
  "nome": "QR Code: criar e ler",
  "tema": "Ferramenta do professor",
  "desc": "Crie um QR Code com link ou texto para os alunos ou leia um código pela câmera.",
  "emoji": "🔳",
  "cor": "azul",
  "conteudo": "Gerar materiais",
  "tipo": "ferramenta",
  "itens": [
   "gerador-qrcode",
   "leitor-qrcode"
  ],
  "capa": "leitor-qrcode"
 }
};
