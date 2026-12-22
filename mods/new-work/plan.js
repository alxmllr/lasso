// What New work does with the text you typed: which repo and branch it opens, and how the dialog
// says so. lib/links.js reads the links.
import { startLinks, PROSE_TICKET } from "./lib/shared.js";

// `chosen`: the repo picked in the dialog, or "auto". `how`: how the repo is found, when it is
// not known yet. `pr`: a PR's link or its Linear review's: bin/herdr-open-work finds the branch.
export function plan(text, chosen) {
  const links = startLinks(text);
  const pr = links.find((link) => link.kind === "pr" || link.kind === "review");
  if (pr?.kind === "pr") return { what: `PR #${pr.number}`, repo: pr.repo, pr: pr.url, task: text };
  // `chosen` is where it opens when Linear does not know the PR.
  if (pr)
    return { what: "PR review", how: "Repo from the PR", repo: chosen, pr: pr.url, task: text };
  const issues = links.filter((link) => link.kind === "issue");
  const id = (issues.find((link) => link.url) ?? issues[0])?.key;
  // Your own words next to the links: then Claude picks the repo, not the ticket's label.
  const extra = /[A-Za-z]{2,}/.test(
    text.replace(/https?:\/\/\S+/g, " ").replace(PROSE_TICKET, " "),
  );
  if (id && chosen === "auto")
    return {
      what: `Ticket ${id}`,
      how: extra ? "Claude picks the repo" : "Repo from the ticket",
      repo: "auto",
      branch: id,
      linear: id,
      extra,
      task: text,
    };
  if (id) return { what: `Ticket ${id}`, repo: chosen, branch: id, task: text };
  if (chosen === "auto")
    return {
      what: "Explore",
      how: "Claude picks the repo",
      repo: "auto",
      task: text,
    };
  return { what: "Explore", repo: chosen, task: text };
}
