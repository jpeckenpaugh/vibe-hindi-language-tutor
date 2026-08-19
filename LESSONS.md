# Adding Lessons

This project loads all vocabulary lessons from individual JSON files. There are two parallel language sets:

- **Hindi** — files live directly in `lessons/` (e.g. `lessons/basics.json`).
- **Kannada** — files live in `lessons/kn/` (e.g. `lessons/kn/basics.json`).

Each language set mirrors the same `id`, `title`, and English words. This guide explains how to add, edit, or remove lessons. It is written for a human contributor or an automated agent.

## Lesson JSON format

Each lesson is a single JSON file. The filename must be `<id>.json` (e.g. `basics.json`).

Hindi lesson (`lessons/basics.json`):

```json
{
  "id": "basics",
  "title": "Greetings & Basics",
  "items": [
    { "en": "Hello", "hi": "नमस्ते", "trans": "namaste" },
    { "en": "Goodbye", "hi": "अलविदा", "trans": "alvida" }
  ]
}
```

Kannada lesson (`lessons/kn/basics.json`):

```json
{
  "id": "basics",
  "title": "Greetings & Basics",
  "items": [
    { "en": "Hello", "kn": "ನಮಸ್ಕಾರ", "trans": "namaskara" },
    { "en": "Goodbye", "kn": "ವಿದಾಯ", "trans": "vidaaya" }
  ]
}
```

### Top-level fields

| Field   | Type   | Required | Description |
| ------- | ------ | -------- | ----------- |
| `id`    | string | yes      | Unique slug. Must be lowercase, no spaces, and **must match the filename** (without `.json`). The id must be identical across both language sets. |
| `title` | string | yes      | Human-readable name shown in the UI (e.g. "Food & Drink"). Same title in both sets. |
| `items` | array  | yes      | List of vocabulary entries. See below. |

### Vocabulary entry fields

| Field   | Type   | Required | Description |
| ------- | ------ | -------- | ----------- |
| `en`    | string | yes      | The English word or phrase. Must be the same across both language sets so lessons stay parallel. |
| `hi`    | string | yes*     | The Hindi translation written in Devanagari script (e.g. `नमस्ते`). Required in Hindi files only. |
| `kn`    | string | yes*     | The Kannada translation written in Kannada script (e.g. `ನಮಸ್ಕಾರ`). Required in Kannada files only. |
| `trans` | string | yes      | A phonetic transliteration of the translation in Latin script. |

\* Exactly one of `hi`/`kn` per file, matching the file's language set.

## Rules and constraints

1. **Filename = id.** The `id` value must be identical to the file name. For `lessons/colors.json`, use `"id": "colors"`.

2. **Parallel sets.** Every lesson in `lessons/` must have a matching file in `lessons/kn/` with the same `id`, the same `title`, and the same English words in the same order.

3. **20 items per lesson.** Match the existing lessons: exactly 20 vocabulary entries per lesson.

4. **Unique `id`s.** Every lesson id across the project must be unique.

5. **Unique English words.** Within a lesson, no two `en` values should be identical (the quiz relies on `en` as a key). Keep words distinct from other lessons where reasonable.

6. **Valid JSON.** Use double quotes for all keys and string values. No trailing commas, no comments. Unicode (Devanagari/Kannada) is fine directly in the file.

7. **Transliteration, not translation.** `trans` should be a rough Latin-script pronunciation guide of the local word (e.g. `namaskara` for `ನಮಸ್ಕಾರ`), not a second English meaning.

8. **Accurate translations.** Only add words/phrases you are confident about in the target language. Keep to beginner-friendly, everyday vocabulary.

## Registering a lesson

After creating the JSON files, register the id by adding it to the `LESSON_FILES` array at the top of `app.js`. One entry registers it for both languages:

```js
const LESSON_FILES = ["basics", "food", "family", "travel", "daily", "colors"];
```

The order of this array is the order lessons appear in the UI dropdown.

## Removing a lesson

1. Delete both the lesson's Hindi JSON file (e.g. `lessons/colors.json`) and its Kannada file (e.g. `lessons/kn/colors.json`).
2. Remove its id from the `LESSON_FILES` array in `app.js`.

## Verifying your work

1. Start the server: `./run.sh` and open http://localhost:8181/index.html
2. Confirm the new lesson appears in the dropdown and its flashcards/quiz/glossary all load in both languages.
3. Sanity-check the JSON parses:

```bash
node -e "console.log(JSON.parse(require('fs').readFileSync('lessons/<id>.json','utf8')).items.length)"
node -e "console.log(JSON.parse(require('fs').readFileSync('lessons/kn/<id>.json','utf8')).items.length)"
```

4. Confirm the two files share the same English words:

```bash
node -e "const a=JSON.parse(require('fs').readFileSync('lessons/<id>.json','utf8')).items.map(i=>i.en); const b=JSON.parse(require('fs').readFileSync('lessons/kn/<id>.json','utf8')).items.map(i=>i.en); console.log(JSON.stringify(a)===JSON.stringify(b) ? 'parallel ok' : 'MISMATCH')"
```

The dashboard tracks mastery and streaks per language automatically — no extra code is needed.

## Example

Create a file `lessons/colors.json`:

```json
{
  "id": "colors",
  "title": "Colors",
  "items": [
    { "en": "Red", "hi": "लाल", "trans": "laal" },
    { "en": "Blue", "hi": "नीला", "trans": "neela" }
  ]
}
```

Create the matching `lessons/kn/colors.json`:

```json
{
  "id": "colors",
  "title": "Colors",
  "items": [
    { "en": "Red", "kn": "ಕೆಂಪು", "trans": "kempu" },
    { "en": "Blue", "kn": "ನೀಲಿ", "trans": "neeli" }
  ]
}
```

Then add `"colors"` to `LESSON_FILES` in `app.js` and restart/reload.