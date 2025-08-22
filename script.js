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
  question:"De acordo com Neócles Pedro dos Santos, um sistema pode ser analisado em termos de eficiência, eficácia e efetividade. Considere a analogia de um time de futebol: 1) Um time que domina a partida, joga bem, mas não consegue marcar gols, pode ser considerado. 2) Um time que joga mal, mas consegue marcar gols e vencer, pode ser considerado. 3) Um time que consegue jogar bem e atingir seus objetivos (gols e vitória), é considerado;",  
    answers: ["Eficiente, eficaz e efetivo, respectivamente.", "Eficaz, eficiente e efetivo, respectivamente.", "Eficiente, eficaz e efetivo, respectivamente.", "Eficiente, ineficiente e eficaz, respectivamente."],
    correct: 0
  },

  {
  question:"De acordo com as características de um Sistema de Informação em uma organização, analise as afirmações abaixo: I. As entradas de um sistema de informação são compostas por dados e informações brutas. II. O processamento envolve atividades como calcular, classificar, organizar, armazenar e distribuir dados e informações. III. As saídas representam informações com valor para o usuário. IV. O ambiente de um sistema de informação envolve exclusivamente clientes, desconsiderando fornecedores, concorrentes e acionistas. Qual alternativa está correta?",  
    answers: ["Apenas I e II.", "Apenas II e IV.", "Apenas I, II e III.", "Apenas I, III e IV."],
    correct: 2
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
