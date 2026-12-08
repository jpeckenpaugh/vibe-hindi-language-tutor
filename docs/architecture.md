# Project Structure & Lesson Schema

## Project Structure

```text
index.html          Page markup / structure
styles.css          All styles and responsive layout
app.js              Application logic (loads lessons, quiz, dashboard, progress)
lessons/*.json      Hindi lessons (one JSON file per lesson)
lessons/kn/*.json   Kannada lessons (parallel set, same ids and English words)
config/default.json Default configuration reference
docker/             Dockerfile and compose.yaml for containerized serving
test-runner/        Playwright-based end-to-end test suite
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

| Field   | Description                                          |
| ------- | ---------------------------------------------------- |
| `id`    | Unique slug; must match the filename                 |
| `title` | Display name shown in the UI                         |
| `items` | Array of vocabulary entries                          |
| `en`    | English word / phrase                                |
| `hi`    | Hindi translation (Devanagari script) — Hindi files  |
| `kn`    | Kannada translation (Kannada script) — Kannada files |
| `trans` | Phonetic transliteration in Latin script             |
