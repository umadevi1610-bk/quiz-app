document.addEventListener("DOMContentLoaded", () => {

  const questions = [
    {
      question: "1. What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyperlinks Text Mark Language",
        "Home Tool Markup Language"
      ],
      answer: 0
    },
    {
      question: "2. What does CSS stand for?",
      options: [
        "Cascading Style Sheets",
        "Colorful Style Sheets",
        "Computer Style Sheets",
        "Creative Style System"
      ],
      answer: 0
    },
    {
      question: "3. Which language runs in the browser?",
      options: ["Java", "C", "Python", "JavaScript"],
      answer: 3
    },
    {
      question: "4. Which HTML tag is used for JavaScript?",
      options: ["<js>", "<script>", "<javascript>", "<code>"],
      answer: 1
    },
    {
      question: "5. Which CSS property controls text size?",
      options: ["font-style", "text-size", "font-size", "text-style"],
      answer: 2
    },
    {
      question: "6. Which symbol is used for comments in JavaScript?",
      options: ["//", "##", "<!-- -->", "**"],
      answer: 0
    },
    {
      question: "7. Which HTML tag is used to create a link?",
      options: ["<link>", "<a>", "<href>", "<url>"],
      answer: 1
    },
    {
      question: "8. Which company developed JavaScript?",
      options: ["Google", "Microsoft", "Netscape", "Apple"],
      answer: 2
    },
    {
      question: "9. Which CSS property is used to change text color?",
      options: ["font-color", "color", "text-color", "bgcolor"],
      answer: 1
    },
    {
      question: "10. Which keyword is used to declare a variable in JavaScript?",
      options: ["var", "int", "string", "float"],
      answer: 0
    }
  ];

  let currentQuestion = 0;
  let score = 0;

  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const nextBtn = document.getElementById("next-btn");
  const scoreEl = document.getElementById("score");
  const restartBtn = document.getElementById("restart-btn");

  loadQuestion();

  function loadQuestion() {
    optionsEl.innerHTML = "";
    scoreEl.innerText = "";
    restartBtn.style.display = "none";

    const q = questions[currentQuestion];
    questionEl.innerText = q.question;

    q.options.forEach((option, index) => {
      const btn = document.createElement("button");
      btn.innerText = option;
      btn.className = "option-btn";
      btn.onclick = () => checkAnswer(index);
      optionsEl.appendChild(btn);
    });
  }

  function checkAnswer(selected) {
    const buttons = document.querySelectorAll(".option-btn");

    buttons.forEach((btn, index) => {
      btn.disabled = true;

      if (index === questions[currentQuestion].answer) {
        btn.classList.add("correct");
      }

      if (index === selected && index !== questions[currentQuestion].answer) {
        btn.classList.add("wrong");
      }
    });

    if (selected === questions[currentQuestion].answer) {
      score++;
    }
  }

  nextBtn.onclick = () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
      loadQuestion();
    } else {
      questionEl.innerText = "Quiz Finished 🎉";
      optionsEl.innerHTML = "";
      scoreEl.innerText = `Your Score: ${score} / ${questions.length}`;
      nextBtn.style.display = "none";
      restartBtn.style.display = "inline-block";
    }
  };

  restartBtn.onclick = () => {
    currentQuestion = 0;
    score = 0;
    nextBtn.style.display = "inline-block";
    restartBtn.style.display = "none";
    loadQuestion();
  };

});
