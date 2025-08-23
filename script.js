const questions = [

  
  {
    question: "Qual resposta possui todas as dimensões dos sistemas de informação?",
    answers: ["Tecnologia, Processamento e Informação.", "Tecnologia, Processamento e Organizações.", "Tecnologia da Informação, Pessoas e Organizações.", "Tecnologia da Informação, Pessoas e Processamento."],
    correct: 2
  },
  {
    question: "Por que, de acordo com Laudon e Laudon (2023), os Sistemas de Informação são vistos como fundamentais para as organizações atuais?",
    answers: ["Somente para comunicação entre colaboradores de uma empresa.", "Para apoiar a tomada de decisão, melhorar a eficiência operacional e possibilitar vantagem competitiva.", "Para armazenar grandes volumes de dados sem considerar sua análise.", "Apenas para substituir tarefas manuais por automação básica."],
    correct: 1
  },
  {
    question: "Qual é a relação entre Sistemas de Informação e Empresas",
    answers: ["As empresas e os sistemas de informação estão interligados, pois os sistemas apoiam operações, tomada de decisão e estratégias competitivas.", "Os sistemas de informação são apenas ferramentas tecnológicas sem impacto nos negócios.", "Sistemas de informação servem apenas para automatizar processos repetitivos.", "Empresas funcionam melhor sem sistemas de informação, pois esses geram custos desnecessários."],
    correct: 0
  },

  {
    question: "Sobre os tipos de sistemas, indique qual alternativa é a verdadeira",
    answers: ["Sistemas simples  interagem com o ambiente que estão inseridos, diferente dos complexos, que são autocontidos.", "Sistemas probabilísticos trabalham de forma totalmente previsível, o que não aconteceu no deterministico.", "Sistemas abstratos existem na realidade física de espaço-tempo.", "Sistemas técnicos não envolvem elementos humanos, apenas equipamentos e programas computacionais."],
    correct: 3
  },

  {
  question:`De acordo com Neócles Pedro dos Santos, um sistema pode ser analisado em termos de eficiência, eficácia e efetividade. 

  Considere a analogia de um time de futebol: 

  I. Um time que domina a partida, joga bem, mas não consegue marcar gols, pode ser considerado. 
  II. Um time que joga mal, mas consegue marcar gols e vencer, pode ser considerado. 
  III. Um time que consegue jogar bem e atingir seus objetivos (gols e vitória).
  
  É considerado?`,  
    answers: ["Eficiente, eficaz e efetivo, respectivamente.", "Eficaz, eficiente e efetivo, respectivamente.", "Efetivo, eficiente e eficaz, respectivamente.", "Eficiente, ineficiente e eficaz, respectivamente."],
    correct: 0
  },

  {
  question:`De acordo com as características de um Sistema de Informação em uma organização, analise as afirmações abaixo: 

  I. As entradas de um sistema de informação são compostas por dados e informações brutas. 
  II. O processamento envolve atividades como calcular, classificar, organizar, armazenar e distribuir dados e informações. 
  III. As saídas representam informações com valor para o usuário. 
  IV. O ambiente de um sistema de informação envolve exclusivamente clientes, desconsiderando fornecedores, concorrentes e acionistas. 

  Qual alternativa está correta?`,  
    answers: ["Apenas I e II.", "Apenas II e IV.", "Apenas I, II e III.", "Apenas I, III e IV."],
    correct: 2
  },
  {
    question: `Na modelagem de sistemas, o modelo é uma representação simplificada da realidade que nos permite analisar e compreender melhor um sistema real. A análise de um modelo deve possibilitar avaliar como os elementos interdependentes contribuem para o alcance dos objetivos do sistema.    
    Sobre esse tópico, analise as afirmações abaixo;
        
    I. Modelos narrativos descrevem um sistema ou parte dele apenas com palavras. Um relatório seria um exemplo de modelo narrativo. 
    II. Uma maquete de um prédio é um exemplo de modelo esquemático, pois é um modelo que apresenta uma representação gráfica. 
    III. Um gráfico ou fluxograma é um tipo de modelo esquemático. 
    IV. Para que um modelo seja considerado correto e viável, ele deve representar 100% o sistema. 
    
    Com base nisso, quais afirmações estão corretas?`,
    answers: [" I e IV.", "I e III", "I, II e III.", "Todas as afirmativas estão corretas."],
    correct: 1
  },

  {
    question: `Imagine que uma rede de supermercados decidiu implantar um Sistema Integrado de Gestão (ERP) para controlar estoques, prever demandas e otimizar a cadeia de suprimentos. Após alguns meses, a empresa percebeu redução de custos, maior agilidade no atendimento e melhoria no relacionamento com fornecedores. 

    Com base nos conceitos apresentados por Laudon & Laudon (2023) e nos livros complementares, qual dimensão estratégica esse ERP mais fortalece para a organização?`,
    answers: ["Apoio apenas às transações operacionais.", "Eficiência operacional e vantagem competitiva por meio da otimização de processos.", "Exclusivamente o relacionamento com clientes.", "Apenas a coleta e armazenamento de dados."],
    correct: 1
  },

  {
    question: "De acordo com o texto Fundamentos de Sistemas de Informação, qual é o papel dos Sistemas de Informação (SI) na gestão das organizações?",
    answers: ["Garantir apenas o armazenamento de dados de forma bruta, sem necessidade de processamento", "Servir como um conjunto organizado que coleta, processa, armazena e distribui informações para apoiar a tomada de decisões.", "Substituir integralmente a Tecnologia da Informação (TI), sendo utilizados apenas em sistemas manuais e baseados em papel.", "Atuar exclusivamente como ferramenta de comunicação entre colaboradores, sem relação com a estratégia organizacional."],
    correct: 1
  },

  {
    question: "De acordo com Néocles A. Pereira, os sistemas podem ser classificados em diferentes tipos.",
    answers: ["Sistemas determinísticos possuem previsibilidade total em seus resultados.", "Sistemas probabilísticos não apresentam nenhuma incerteza nos eventos futuros.", "Sistemas abstratos só existem em formato físico, como máquinas e equipamentos.", "Sistemas complexos não interagem com o ambiente externo, sendo totalmente autocontidos."],
    correct: 0
  },

  {
    question: "Em um Sistema de Informação, os dados brutos se tornam informações úteis através do(a)?",
    answers: ["Armazenamento dos dados em um banco de dados.", "Armazenamento de dados e transmissão direta para gestores.", "Processamento de dados sem integração com outros elementos do sistema.", "Entrada, processamento, saída e  fornecer feedback."],
    correct: 3
  },

  {
    question: "Qual intuito principal dos Sistemas de Informações Gerenciais (SIG), evidenciado por Laudon & Laudon (2023)?",
    answers: ["Aumentar a interação social e econômica entre os colaboradores da empresa.", "Proporcionar uma ampla capacitação na área de SI no campo comportamental e no desenvolvimento.", "Substituir completamente a equipe de gerentes por um sistema automatizado.", "Gerar receita adicional para a empresa por meio de vendas automatizadas e sistematizadas, facilitando a gerência."],
    correct: 1
  },

  {
    question: "Sobre a definição de Sistema, qual das opções é a CORRETA?",
    answers: ["Um sistema é um conjunto de elementos independentes que não possuem objetivos em comum.", "Um sistema recebe entradas, processa e devolve saídas ao ambiente.", "Um sistema existe apenas no contexto tecnológico.", "Um sistema só pode ser físico, nunca abstrato."],
    correct: 1
  },

  {
    question: "A análise de um sistema de informação deve considerar três dimensões complementares. Quais são essas três dimensões e por que é fundamental analisá-las de forma integrada?",
    answers: ["As dimensões são Hardware, Software e Redes de Comunicação. A análise integrada é essencial para garantir a compatibilidade e o desempenho da infraestrutura tecnológica.", "As dimensões são Dados, Informação e Conhecimento. A análise integrada é importante para assegurar que o sistema agregue valor ao processo de tomada de decisão.", "As dimensões são tecnológica, organizacional e humana (pessoas). A análise integrada é crucial, pois o sucesso de um sistema depende da harmonia entre a tecnologia empregada, os processos de negócios da empresa e a aceitação e capacitação das pessoas que irão utilizá-lo.", "As dimensões são Planejamento, Controle e Execução. A análise integrada é necessária para garantir que o sistema de informação apoie todas as fases do ciclo de gestão de uma organização."],
    correct: 2
  },

  {
    question: `De acordo com Néocles Alves Pereira, o processo de tomada de decisão pode ocorrer desde o nível estratégico (alta administração) quanto operacional (supervisores), e as decisões podem ser classificadas como estruturadas ou não-estruturadas. 
    
    Diante dessa ótica, é interessante que o processo de tomada de decisão seja automatizado por uma linguagem computacional quando:`,
    answers: ["É um problema de grande proporção com muitas etapas em sua solução.", "É um problema inusitado porém simples, onde cada caso se difere mas não é necessário muito esforço para resolvê-lo.", "A decisão é estruturada e se repete com frequência, e há um procedimento de solução estabelecido.", "As decisões devem ser analisadas individualmente para melhores resultados, e o automatismo delas é um risco."],
    correct: 2
  },

  {
    question: "A adoção de sistemas integrados de gestão, como os ERPs, pode ser analisada sob diferentes perspectivas dentro da organização. Segundo Laudon & Laudon (2023), quando a empresa utiliza esse tipo de tecnologia para alinhar processos internos, reduzir desperdícios e gerar informações consistentes para decisões estratégicas, ela está priorizando qual dimensão?",
    answers: ["Coleta passiva de dados sem integração.", "Eficiência organizacional e suporte à vantagem competitiva.", "Comunicação restrita apenas entre fornecedores.", "Automação isolada de tarefas repetitivas."],
    correct: 1
  },

  {
    question: "O Modelo das Cinco Forças, elaborado por Michael Porter é utilizado para analisar as forças e fraquezas de uma organização, assim como a competitividade de uma indústria, é composto pelas seguintes opções, exceto?",
    answers: ["Poder de barganha dos fornecedores.", "Ameaça da rivalidade entre players existentes no mercado.", "Ameaça de novos entrantes - Produtos Substitutos.", "Regulação estatal."],
    correct: 3
  },

  {
    question: `Os sistemas de informação podem ser analisados a partir de três dimensões: tecnológica, organizacional e pessoas.
    Com base nessas dimensões, associe os problemas apresentados às suas respectivas categorias:

   
1- Tecnológica
2- Organizacional
3- Pessoas

  Problemas:

  ( ) Ambiente de trabalho tóxico.
  ( ) Profissionais mal qualificados.
  ( ) Banco de dados inadequado.
  ( ) Conflitos políticos.
  ( ) Desrespeito à hierarquia da empresa.`,
    answers: ["3 – 3 – 1 – 2 – 2", "2 – 3 – 1 – 3 – 2", "3 – 2 – 1 – 3 – 1", "1 – 2 – 3 – 3 – 2"],
    correct: 0
  },


];

let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");


/* coloquei o botao do start quiz */

const startContainer = document.getElementById("start-container");
const startButton = document.getElementById("start-btn");
const quizContainer = document.querySelector(".quiz-container");

startButton.addEventListener("click", () => {
  startContainer.style.display = "none"; // esconde a tela inicial
  quizContainer.style.display = "block";  // mostra o quiz
  startQuiz(); // inicia o quiz
});

// Esconde o quiz inicialmente
quizContainer.style.display = "none";

/*fim do botao tema */



/* testar o som */
const correctSound = new Audio("sounds/correct.mp3");
const wrongSound = new Audio("sounds/wrong.mp3");
correctSound.volume = 0.05; // de 0.0 a 1.0
wrongSound.volume = 0.05;
/* fim do som */

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.style.display = "none";
  restartButton.style.display = "none";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;

  // Atualiza barra de progresso com gradiente
  progressText.textContent = `Pergunta ${currentQuestionIndex + 1} de ${questions.length}`;
  const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
  progressFill.style.width = `${progressPercent}%`;

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.classList.add("answer-btn");
    button.addEventListener("click", () => selectAnswer(button, index));
    answersElement.appendChild(button);
  });
}

function showScore() {
  resetState();
  questionElement.textContent = `Você acertou ${score} de ${questions.length} perguntas!`;
  progressText.textContent = `Quiz concluído`;
  progressFill.style.width = `100%`;
}

function resetState() {
  nextButton.style.display = "none";
  answersElement.innerHTML = "";
  questionElement.textContent = "currentQuestion.question";

}

function selectAnswer(selectedButton, index) {
  let correctAnswer = questions[currentQuestionIndex].correct;
  const allButtons = document.querySelectorAll(".answer-btn");

  if (index === correctAnswer) {
    selectedButton.classList.add("correct", "bounce");
    selectedButton.textContent = "✔️ " + selectedButton.textContent; // adiciona o emoji ✔️
    score++;
    correctSound.play();

  } else {
    selectedButton.classList.add("wrong", "shake");
    selectedButton.textContent = "❌ " + selectedButton.textContent; // adiciona o emoji ❌
    wrongSound.play();
  }

    // Marca a resposta correta em verde e adiciona o emoji ✔️
  allButtons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correctAnswer && index !== correctAnswer) {
      btn.classList.add("correct", "bounce");
      btn.textContent = "✔️ " + btn.textContent;
    }
  });

  nextButton.style.display = "inline-block";

  // Marca a resposta correta em verde
  allButtons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correctAnswer) {
      btn.classList.add("correct");
    }
  });

  nextButton.style.display = "inline-block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  resetState();
  questionElement.textContent = `Você acertou ${score} de ${questions.length} perguntas!`;
  progressText.textContent = `Quiz concluído`;
  progressFill.style.width = `100%`;
  restartButton.style.display = "inline-block";
}



/* progresso da barra */

function handleNext() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
    updateProgress();
  } else {
    showResult();
    updateProgress(true);
  }
}
function updateProgress(finished = false) {
  if (finished) {
    progressBar.style.width = "100%";
  } else {
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = progress + "%";
  }
}


restartButton.addEventListener("click", startQuiz);

startQuiz();
