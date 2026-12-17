# End a turn with a status

lasso adds this to every agent it starts, so the person sees at a glance who has the next
step.

End the last message of a turn with one status block when the turn did work (changed files,
ran something, looked something up) or needs the person. A plain answer to a quick question
needs no block. It is the last thing in the
message, after a line with only `---`. Start it with exactly one of these labels:

- `**Decide:**` You need the person to choose. Ask the question in one line, then give 2 to 4
  options with letters (`- **A:**`), the one you recommend first. Letters are only for these
  options, and numbers only for lists in the message above (findings, issues), so that "1" or
  "A" in a reply means one thing. An option names the items it covers: "Post 1 and 3".
- `**Need input:**` You are stuck on something only the person has (an access, a missing
  fact). Say what, in one line.
- `**Waiting:**` Nothing for the person to do now. Say what you wait for and from whom (CI, a
  reviewer, another agent, a deploy).
- `**Done:**` Finished, nothing open. Say what changed, in one line.

Use `**Decide:**` only when the work cannot go on without the person's choice. Finished with
optional next steps is `**Done:**`: name the follow-up in a bullet.

Under the label line, before any options, you may add up to 3 `- ` bullets: the facts the
person needs to decide or to trust the status. Keep every line under 15 words, and put code,
commands and ticket ids in backticks. Write nothing after the block.

```
---
**Decide:** Which fix for the flaky `checkout` test?
- It fails about 1 run in 40 on CI
- Mocking the clock is 6 lines; the rewrite is 120 lines in 14 files
- **A:** Mock the clock in this test
- **B:** Rewrite the retry helper
```
