<p align="center">
  <a href="https://www.livive.net/">
    <img src="docs/assets/livive-banner.png" alt="Livive — interactive portfolio of games, AI/ML, vision, language, and dev tools" width="100%">
  </a>
</p>

# vibe-hindi-language-tutor

A dependency-free, single-page tutor for learning **Hindi** and **Kannada**
vocabulary from English — flashcards, quizzes, a searchable glossary, browser
pronunciation, and a persistent mastery dashboard.

[![CI](https://github.com/jpeckenpaugh/vibe-hindi-language-tutor/actions/workflows/ci.yml/badge.svg)](https://github.com/jpeckenpaugh/vibe-hindi-language-tutor/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-hindi.livive.net-f06b5f)](https://hindi.livive.net/)

**▶ [Try it in the browser](https://hindi.livive.net/)** — pick a language, flip a
flashcard, hear the pronunciation, then quiz yourself across 700 words.

<p align="center">
  <a href="https://hindi.livive.net/">
    <img src="demos/latest/gallery/01_flashcard_hindi_devanagari.png" alt="Hindi flashcard showing नमस्ते (namaste) with lesson, language, and study-mode controls" width="100%">
  </a>
</p>
<p align="center"><sub><a href="https://hindi.livive.net/">Play live</a> · <a href="https://www.livive.net/p/vibe-hindi-language-tutor/">Livive project page</a> · <a href="demos/latest/demo.webm">30-second demo video</a></sub></p>

## What it is

- **Two target languages.** English → Hindi (Devanagari) and English → Kannada
  (ಕನ್ನಡ), with parallel lessons, per-language progress, and native TTS locales.
- **35 lessons · 700 words.** Twenty everyday vocabulary items per lesson, each
  with a Latin-script phonetic transliteration.
- **Four study modes.** Flip flashcards, take multiple-choice quizzes, search the
  glossary, and review results on the dashboard.
- **Speaks the words.** Browser speech synthesis pronounces English, Hindi
  (`hi-IN`), and Kannada (`kn-IN`) using the Web Speech API.
- **Remembers your progress.** Quiz history, daily streaks, and per-word mastery
  persist in `localStorage` — no account, backend, or database.
- **Zero build step.** Plain HTML, CSS, and vanilla JavaScript served as static
  files; the only test dependency is a Dockerized Playwright runner.

## Quick start

```sh
./run.sh
# Open http://localhost:8181/index.html
```

Or serve it with Docker:

```sh
docker compose -f docker/compose.yaml up --build
```

Run the Playwright end-to-end suite (requires Docker):

```sh
./test-runner/run.sh
```

## Documentation

| Doc | Contents |
| --- | --- |
| [Architecture & lesson schema](docs/architecture.md) | file layout, lesson JSON fields, language configuration |
| [How it was built](docs/how-it-was-built.md) | agentic build log, version history, roadmap |
| [Adding lessons](LESSONS.md) | parallel Hindi/Kannada lesson format, rules, registration, verification |

## Project layout

```
index.html          single-page UI markup
app.js              study modes, TTS, quiz logic, localStorage progress
styles.css          dark theme and responsive layout
lessons/            Hindi lesson JSON (one file per lesson)
lessons/kn/         Kannada lesson JSON (parallel set)
config/             default port and language configuration
docker/             static-serving Dockerfile and compose file
test-runner/        Dockerized Playwright end-to-end suite
demos/latest/       demo video, gallery screenshots, thumbnail
docs/               architecture, build history, Livive banner
run.sh              local static server on port 8181
```

## License

No license file is currently included, so all rights are reserved. Add a
`LICENSE` file before redistributing or reusing the code.

-----

[![Mapped by AI-Atlas](https://getaiatlas.com/api/badge/jpeckenpaugh/vibe-hindi-language-tutor)](https://getaiatlas.com/projects/jpeckenpaugh/vibe-hindi-language-tutor)
