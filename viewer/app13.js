const isDea = document.body.classList.contains("dea");
// Group by the underlying task. Q25 and Q328 differ in their optimization goal.
const deaPairs = [[3, 298], [5, 191], [25, 328], [70, 127], [155, 188]];
const PROGRESS_STORAGE_KEY = isDea ? "awsQuestionViewerDEAC01Progress" : "awsQuestionViewerV13Progress";

const state = {
  questions: [],
  index: 0,
  selections: new Map(),
  highlightMode: "none",
  autoPlayTimer: null,
};

const card = document.getElementById("card");
const statusEl = document.getElementById("status");
const progressEl = document.getElementById("progress");
const accuracyEl = document.getElementById("accuracy");
const qTitleEl = document.getElementById("qTitle");
const qTextEl = document.getElementById("qText");
const choiceListEl = document.getElementById("choiceList");
const answerEl = document.getElementById("answer");
const jumpInput = document.getElementById("jumpInput");
const autoPlaySecondsInput = document.getElementById("autoPlaySeconds");
const autoPlayBtn = document.getElementById("autoPlayBtn");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function parseAnswers(value) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim().toUpperCase()).filter(Boolean);
  return String(value ?? "").toUpperCase().match(/\b[A-F]\b/g) ?? [];
}

function normalizeQuestions(raw, excluded) {
  if (!Array.isArray(raw)) throw new Error("문제 데이터가 배열이 아닙니다.");
  return raw
    .map((item, index) => ({
      qNumber: Number(item.qNumber ?? index + 1),
      question: String(item.question ?? "").trim(),
      choices: (item.choices ?? []).map((choice, choiceIndex) => ({
        label: String(choice.label ?? String.fromCharCode(65 + choiceIndex)).trim().toUpperCase(),
        text: String(choice.text ?? "").trim(),
      })),
      answers: parseAnswers(item.answers ?? item.answer),
      highlights: [],
    }))
    .filter((question) => !excluded.has(question.qNumber));
}

function applyHighlights(questions, rawHighlights) {
  const highlightsByQuestion = new Map(
    (rawHighlights ?? []).map((entry) => [Number(entry.qNumber), entry.highlights ?? []])
  );
  return questions.map((question) => ({
    ...question,
    highlights: highlightsByQuestion.get(question.qNumber) ?? [],
  }));
}

function markedText(text, highlights) {
  let rendered = escapeHtml(text);
  for (const highlight of [...highlights].filter((item) => item.text).sort((left, right) => right.text.length - left.text.length)) {
    const pattern = new RegExp(escapeRegExp(escapeHtml(highlight.text)), "g");
    rendered = rendered.replace(
      pattern,
      `<mark class="pdf-highlight" style="--highlight-color:${highlight.color};--highlight-opacity:${highlight.opacity}">$&</mark>`
    );
  }
  return rendered;
}

// Match once in the original text, so overlapping excerpts cannot alter markup.
function markedExcerpts(text, phrases) {
  const ranges = phrases.map((phrase) => {
    const start = text.indexOf(phrase);
    return [start, start + phrase.length];
  }).filter(([start]) => start >= 0).sort(([a], [b]) => a - b);
  let end = 0;
  let html = "";
  for (const [start, stop] of ranges) {
    if (stop <= end) continue;
    html += escapeHtml(text.slice(end, start));
    html += `<mark>${escapeHtml(text.slice(Math.max(end, start), stop))}</mark>`;
    end = stop;
  }
  return html + escapeHtml(text.slice(end));
}

function setDeaDeck(deck, number = currentQuestion()?.qNumber) {
  stopAutoPlay();
  const all = window.DEA_C01;
  const pair = deaPairs.find(numbers => numbers.includes(number));
  if (deck === "unique") {
    const excluded = new Set(deaPairs.map(([, duplicate]) => duplicate));
    state.questions = all.filter(q => !excluded.has(q.qNumber));
    if (pair) number = pair[0];
  } else if (deck === "pairs") {
    state.questions = deaPairs.flat().map(n => all.find(q => q.qNumber === n));
  } else {
    state.questions = all;
  }
  state.index = Math.max(0, state.questions.findIndex(q => q.qNumber === number));
  document.querySelectorAll("[data-deck]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.deck === deck));
  });
  render();
}

function renderDea(current, showAnswerHints) {
  const pairInfo = document.getElementById("pairInfo");
  const comparing = document.querySelector('[data-deck="pairs"][aria-pressed="true"]');
  pairInfo.hidden = !comparing;
  if (comparing) {
    const index = Math.floor(state.index / 2);
    const [first, second] = deaPairs[index];
    const note = first === 25 ? "비용 효율과 데이터 이동·실행 시간 조건을 비교하세요." : "같은 요구 사항이 어떻게 표현됐는지 비교하세요.";
    pairInfo.textContent = `${index + 1}번째 쌍 · Q${first} ↔ Q${second} · ${note}`;
  }
  const source = document.getElementById("sourcePage");
  source.href = `../data/raw/DEA-C01_Examtopics_Kor.pdf#page=${current.page}`;
  source.textContent = `원본 PDF ${current.page}쪽 ↗`;
  const example = document.getElementById("example");
  const sample = current.example;
  if (Array.isArray(sample)) {
    example.innerHTML = "<table>" + sample.map((row, index) => {
      const tag = index ? "td" : "th";
      return "<tr>" + row.map((value) => `<${tag}>${escapeHtml(value)}</${tag}>`).join("") + "</tr>";
    }).join("") + "</table>";
  } else {
    example.innerHTML = sample ? `<pre>${escapeHtml(JSON.stringify(sample, null, 2))}</pre>` : "";
  }
  const links = document.getElementById("links");
  links.hidden = !showAnswerHints;
  links.replaceChildren();
  if (!showAnswerHints) return;
  links.innerHTML = current.answers.map((label) => {
    const pair = current.hints[label];
    return `<div>${escapeHtml(pair.question.join(" · "))} → <strong>${label}. ${escapeHtml(pair.answer.join(" · "))}</strong></div>`;
  }).join("");
  if (current.review) links.innerHTML += `<p><strong>원문 확인</strong> · ${escapeHtml(current.review)}</p>`;
}

function currentQuestion() {
  return state.questions[state.index];
}

function selectedLabels() {
  const selected = state.selections.get(currentQuestion()?.qNumber);
  return Array.isArray(selected) ? selected : [];
}

function restoreSelections() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || "{}");
    for (const question of state.questions) {
      const values = saved[question.qNumber];
      if (!Array.isArray(values)) continue;
      const validLabels = [...new Set(values.map((label) => String(label).toUpperCase()))]
        .filter((label) => question.choices.some((choice) => choice.label === label));
      if (validLabels.length) state.selections.set(question.qNumber, validLabels);
    }
  } catch {
    state.selections.clear();
  }
}

function saveSelections() {
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(Object.fromEntries(state.selections)));
}

function accuracySummary() {
  let correct = 0;
  let evaluated = 0;
  for (const question of state.questions) {
    const selected = state.selections.get(question.qNumber) ?? [];
    if (!selected.length || (question.answers.length > 1 && selected.length < question.answers.length)) continue;
    evaluated += 1;
    if (
      selected.length === question.answers.length &&
      selected.every((label) => question.answers.includes(label)) &&
      question.answers.every((label) => selected.includes(label))
    ) {
      correct += 1;
    }
  }
  return { correct, evaluated };
}

function render() {
  const current = currentQuestion();
  if (!current) return;
  const selectedLabelsForQuestion = selectedLabels();
  const isAnswered = selectedLabelsForQuestion.length > 0;
  const hasWrongChoice = selectedLabelsForQuestion.some((label) => !current.answers.includes(label));
  const isComplete = isAnswered && selectedLabelsForQuestion.length === current.answers.length;
  const isCorrect = isComplete && !hasWrongChoice;
  const isMultiAnswer = current.answers.length > 1;

  qTitleEl.textContent = `Q${current.qNumber}` + (isDea && isMultiAnswer ? ` · ${current.answers.length}개 선택` : "");
  const showQuestionHints = state.highlightMode !== "none";
  const showAnswerHints = state.highlightMode === "question-answer";
  if (isDea) renderDea(current, showAnswerHints);
  const withHints = (text, label) => {
    if (!isDea) return markedText(text, current.highlights);
    const phrases = label ? current.hints[label].answer : Object.values(current.hints).flatMap(pair => pair.question);
    return markedExcerpts(text, phrases);
  };
  qTextEl.innerHTML = showQuestionHints ? withHints(current.question) : escapeHtml(current.question);
  choiceListEl.innerHTML = current.choices.map((choice) => {
    const selected = selectedLabelsForQuestion.includes(choice.label);
    const correct = selected && current.answers.includes(choice.label);
    const classNames = ["quiz-choice"];
    if (selected) classNames.push("quiz-choice--selected");
    if (correct) classNames.push("quiz-choice--correct");
    if (selected && !current.answers.includes(choice.label)) classNames.push("quiz-choice--wrong");
    const inputType = isMultiAnswer ? "checkbox" : "radio";
    const choiceText = showAnswerHints && current.answers.includes(choice.label)
      ? withHints(choice.text, choice.label)
      : escapeHtml(choice.text);
    return `<label class="${classNames.join(" ")}">
      <input type="${inputType}" name="question-${state.index}" value="${escapeHtml(choice.label)}"${selected ? " checked" : ""}>
      <span class="quiz-choice__label">${escapeHtml(choice.label)}.</span>
      <span class="quiz-choice__text">${choiceText}</span>
    </label>`;
  }).join("");

  answerEl.textContent = !isAnswered
    ? "보기를 선택하면 정답 여부를 확인할 수 있습니다."
    : isCorrect
      ? `정답입니다. Answer: ${current.answers.join(", ")}`
      : hasWrongChoice
        ? "선택한 보기 중 오답이 있습니다."
        : isMultiAnswer && !isComplete
          ? "정답을 더 선택하세요."
          : "다시 확인해 보세요.";
  answerEl.className = `answer ${isAnswered ? (isCorrect ? "answer--correct" : "answer--wrong") : ""}`;
  progressEl.textContent = `${state.index + 1} / ${state.questions.length}`;
  const { correct, evaluated } = accuracySummary();
  const percentage = evaluated ? Math.round((correct / evaluated) * 100) : null;
  accuracyEl.textContent = percentage === null
    ? "정답률 -- (0/0)"
    : `정답률 ${percentage}% (${correct}/${evaluated})`;
  statusEl.textContent = isAnswered ? "선택한 보기를 채점했습니다." : "정답을 알고 싶을 때 보기를 선택하세요.";
  card.classList.remove("hidden");
}

function selectAnswer(label, checked) {
  stopAutoPlay();
  const current = currentQuestion();
  if (current.answers.length > 1) {
    const nextSelection = new Set(selectedLabels());
    if (checked) nextSelection.add(label);
    else nextSelection.delete(label);
    state.selections.set(current.qNumber, [...nextSelection]);
  } else {
    state.selections.set(current.qNumber, [label]);
  }
  saveSelections();
  render();
}

function move(delta) {
  stopAutoPlay();
  state.index = Math.min(state.questions.length - 1, Math.max(0, state.index + delta));
  render();
}

function selectCorrectAnswer(question = currentQuestion()) {
  if (!question || isDea) return;
  state.selections.set(question.qNumber, [...question.answers]);
  saveSelections();
}

function stopAutoPlay(message) {
  if (state.autoPlayTimer !== null) {
    window.clearInterval(state.autoPlayTimer);
    state.autoPlayTimer = null;
  }
  autoPlayBtn.textContent = "시작";
  autoPlayBtn.setAttribute("aria-pressed", "false");
  if (message) statusEl.textContent = message;
}

function startAutoPlay() {
  const seconds = Number(autoPlaySecondsInput.value);
  if (!Number.isInteger(seconds) || seconds < 1 || seconds > 30) {
    statusEl.textContent = "자동 진행 시간은 1~30초의 정수로 입력하세요.";
    autoPlaySecondsInput.focus();
    return;
  }
  if (!state.questions.length) return;

  state.highlightMode = "question-answer";
  questionHintBtn.classList.remove("hint-btn--active");
  questionAnswerHintBtn.classList.add("hint-btn--active");
  selectCorrectAnswer();
  render();
  statusEl.textContent = `자동 진행 중입니다. ${seconds}초마다 다음 문제로 이동합니다.`;
  autoPlayBtn.textContent = "중지";
  autoPlayBtn.setAttribute("aria-pressed", "true");

  state.autoPlayTimer = window.setInterval(() => {
    if (state.index >= state.questions.length - 1) {
      stopAutoPlay("마지막 문제까지 확인했습니다. 자동 진행을 종료했습니다.");
      return;
    }
    state.index += 1;
    selectCorrectAnswer();
    render();
    statusEl.textContent = `자동 진행 중입니다. ${seconds}초마다 다음 문제로 이동합니다.`;
  }, seconds * 1000);
}

document.getElementById("prevBtn").addEventListener("click", () => move(-1));
document.getElementById("nextBtn").addEventListener("click", () => move(1));
choiceListEl.addEventListener("change", (event) => selectAnswer(event.target.value, event.target.checked));
autoPlayBtn.addEventListener("click", () => {
  if (state.autoPlayTimer !== null) {
    stopAutoPlay("자동 진행을 중지했습니다.");
    return;
  }
  startAutoPlay();
});

document.getElementById("jumpBtn").addEventListener("click", () => {
  stopAutoPlay();
  const target = state.questions.findIndex((question) => question.qNumber === Number(jumpInput.value));
  if (target < 0) {
    if (isDea && window.DEA_C01?.some(q => q.qNumber === Number(jumpInput.value))) {
      setDeaDeck("all", Number(jumpInput.value));
      statusEl.textContent = "현재 범위 밖의 문항이라 전체 문항으로 전환했습니다.";
      return;
    }
    statusEl.textContent = `Q${jumpInput.value}를 찾을 수 없습니다.`;
    return;
  }
  state.index = target;
  render();
});

const darkModeBtn = document.getElementById("darkModeBtn");
const blueLightBtn = document.getElementById("blueLightBtn");
const blueDeepBtn = document.getElementById("blueDeepBtn");
const skyBtn = document.getElementById("skyBtn");
const questionHintBtn = document.getElementById("questionHintBtn");
const questionAnswerHintBtn = document.getElementById("questionAnswerHintBtn");

function setHighlightMode(mode) {
  state.highlightMode = state.autoPlayTimer !== null
    ? "question-answer"
    : state.highlightMode === mode
      ? "none"
      : mode;
  questionHintBtn.classList.toggle("hint-btn--active", state.highlightMode === "question");
  questionAnswerHintBtn.classList.toggle("hint-btn--active", state.highlightMode === "question-answer");
  render();
}

function setTheme(theme) {
  document.body.classList.remove("dark", "theme-blue-light", "theme-blue-deep", "theme-sky");

  if (theme === "dark") {
    document.body.classList.add("dark");
  } else if (theme === "blue-light") {
    document.body.classList.add("theme-blue-light");
  } else if (theme === "blue-deep") {
    document.body.classList.add("theme-blue-deep");
  } else if (theme === "sky") {
    document.body.classList.add("theme-sky");
  }

  const isDark = document.body.classList.contains("dark");
  darkModeBtn.textContent = isDark ? "라이트모드" : "다크모드";

  [blueLightBtn, blueDeepBtn, skyBtn].forEach((button) => {
    const isActive = button.id === (
      theme === "blue-light" ? "blueLightBtn" :
      theme === "blue-deep" ? "blueDeepBtn" :
      theme === "sky" ? "skyBtn" : ""
    );
    button.classList.toggle("theme-btn--active", isActive);
  });

  localStorage.setItem("theme", theme);
}

function applyDarkMode(enabled) {
  const currentTheme = enabled
    ? "dark"
    : document.body.classList.contains("theme-blue-deep")
      ? "blue-deep"
      : document.body.classList.contains("theme-blue-light")
        ? "blue-light"
        : document.body.classList.contains("theme-sky")
          ? "sky"
          : "blue-light";
  setTheme(enabled ? "dark" : currentTheme);
}

const savedTheme = localStorage.getItem("theme") || "blue-light";
setTheme(savedTheme);

darkModeBtn.addEventListener("click", () => {
  const enabled = !document.body.classList.contains("dark");
  applyDarkMode(enabled);
  localStorage.setItem("darkMode", enabled ? "1" : "0");
});

blueLightBtn.addEventListener("click", () => setTheme("blue-light"));
blueDeepBtn.addEventListener("click", () => setTheme("blue-deep"));
skyBtn.addEventListener("click", () => setTheme("sky"));
questionHintBtn.addEventListener("click", () => setHighlightMode("question"));
questionAnswerHintBtn.addEventListener("click", () => setHighlightMode("question-answer"));

async function loadData() {
  try {
    if (isDea) {
      if (!window.DEA_C01?.length) throw new Error("dea-c01.data.js 파일을 확인하세요.");
      state.questions = window.DEA_C01;
      restoreSelections();
      document.querySelectorAll("[data-deck]").forEach(button => {
        button.addEventListener("click", () => setDeaDeck(button.dataset.deck));
      });
      render();
      return;
    }
    const embeddedQuestions = Array.isArray(window.DEFAULT_QUESTIONS_V11) ? window.DEFAULT_QUESTIONS_V11 : null;
    const embeddedHighlights = Array.isArray(window.DEFAULT_PDF_HIGHLIGHTS) ? window.DEFAULT_PDF_HIGHLIGHTS : null;
    if (embeddedQuestions && embeddedHighlights) {
      state.questions = applyHighlights(normalizeQuestions(embeddedQuestions, new Set()), embeddedHighlights);
      restoreSelections();
      render();
      return;
    }

    const [questions, highlights] = await Promise.all([
      fetch("../data/questions/questions_v11.json").then((response) => response.json()),
      fetch("../data/reclassified/pdf_highlights_manifest.json")
        .then((response) => response.json())
        .then((manifest) => Promise.all(manifest.map((path) => fetch(`../data/reclassified/${path}`).then((response) => response.json()))))
        .then((batches) => batches.flat()),
    ]);
    state.questions = applyHighlights(normalizeQuestions(questions, new Set()), highlights);
    restoreSelections();
    render();
  } catch (error) {
    statusEl.textContent = `데이터 로드 실패: ${error.message}`;
  }
}

loadData();
