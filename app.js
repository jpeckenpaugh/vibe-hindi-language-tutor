const LANGUAGES = {
  hi: { name: "Hindi", label: "हिंदी", field: "hi", tts: "hi-IN" },
  kn: { name: "Kannada", label: "ಕನ್ನಡ", field: "kn", tts: "kn-IN" }
};
const LESSON_FILES = [
  "basics", "food", "family", "travel", "daily",
  "numbers", "time", "body", "animals", "fruits",
  "household", "jobs", "verbs", "adjectives", "weather",
  "places", "clothing", "shopping", "emotions", "phrases",
  "colors", "directions", "education", "festivals", "health",
  "kitchen", "money", "music", "opposites", "questionwords",
  "relationships", "spices", "sports", "technology", "transport"
];
let LESSONS = [];

async function loadLessons(lang) {
  const prefix = lang === "hi" ? "lessons/" : "lessons/kn/";
  LESSONS = await Promise.all(
    LESSON_FILES.map(async id => {
      const res = await fetch(`${prefix}${id}.json`);
      if (!res.ok) throw new Error(`Failed to load lesson: ${id}`);
      return res.json();
    })
  );
}

const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "langTutorProgress";
const NAME_KEY = "langTutorStudentName";
const LANG_KEY = "langTutorLanguage";
const SPEAK_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>';

/* ---- Language helpers ---- */
function langName() { return LANGUAGES[currentLang].name; }
function langLabel() { return LANGUAGES[currentLang].label; }
function langField() { return LANGUAGES[currentLang].field; }
function langTts() { return LANGUAGES[currentLang].tts; }
function totalWords() { return LESSONS.reduce((sum, l) => sum + l.items.length, 0); }

/* ---- Text to speech (Web Speech API) ---- */
let cachedVoices = [];
function loadVoices() {
  if ("speechSynthesis" in window) cachedVoices = speechSynthesis.getVoices();
}
if ("speechSynthesis" in window) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}
function pickVoice(lang) {
  const exact = cachedVoices.find(v => v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;
  const prefix = lang.split("-")[0].toLowerCase();
  return cachedVoices.find(v => v.lang.toLowerCase().startsWith(prefix));
}
function speak(text, lang) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  const voice = pickVoice(lang);
  if (voice) u.voice = voice;
  u.rate = 0.95;
  speechSynthesis.speak(u);
}

/* ---- Title screen ---- */
function setGreeting(name) {
  $("subtitle").textContent = `Welcome, ${name} · ${LESSONS.length} lessons · ${totalWords()} essential vocabulary words`;
}
function setAppTitles() {
  $("appLangLabel").textContent = langLabel();
  $("titleLangLabel").textContent = langLabel();
  $("titleTagline").textContent = `Learn ${totalWords()} essential vocabulary words across ${LESSONS.length} lessons`;
}
function enterApp() {
  $("titleScreen").classList.add("hidden");
}
function showTitleScreen() {
  const saved = localStorage.getItem(NAME_KEY) || "";
  $("studentName").value = saved;
  $("titleScreen").classList.remove("hidden");
  setTimeout(() => $("studentName").focus(), 50);
}
$("startBtn").addEventListener("click", () => {
  const name = $("studentName").value.trim();
  if (!name) { $("studentName").focus(); return; }
  localStorage.setItem(NAME_KEY, name);
  setGreeting(name);
  enterApp();
});
$("studentName").addEventListener("keydown", e => {
  if (e.key === "Enter") $("startBtn").click();
});
$("aboutBtn").addEventListener("click", () => $("aboutModal").classList.add("show"));
$("closeAboutBtn").addEventListener("click", () => $("aboutModal").classList.remove("show"));
$("aboutModal").addEventListener("click", e => {
  if (e.target === $("aboutModal")) $("aboutModal").classList.remove("show");
});

/* ---- State ---- */
let currentLang = (localStorage.getItem(LANG_KEY) && LANGUAGES[localStorage.getItem(LANG_KEY)]) ? localStorage.getItem(LANG_KEY) : "hi";
let currentLesson = null;
let fcIndex = 0;
let quizQuestions = [], quizIndex = 0, quizScore = 0, answered = false;
let progress = loadProgress();

/* ---- Progress persistence ---- */
function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const p = raw ? JSON.parse(raw) : defaultProgress();
    return migrateProgress(p);
  } catch (e) {
    return defaultProgress();
  }
}
function defaultProgress() {
  return {
    streaks: {
      hi: { current: 0, longest: 0, lastDate: null },
      kn: { current: 0, longest: 0, lastDate: null }
    },
    history: [],
    mastery: {}
  };
}
function migrateProgress(p) {
  if (p.streak && !p.streaks) {
    p.streaks = { hi: p.streak, kn: { current: 0, longest: 0, lastDate: null } };
    delete p.streak;
  }
  if (!p.streaks) {
    p.streaks = {
      hi: { current: 0, longest: 0, lastDate: null },
      kn: { current: 0, longest: 0, lastDate: null }
    };
  }
  if (!p.history) p.history = [];
  if (!p.mastery) p.mastery = {};
  return p;
}
function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) { /* storage unavailable */ }
}
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function wordKey(en) { return `${currentLang}:${currentLesson.id}:${en}`; }
function masterPct(en) {
  const m = progress.mastery[wordKey(en)];
  return m && m.attempts ? Math.round((m.correct / m.attempts) * 100) : 0;
}
function recordAnswer(en, correct) {
  const key = wordKey(en);
  const m = progress.mastery[key] || { correct: 0, attempts: 0 };
  m.attempts++;
  if (correct) m.correct++;
  progress.mastery[key] = m;
  saveProgress();
}
function recordQuiz(score, total) {
  const today = todayStr();
  const streak = progress.streaks[currentLang];
  const last = streak.lastDate;
  if (last === today) {
    // already active today
  } else if (last === yesterdayStr()) {
    streak.current++;
  } else {
    streak.current = 1;
  }
  streak.longest = Math.max(streak.longest, streak.current);
  streak.lastDate = today;
  progress.history.push({ date: today, lang: currentLang, lesson: currentLesson.id, score, total });
  if (progress.history.length > 200) progress.history = progress.history.slice(-200);
  saveProgress();
}

/* ---- Lesson selection ---- */
function renderLessonSelect() {
  const sel = $("lessonSelect");
  sel.innerHTML = "";
  LESSONS.forEach(lesson => {
    const opt = document.createElement("option");
    opt.value = lesson.id;
    opt.textContent = lesson.title;
    sel.appendChild(opt);
  });
  sel.value = currentLesson.id;
}
function switchLesson(id) {
  currentLesson = LESSONS.find(l => l.id === id) || LESSONS[0];
  fcIndex = 0;
  renderFlashcard();
  renderGlossary();
  resetQuizScreen();
  renderDashboard();
}
$("lessonSelect").addEventListener("change", e => switchLesson(e.target.value));

/* ---- Language switching ---- */
function renderLanguageSelects() {
  ["langSelect", "titleLangSelect"].forEach(id => {
    const el = $(id);
    if (el) el.value = currentLang;
  });
}
async function switchLanguage(lang) {
  if (!LANGUAGES[lang] || lang === currentLang) { renderLanguageSelects(); return; }
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  try {
    await loadLessons(lang);
  } catch (e) {
    console.error(e);
    return;
  }
  currentLesson = LESSONS[0];
  fcIndex = 0;
  renderLanguageSelects();
  renderLessonSelect();
  renderFlashcard();
  renderGlossary();
  resetQuizScreen();
  renderDashboard();
  setAppTitles();
  const name = localStorage.getItem(NAME_KEY) || "";
  if (name) setGreeting(name);
}
["langSelect", "titleLangSelect"].forEach(id => {
  const el = $(id);
  if (el) el.addEventListener("change", e => switchLanguage(e.target.value));
});

/* ---- Tabs ---- */
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    tab.classList.add("active");
    $(`view-${tab.dataset.view}`).classList.add("active");
    if (tab.dataset.view === "glossary") renderGlossary();
    if (tab.dataset.view === "dashboard") renderDashboard();
  });
});

/* ---- Flashcards ---- */
function renderFlashcard() {
  const items = currentLesson.items;
  const item = items[fcIndex];
  $("fcLessonLabel").textContent = currentLesson.title;
  $("fcWord").textContent = item.en;
  $("fcHi").textContent = item[langField()];
  $("fcTrans").textContent = `(${item.trans})`;
  $("fcCounter").textContent = `${fcIndex + 1} / ${items.length}`;
  $("flashcardInner").classList.remove("flipped");
}
function toggleFlip() {
  const inner = $("flashcardInner");
  inner.classList.toggle("flipped");
  if (inner.classList.contains("flipped")) {
    speak(currentLesson.items[fcIndex][langField()], langTts());
  }
}
$("flipBtn").addEventListener("click", toggleFlip);
$("flashcardInner").addEventListener("click", toggleFlip);
$("speakEn").addEventListener("click", e => {
  e.stopPropagation();
  speak(currentLesson.items[fcIndex].en, "en-US");
});
$("speakHi").addEventListener("click", e => {
  e.stopPropagation();
  speak(currentLesson.items[fcIndex][langField()], langTts());
});
$("prevBtn").addEventListener("click", () => {
  fcIndex = (fcIndex - 1 + currentLesson.items.length) % currentLesson.items.length;
  renderFlashcard();
});
$("nextBtn").addEventListener("click", () => {
  fcIndex = (fcIndex + 1) % currentLesson.items.length;
  renderFlashcard();
});

/* ---- Quiz ---- */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function resetQuizScreen() {
  quizQuestions = []; quizIndex = 0; quizScore = 0; answered = false;
  $("quizStart").style.display = "block";
  $("quizActive").style.display = "none";
  $("quizResult").style.display = "none";
  $("quizStartSub").textContent = `${currentLesson.items.length} questions — pick the correct ${langName()} translation.`;
}
function startQuiz() {
  quizQuestions = shuffle([...currentLesson.items]);
  quizIndex = 0; quizScore = 0; answered = false;
  $("quizStart").style.display = "none";
  $("quizResult").style.display = "none";
  $("quizActive").style.display = "block";
  updateScoreBar();
  showQuestion();
}
function showQuestion() {
  answered = false;
  const item = quizQuestions[quizIndex];
  $("qLessonLabel").textContent = currentLesson.title;
  $("qWord").textContent = item.en;
  $("qSub").textContent = `Choose the ${langName()} translation (${quizIndex + 1} of ${quizQuestions.length})`;
  $("qCounter").textContent = `Score: ${quizScore}`;

  const others = currentLesson.items.filter(v => v.en !== item.en);
  const options = shuffle([item, ...shuffle(others).slice(0, 3)]);
  const optsEl = $("qOptions");
  optsEl.innerHTML = "";
  options.forEach(opt => {
    const b = document.createElement("button");
    b.className = "option";
    b.textContent = opt[langField()];
    b.addEventListener("click", () => answer(opt, item, b));
    optsEl.appendChild(b);
  });
}
function answer(selected, correct, btnEl) {
  if (answered) return;
  answered = true;
  const isCorrect = selected.en === correct.en;
  recordAnswer(correct.en, isCorrect);
  if (isCorrect) {
    btnEl.classList.add("correct");
    quizScore++;
  } else {
    btnEl.classList.add("wrong");
    document.querySelectorAll("#qOptions .option").forEach(b => {
      if (b.textContent === correct[langField()]) b.classList.add("correct");
    });
  }
  updateScoreBar();
  setTimeout(() => {
    quizIndex++;
    if (quizIndex < quizQuestions.length) {
      showQuestion();
    } else {
      endQuiz();
    }
  }, 900);
}
function updateScoreBar() {
  $("scoreFill").style.width = quizQuestions.length ? `${(quizScore / quizQuestions.length) * 100}%` : "0%";
}
function endQuiz() {
  recordQuiz(quizScore, quizQuestions.length);
  $("quizActive").style.display = "none";
  $("quizResult").style.display = "block";
  $("resultScore").textContent = `${quizScore} / ${quizQuestions.length}`;
  const pct = Math.round((quizScore / quizQuestions.length) * 100);
  $("resultMsg").textContent = pct >= 90 ? "Excellent! You've mastered these words." :
                                pct >= 70 ? "Great job! Keep practicing." :
                                pct >= 50 ? "Not bad. Review the glossary and try again." :
                                            "Keep studying — you'll get there!";
}
$("startQuizBtn").addEventListener("click", startQuiz);
$("retryQuizBtn").addEventListener("click", startQuiz);
$("qSpeak").addEventListener("click", () => speak(quizQuestions[quizIndex].en, "en-US"));

/* ---- Glossary ---- */
function renderGlossary() {
  $("glLessonLabel").textContent = currentLesson.title;
  const filter = $("searchInput").value;
  const list = $("glossaryList");
  list.innerHTML = "";
  const items = currentLesson.items.filter(v =>
    v.en.toLowerCase().includes(filter.toLowerCase()) ||
    v[langField()].includes(filter) ||
    v.trans.toLowerCase().includes(filter.toLowerCase())
  );
  items.forEach(v => {
    const div = document.createElement("div");
    div.className = "glossary-item";
    const en = document.createElement("div");
    en.className = "glossary-en";
    en.textContent = v.en;
    const hiCol = document.createElement("div");
    hiCol.style.textAlign = "right";
    const hi = document.createElement("div");
    hi.className = "glossary-hi";
    hi.textContent = v[langField()];
    const trans = document.createElement("div");
    trans.className = "glossary-trans";
    trans.textContent = `(${v.trans})`;
    hiCol.appendChild(hi);
    hiCol.appendChild(trans);
    const spk = document.createElement("button");
    spk.className = "speak";
    spk.setAttribute("aria-label", `Pronounce ${v.en}`);
    spk.innerHTML = SPEAK_ICON;
    spk.addEventListener("click", () => speak(v[langField()], langTts()));
    div.appendChild(en);
    div.appendChild(hiCol);
    div.appendChild(spk);
    list.appendChild(div);
  });
}
$("searchInput").addEventListener("input", renderGlossary);

/* ---- Dashboard ---- */
function renderDashboard() {
  const streak = progress.streaks[currentLang];
  const history = progress.history.filter(h => (h.lang || "hi") === currentLang);
  $("statStreak").textContent = streak.current;
  $("statLongest").textContent = streak.longest;
  $("statQuizzes").textContent = history.length;

  const totalScore = history.reduce((sum, h) => sum + h.score, 0);
  const totalQ = history.reduce((sum, h) => sum + h.total, 0);
  $("statAvg").textContent = totalQ ? `${Math.round((totalScore / totalQ) * 100)}%` : "0%";

  renderChart(history);
  renderMastery();
}
function renderChart(history) {
  const chart = $("scoreChart");
  chart.innerHTML = "";
  const recent = history.slice(-14);
  if (!recent.length) {
    const div = document.createElement("div");
    div.className = "chart-empty";
    div.textContent = "Complete a quiz to see your scores here.";
    chart.appendChild(div);
    return;
  }
  recent.forEach(h => {
    const pct = Math.round((h.score / h.total) * 100);
    const bar = document.createElement("div");
    bar.className = "chart-bar";
    bar.title = `${LESSONS.find(l => l.id === h.lesson).title}: ${h.score}/${h.total} (${h.date})`;
    const fill = document.createElement("div");
    fill.className = "bar-fill" + (pct === 0 ? " empty" : "");
    fill.style.height = `${pct}%`;
    const label = document.createElement("div");
    label.className = "bar-label";
    label.textContent = h.date.slice(5);
    bar.appendChild(fill);
    bar.appendChild(label);
    chart.appendChild(bar);
  });
}
function renderMastery() {
  $("masteryTitle").textContent = `Mastery — ${currentLesson.title}`;
  const grid = $("masteryGrid");
  grid.innerHTML = "";
  currentLesson.items.forEach(v => {
    const pct = masterPct(v.en);
    const item = document.createElement("div");
    item.className = "mastery-item";
    const top = document.createElement("div");
    top.className = "mastery-top";
    const en = document.createElement("span");
    en.className = "mastery-en";
    en.textContent = v.en;
    const pctEl = document.createElement("span");
    pctEl.className = "mastery-pct " + (pct >= 80 ? "high" : pct >= 50 ? "mid" : "low");
    pctEl.textContent = pct ? `${pct}%` : "—";
    top.appendChild(en);
    top.appendChild(pctEl);
    const bar = document.createElement("div");
    bar.className = "mastery-bar";
    const fill = document.createElement("div");
    fill.className = "mastery-fill";
    fill.style.width = `${pct}%`;
    if (pct < 80) fill.style.background = pct >= 50 ? "var(--amber)" : "var(--danger)";
    bar.appendChild(fill);
    item.appendChild(top);
    item.appendChild(bar);
    grid.appendChild(item);
  });
}
$("resetProgressBtn").addEventListener("click", () => {
  if (confirm("Reset all progress? This cannot be undone.")) {
    progress = defaultProgress();
    saveProgress();
    renderDashboard();
  }
});

/* ---- Init ---- */
async function init() {
  try {
    await loadLessons(currentLang);
  } catch (e) {
    console.error(e);
    $("subtitle").textContent = "Failed to load lessons. Make sure the server is running.";
    showTitleScreen();
    return;
  }
  currentLesson = LESSONS[0];
  renderLanguageSelects();
  renderLessonSelect();
  renderFlashcard();
  renderGlossary();
  renderDashboard();
  setAppTitles();
  showTitleScreen();
}
init();