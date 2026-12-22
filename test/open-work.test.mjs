// bin/herdr-open-work --pr decides which repo gets the worktree. The stand-in for gh writes down
// what it is asked and fails, so the script stops before it makes one.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const home = mkdtempSync(join(tmpdir(), "lasso-")),
  asked = join(home, "asked"),
  work = join(home, "work"),
  outside = join(home, "outside", "web");
const program = (name, script) =>
  writeFileSync(join(home, ".local/bin", name), `#!/bin/sh\n${script}\n`, { mode: 0o755 });
mkdirSync(join(home, ".local/bin"), { recursive: true });
program("gh", `echo "$@" > "${asked}"; exit 1`);
program("herdr-app", "echo '{}'");
for (const [folder, name] of [
  [work, "work"],
  [join(work, "api"), "api"],
  [outside, "web"],
]) {
  execFileSync("git", ["init", "-q", folder]);
  execFileSync("git", ["-C", folder, "remote", "add", "origin", `git@github.com:acme/${name}.git`]);
}

const openPr = (repo, pr) => {
  rmSync(asked, { force: true });
  const args = ["--repo", repo, "--pr", pr, "--", "task"];
  spawnSync(new URL("../bin/herdr-open-work", import.meta.url).pathname, args, {
    env: { ...process.env, HOME: home, HERDR_WORK_ROOT: work, LINEAR_API_KEY: "key" },
  });
  return /pr view (\S+) --repo (\S+)/.exec(readFileSync(asked, "utf8")).slice(1).join(" ");
};
const pull = (repo) => `https://github.com/acme/${repo}/pull/7`;

test("--pr: a number is in --repo, and a link's repo wins over it", () => {
  assert.equal(openPr("api", "7"), "7 acme/api");
  assert.equal(openPr("auto", pull("api")), "7 acme/api");
  assert.equal(openPr("auto", pull("work")), "7 acme/work", "the work folder's own PR");
  assert.equal(openPr(outside, pull("web")), "7 acme/web", "a repo only its folder finds");
});

test("--pr takes a Linear review link", () => {
  program("curl", `echo '{"data":{"pullRequest":{"url":"${pull("api")}"}}}'`);
  assert.equal(openPr("auto", "https://linear.app/acme/review/fix-b5f518ee64c5"), "7 acme/api");
});
