const modeTitleEl = document.getElementById("practiceModeTitle");
const modeHintEl = document.getElementById("practiceModeHint");
const paragraphEl = document.getElementById("practiceParagraphText");
const typingEl = document.getElementById("practiceTypingInput");
const timerEl = document.getElementById("practiceTimer");
const wpmEl = document.getElementById("practiceWpm");
const accuracyEl = document.getElementById("practiceAccuracy");
const errorsEl = document.getElementById("practiceErrors");
const newTextBtn = document.getElementById("newPracticeTextBtn");
const resetBtn = document.getElementById("resetPracticeBtn");
const customWrap = document.getElementById("customTextWrap");
const customTextInput = document.getElementById("customTextInput");
const loadCustomBtn = document.getElementById("loadCustomBtn");
const resultPanel = document.getElementById("practiceResultPanel");
const finalTimerEl = document.getElementById("finalPracticeTimer");
const finalWpmEl = document.getElementById("finalPracticeWpm");
const finalAccuracyEl = document.getElementById("finalPracticeAccuracy");
const finalErrorsEl = document.getElementById("finalPracticeErrors");
const finalCharsEl = document.getElementById("finalPracticeChars");

const PRACTICE_MODES = {
  alphabet: {
    title: "Alphabet Practice",
    hint: "Type the letter stream exactly. Backspace is disabled.",
    texts: [
      "asdf jkl; asdf jkl; qwer uiop zxcv nm,.",
      "abcdefghijklmnopqrstuvwxyz abcdefghijklmnopqrstuvwxyz",
      "aa ss dd ff jj kk ll ;; qq ww ee rr tt yy uu ii oo pp"
    ]
  },
  word: {
    title: "Word Practice",
    hint: "Type each word carefully for rhythm and flow. Backspace is disabled.",
    texts: [
      "focus keyboard rhythm practice speed accuracy finger posture consistency progress",
      "system design network browser server client script module function variable object",
      "energy effort patience discipline habit learning growth challenge momentum success"
    ]
  },
  sentence: {
    title: "Sentence Practice",
    hint: "Type complete sentences with punctuation. Backspace is disabled.",
    texts: [
      "Typing with a steady pace helps reduce mistakes over time.",
      "Strong habits are built through short and focused daily sessions.",
      "A clean rhythm improves both your typing speed and accuracy."
    ]
  },
  paragraph: {
    title: "Paragraph Practice",
    hint: "Practice full paragraphs for endurance. Backspace is disabled.",
    texts: [
      "Consistency is the foundation of high typing performance. Short daily practice sessions train your fingers to move naturally across the keyboard. Over time, your confidence grows, your error rate drops, and your speed improves with less effort.",
      "When you type, focus on accuracy before raw speed. Clear keystrokes create a stable rhythm, and rhythm creates speed. Keep your shoulders relaxed, maintain proper posture, and avoid unnecessary hand movement.",
      "Progress in typing is measurable when you track your sessions and review results. By paying attention to weak keys and repeating challenging patterns, you can build stronger control and long-term improvement."
    ]
  },
  speed: {
    title: "Speed Challenge",
    hint: "Push your pace while keeping control. Backspace is disabled.",
    texts: [
      "Fast fingers need precision, control, and calm focus under pressure.",
      "React quickly, maintain rhythm, and keep errors to a minimum.",
      "Build raw speed with short bursts and repeat difficult patterns."
    ]
  },
  accuracy: {
    title: "Accuracy Mode",
    hint: "Prioritize precision over speed. Backspace is disabled.",
    texts: [
      "Precise typing is better than rushed typing with many errors.",
      "Every correct keystroke builds stronger long term muscle memory.",
      "Slow down enough to stay accurate and speed will follow naturally."
    ]
  },
  numbers: {
    title: "Numbers & Symbols",
    hint: "Type numbers and symbols exactly. Backspace is disabled.",
    texts: [
      "12345 67890 !@#$% ^&*() -_=+ [{]} ;:'\",. <>/?",
      "Order-2026: Qty=48, Price=$129.99, Tax=8%, Total=$140.39",
      "A1B2-C3D4 | x=45% | y=7/9 | key#0098 | {alpha_beta}"
    ]
  },
  custom: {
    title: "Custom Text Practice",
    hint: "Paste any text and practice it. Backspace is disabled.",
    texts: []
  }
};

const state = {
  mode: "word",
  targetText: "",
  timerId: null,
  started: false,
  startMs: 0,
  elapsedSec: 0,
  correctChars: 0,
  errors: 0,
  completed: false
};

function modeFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const mode = params.get("mode") || "word";
  return PRACTICE_MODES[mode] ? mode : "word";
}

function randomFrom(list) {
  const index = Math.floor(Math.random() * list.length);
  return list[index];
}

function timeLabel(sec) {
  const min = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${String(min).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function resetMetrics() {
  state.started = false;
  state.startMs = 0;
  state.elapsedSec = 0;
  state.correctChars = 0;
  state.errors = 0;
  state.completed = false;
  timerEl.textContent = "00:00";
  wpmEl.textContent = "0";
  accuracyEl.textContent = "0.0%";
  errorsEl.textContent = "0";
}

function startTimerIfNeeded() {
  if (state.started) {
    return;
  }
  state.started = true;
  state.startMs = Date.now();
  state.timerId = setInterval(() => {
    state.elapsedSec = Math.floor((Date.now() - state.startMs) / 1000);
    timerEl.textContent = timeLabel(state.elapsedSec);
    updateMetrics();
  }, 1000);
}

function updateMetrics() {
  const typedChars = typingEl.value.length;
  const minutes = Math.max(1 / 60, state.elapsedSec / 60);
  const wpm = Math.round((state.correctChars / 5) / minutes);
  const accuracy = typedChars === 0 ? 0 : (state.correctChars / typedChars) * 100;

  wpmEl.textContent = String(Math.max(0, wpm));
  accuracyEl.textContent = `${Math.max(0, Math.min(100, accuracy)).toFixed(1)}%`;
  errorsEl.textContent = String(state.errors);
}

function hideFinalResults() {
  resultPanel.hidden = true;
}

function showFinalResults() {
  const typedChars = typingEl.value.length;
  finalTimerEl.textContent = timerEl.textContent;
  finalWpmEl.textContent = wpmEl.textContent;
  finalAccuracyEl.textContent = accuracyEl.textContent;
  finalErrorsEl.textContent = errorsEl.textContent;
  finalCharsEl.textContent = String(typedChars);
  resultPanel.hidden = false;
}

function finishPractice() {
  if (state.completed) {
    return;
  }

  state.completed = true;
  state.elapsedSec = Math.floor((Date.now() - state.startMs) / 1000);
  timerEl.textContent = timeLabel(state.elapsedSec);
  updateMetrics();
  stopTimer();
  typingEl.disabled = true;
  showFinalResults();
}

function updateHighlightAndStats() {
  const typedText = typingEl.value;
  const highlight = window.TypingHighlight.renderHighlightedParagraph(state.targetText, typedText);
  paragraphEl.innerHTML = highlight.html;
  state.correctChars = highlight.correctChars;
  state.errors = highlight.errors;
  updateMetrics();
}

function loadModeText() {
  stopTimer();
  resetMetrics();
  hideFinalResults();
  typingEl.value = "";
  typingEl.disabled = false;

  if (state.mode === "custom") {
    const customText = customTextInput.value.trim();
    state.targetText = customText || "Paste your text above, then click Load Text.";
    typingEl.disabled = customText.length === 0;
  } else {
    state.targetText = randomFrom(PRACTICE_MODES[state.mode].texts);
  }

  paragraphEl.textContent = state.targetText;
  updateHighlightAndStats();
  if (!typingEl.disabled) {
    typingEl.focus();
  }
}

function initializeModeUI() {
  state.mode = modeFromQuery();
  const config = PRACTICE_MODES[state.mode];
  modeTitleEl.textContent = config.title;
  modeHintEl.textContent = config.hint;
  customWrap.hidden = state.mode !== "custom";
}

typingEl.addEventListener("keydown", (event) => {
  if (event.key === "Backspace") {
    event.preventDefault();
  }
});

typingEl.addEventListener("input", () => {
  if (!state.targetText || typingEl.disabled) {
    return;
  }

  if (typingEl.value.length > 0) {
    startTimerIfNeeded();
  }

  updateHighlightAndStats();

  if (typingEl.value.length >= state.targetText.length) {
    finishPractice();
  }
});

newTextBtn.addEventListener("click", loadModeText);
resetBtn.addEventListener("click", () => {
  stopTimer();
  typingEl.value = "";
  resetMetrics();
  hideFinalResults();
  if (state.mode === "custom" && !customTextInput.value.trim()) {
    typingEl.disabled = true;
  } else {
    typingEl.disabled = false;
  }
  updateHighlightAndStats();
  if (!typingEl.disabled) {
    typingEl.focus();
  }
});

loadCustomBtn.addEventListener("click", loadModeText);

initializeModeUI();
loadModeText();
