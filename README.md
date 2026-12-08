[![Livive](docs/assets/livive-banner.png)](https://www.livive.net/)

# English · Hindi & Kannada Language Tutor (v0.3)

A single-page, client-side language tutor for learning English/Hindi/Kannada vocabulary. No build tools, no dependencies — just HTML, CSS, and vanilla JavaScript.

**Live demo:** <https://jpeckenpaugh.github.io/vibe-hindi-language-tutor/> · **Source:** <https://github.com/jpeckenpaugh/vibe-hindi-language-tutor>

## Features

- **Two target languages** — English → Hindi (Devanagari) and English → Kannada (ಕನ್ನಡ)
- **35 lessons · 700 words** — 20 words per lesson with phonetic transliteration
- **Audio pronunciation** — Web Speech API (`hi-IN` / `kn-IN`)
- **Flashcards, Quiz & Glossary** — interactive study modes with instant feedback
- **Dashboard & Local Persistence** — quiz history, daily streaks, and per-word mastery in `localStorage`

## Quick Start

```bash
./run.sh
# Open http://localhost:8181/index.html
```

Or with Docker:

```bash
docker compose -f docker/compose.yaml up --build
```

## Testing

```bash
./test-runner/run.sh
```

## Documentation

- [Architecture & Lesson Schema](docs/architecture.md)
- [How It Was Built & Version History](docs/how-it-was-built.md)
- [Lesson Curriculum](LESSONS.md)

-----

[![Mapped by AI-Atlas](https://getaiatlas.com/api/badge/jpeckenpaugh/vibe-hindi-language-tutor)](https://getaiatlas.com/projects/jpeckenpaugh/vibe-hindi-language-tutor)
