let questions = [
  {
    question: "Which HTML tag is used to display a table row?",
    answers: [
      { text: "tr", correct: true },
      { text: "td", correct: false },
      { text: "th", correct: false },
      { text: "row", correct: false },
    ]
  },
  {
    question: "Which CSS property is used to make text bold?",
    answers: [
      { text: "font-weight", correct: true },
      { text: "text-style", correct: false },
      { text: "bold", correct: false },
      { text: "font-bold", correct: false },
    ]
  },
  {
    question: "In JavaScript, which method converts a JSON string into an object?",
    answers: [
      { text: "JSON.parse()", correct: true },
      { text: "JSON.stringify()", correct: false },
      { text: "JSON.toObject()", correct: false },
      { text: "JSON.convert()", correct: false },
    ]
  },
  {
    question: "Which CSS property controls the space between letters in text?",
    answers: [
      { text: "letter-spacing", correct: true },
      { text: "word-spacing", correct: false },
      { text: "line-height", correct: false },
      { text: "text-indent", correct: false },
    ]
  },
  {
    question: "In React, which hook is used to store component state?",
    answers: [
      { text: "useEffect", correct: false },
      { text: "useState", correct: true },
      { text: "useReducer", correct: false },
      { text: "useContext", correct: false },
    ]
  },
  {
    question: "Which HTML5 element is used to play audio files?",
    answers: [
      { text: "sound>", correct: false },
      { text: "media", correct: false },
      { text: "audio", correct: true },
      { text: "music", correct: false },
    ]
  },
  {
    question: "Which CSS property is used to make an element disappear but still take space?",
    answers: [
      { text: "display: none;", correct: false },
      { text: "visibility: hidden;", correct: true },
      { text: "opacity: 0;", correct: false },
      { text: "z-index: -1;", correct: false },
    ]
  },
  {
    question: "Which JavaScript method is used to add a new element at the end of an array?",
    answers: [
      { text: "push()", correct: true },
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "unshift()", correct: false },
    ]
  },
  {
    question: "Which of the following is NOT a valid CSS position value?",
    answers: [
      { text: "static", correct: false },
      { text: "relative", correct: false },
      { text: "fixed", correct: false },
      { text: "floating", correct: true },
    ]
  },
  {
    question: "What will `document.title` return in JavaScript?",
    answers: [
      { text: "The title of the HTML document", correct: true },
      { text: "The URL of the page", correct: false },
      { text: "The meta description", correct: false },
      { text: "The first heading in the document", correct: false },
    ]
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
  nextButton.innerHTML = "Next";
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
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedbtn = e.target;
  const isCorrect = selectedbtn.dataset.correct === "true";
  if (isCorrect) {
    selectedbtn.classList.add("correct");
    score++;
  } else {
    selectedbtn.classList.add("incorrect");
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
  if(score < 2){
    questionElement.innerHTML = `Oops..Keep Practicing!! Your score is ${score} out of ${questions.length}`;

  }
  else{
    questionElement.innerHTML = `Great!! Your score is ${score} out of ${questions.length}`;
  }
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
