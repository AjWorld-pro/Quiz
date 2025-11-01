// ==================== QUESTIONS ====================
const questions = [
  { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Making Language", "High Transfer Machine Language"], answer: 0 },
  { q: "Which is the brain of the computer?", options: ["Mouse", "Keyboard", "CPU", "Monitor"], answer: 2 },
  { q: "Which language is used to style web pages?", options: ["HTML", "Python", "CSS", "C++"], answer: 2 },
  { q: "Which tag is used to insert an image in HTML?", options: ["<br>", "<img>", "<pic>", "<src>"], answer: 1 },
  { q: "1 Kilobyte equals how many bytes?", options: ["100 Bytes", "1024 Bytes", "1000 Bytes", "1100 Bytes"], answer: 1 },
  { q: "Which company developed Windows OS?", options: ["Apple", "Google", "IBM", "Microsoft"], answer: 3 },
  { q: "What does CSS stand for?", options: ["Cascading Style Sheets", "Creative Style System", "Colorful Sheet Settings", "Computer Styling Syntax"], answer: 0 },
  { q: "Which of the following is a search engine?", options: ["Chrome", "Google", "Windows", "Android"], answer: 1 },
  { q: "Which symbol is used for comments in JavaScript?", options: ["//", "??", "<!-- -->", "##"], answer: 0 },
  { q: "Which device is used for typing?", options: ["Monitor", "Mouse", "Keyboard", "Speaker"], answer: 2 },
];

// ==================== DOM ELEMENTS ====================
const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("startBtn");
const candidateNameDisplay = document.getElementById("candidateName");
const header = document.querySelector(".header");
const container = document.querySelector(".container");

const questionText = document.getElementById("question-text");
const optionsBox = document.getElementById("options");
const questionGrid = document.getElementById("question-grid");

const resultBox = document.getElementById("result-box");
const scoreText = document.getElementById("score-text");
const reviewBox = document.getElementById("review");
const restartBtn = document.getElementById("restartBtn");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const submitBtn = document.getElementById("submitBtn");
const timerDisplay = document.getElementById("timer");

// ==================== VARIABLES ====================
let currentIndex = 0;
let userAnswers = Array(questions.length).fill(null);
let timeLeft = 300; // 5 minutes
let timerInterval;

// ==================== START QUIZ ====================
startBtn.onclick = () => {
  const nameInput = document.getElementById("candidateNameInput").value.trim();
  if (nameInput === "") {
    alert("Please enter your name!");
    return;
  }
  candidateNameDisplay.textContent = nameInput;
  startScreen.classList.add("hidden");
  header.classList.remove("hidden");
  container.classList.remove("hidden");

  loadQuestion(currentIndex);
  updateGrid();
  startTimer();
};

// ==================== TIMER ====================
function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      submitExam();
    }
    const min = Math.floor(timeLeft / 60);
    const sec = timeLeft % 60;
    timerDisplay.textContent = `Time Left: ${min}:${sec < 10 ? "0" : ""}${sec}`;
    timeLeft--;
  }, 1000);
}

// ==================== LOAD QUESTION ====================
function loadQuestion(index) {
  const q = questions[index];
  questionText.textContent = q.q;
  optionsBox.innerHTML = "";

  q.options.forEach((opt, i) => {
    const optionDiv = document.createElement("div");
    optionDiv.textContent = opt;

    if (userAnswers[index] === i) optionDiv.classList.add("selected");

    optionDiv.onclick = () => {
      userAnswers[index] = i;
      updateGrid();
      loadQuestion(index); // Refresh selection
    };

    optionsBox.appendChild(optionDiv);
  });
}

// ==================== QUESTION GRID ====================
function updateGrid() {
  questionGrid.innerHTML = "";
  userAnswers.forEach((ans, i) => {
    const box = document.createElement("div");
    box.textContent = i + 1;

    if (ans !== null) box.classList.add("answered");

    box.onclick = () => {
      currentIndex = i;
      loadQuestion(currentIndex);
    };

    questionGrid.appendChild(box);
  });
}

// ==================== NAVIGATION BUTTONS ====================
nextBtn.onclick = () => {
  if (currentIndex < questions.length - 1) currentIndex++;
  loadQuestion(currentIndex);
};

prevBtn.onclick = () => {
  if (currentIndex > 0) currentIndex--;
  loadQuestion(currentIndex);
};

// ==================== SUBMIT EXAM ====================
submitBtn.onclick = submitExam;

function submitExam() {
  clearInterval(timerInterval);
  let score = 0;
  reviewBox.innerHTML = "";

  
  questions.forEach((q, i) => {
  if (userAnswers[i] === q.answer) {
    score++;
  } else {
    // Escape HTML characters
    const questionTextEscaped = q.q.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const correctAnswerEscaped = q.options[q.answer].replace(/</g, "&lt;").replace(/>/g, "&gt;");
    reviewBox.innerHTML += `<p><b>Q: ${questionTextEscaped}</b><br>Correct Answer: ${correctAnswerEscaped}</p>`;
  }
});


  scoreText.textContent = `You scored ${score} out of ${questions.length}`;
  resultBox.classList.remove("hidden");
  container.classList.add("hidden");
  header.classList.add("hidden");
}

// ==================== RESTART QUIZ ====================
restartBtn.onclick = () => {
  currentIndex = 0;
  userAnswers = Array(questions.length).fill(null);
  timeLeft = 300; // reset 5 min

  resultBox.classList.add("hidden");
  startScreen.classList.remove("hidden");
  container.classList.add("hidden");
  header.classList.add("hidden");
};