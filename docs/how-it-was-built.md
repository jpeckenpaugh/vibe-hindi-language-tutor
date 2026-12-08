# How It Was Built

**This project is a demonstration of agentic "vibe coding."** It was built entirely by three short-lived **DeepSeek V4 Flash** coding agents running in **OpenCode**, each inheriting the shared Git repository from the previous session. The human supplied the goals and direction; the agents performed implementation, content generation, and architectural extension. Session summary screenshots are included in the repo as evidence ([1](../agent_01.png), [2](../agent_02.png), [3](../agent_03.png)).

| Agent | Primary job | Session | Messages | Tokens | Cost |
| ----- | ----------- | ------- |---------:| -----: | ---: |
| 1 | Initial HTML/CSS/JS app, first Hindi lessons, Text-to-Speech | ~17 min |       95 | 82,093 | **$0.10** |
| 2 | Expanded Hindi curriculum (remaining lessons) | ~4 min |       23 | 31,538 | **$0.02** |
| 3 | Generalized to a multilingual tutor + Kannada curriculum | ~16 min |       62 | 150,665 | **$0.16** |
| **Total** | Complete bilingual language-learning web app | ~37 agent-min |      180 | **264,296** | **$0.28** |

*The sessions overlap in clock time, so wall-clock elapsed time was considerably less than the ~37 agent-minutes. Message counts reflect available data; "—" indicates it wasn't captured.*

Each session was a different kind of software work. **Agent 1** did greenfield development: it established the UI, data model, lesson structure, flashcards, quiz, persistence, and Text-to-Speech — the architecture the later agents could build on. **Agent 2** did content/data expansion within that established schema, which is why it was so cheap (~$0.02). **Agent 3** did the hardest architectural work: generalizing the Hindi-only design into a two-language tutor (language selection, per-language lesson paths, labels, TTS codes, and progress separation) plus creating the Kannada curriculum.

Notably, most of the ~264K total tokens were **cache reads** and **tool calls** — inspecting files, modifying state, and verifying work — rather than giant prompts. This wasn't *"user → giant prompt → AI spits out an app"*; it was *"user → agent → inspect → modify → verify"* iterated across a shared repository.

## Version History

- **v0.3** — Multilingual refactor: added the Kannada curriculum, language selection, per-language progress/TTS, and generalized the architecture to two languages. Deployed live on GitHub Pages.
- **v0.2** — Expanded to 35 Hindi lessons; added the dashboard (quiz history, daily streaks, per-word mastery).
- **v0.1** — Initial Hindi MVP: flashcards, multiple-choice quiz, searchable glossary, and browser Text-to-Speech.

## Roadmap

- Typing/translation practice mode
- Spaced repetition scheduling
