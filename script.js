const allQuestions = [
  { question: "How many players are on a volleyball team on the court?", answers: ["5", "6", "7", "8"], correct: "6" },
  { question: "What is the main objective of volleyball?", answers: ["Score goals", "Hit the ball into the opponent’s court", "Prevent serves", "Hold possession"], correct: "Hit the ball into the opponent’s court" },
  { question: "How many touches can a team make before sending the ball over the net?", answers: ["2", "3", "4", "5"], correct: "3" },
  { question: "What do you call the first hit to start a rally?", answers: ["Pass", "Spike", "Serve", "Set"], correct: "Serve" },
  { question: "When a player prevents the ball from hitting the ground after an opponent’s attack, it is called a:", answers: ["Set", "Dig", "Block", "Serve"], correct: "Dig" },
  { question: "The overhead pass used to set up a spike is called a:", answers: ["Pass", "Dig", "Set", "Block"], correct: "Set" },
  { question: "What is the maximum number of sets in a standard volleyball match?", answers: ["3", "4", "5", "6"], correct: "5" },
  { question: "How many points must a team reach to win a set (except the fifth set)?", answers: ["21", "25", "30", "15"], correct: "25" },
  { question: "A player can hit the ball twice in a row.", answers: ["True", "False"], correct: "False" },
  { question: "The libero can attack the ball above net height.", answers: ["True", "False"], correct: "False" },
  { question: "A serve that lands directly in the opponent’s court without being touched is called an ace.", answers: ["True", "False"], correct: "True" },
  { question: "Blocking counts as one of the team’s three hits.", answers: ["True", "False"], correct: "False" },
  { question: "The net is higher for men’s volleyball than for women’s volleyball.", answers: ["True", "False"], correct: "True" },
  { question: "What is the height of the net for men’s volleyball?", answers: ["2.24 m", "2.35 m", "2.43 m", "2.50 m"], correct: "2.43 m" },
  { question: "What is the position number of the setter when serving from the back right?", answers: ["1", "2", "3", "6"], correct: "1" },
  { question: "Which skill is used to receive a serve?", answers: ["Spike", "Block", "Dig", "Forearm pass"], correct: "Forearm pass" },
  { question: "In volleyball, what is the term for rotating clockwise after winning the serve?", answers: ["Shift", "Rotation", "Cycle", "Turn"], correct: "Rotation" },
  { question: "How many points does a team need to win the final (5th) set?", answers: ["10", "15", "20", "25"], correct: "15" },
  { question: "What is the name of the back-row defensive specialist?", answers: ["Setter", "Libero", "Spiker", "Server"], correct: "Libero" },
  { question: "When the ball touches the antenna, what is the referee's call?", answers: ["In", "Out", "Replay", "Net touch"], correct: "Out" },
  { question: "Which body part is illegal to hit the volleyball with?", answers: ["Foot", "Head", "Elbow", "None"], correct: "None" },
  { question: "What is it called when the ball is hit forcefully downward into the opponent’s court?", answers: ["Serve", "Spike", "Set", "Pass"], correct: "Spike" },
  { question: "How many substitutions are allowed per set in volleyball?", answers: ["6", "8", "10", "12"], correct: "6" },
  { question: "What is a violation called when a player touches the net?", answers: ["Net foul", "Net touch", "Net fault", "Contact violation"], correct: "Net fault" },
  { question: "What do you call the player who sets the ball for attackers?", answers: ["Setter", "Spiker", "Libero", "Server"], correct: "Setter" },
  { question: "Which country invented volleyball?", answers: ["USA", "Brazil", "Japan", "Italy"], correct: "USA" },
  { question: "Who invented volleyball?", answers: ["William G. Morgan", "James Naismith", "George Hancock", "Walter Camp"], correct: "William G. Morgan" },
  { question: "What year was volleyball invented?", answers: ["1895", "1905", "1910", "1920"], correct: "1895" },
  { question: "What is it called when a player hits the ball overhand to start the rally?", answers: ["Set", "Serve", "Dig", "Pass"], correct: "Serve" },
  { question: "What do you call a serve that touches the net but still goes over?", answers: ["Let serve", "Fault", "Replay", "Ace"], correct: "Let serve" },
  { question: "What do you call the area behind the end line where the server stands?", answers: ["End zone", "Service zone", "Back court", "Baseline"], correct: "Service zone" }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");
const scoreElement = document.getElementById("score");
const questionNumberElement = document.getElementById("question-number");
const totalQuestionsElement = document.getElementById("total-questions");

let questions = [];
let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreElement.textContent = score;

  // Shuffle all questions and select 10 random ones
  questions = [...allQuestions].sort(() => Math.random() - 0.5).slice(0, 10);
  totalQuestionsElement.textContent = questions.length;

  nextButton.classList.remove("hidden");
  restartButton.classList.add("hidden");

  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;
  questionNumberElement.textContent = currentQuestionIndex + 1;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.classList.add("btn");
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.classList.add("hidden");
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.textContent === questions[currentQuestionIndex].correct;

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
    scoreElement.textContent = score;
  } else {
    selectedBtn.classList.add("wrong");
  }

  Array.from(answerButtons.children).forEach(button => {
    if (button.textContent === questions[currentQuestionIndex].correct) {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextButton.classList.remove("hidden");
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showFinalScore();
  }
}

function showFinalScore() {
  resetState();
  questionElement.textContent = `🏁 You got ${score} out of ${questions.length} correct!`;
  nextButton.classList.add("hidden");
  restartButton.classList.remove("hidden");
}

nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", startQuiz);

startQuiz();
