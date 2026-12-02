# Chat session: 2026-12-02_area-pipeline-agent

| Field | Value |
|---|---|
| Session name | 2026-12-02_area-pipeline-agent |
| Started | 2026-12-02 ~18:15 (UTC+07) *(approximate; log created at turn 2)* |
| Ended | 2026-12-02 18:30 (UTC+07) |
| Model(s) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Interface | Claude Code |
| Human | |
| Phase / task | Setup – gated project agent that runs one test area end to end in its own worktree |
| Related IDs | — |
| Files created / changed | `.claude/agents/hw03-area-pipeline.md` (created); `CLAUDE.md` (§5 Agent registry added, §10 folder structure line); `chat_sessions/README.md` (row); this log (created) |

## Session summary
The student asked for an agent that runs the whole workflow (test cases → scripts → run) in its own worktree and merges back. Turn 1 was analysis only (no files): the AI listed conflicts with the project rules (human gates, merge approval, logging) and practical blockers (uncommitted §12/skill on `main`, built-in worktree isolation vs. §12 layout, `npm ci`, functional-only config, perf tooling, BUG range). In turn 2 the student chose: gated, project agent file plus a CLAUDE.md row, one area per run, build given by the human. The AI wrote the agent and the registry. Not yet run.

## Skill / rule candidates
| Type | Proposed name / rule text | Why this session qualifies | Human decision |
|---|---|---|---|
| None | The student's choices (gated, one area, build from human) are written into the agent file itself, so no separate rule was proposed | — | Pending |

---

## Turn 1
**Time:** 2026-12-02 ~18:15 (UTC+07) *(approximate, logged at turn 2)* · **Model:** Claude Opus 5.5

### Prompt (human, verbatim)
````text
Make an agent for me.
This agent do the whole workflow: from writing test cases ("hw03-test-case-writer" skill), to write test script and run it ("hw03-parallel-worktree" skill)
This agent should create its own worktree to work. After it finish the job, merge back to the main branch
Is there any block or potentialy problem for this agent? Don't do create/edit anything yet.
````

### Response (AI, verbatim)
````markdown
No blockers stop this agent from being built. But as you described it, it breaks several of your own project rules, and a few practical problems will trip it up. Here they are, most serious first.

## 1. It conflicts with the project rules

| # | Problem | Where |
|---|---|---|
| 1 | **No human gates.** Running the whole flow without stopping skips the review points. Writing test cases must stop for your review. Automating has three gates: approve the scripts before running, confirm the results, and reproduce each bug before it's filed. | CLAUDE.md §2, §3 ("one step at a time"), §7; both skills |
| 2 | **Merging on its own.** Merging, removing the worktree and deleting the branch need your go-ahead first. The merge also edits `CLAUDE.md` and the session index on `main`. | §12 last row; `hw03-parallel-worktree` §3 |
| 3 | **A background agent can't ask you anything.** It can't pick the area, pick the build, or sort out a failure that "needs student decision". At each gate it either stops or guesses. If it guesses, it breaks "never invent results". | §3 |
| 4 | **Logging.** §4 wants your prompt and the AI's reply word for word, every turn. An agent works through many steps from one prompt, and you don't see its final report. We'd need to agree how its work counts as "turns" in the log, or the AI Audit Report has gaps. | §4, §8 |

**What I'd do instead:** make it an agent that goes from one gate to the next. It does one step, commits to its branch, reports back and stops. When you approve, I resume it with SendMessage, and its context is kept. Only the merge happens here in this chat, after you say yes.

## 2. Practical problems

1. **Wrong skill name in your request.** Writing and running scripts is `hw03-automate-test-area`. `hw03-parallel-worktree` only covers creating, working in and merging the worktree. The agent needs all three skills plus `hw03-session-log`.
2. **Uncommitted work on `main`.** §12, the *Active worktrees* table and the `hw03-parallel-worktree` skill exist only as uncommitted changes right now. A worktree created from `main` won't have them, so the agent wouldn't know the worktree rules. Commit them first. The skill also wants the agent's row in *Active worktrees* committed on `main` before the worktree is created.
3. **Built-in worktree option vs. your layout.** Claude Code's built-in option (`isolation: "worktree"`) picks its own folder and branch name. That won't match `../HW03-wt/<name>` and `session/<name>` from §12, and it deletes the worktree automatically if nothing changed. The agent should run `git worktree add` itself.
4. **No `node_modules` in a new worktree.** The agent has to run `npm ci`, which needs `package-lock.json` to be committed. Installing may also trigger a permission prompt, and a background agent can't answer it, so it may stall.
5. **Scripts only know about functional tests.** `playwright.config.ts` has `testDir` fixed to `functional`, and `run.js` and `package.json` say "functional". For any other area the agent must edit these shared files, so two agents running at once would clash there.
6. **Pick an area other than functional.** Functional already has 21 test cases, and the writer skill must not overwrite them. GUI, usability, security and performance have requirements with no unresolved `Assumed expectation` rows, so their gate passes.
7. **Performance needs extra care.** It needs a load tool (k6 or Artillery), which isn't installed. The §9 limits apply to all running sessions together. Performance tests may only run when nothing else is testing the same host.
8. **Bug IDs.** BUG-001..013 exist, so this agent gets BUG-020..039 and must not just take "the next number".
9. **Things only you can do.** It can't reproduce bugs or check GUI and usability results by eye. Those stay AI drafts until you check them, so "finish the job" really means "finish up to the drafts".
10. **Git on Windows.** If it hits `.lock` / `File exists` errors, the skill says to stop and hand you the commands, which pauses the agent again.

## 3. Decisions before I build it
- **Gates:** should it stop at every gate (my recommendation), or run fully on its own and break §2/§7 on purpose? If the latter, CLAUDE.md should get an exception rule saying so.
- **Where it lives:** a project agent file `.claude/agents/hw03-area-pipeline.md`, plus a row in a registry in CLAUDE.md?
- **Scope:** one area per agent run?
- **Fixed build:** should its job end with the buggy-build run, or also include the re-test on the fixed build?

I didn't create or edit anything, as you asked. That includes the session log CLAUDE.md §4 asks for, so I'll create it and log this turn once you say go.
````

### AI actions
- Tools used: Bash (read-only): read the four project skills, `chat_sessions/README.md`, `git worktree list`, `requirements/*.md` checked for `Assumed expectation` rows, `playwright.config.ts` / `run.js` / `package.json` / `.gitignore`.
- Files created / changed: none (student asked for no edits; this turn was logged at turn 2).
- Evidence produced: none.

### Human review
- **Decision:** Pending *(Accepted / Edited / Rejected)*
- **What I checked and how:** …
- **What I changed:** …

---

## Turn 2
**Time:** 2026-12-02 18:23 (UTC+07) · **Model:** Claude Opus 5.5

### Prompt (human, verbatim)
````text
make it gated
it lives in project agent file, also add a row in claude.md
one area per run
which build to run also need to be added first by human
````

### Response (AI, verbatim)
````markdown
I've built the agent with your four choices: it stops at every gate, lives in its own project file, does one area per run, and won't start until you give it the build.

**Created / changed**
- `.claude/agents/hw03-area-pipeline.md` (new): the agent.
- `CLAUDE.md`: a new *Agent registry* under §5 with its row, and `.claude/agents/` added to the folder structure in §10.
- `chat_sessions/2026-12-02_area-pipeline-agent.md` (new) and a row in `chat_sessions/README.md`: the log for this session. I added turn 1 after the fact, so its time is approximate.

**How it works**
- **Inputs:** you must give `area`, `build` and `session` name. If any is missing, it stops and creates nothing. It never picks a build for you.
- **Gates, in order:**
  - Gate 0, Plan: read-only check of `main` before anything is written.
  - Gate 1, Test cases.
  - Gate 2, Scripts: you also decide whether tests that write to the site may run.
  - Gate 3, Results: you confirm how each failure was classified.
  - Gate 4, Bugs.
  - Gate 5, Merge: two separate approvals, one to merge and one to remove the worktree and branch.
- **At each gate:** it saves its work to branch `session/<name>`, logs the turn and stops. I pass its report to you unchanged and send your reply back word for word, so its log matches what you saw.
- **Worktree and IDs:** it creates the worktree itself at `D:\VB2\KTPM\HW03-wt\<session>`, not with Claude Code's built-in option. It uses only its reserved block of bug numbers, never pushes and never forces a delete.

**Before the first run**
1. **Commit `main` first.** §12, the worktree skill, this agent and the `CLAUDE.md` edits are all uncommitted. Gate 0 stops until `main` is clean. Look at `git status`, then for example:
   `git add -A && git commit -m "add parallel worktree skill and area pipeline agent"`
2. **Restart Claude Code.** It may only see new agent files after a restart or in a new session.
3. **Start it** with something like:
   *"Run hw03-area-pipeline: area=gui, build=buggy, session=2026-12-02_gui-pipeline"*

The agent hasn't been run yet, so Gate 0 of the first run will be its first real test.

I'm not proposing a new rule (§5): your four choices are written into the agent file itself. Please review `.claude/agents/hw03-area-pipeline.md` and fill in the *Human review* blocks in the session log.
````

### AI actions
- Tools used: Bash (read-only: template, lockfile tracked, CLAUDE.md headings), Write, Edit.
- Files created / changed: `.claude/agents/hw03-area-pipeline.md` (created); `CLAUDE.md` (§5 *Agent registry* + row; §10 folder line `.claude/agents/`); `chat_sessions/2026-12-02_area-pipeline-agent.md` (created); `chat_sessions/README.md` (session row).
- Evidence produced: none. Nothing was run against the SUT, nothing committed.

### Human review
- **Decision:** Pending *(Accepted / Edited / Rejected)*
- **What I checked and how:** …
- **What I changed:** …
