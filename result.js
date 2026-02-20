const paragraphSelect = document.getElementById("paragraphSelect");
const paragraphText = document.getElementById("paragraphText");
const typingInput = document.getElementById("typingInput");
const timerEl = document.getElementById("timer");
const finishBtn = document.getElementById("finishBtn");
const restartBtn = document.getElementById("restartBtn");
const tryAgainBtn = document.getElementById("tryAgainBtn");
const typingCard = document.getElementById("typingCard");
const resultCard = document.getElementById("resultCard");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const charactersEl = document.getElementById("characters");
const errorsEl = document.getElementById("errors");

const state = {
  targetText: "",
  selectedSet: "",
  hasStarted: false,
  startTimeMs: 0,
  elapsedSeconds: 0,
  timerId: null,
  currentStats: {
    correctChars: 0,
    errors: 0
  }
};

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function resetTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
  state.hasStarted = false;
  state.startTimeMs = 0;
  state.elapsedSeconds = 0;
  timerEl.textContent = "00:00";
}

function tickTimer() {
  if (!state.hasStarted) {
    return;
  }
  const elapsedMs = Date.now() - state.startTimeMs;
  state.elapsedSeconds = Math.floor(elapsedMs / 1000);
  timerEl.textContent = formatTime(state.elapsedSeconds);
}

function startTimerIfNeeded() {
  if (state.hasStarted) {
    return;
  }
  state.hasStarted = true;
  state.startTimeMs = Date.now();
  state.timerId = setInterval(tickTimer, 1000);
}

function setResultView(showResult) {
  resultCard.style.display = showResult ? "block" : "none";
  typingCard.style.display = showResult ? "none" : "block";
}

function updateHighlight() {
  if (!state.targetText) {
    paragraphText.textContent = "Select a paragraph set to begin the typing test.";
    state.currentStats = { correctChars: 0, errors: 0 };
    return;
  }

  const typedText = typingInput.value;
  const result = window.TypingHighlight.renderHighlightedParagraph(state.targetText, typedText);
  paragraphText.innerHTML = result.html;
  state.currentStats = {
    correctChars: result.correctChars,
    errors: result.errors
  };
}

function resetTypingArea() {
  typingInput.value = "";
  typingInput.disabled = false;
  typingInput.focus();
  resetTimer();
  updateHighlight();
}

function loadParagraphFromSelection() {
  const selectedSet = paragraphSelect.value;
  state.selectedSet = selectedSet;
  const paragraph = window.TypingParagraphs.getRandomParagraph(selectedSet);

  state.targetText = paragraph;
  setResultView(false);
  resetTypingArea();
}

function calculateResults() {
  const typedChars = typingInput.value.length;
  const correctChars = state.currentStats.correctChars;
  const errors = state.currentStats.errors;

  let elapsedMinutes = state.elapsedSeconds / 60;
  if (elapsedMinutes === 0) {
    elapsedMinutes = 1 / 60;
  }

  const rawWpm = (correctChars / 5) / elapsedMinutes;
  const accuracy = typedChars === 0 ? 0 : (correctChars / typedChars) * 100;

  return {
    wpm: Math.max(0, Math.round(rawWpm)),
    accuracy: Math.max(0, Math.min(100, accuracy)),
    typedChars,
    errors
  };
}

function finishTest() {
  if (!state.targetText) {
    alert("Please select a paragraph set first.");
    return;
  }

  tickTimer();
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
  typingInput.disabled = true;

  const result = calculateResults();
  wpmEl.textContent = String(result.wpm);
  accuracyEl.textContent = `${result.accuracy.toFixed(1)}%`;
  charactersEl.textContent = String(result.typedChars);
  errorsEl.textContent = String(result.errors);

  setResultView(true);
}

function restartTest() {
  if (!state.targetText) {
    alert("Please select a paragraph set first.");
    return;
  }
  setResultView(false);
  resetTypingArea();
}

paragraphSelect.addEventListener("change", loadParagraphFromSelection);

typingInput.addEventListener("keydown", (event) => {
  if (event.key === "Backspace" && state.targetText && !typingInput.disabled) {
    event.preventDefault();
  }
});

typingInput.addEventListener("input", () => {
  if (!state.targetText) {
    typingInput.value = "";
    return;
  }

  if (typingInput.value.length > 0) {
    startTimerIfNeeded();
  }

  updateHighlight();

  if (typingInput.value.length >= state.targetText.length) {
    finishTest();
  }
});

finishBtn.addEventListener("click", finishTest);
restartBtn.addEventListener("click", restartTest);
tryAgainBtn.addEventListener("click", () => {
  if (!state.selectedSet) {
    setResultView(false);
    return;
  }
  paragraphSelect.value = state.selectedSet;
  loadParagraphFromSelection();
});

typingInput.disabled = true;
paragraphText.textContent = "Select a paragraph set to begin the typing test.";
setResultView(false);
