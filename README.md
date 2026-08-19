# English · Hindi & Kannada Language Tutor (v0.3)

A single-page, client-side language tutor for learning English/Hindi/Kannada vocabulary. No build tools, no dependencies — just HTML, CSS, and vanilla JavaScript.

**Live demo:** <https://jpeckenpaugh.github.io/vibe-hindi-language-tutor/> · **Source:** <https://github.com/jpeckenpaugh/vibe-hindi-language-tutor>

Built entirely by coding agents — see [How It Was Built](#how-it-was-built).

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
agent_0*.png        OpenCode session summaries (evidence for How It Was Built)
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

## How It Was Built

**This project is a demonstration of agentic "vibe coding."** It was built entirely by three short-lived **DeepSeek V4 Flash** coding agents running in **OpenCode**, each inheriting the shared Git repository from the previous session. The human supplied the goals and direction; the agents performed implementation, content generation, and architectural extension. Session summary screenshots are included in the repo as evidence ([1](agent_01.png), [2](agent_02.png), [3](agent_03.png)).

| Agent | Primary job | Session | Messages | Tokens | Cost |
| ----- | ----------- | ------- |---------:| -----: | ---: |
| 1 | Initial HTML/CSS/JS app, first Hindi lessons, Text-to-Speech | ~17 min |       95 | 82,093 | **$0.10** |
| 2 | Expanded Hindi curriculum (remaining lessons) | ~4 min |       23 | 31,538 | **$0.02** |
| 3 | Generalized to a multilingual tutor + Kannada curriculum | ~16 min |       62 | 150,665 | **$0.16** |
| **Total** | Complete bilingual language-learning web app | ~37 agent-min |      180 | **264,296** | **$0.28** |

*The sessions overlap in clock time, so wall-clock elapsed time was considerably less than the ~37 agent-minutes. Message counts reflect available data; "—" indicates it wasn't captured.*

Each session was a different kind of software work. **Agent 1** did greenfield development: it established the UI, data model, lesson structure, flashcards, quiz, persistence, and Text-to-Speech — the architecture the later agents could build on. **Agent 2** did content/data expansion within that established schema, which is why it was so cheap (~$0.02). **Agent 3** did the hardest architectural work: generalizing the Hindi-only design into a two-language tutor (language selection, per-language lesson paths, labels, TTS codes, and progress separation) plus creating the Kannada curriculum.

Notably, most of the ~264K total tokens were **cache reads** and **tool calls** — inspecting files, modifying state, and verifying work — rather than giant prompts. This wasn't *"user → giant prompt → AI spits out an app"*; it was *"user → agent → inspect → modify → verify"* iterated across a shared repository.

*And now for the meta part:* this very README was written by a **fourth** agent, documenting the work of the previous three. The project is a work in progress, so the figures above are the **cost to date** and will keep growing as the story does.

## Version History

- **v0.3** — Multilingual refactor: added the Kannada curriculum, language selection, per-language progress/TTS, and generalized the architecture to two languages. Deployed live on GitHub Pages. This README documents the agentic build and ships the agent screenshots as evidence.
- **v0.2** — Expanded to 35 Hindi lessons; added the dashboard (quiz history, daily streaks, per-word mastery).
- **v0.1** — Initial Hindi MVP: flashcards, multiple-choice quiz, searchable glossary, and browser Text-to-Speech.

## Roadmap

- Typing/translation practice mode
- Spaced repetition scheduling