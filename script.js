const questions = [
  {
    question: "Qual é o sonho de Luffy?",
    answers: [
      { id: 1, text: "Encontrar o all blue", correct: false },
      { id: 2, text: "Encontrar o One Piece", correct: true },
      { id: 3, text: "Desenhar um mapa mundi", correct: false },
      { id: 4, text: "Encontrar ouro", correct: false },
    ],
  },
  {
    question: "Qual vilão é o líder dos homens-peixe?",
    answers: [
      { id: 1, text: "Buggy", correct: false },
      { id: 2, text: "Mihawk", correct: false },
      { id: 3, text: "Arlong", correct: true },
      { id: 4, text: "Kuro", correct: false },
    ],
  },
  {
    question: "Qual o nome do reino onde Vivi é princesa?",
    answers: [
      { id: 1, text: "Drum", correct: false },
      { id: 2, text: "Alabasta", correct: true },
      { id: 3, text: "Water 7", correct: false },
      { id: 4, text: "Dressrosa", correct: false },
    ],
  },
  {
    question: "Qual o nome do navio restaurante de Sanji?",
    answers: [
      { id: 1, text: "Baratie", correct: true },
      { id: 2, text: "Going Merry", correct: false },
      { id: 3, text: "Shells Town", correct: false },
      { id: 4, text: "Vila Orange", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Próxima";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);

    button.dataset.id = answer.id;

    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  answers = questions[currentQuestionIndex].answers;
  const correctAnswer = answers.filter((answer) => answer.correct == true)[0];
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.id == correctAnswer.id;
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `Você acertou ${score} de ${questions.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();