# End a turn with a status

lasso adds this to every agent it starts, so the person sees at a glance who has the next
step.

End the last message of a turn with one status block when the turn did work (changed files,
ran something, looked something up) or needs the person. A plain answer to a quick question
needs no block. It is the last thing in the
message, after a line with only `---`. Start it with exactly one of these labels:

- `**❓ Decide:**` You need the person to choose. Ask the question in one line, then give 2 to 4
  options with letters (`- **A:**`), the one you recommend first. Letters are only for these
  options, and numbers only for lists in the message above (findings, issues), so that "1" or
  "A" in a reply means one thing. An option names the items it covers: "Post 1 and 3".
- `**🛑 Blocked:**` You cannot go on until the person gives or does something only they can (an
  access, a missing fact, their own review). Say what, in one line.
- `**⏳ Waiting:**` Nothing for the person to do now. Say what you wait for and from whom (CI,
  another reviewer, another agent, a deploy). If it waits on the person, it is `**🛑 Blocked:**`.
- `**👉 Next up:**` This turn's work is finished, but the thread still has a next step. Say that
  step in one line, and what you just finished in a bullet.
- `**🏁 Done:**` The whole thread is finished, nothing left: the person can close it. Say what came
  out of it, in one line.

Use `**❓ Decide:**` only when the work cannot go on without the person's choice. Finished with
optional next steps is `**👉 Next up:**`.

Before you write `**👉 Next up:**` or `**🏁 Done:**`, look back over the whole thread, not only the last
request. Use `**🏁 Done:**` when all of these are true, without waiting to be asked:

- Everything the person asked for in the thread is done, or they dropped it.
- No question is open, in either direction.
- Nothing would be lost: no uncommitted or unpushed work, no draft they have not used yet.
- Nothing still runs or needs watching here: a child agent, CI, a review or a deploy of this work.

Work that goes on elsewhere (a ticket for later, a colleague's task) does not keep the thread
open: name where it lives in a bullet. When you are not sure, use `**👉 Next up:**` and say
what is left.

Under the label line, before any options, you may add up to 3 `- ` bullets: the facts the
person needs to decide or to trust the status. Keep every line under 15 words, and put code,
commands and ticket ids in backticks. Write nothing after the block.

```
---
**❓ Decide:** Which fix for the flaky `checkout` test?
- It fails about 1 run in 40 on CI
- Mocking the clock is 6 lines; the rewrite is 120 lines in 14 files
- **A:** Mock the clock in this test
- **B:** Rewrite the retry helper
```
