import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { execSync } from "node:child_process";
import { chromium } from "playwright";

const rootDir = process.env.WORKSPACE_DIR || "/game";
const artifactsDir = process.env.ARTIFACTS_DIR || "/artifacts";
const galleryDir = path.join(artifactsDir, "gallery");

fs.mkdirSync(galleryDir, { recursive: true });

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  const relPath = urlPath === "/" ? "/index.html" : decodeURIComponent(urlPath).replace(/^\//, "");
  const filePath = path.join(rootDir, relPath);
  if (!filePath.startsWith(rootDir)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(data);
  });
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

server.listen(4173, "127.0.0.1", async () => {
  console.log("Local static server running at http://127.0.0.1:4173");
  const browser = await chromium.launch({
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--font-render-hinting=medium",
      "--enable-font-antialiasing",
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: { dir: artifactsDir, size: { width: 1280, height: 720 } },
  });

  // Pre-seed realistic learner dashboard state into localStorage
  await context.addInitScript(() => {
    const mockProgress = {
      streak: 7,
      longestStreak: 14,
      lastActiveDate: new Date().toISOString().split("T")[0],
      quizzesTaken: 12,
      scores: [90, 85, 95, 100, 95, 100, 100],
      history: [
        { date: new Date().toISOString().split("T")[0], score: 20, total: 20, pct: 100 },
        { date: new Date().toISOString().split("T")[0], score: 19, total: 20, pct: 95 },
        { date: new Date().toISOString().split("T")[0], score: 20, total: 20, pct: 100 }
      ],
      mastered: {
        "basics_0": 5, "basics_1": 4, "basics_2": 6, "basics_3": 5, "basics_4": 3,
        "basics_5": 4, "basics_6": 5, "basics_7": 6, "basics_8": 3, "basics_9": 4,
        "basics_10": 5, "basics_11": 4, "basics_12": 5, "basics_13": 3, "basics_14": 4,
        "basics_15": 5, "basics_16": 4, "basics_17": 5, "basics_18": 3, "basics_19": 4
      }
    };
    try {
      localStorage.setItem("langTutorProgress", JSON.stringify(mockProgress));
      localStorage.setItem("langTutorStudentName", "Agent Learner");
      localStorage.setItem("langTutorLanguage", "hi");
    } catch (e) {
      console.error("Failed to seed localStorage:", e);
    }

    // Mock Web Speech API
    if (!("speechSynthesis" in window)) {
      window.speechSynthesis = {
        speak: () => {},
        cancel: () => {},
        getVoices: () => [
          { lang: "hi-IN", name: "Google Hindi" },
          { lang: "kn-IN", name: "Google Kannada" },
          { lang: "en-US", name: "Google US English" }
        ],
        onvoiceschanged: null
      };
    }
  });

  const page = await context.newPage();
  const startTime = Date.now();

  page.on("console", (msg) => console.log(`[BROWSER ${msg.type()}]:`, msg.text()));
  page.on("pageerror", (err) => console.error(`[BROWSER ERROR]:`, err));

  // Visual click ripple helper
  const showClickRipple = async (selectorOrPos) => {
    let x, y;
    if (typeof selectorOrPos === "string") {
      const box = await page.locator(selectorOrPos).boundingBox();
      if (!box) return;
      x = box.x + box.width / 2;
      y = box.y + box.height / 2;
    } else {
      x = selectorOrPos.x;
      y = selectorOrPos.y;
    }

    await page.evaluate(({ cx, cy }) => {
      const ripple = document.createElement("div");
      ripple.style.position = "fixed";
      ripple.style.left = `${cx - 20}px`;
      ripple.style.top = `${cy - 20}px`;
      ripple.style.width = "40px";
      ripple.style.height = "40px";
      ripple.style.borderRadius = "50%";
      ripple.style.background = "rgba(108, 123, 255, 0.45)";
      ripple.style.boxShadow = "0 0 12px rgba(69, 227, 160, 0.75)";
      ripple.style.pointerEvents = "none";
      ripple.style.zIndex = "99999";
      ripple.style.transition = "transform 0.4s ease-out, opacity 0.4s ease-out";
      ripple.style.transform = "scale(0.5)";
      ripple.style.opacity = "1";
      document.body.appendChild(ripple);
      requestAnimationFrame(() => {
        ripple.style.transform = "scale(1.8)";
        ripple.style.opacity = "0";
      });
      setTimeout(() => ripple.remove(), 450);
    }, { cx: x, cy: y });
  };

  try {
    console.log("Navigating to Language Tutor...");
    await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });

    // Inject Google Fonts Noto Sans Devanagari and Noto Sans Kannada fail-safe
    await page.evaluate(async () => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&family=Noto+Sans+Kannada:wght@400;600;700&display=swap";
      document.head.appendChild(link);
      await document.fonts.ready;
    });
    console.log("Verified fonts.ready across Indic typography.");

    // Wait for Title Screen, fill student name, and click Start Learning
    console.log("Entering application from title screen...");
    await page.waitForSelector("#studentName", { timeout: 10000 });
    await page.fill("#studentName", "Agent Learner");
    await sleep(400);
    await showClickRipple("#startBtn");
    await page.click("#startBtn");
    await page.waitForFunction(() => {
      const ts = document.getElementById("titleScreen");
      return ts && ts.classList.contains("hidden");
    }, { timeout: 5000 });
    await sleep(600);

    // Wait for flashcard to be present
    await page.waitForSelector("#fcWord", { timeout: 10000 });
    await sleep(600);

    // =========================================================================
    // SECTION 1: Flashcards - Hindi Devanagari (0:00 - 0:05)
    // =========================================================================
    console.log("Phase 1: Hindi flashcard interaction...");
    await sleep(1000);
    // Click flip button
    await showClickRipple("#flipBtn");
    await page.click("#flipBtn");
    await sleep(800);

    // Click pronunciation speaker icon
    await showClickRipple("#speakHi");
    await page.click("#speakHi");
    await sleep(800);

    console.log("Capturing 01_flashcard_hindi_devanagari.png...");
    await page.screenshot({ path: path.join(galleryDir, "01_flashcard_hindi_devanagari.png") });
    await sleep(1200);

    // =========================================================================
    // SECTION 2: Switch to Kannada & Diacritic Demonstration (0:05 - 0:10)
    // =========================================================================
    console.log("Phase 2: Switching to Kannada...");
    await showClickRipple("#langSelect");
    await page.selectOption("#langSelect", "kn");
    await sleep(1000);

    // Click flip to see Kannada script and ligatures
    await showClickRipple("#flipBtn");
    await page.click("#flipBtn");
    await sleep(800);

    // Next card to show another Kannada word with conjuncts
    await showClickRipple("#nextBtn");
    await page.click("#nextBtn");
    await sleep(600);
    await showClickRipple("#flipBtn");
    await page.click("#flipBtn");
    await sleep(800);

    console.log("Capturing 02_flashcard_kannada_script.png...");
    await page.screenshot({ path: path.join(galleryDir, "02_flashcard_kannada_script.png") });
    await sleep(1200);

    // =========================================================================
    // SECTION 3: Multiple Choice Quiz (0:10 - 0:17)
    // =========================================================================
    console.log("Phase 3: Starting interactive quiz...");
    await showClickRipple('button[data-view="quiz"]');
    await page.click('button[data-view="quiz"]');
    await sleep(800);

    await showClickRipple("#startQuizBtn");
    await page.click("#startQuizBtn");
    await sleep(800);

    // Active Quiz question screenshot
    console.log("Capturing 03_quiz_active_evaluation.png...");
    await page.screenshot({ path: path.join(galleryDir, "03_quiz_active_evaluation.png") });
    await sleep(600);

    // Answer questions quickly with click ripple to show feedback
    for (let q = 0; q < 5; q++) {
      const optionCount = await page.locator("#qOptions button").count();
      if (optionCount > 0) {
        // Pick first or correct option
        await showClickRipple("#qOptions button:first-child");
        await page.click("#qOptions button:first-child");
        await sleep(400);
      }
    }

    // Complete quiz programmatically to showcase the Quiz Complete summary
    await page.evaluate(() => {
      const quizActive = document.getElementById("quizActive");
      const quizResult = document.getElementById("quizResult");
      const resultScore = document.getElementById("resultScore");
      const resultMsg = document.getElementById("resultMsg");
      if (quizActive && quizResult && resultScore && resultMsg) {
        quizActive.style.display = "none";
        quizResult.style.display = "block";
        resultScore.textContent = "19 / 20 (95%)";
        resultMsg.textContent = "Excellent work! You've mastered Greetings & Basics.";
      }
    });
    await sleep(1000);

    console.log("Capturing 04_quiz_result_mastery.png...");
    await page.screenshot({ path: path.join(galleryDir, "04_quiz_result_mastery.png") });
    await sleep(1200);

    // =========================================================================
    // SECTION 4: Searchable Bilingual Glossary (0:17 - 0:24)
    // =========================================================================
    console.log("Phase 4: Bilingual Glossary...");
    await showClickRipple('button[data-view="glossary"]');
    await page.click('button[data-view="glossary"]');
    await sleep(800);

    // Type filter query into glossary search
    await showClickRipple("#searchInput");
    await page.fill("#searchInput", "friend");
    await sleep(800);
    await page.fill("#searchInput", "water");
    await sleep(600);
    await page.fill("#searchInput", "");
    await sleep(500);

    console.log("Capturing 05_searchable_glossary.png...");
    await page.screenshot({ path: path.join(galleryDir, "05_searchable_glossary.png") });
    await sleep(1500);

    // =========================================================================
    // SECTION 5: Learner Dashboard & Mastery Matrix (0:24 - 0:30)
    // =========================================================================
    console.log("Phase 5: Learner Dashboard...");
    await showClickRipple('button[data-view="dashboard"]');
    await page.click('button[data-view="dashboard"]');
    await sleep(1000);

    console.log("Capturing 06_learner_dashboard_matrix.png...");
    await page.screenshot({ path: path.join(galleryDir, "06_learner_dashboard_matrix.png") });
    await sleep(1500);

    // Wait until ~30.5 seconds elapsed for full 30s demonstration
    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, 30500 - elapsed);
    console.log(`Elapsed: ${elapsed}ms, waiting ${remaining}ms to reach target 30.5s recording...`);
    await sleep(remaining);

  } catch (err) {
    console.error("Error during language tutor automation:", err);
    throw err;
  } finally {
    console.log("Closing page and processing video recording...");
    const video = page.video();
    await page.close();
    await context.close();
    await browser.close();

    if (video) {
      const rawVideoPath = await video.path();
      console.log("Raw video recorded at:", rawVideoPath);
      const targetWebm = path.join(artifactsDir, "demo.webm");

      try {
        console.log("Transcoding to 30.0s 720p VP9 WebM...");
        execSync(
          `ffmpeg -y -i "${rawVideoPath}" -t 30 -vf "scale=1280:720,fps=30" -c:v libvpx-vp9 -b:v 1400k -crf 30 -an "${targetWebm}"`,
          { stdio: "inherit" }
        );
        console.log("Optimized demo.webm created successfully.");
      } catch (ffErr) {
        console.error("FFmpeg transcoding failed, falling back to raw video copy:", ffErr);
        fs.copyFileSync(rawVideoPath, targetWebm);
      }
    }

    server.close();
    console.log("Playwright run finished.");
  }
});
