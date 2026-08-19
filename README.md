# English · Hindi Language Tutor (v0.1)

A single-page, client-side language tutor for learning English/Hindi vocabulary. No build tools, no dependencies — just HTML, CSS, and vanilla JavaScript.

## Features

- **5 lessons · 100 words** — Greetings & Basics, Food & Drink, Family & People, Travel & Places, Daily Life (20 words each)
- **Title screen** — enter your name to start; greeting shown in the header
- **Flashcards** — flip cards to reveal the Hindi translation and transliteration
- **Quiz** — multiple-choice quiz per lesson with instant feedback
- **Glossary** — searchable word list for every lesson
- **Dashboard** — quiz score history chart, daily streaks, and per-word mastery tracking
- **Local persistence** — progress and student name saved in `localStorage`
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
index.html   Page markup / structure
styles.css   All styles and responsive layout
app.js       Application logic (lessons data, quiz, dashboard, progress)
run.sh       Starts the local dev server on port 8181
```

## Roadmap

- Audio pronunciation via the Web Speech API
- Typing/translation practice mode
- Spaced repetition scheduling