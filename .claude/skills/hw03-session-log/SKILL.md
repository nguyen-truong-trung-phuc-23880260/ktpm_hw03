---
name: "hw03-session-log"
description: "Use in the HW03 testing project to create or append the chat session log in chat_sessions/ (model, date/time, verbatim prompt and response) per CLAUDE.md §4."
---

# HW03 chat session log

Every chat session that touches the HW03 project (folder `HW03/`, SUT https://nodejs1.ttbhanh.com/) must be logged. The rules live in `CLAUDE.md` §4; the format is `chat_sessions/template.md`. Always read both before writing, in case the student changed them.

## 1. Start of session
1. Pick the session name: `YYYY-MM-DD_<short-kebab-topic>`, date = session start in local time (Asia/Saigon, UTC+07). If the topic is unclear, use a provisional name and rename later.
2. Create `chat_sessions/<session-name>.md` from `chat_sessions/template.md`. Fill the header: session name, start time, model name and model ID (e.g. Claude Opus 5.5 / `claude-opus-5-5`), interface, phase/task. Leave `Human` for the student if unknown.
3. Add a row to the index `chat_sessions/README.md` (session link, start time, model, phase/task; outcome and proposals filled at the end).

## 2. Every turn
Append a `## Turn n` block (do this each turn, not only at the end):
- `**Time:** YYYY-MM-DD HH:MM (UTC+07) · **Model:** <model name>`
- **Prompt (human, verbatim)** inside a four-backtick `text` fence, copied exactly, typos included.
- **Response (AI, verbatim)** inside a four-backtick `markdown` fence. It must be exactly the reply the human received. If the reply is written after the log, update the log so they match.
- **AI actions**: tools used, pages visited, files created/changed, evidence produced. Summarise tool output; never paste large output or secrets.
- **Human review**: leave `Decision: Pending` with empty notes. Never fill it in for the student. If the student already told you what they changed in an earlier turn's output, you may record that fact and mark it as reported by the student.

## 3. End of task or session
1. Fill `Ended`, `Session summary` (2–4 sentences), `Related IDs` and `Files created / changed`.
2. Check whether the session qualifies for a **skill** (a repeatable multi-step procedure refined by the student's feedback) or a **rule** (a correction or preference that should always apply), per CLAUDE.md §5. Propose it to the student; never add silently. Record each proposal and the decision in `Skill / rule candidates`.
3. Update the session's row in `chat_sessions/README.md` (outcome, skills/rules proposed).

## Don'ts
- Don't summarise or reword prompts/responses in the verbatim sections.
- Don't log passwords, tokens or personal data; replace them with `[REDACTED]` and say so in AI actions.
- Don't create new folders outside the structure in CLAUDE.md §10.
