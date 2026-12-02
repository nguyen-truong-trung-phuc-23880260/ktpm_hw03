---
name: "hw03-parallel-worktree"
description: "Use in the HW03 project to start, work in, or merge back a parallel chat session that runs in its own git worktree (CLAUDE.md §12)."
---

# HW03 parallel sessions with git worktrees

Lets the student run several chat sessions at the same time (e.g. GUI test design in one chat,
security test design in another) without them overwriting each other's files. Each parallel
session gets its **own folder (a git worktree) on its own branch**; the work is merged back into
`main` when the session ends. The rules live in `CLAUDE.md` §12; read it first, in case the
student changed them.

Terms used below:
- **Main checkout** = `D:\VB2\KTPM\HW03` on branch `main`.
- **Worktree** = `D:\VB2\KTPM\HW03-wt\<session-name>` on branch `session/<session-name>`
  (a sibling folder, *outside* the repo, so it never shows up as a new top-level folder in HW03).

## 0. When to use it
- Use it only when two or more sessions will **write files at the same time**. A single session, or
  sessions that only read, keep working in the main checkout as before.
- Each parallel session must own a **disjoint area** (a test area such as `gui`, `security`, or a
  module). Two sessions on the same area are not run in parallel; finish one first.
- Do not run in parallel what by nature is one job: Phase 7 (traceability matrix, summary report)
  and Phase 8 (AI audit report) are done in the main checkout after all worktrees are merged.

## 1. Start a parallel session (done in the main checkout)
1. Agree with the student on the session name `YYYY-MM-DD_<topic>` (CLAUDE.md §4) and the area it owns.
2. Check `chat_sessions/README.md` → *Active worktrees*: the area must not already be owned by an
   active worktree.
3. Add a row to *Active worktrees*: session name, branch, folder, owned area / paths, reserved
   BUG range, who started it. **BUG range:** take the next free block of 20 after the highest
   BUG number used or reserved so far (e.g. BUG-001..013 exist → next session gets BUG-020..039,
   the one after BUG-040..059). Gaps in BUG numbers are acceptable; duplicates are not.
4. Commit that row on `main`, then create the worktree. The student runs (Git Bash / PowerShell,
   in `D:\VB2\KTPM\HW03`):
   ```
   git add chat_sessions/README.md
   git commit -m "reserve worktree <session-name>"
   git worktree add -b session/<session-name> ../HW03-wt/<session-name> main
   ```
5. Only if the session will run Playwright scripts: inside the worktree run `npm ci`
   (`node_modules/` is not tracked, so a new worktree has none; browsers are shared from the
   user-level Playwright cache, so `npx playwright install` is normally not needed again).
6. The student opens a **new chat** and attaches the worktree folder
   `D:\VB2\KTPM\HW03-wt\<session-name>` (not the main `HW03` folder). In Claude Code: `cd` into the
   worktree folder and start `claude` there.

## 2. Working inside a worktree (the AI in that chat)
Before anything else, confirm where you are: `git rev-parse --abbrev-ref HEAD` must print
`session/<session-name>`. If it prints `main`, you are in the main checkout: stop and ask.

Then follow CLAUDE.md as usual, with these differences:

| Item | In a worktree session |
|---|---|
| Session log file `chat_sessions/<session-name>.md` | Create and append every turn, as normal (§4). It is unique to this session, so it never conflicts. Header field *Interface* gets ` · worktree session/<session-name>`. |
| Index `chat_sessions/README.md` | **Do not edit.** The row was added on `main` at step 1.3; it is finalised during merge. |
| `CLAUDE.md` (Learned rules §6, Skill registry §5) | **Do not edit.** Propose rules/skills as usual and record them in the session log's *Skill / rule candidates*; they are written to `CLAUDE.md` on `main` during merge. |
| New skill files `.claude/skills/<name>/SKILL.md` | May be written in the worktree after approval (new folder → no conflict); the registry row is added at merge. |
| Files of the owned area (e.g. `requirements/gui.md`, `tests/test-cases/gui/`, `tests/test-scripts/gui/`) | Edit freely. |
| Files of another area | Do not edit. If a change is needed there, note it in the session log under *AI actions* as "change needed outside owned area" so it is done after merge. |
| Shared files (`requirements/feature-inventory.md`, `tests/test-plan.md`, `tests/test-scripts/run.js`, `playwright.config.ts`, `package.json`) | Avoid. If unavoidable, keep the edit small and confined to a section headed with your area, and say so in the log. |
| Test run files `tests/test-runs/<build>-build/RUN-nn-<build>.md` | Write results only under a section headed with your area (e.g. `## GUI`), never rewrite another area's section. Evidence files are named per §10 so they don't collide. |
| Bug IDs | Use only your reserved BUG range. Never pick "the next number" from the folder: another worktree may be using it. |
| Test case IDs `TC-<MODULE/AREA>-nnn` | Only create IDs with your area's prefix (they are unique per area). |
| Learned rule IDs `R-nn` | Do not assign. Write the rule text as `R-?? (pending merge)`. |
| Commits | Commit to the session branch as you go (`git add -A && git commit -m "..."`), so work survives. Never commit to `main` from a worktree, never `git merge`/`rebase`/`push` from here unless the student asks. |
| SUT load (CLAUDE.md §9) | Limits apply to **all running sessions together**. Performance/load tests run only when no other session is executing tests against the same host. |
| Test accounts | Use test accounts specific to this session (e.g. `hw03_<area>01@example.com`) so logins/comments from parallel sessions don't interfere with each other. |

If git commands from the AI fail with `File exists` / `.lock` errors (the AI's file bridge may not
be allowed to delete files), stop running git and give the student the exact commands to run
themselves.

## 3. Merge back (done in the main checkout, one worktree at a time)
At the end of the session (§4 step 3 done, session log complete):
1. In the worktree: commit everything: `git add -A && git commit -m "<session-name>: <summary>"`.
2. In the main checkout (`D:\VB2\KTPM\HW03`, branch `main`, working tree clean):
   ```
   git merge --no-ff session/<session-name>
   ```
3. Resolve conflicts if any. Expected ones and how to resolve:
   - `tests/test-runs/.../RUN-*.md`: keep **both** areas' sections.
   - Shared files: keep both edits; ask the student if they truly contradict.
   - Anything else in an owned area of another session means the ownership rule was broken:
     show the student both versions and let them decide.
4. Finalise on `main` (these are the edits the worktree was not allowed to make):
   - `chat_sessions/README.md`: fill the session's row in the session table (outcome, skills/rules)
     and remove its row from *Active worktrees*.
   - `CLAUDE.md`: add approved rules to §6 with the next free `R-nn` (replace `R-??` in the session
     log with the real ID) and approved skills to the §5 registry.
   - Do any "change needed outside owned area" items listed in the session log, or hand them to
     the student.
5. Commit: `git commit -am "merge <session-name>"`.
6. Remove the worktree and branch:
   ```
   git worktree remove ../HW03-wt/<session-name>
   git branch -d session/<session-name>
   ```
   (`git worktree remove` refuses if the worktree has uncommitted changes: commit or ask, never
   use `--force` without the student's go-ahead.)
7. Other worktrees still running can pick up the merged work with `git merge main` on their
   branch, only if the student asks.

## Tip: other sessions' uncommitted files on main
If the main checkout has other sessions' uncommitted README rows or logs when you reserve your worktree, commit only your own hunks: build your version of `chat_sessions/README.md` from `git show HEAD:chat_sessions/README.md`, stage it with `git hash-object -w <file>` and `git update-index --cacheinfo 100644,<hash>,chat_sessions/README.md`, commit, then add the same rows to the working copy so it only differs by the other sessions' rows. Never commit or stash their files.

## Don'ts
- Don't create the worktree inside `HW03/` (it would appear as a new top-level folder, R-01).
- Don't run two sessions on the same area, or reuse another session's BUG range.
- Don't delete a branch or worktree that has unmerged commits.
- Don't skip the human gates in CLAUDE.md §7 because sessions run in parallel; each session still
  stops for review after its step.
