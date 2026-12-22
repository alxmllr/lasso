import { test } from "node:test";
import assert from "node:assert/strict";
import { plan } from "./plan.js";

test("a PR link opens its repo, whatever repo is picked, also next to a ticket", () => {
  const url = "https://github.com/acme/api/pull/7";
  const task = `ABC-1 ${url}/files check this`;
  assert.deepEqual(plan(task, "web"), { what: "PR #7", repo: "api", pr: url, task });
});

test("a Linear review link is a PR whose repo is not known yet", () => {
  const url = "https://linear.app/acme/review/fix-retry-b5f518ee64c5";
  const planned = plan(`${url} review`, "auto");
  assert.equal(planned.pr, url);
  assert.equal(planned.repo, "auto");
  assert.ok(planned.how);
  assert.equal(plan(url, "web").repo, "web", "where it opens when Linear gives no PR");
});

test("a ticket names the branch, and its label the repo unless you wrote more", () => {
  const url = "https://linear.app/acme/issue/abc-1/title";
  assert.equal(plan(url, "auto").branch, "ABC-1");
  assert.equal(plan(url, "auto").extra, false);
  assert.equal(plan("ABC-1", "auto").extra, false);
  assert.equal(plan(`${url} only the API`, "auto").extra, true);
  assert.equal(plan(`ABC-2 blocks ${url}`, "auto").linear, "ABC-1", "a link wins over a bare ID");
  assert.deepEqual(plan("ABC-1", "web"), {
    what: "Ticket ABC-1",
    repo: "web",
    branch: "ABC-1",
    task: "ABC-1",
  });
});

test("plain text is no ticket", () => {
  assert.equal(plan("why did covid-19 break the import", "auto").branch, undefined);
  assert.deepEqual(plan("look around", "web"), {
    what: "Explore",
    repo: "web",
    task: "look around",
  });
});
