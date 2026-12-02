# Chat session: 2026-12-02_parallel-worktrees

| Field | Value |
|---|---|
| Session name | 2026-12-02_parallel-worktrees |
| Started | 2026-12-02 17:35 (UTC+07) |
| Ended | 2026-12-02 17:50 (UTC+07) |
| Model(s) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Interface | Claude app (desktop, linked folder `D:\VB2\KTPM\HW03`) |
| Human | |
| Phase / task | Setup – running chat sessions in parallel with git worktrees |
| Related IDs | — |
| Files created / changed | `.claude/skills/hw03-parallel-worktree/SKILL.md` (created), `CLAUDE.md` (§3, §4, §5 registry, §10, new §12), `chat_sessions/README.md` (Active worktrees table, Sessions heading, this row), this log |

## Session summary
The student asked whether git worktrees can be used to run several chat sessions in parallel, and to add the mechanism to the project. The AI added a skill `hw03-parallel-worktree`, a new CLAUDE.md §12 with the rules, and an *Active worktrees* table in the session index (area ownership + reserved BUG ranges). The commands were tried on a throwaway clone in /tmp; nothing was committed to the real repo.

## Skill / rule candidates
| Type | Proposed name / rule text | Why this session qualifies | Human decision |
|---|---|---|---|
| Skill | `hw03-parallel-worktree` – start / work in / merge back a parallel session in its own git worktree | Student asked for the mechanism explicitly; it is a repeatable multi-step procedure | Saved on request, awaiting student review |

---

## Turn 1
**Time:** 2026-12-02 17:35 (UTC+07) · **Model:** Claude Opus 5.5

### Prompt (human, verbatim)
````text
can we use git worktree to run multiple chat session in paralel?
If possible, add that mechanism to this project folder.
I could be a seperate skill or it could be integrate inside claude.md or skills, you could decide what best.
````

### Response (AI, verbatim)
````markdown
Yes. Each parallel chat gets its own folder (a git worktree) checked out on its own branch, so two chats never edit the same working files, and the work is merged back into `main` when a session ends. I tried the whole cycle on a throwaway clone (create worktree, commit, merge, remove) and it worked. Nothing in your real repo was committed.

I used both: a **skill** for the step-by-step procedure and a short **CLAUDE.md §12** for the rules, so every chat sees the rules even if it never loads the skill.

**What was added**
- `.claude/skills/hw03-parallel-worktree/SKILL.md`: how to start, work in, and merge back a parallel session, with the git commands.
- `CLAUDE.md`: new §12 (rules), a §3 bullet telling the AI to check its branch, notes in §4 and §10, and a new row in the §5 skill registry.
- `chat_sessions/README.md`: a new **Active worktrees** table (which session owns which area, and which BUG numbers it may use).

**How it works for you**
1. In `HW03`, add a row to *Active worktrees*, commit, then run
   `git worktree add -b session/<name> ../HW03-wt/<name> main`
   The worktree goes in a sibling folder `D:\VB2\KTPM\HW03-wt\`, so no new top-level folder appears inside HW03 (R-01).
2. Open a new chat and attach `HW03-wt\<name>` as its folder. Run `npm ci` there only if that chat will run Playwright.
3. When it's finished: `git merge --no-ff session/<name>` in `HW03`, then remove the worktree and the branch.

**Rules that prevent clashes**
- Each parallel chat owns **one area**, e.g. GUI in one chat and Security in another. Your folders are already split by area, so this fits well.
- **IDs:** each chat gets a reserved block of 20 BUG numbers, e.g. BUG-020..039. Rule numbers (`R-nn`) are only assigned at merge.
- In a worktree, the AI writes only its own session log. It doesn't edit `CLAUDE.md` or the session index; those are updated on `main` at merge, because they're the files every session touches.
- The §9 load limits count **all chats together**, and performance tests run only when no other chat is testing the same site.
- Phase 7–8 reports are made after everything is merged.

One thing to know: git commands run from this chat leave `.lock` files behind, because I can't delete files in your folder. The skill tells the AI to give you the git commands to run yourself instead. This session is logged in `chat_sessions/2026-12-02_parallel-worktrees.md`. The files are saved but not committed, so review them and commit when you're happy.
````

### AI actions
- Tools used: shell on the linked folder (read CLAUDE.md, templates, skills, git status/log); dry run of `git worktree add` → commit → `merge --no-ff` → `worktree remove` → `branch -d` on a throwaway clone in /tmp (all succeeded).
- Files created / changed: `.claude/skills/hw03-parallel-worktree/SKILL.md` (created); `CLAUDE.md` (§3 bullet, §4 note, §5 registry row, §10 note, new §12); `chat_sessions/README.md` (Active worktrees table, this session's row); this log.
- Nothing committed or pushed; no SUT access.

### Human review
- **Decision:** Pending
- **What I checked and how:** 
- **What I changed:** 
