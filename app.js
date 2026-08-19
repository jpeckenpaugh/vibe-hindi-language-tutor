const LESSONS = [
  {
    id: "basics",
    title: "Greetings & Basics",
    items: [
      { en: "Hello", hi: "नमस्ते", trans: "namaste" },
      { en: "Goodbye", hi: "अलविदा", trans: "alvida" },
      { en: "Thank you", hi: "धन्यवाद", trans: "dhanyavaad" },
      { en: "Please", hi: "कृपया", trans: "kripya" },
      { en: "Yes", hi: "हाँ", trans: "haan" },
      { en: "No", hi: "नहीं", trans: "nahin" },
      { en: "Water", hi: "पानी", trans: "paani" },
      { en: "Food", hi: "खाना", trans: "khaana" },
      { en: "House", hi: "घर", trans: "ghar" },
      { en: "School", hi: "विद्यालय", trans: "vidyalaya" },
      { en: "Friend", hi: "दोस्त", trans: "dost" },
      { en: "Mother", hi: "माँ", trans: "maan" },
      { en: "Father", hi: "पिता", trans: "pita" },
      { en: "Morning", hi: "सुबह", trans: "subah" },
      { en: "Night", hi: "रात", trans: "raat" },
      { en: "Book", hi: "किताब", trans: "kitaab" },
      { en: "Love", hi: "प्यार", trans: "pyaar" },
      { en: "Sun", hi: "सूरज", trans: "sooraj" },
      { en: "Money", hi: "पैसा", trans: "paisa" },
      { en: "Happy", hi: "खुश", trans: "khush" }
    ]
  },
  {
    id: "food",
    title: "Food & Drink",
    items: [
      { en: "Apple", hi: "सेब", trans: "seb" },
      { en: "Bread", hi: "रोटी", trans: "roti" },
      { en: "Milk", hi: "दूध", trans: "doodh" },
      { en: "Tea", hi: "चाय", trans: "chaay" },
      { en: "Rice", hi: "चावल", trans: "chaaval" },
      { en: "Sugar", hi: "चीनी", trans: "cheeni" },
      { en: "Salt", hi: "नमक", trans: "namak" },
      { en: "Egg", hi: "अंडा", trans: "anda" },
      { en: "Meat", hi: "मांस", trans: "maans" },
      { en: "Fruit", hi: "फल", trans: "phal" },
      { en: "Vegetable", hi: "सब्ज़ी", trans: "sabzi" },
      { en: "Breakfast", hi: "नाश्ता", trans: "naashta" },
      { en: "Lunch", hi: "दोपहर का भोजन", trans: "dopahar ka bhojan" },
      { en: "Dinner", hi: "रात का खाना", trans: "raat ka khaana" },
      { en: "Sweet", hi: "मीठा", trans: "meetha" },
      { en: "Spicy", hi: "तीखा", trans: "teekha" },
      { en: "Hungry", hi: "भूखा", trans: "bhookha" },
      { en: "Thirsty", hi: "प्यासा", trans: "pyaasa" },
      { en: "Coffee", hi: "कॉफ़ी", trans: "koffee" },
      { en: "Restaurant", hi: "रेस्तरां", trans: "restaraant" }
    ]
  },
  {
    id: "family",
    title: "Family & People",
    items: [
      { en: "Brother", hi: "भाई", trans: "bhai" },
      { en: "Sister", hi: "बहन", trans: "bahan" },
      { en: "Son", hi: "बेटा", trans: "beta" },
      { en: "Daughter", hi: "बेटी", trans: "beti" },
      { en: "Grandmother", hi: "दादी", trans: "daadi" },
      { en: "Grandfather", hi: "दादा", trans: "daada" },
      { en: "Uncle", hi: "चाचा", trans: "chacha" },
      { en: "Aunt", hi: "चाची", trans: "chachi" },
      { en: "Husband", hi: "पति", trans: "pati" },
      { en: "Wife", hi: "पत्नी", trans: "patni" },
      { en: "Child", hi: "बच्चा", trans: "bachcha" },
      { en: "Man", hi: "आदमी", trans: "aadmi" },
      { en: "Woman", hi: "औरत", trans: "aurat" },
      { en: "Boy", hi: "लड़का", trans: "ladka" },
      { en: "Girl", hi: "लड़की", trans: "ladki" },
      { en: "People", hi: "लोग", trans: "log" },
      { en: "Neighbor", hi: "पड़ोसी", trans: "padosi" },
      { en: "Teacher", hi: "शिक्षक", trans: "shikshak" },
      { en: "Doctor", hi: "डॉक्टर", trans: "doctor" },
      { en: "Family", hi: "परिवार", trans: "parivaar" }
    ]
  },
  {
    id: "travel",
    title: "Travel & Places",
    items: [
      { en: "Car", hi: "कार", trans: "car" },
      { en: "Bus", hi: "बस", trans: "bus" },
      { en: "Train", hi: "ट्रेन", trans: "train" },
      { en: "Airplane", hi: "हवाई जहाज़", trans: "hawaai jahaaz" },
      { en: "Bicycle", hi: "साइकिल", trans: "saikil" },
      { en: "Street", hi: "सड़क", trans: "sadak" },
      { en: "Road", hi: "रास्ता", trans: "raasta" },
      { en: "City", hi: "शहर", trans: "shehar" },
      { en: "Village", hi: "गाँव", trans: "gaon" },
      { en: "Hotel", hi: "होटल", trans: "hotel" },
      { en: "Airport", hi: "हवाई अड्डा", trans: "hawaai adda" },
      { en: "Station", hi: "स्टेशन", trans: "station" },
      { en: "Ticket", hi: "टिकट", trans: "ticket" },
      { en: "Baggage", hi: "सामान", trans: "saamaan" },
      { en: "Map", hi: "नक्शा", trans: "naksha" },
      { en: "Journey", hi: "यात्रा", trans: "yaatra" },
      { en: "Left", hi: "बायाँ", trans: "baayaan" },
      { en: "Right", hi: "दायाँ", trans: "daayaan" },
      { en: "Near", hi: "पास", trans: "paas" },
      { en: "Far", hi: "दूर", trans: "door" }
    ]
  },
  {
    id: "daily",
    title: "Daily Life",
    items: [
      { en: "Time", hi: "समय", trans: "samay" },
      { en: "Day", hi: "दिन", trans: "din" },
      { en: "Week", hi: "हफ़्ता", trans: "hafta" },
      { en: "Month", hi: "महीना", trans: "mahina" },
      { en: "Year", hi: "साल", trans: "saal" },
      { en: "Work", hi: "काम", trans: "kaam" },
      { en: "Sleep", hi: "नींद", trans: "neend" },
      { en: "Health", hi: "स्वास्थ्य", trans: "swasthya" },
      { en: "Body", hi: "शरीर", trans: "shareer" },
      { en: "Hand", hi: "हाथ", trans: "haath" },
      { en: "Head", hi: "सिर", trans: "sir" },
      { en: "Eye", hi: "आँख", trans: "aankh" },
      { en: "Ear", hi: "कान", trans: "kaan" },
      { en: "Heart", hi: "दिल", trans: "dil" },
      { en: "Foot", hi: "पैर", trans: "pair" },
      { en: "Home", hi: "मकान", trans: "makaan" },
      { en: "Door", hi: "दरवाज़ा", trans: "darwaaza" },
      { en: "Window", hi: "खिड़की", trans: "khidki" },
      { en: "Chair", hi: "कुर्सी", trans: "kursi" },
      { en: "Table", hi: "मेज़", trans: "mez" }
    ]
  }
];

const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "langTutorProgress";
const NAME_KEY = "langTutorStudentName";

/* ---- Title screen ---- */
function setGreeting(name) {
  $("subtitle").textContent = `Welcome, ${name} · 5 lessons · 100 essential vocabulary words`;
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
let currentLesson = LESSONS[0];
let fcIndex = 0;
let quizQuestions = [], quizIndex = 0, quizScore = 0, answered = false;
let progress = loadProgress();

/* ---- Progress persistence ---- */
function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : defaultProgress();
  } catch (e) {
    return defaultProgress();
  }
}
function defaultProgress() {
  return {
    streak: { current: 0, longest: 0, lastDate: null },
    history: [],
    mastery: {}
  };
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
function wordKey(en) { return `${currentLesson.id}:${en}`; }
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
  const last = progress.streak.lastDate;
  if (last === today) {
    // already active today
  } else if (last === yesterdayStr()) {
    progress.streak.current++;
  } else {
    progress.streak.current = 1;
  }
  progress.streak.longest = Math.max(progress.streak.longest, progress.streak.current);
  progress.streak.lastDate = today;
  progress.history.push({ date: today, lesson: currentLesson.id, score, total });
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
  $("fcHi").textContent = item.hi;
  $("fcTrans").textContent = `(${item.trans})`;
  $("fcCounter").textContent = `${fcIndex + 1} / ${items.length}`;
  $("flashcardInner").classList.remove("flipped");
}
$("flipBtn").addEventListener("click", () => $("flashcardInner").classList.toggle("flipped"));
$("flashcardInner").addEventListener("click", () => $("flashcardInner").classList.toggle("flipped"));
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
  $("quizStartSub").textContent = `${currentLesson.items.length} questions — pick the correct Hindi translation.`;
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
  $("qSub").textContent = `Choose the Hindi translation (${quizIndex + 1} of ${quizQuestions.length})`;
  $("qCounter").textContent = `Score: ${quizScore}`;

  const others = currentLesson.items.filter(v => v.en !== item.en);
  const options = shuffle([item, ...shuffle(others).slice(0, 3)]);
  const optsEl = $("qOptions");
  optsEl.innerHTML = "";
  options.forEach(opt => {
    const b = document.createElement("button");
    b.className = "option";
    b.textContent = opt.hi;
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
      if (b.textContent === correct.hi) b.classList.add("correct");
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

/* ---- Glossary ---- */
function renderGlossary() {
  $("glLessonLabel").textContent = currentLesson.title;
  const filter = $("searchInput").value;
  const list = $("glossaryList");
  list.innerHTML = "";
  const items = currentLesson.items.filter(v =>
    v.en.toLowerCase().includes(filter.toLowerCase()) ||
    v.hi.includes(filter) ||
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
    hi.textContent = v.hi;
    const trans = document.createElement("div");
    trans.className = "glossary-trans";
    trans.textContent = `(${v.trans})`;
    hiCol.appendChild(hi);
    hiCol.appendChild(trans);
    div.appendChild(en);
    div.appendChild(hiCol);
    list.appendChild(div);
  });
}
$("searchInput").addEventListener("input", renderGlossary);

/* ---- Dashboard ---- */
function renderDashboard() {
  const s = progress.streak;
  $("statStreak").textContent = s.current;
  $("statLongest").textContent = s.longest;
  $("statQuizzes").textContent = progress.history.length;

  const totalScore = progress.history.reduce((sum, h) => sum + h.score, 0);
  const totalQ = progress.history.reduce((sum, h) => sum + h.total, 0);
  $("statAvg").textContent = totalQ ? `${Math.round((totalScore / totalQ) * 100)}%` : "0%";

  renderChart();
  renderMastery();
}
function renderChart() {
  const chart = $("scoreChart");
  chart.innerHTML = "";
  const recent = progress.history.slice(-14);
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
renderLessonSelect();
renderFlashcard();
renderGlossary();
renderDashboard();
showTitleScreen();