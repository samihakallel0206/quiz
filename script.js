(() => {
  const QUESTIONS = [
    {
      id: 1,
      question: "Which HTML tag is used to define an unordered list?",
      answers: [
        { text: "<ul>", correct: true },
        { text: "<ol>", correct: false },
        { text: "<li>", correct: false },
        { text: "<list>", correct: false },
      ],
    },
    {
      id: 2,
      question: "In CSS, which property is used to change the text color?",
      answers: [
        { text: "color", correct: true },
        { text: "font-color", correct: false },
        { text: "text-style", correct: false },
        { text: "bgcolor", correct: false },
      ],
    },
    {
      id: 3,
      question:
        "Which JavaScript method is used to add an element to the end of an array?",
      answers: [
        { text: "push()", correct: true },
        { text: "pop()", correct: false },
        { text: "shift()", correct: false },
        { text: "splice()", correct: false },
      ],
    },
    {
      id: 4,
      question: "What does DOM stand for?",
      answers: [
        { text: "Document Object Model", correct: true },
        { text: "Data Output Method", correct: false },
        { text: "Dynamic Object Map", correct: false },
        { text: "Document Operations Manager", correct: false },
      ],
    },
    {
      id: 5,
      question: "Which CSS selector targets an element with a specific id?",
      answers: [
        { text: "#idName", correct: true },
        { text: ".className", correct: false },
        { text: "*", correct: false },
        { text: "tagName", correct: false },
      ],
    },
    {
      id: 6,
      question:
        "What is the purpose of the 'defer' attribute in <script> tags?",
      answers: [
        {
          text: "It downloads script in parallel and executes after parsing",
          correct: true,
        },
        { text: "It executes immediately while parsing", correct: false },
        { text: "It prevents the script from loading", correct: false },
        { text: "It runs only on page load event", correct: false },
      ],
    },
    {
      id: 7,
      question:
        "Which JavaScript operator is used for strict equality (type + value)?",
      answers: [
        { text: "===", correct: true },
        { text: "=", correct: false },
        { text: "==", correct: false },
        { text: "!==", correct: false },
      ],
    },
    {
      id: 8,
      question: "How do you select elements by class name in the DOM?",
      answers: [
        { text: "document.getElementsByClassName('name')", correct: true },
        { text: "document.getElementByClass('name')", correct: false },
        { text: "document.queryClass('name')", correct: false },
        { text: "document.selectClass('name')", correct: false },
      ],
    },
    {
      id: 9,
      question: "Which of these is a valid CSS unit for font sizes?",
      answers: [
        { text: "em", correct: true },
        { text: "pxs", correct: false },
        { text: "mmu", correct: false },
        { text: "wt", correct: false },
      ],
    },
    {
      id: 10,
      question: "What does 'event bubbling' mean in JavaScript?",
      answers: [
        {
          text: "An event triggers on the target and then on parent elements",
          correct: true,
        },
        {
          text: "An event triggers only once on the window object",
          correct: false,
        },
        { text: "An event triggers only on leaf nodes", correct: false },
        {
          text: "Events travel from parent to child (capture phase only)",
          correct: false,
        },
      ],
    },
    {
      id: 11,
      question: "Which HTML element is used to create a hyperlink?",
      answers: [
        { text: "<a>", correct: true },
        { text: "<link>", correct: false },
        { text: "<href>", correct: false },
        { text: "<url>", correct: false },
      ],
    },
    {
      id: 12,
      question: "What does the CSS property 'margin' control?",
      answers: [
        { text: "Space around an element", correct: true },
        { text: "Space inside an element", correct: false },
        { text: "Font size", correct: false },
        { text: "Border thickness", correct: false },
      ],
    },
    {
      id: 13,
      question: "Which HTML attribute is used to define inline styles?",
      answers: [
        { text: "style", correct: true },
        { text: "styles", correct: false },
        { text: "class", correct: false },
        { text: "css", correct: false },
      ],
    },
    {
      id: 14,
      question: "In JavaScript, what does DOM manipulation typically mean?",
      answers: [
        {
          text: "Changing the page's elements and content dynamically",
          correct: true,
        },
        { text: "Compiling code into machine language", correct: false },
        { text: "Encrypting JavaScript strings", correct: false },
        { text: "Only editing CSS files", correct: false },
      ],
    },
    {
      id: 15,
      question:
        "Which method converts a JSON string into an object in JavaScript?",
      answers: [
        { text: "JSON.parse()", correct: true },
        { text: "JSON.stringify()", correct: false },
        { text: "Object.parse()", correct: false },
        { text: "JSON.toObject()", correct: false },
      ],
    },
    {
      id: 16,
      question:
        "Which CSS property is used to control the spacing between lines of text?",
      answers: [
        { text: "line-height", correct: true },
        { text: "letter-spacing", correct: false },
        { text: "text-indent", correct: false },
        { text: "word-spacing", correct: false },
      ],
    },
    {
      id: 17,
      question:
        "Which HTML attribute is used to provide alternative text for an image?",
      answers: [
        { text: "alt", correct: true },
        { text: "title", correct: false },
        { text: "src", correct: false },
        { text: "href", correct: false },
      ],
    },
    {
      id: 18,
      question:
        "Which JavaScript keyword declares a variable with block scope?",
      answers: [
        { text: "let", correct: true },
        { text: "var", correct: false },
        { text: "const", correct: false },
        { text: "define", correct: false },
      ],
    },
  ];

  const el = {
    score: document.getElementById("score"),
    qIndex: document.getElementById("qIndex"),
    qTotal: document.getElementById("qTotal"),

    startScreen: document.getElementById("startScreen"),
    quizScreen: document.getElementById("quizScreen"),
    resultScreen: document.getElementById("resultScreen"),

    questionText: document.getElementById("questionText"),
    feedback: document.getElementById("feedback"),
    answers: document.getElementById("answers"),

    submitBtn: document.getElementById("submitBtn"),
    nextBtn: document.getElementById("nextBtn"),

    finalScore: document.getElementById("finalScore"),
    percent: document.getElementById("percent"),
    summary: document.getElementById("summary"),

    reviewBtn: document.getElementById("reviewBtn"),
    retakeBtn: document.getElementById("retakeBtn"),

    reviewScreen: document.getElementById("reviewScreen"),
    review: document.getElementById("review"),
  };

  let state;

  function buildState() {
    return {
      order: QUESTIONS.map((_, i) => i),
      current: 0,
      locked: false,
      selectedAnswerIndex: null,
      correctCount: 0,
      results: [],
    };
  }

  function shuffle(array) {
    const a = array.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function showScreen(which) {
    el.startScreen.classList.toggle("hidden", which !== "start");
    el.quizScreen.classList.toggle("hidden", which !== "quiz");
    el.resultScreen.classList.toggle("hidden", which !== "result");
  }

  function setFeedback(message, kind) {
    el.feedback.textContent = message;
    el.feedback.classList.remove("hidden", "good", "bad");
    if (kind) el.feedback.classList.add(kind);
  }

  function clearFeedback() {
    el.feedback.textContent = "";
    el.feedback.classList.add("hidden");
    el.feedback.classList.remove("good", "bad");
  }

  function renderAnswers(question) {
    el.answers.innerHTML = "";

    question.answers.forEach((ans, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "answer-btn";
      btn.textContent = ans.text;
      btn.dataset.index = String(idx);

      btn.addEventListener("click", () => {
        if (state.locked) return;

        state.selectedAnswerIndex = idx;
        for (const node of el.answers.querySelectorAll(".answer-btn")) {
          node.classList.remove("selected");
        }
        btn.classList.add("selected");
        el.submitBtn.disabled = false;
      });

      el.answers.appendChild(btn);
    });
  }

  function renderQuestion() {
    const q = QUESTIONS[state.order[state.current]];
    el.questionText.textContent = q.question;

    el.qIndex.textContent = String(state.current + 1);
    el.qTotal.textContent = String(QUESTIONS.length);

    clearFeedback();
    state.locked = false;
    state.selectedAnswerIndex = null;

    el.submitBtn.disabled = true;
    el.nextBtn.disabled = true;

    el.reviewScreen.classList.add("hidden");
    renderAnswers(q);
  }

  function getCurrentQuestion() {
    return QUESTIONS[state.order[state.current]];
  }

  function gradeAndLock() {
    const q = getCurrentQuestion();
    const selectedIdx = state.selectedAnswerIndex;
    if (selectedIdx == null) return;

    const selected = q.answers[selectedIdx];
    const correct = q.answers.find((a) => a.correct);

    const isCorrect = !!selected.correct;
    if (isCorrect) state.correctCount += 1;

    state.results.push({
      questionId: q.id,
      question: q.question,
      selectedText: selected.text,
      correctText: correct.text,
      isCorrect,
    });

    el.score.textContent = String(state.correctCount);

    if (isCorrect) setFeedback("Correct! ✅", "good");
    else setFeedback("Wrong. Correct answer: " + correct.text, "bad");

    const nodes = [...el.answers.querySelectorAll(".answer-btn")];
    nodes.forEach((node) => {
      const idx = Number(node.dataset.index);
      const ans = q.answers[idx];

      node.classList.remove("selected");
      if (ans.correct) node.classList.add("correct");
      if (idx === selectedIdx && !ans.correct) node.classList.add("wrong");
    });

    state.locked = true;
    el.submitBtn.disabled = true;
    el.nextBtn.disabled = false;
  }

  function escapeHtml(str) {
    const s = String(str);
    return s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "<")
      .replaceAll(">", ">")
      .replaceAll('"', '"')
      .replaceAll("'", "&#039;");
  }

  function renderSummary() {
    const total = QUESTIONS.length;
    const percent = Math.round((state.correctCount / total) * 100);

    el.finalScore.textContent = String(state.correctCount);
    el.percent.textContent = String(percent);

    el.summary.innerHTML = state.results
      .map((r, i) => {
        const status = r.isCorrect ? "Correct" : "Incorrect";
        const statusColor = r.isCorrect ? "good" : "bad";
        const correctLine = r.isCorrect
          ? ""
          : '<div class="a">Correct answer: ' +
            escapeHtml(r.correctText) +
            "</div>";

        return `
          <div class="summary-item">
            <div class="q">${i + 1}. ${escapeHtml(r.question)}</div>
            <div class="a ${statusColor}"><strong>${status}</strong></div>
            <div class="a">Your answer: ${escapeHtml(r.selectedText)}</div>
            ${correctLine}
          </div>
        `;
      })
      .join("");
  }

  function renderReview() {
    el.review.innerHTML = el.summary.innerHTML;
  }

  document.getElementById("startBtn").addEventListener("click", () => {
    state = buildState();
    state.order = shuffle(state.order);

    el.score.textContent = "0";
    el.qIndex.textContent = "1";
    el.qTotal.textContent = String(QUESTIONS.length);

    state.results = [];
    showScreen("quiz");
    renderQuestion();
  });

  el.submitBtn.addEventListener("click", gradeAndLock);

  el.nextBtn.addEventListener("click", () => {
    if (state.current < QUESTIONS.length - 1) {
      state.current += 1;
      renderQuestion();
      return;
    }

    showScreen("result");
    el.reviewScreen.classList.add("hidden");
    renderSummary();
    el.review.innerHTML = "";
  });

  el.reviewBtn.addEventListener("click", () => {
    renderReview();
    el.reviewScreen.classList.remove("hidden");
  });

  el.retakeBtn.addEventListener("click", () => {
    showScreen("start");
    el.reviewScreen.classList.add("hidden");
    el.summary.innerHTML = "";
    el.review.innerHTML = "";
  });

  state = buildState();
  el.qTotal.textContent = String(QUESTIONS.length);
  showScreen("start");
})();
