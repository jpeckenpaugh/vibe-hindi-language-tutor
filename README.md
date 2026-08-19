# English · Hindi & Kannada Language Tutor (v0.2)

A single-page, client-side language tutor for learning English/Hindi/Kannada vocabulary. No build tools, no dependencies — just HTML, CSS, and vanilla JavaScript.

## Features

- **Two target languages** — study English → Hindi (Devanagari) or English → Kannada (ಕನ್ನಡ); pick one on the title screen or via the dropdown in the header
- **35 lessons · 700 words** — vocabulary across every topic (20 words per lesson), each with a phonetic transliteration
- **Title screen** — enter your name to start; greeting shown in the header
- **Audio pronunciation** — hear each word spoken via the Web Speech API, using the correct voice per language (`hi-IN` / `kn-IN`)
- **Flashcards** — flip cards to reveal the translation and transliteration
- **Quiz** — multiple-choice quiz per lesson with instant feedback
- **Glossary** — searchable word list for every lesson
- **Dashboard** — quiz score history chart, daily streaks, and per-word mastery tracking (tracked separately per language)
- **Local persistence** — progress, language choice, and student name saved in `localStorage`
- **Responsive layout** — adapts to any screen size

## Getting Started

### Prerequisites

- Python 3 (to serve the page)
- A web browser

### Run

```bash
./run.sh
```

Then open http://localhost:8181/index.html

The `run.sh` script starts a Python HTTP server on port 8181.

To stop the server:

```bash
pkill -f "http.server 8181"
```

## Project Structure

```
index.html          Page markup / structure
styles.css          All styles and responsive layout
app.js              Application logic (loads lessons, quiz, dashboard, progress)
lessons/*.json      Hindi lessons (one JSON file per lesson)
lessons/kn/*.json   Kannada lessons (parallel set, same ids and English words)
run.sh              Starts the local dev server on port 8181
```

## Lesson Structure

Each lesson lives in its own JSON file. Hindi lessons live at `lessons/<id>.json` and their Kannada counterparts at `lessons/kn/<id>.json`. Both sets share the same `id`, `title`, and English words. To add a lesson, drop files in both folders and add the id to the `LESSON_FILES` array in `app.js`.

```json
{
  "id": "basics",
  "title": "Greetings & Basics",
  "items": [
    { "en": "Hello", "hi": "नमस्ते", "trans": "namaste" }
  ]
}
```

```json
{
  "id": "basics",
  "title": "Greetings & Basics",
  "items": [
    { "en": "Hello", "kn": "ನಮಸ್ಕಾರ", "trans": "namaskara" }
  ]
}
```

| Field   | Description                                        |
| ------- | -------------------------------------------------- |
| `id`    | Unique slug; must match the filename               |
| `title` | Display name shown in the UI                       |
| `items` | Array of vocabulary entries                        |
| `en`    | English word / phrase                              |
| `hi`    | Hindi translation (Devanagari script) — Hindi files |
| `kn`    | Kannada translation (Kannada script) — Kannada files |
| `trans` | Phonetic transliteration in Latin script           |

## Roadmap

- Typing/translation practice mode
- Spaced repetition scheduling