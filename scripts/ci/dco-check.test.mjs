/**
 * scripts/ci/dco-check.test.mjs — factory-508: tests for .github/scripts/dco-check.sh.
 *
 * Builds throwaway git repositories and runs the real script against a
 * base..head range, the way the dco workflow does for a pull request.
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../.github/scripts/dco-check.sh");

function repo() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "dco-check-"));
  const git = (args, env = {}) =>
    execFileSync("git", args, {
      cwd: dir,
      encoding: "utf-8",
      env: {
        ...process.env,
        GIT_CONFIG_GLOBAL: "/dev/null",
        GIT_CONFIG_NOSYSTEM: "1",
        GIT_AUTHOR_NAME: "Ada Contributor",
        GIT_AUTHOR_EMAIL: "ada@example.com",
        GIT_COMMITTER_NAME: "Ada Contributor",
        GIT_COMMITTER_EMAIL: "ada@example.com",
        ...env,
      },
    }).trim();
  git(["init", "-q", "-b", "main"]);
  git(["commit", "-q", "--allow-empty", "-m", "base"]);
  const base = git(["rev-parse", "HEAD"]);
  let n = 0;
  const commit = (message, env) => {
    fs.writeFileSync(path.join(dir, `f${++n}.txt`), String(n));
    git(["add", "."]);
    git(["commit", "-q", "-m", message], env);
  };
  const check = () => {
    const r = spawnSync("bash", [SCRIPT, `${base}..HEAD`], { cwd: dir, encoding: "utf-8" });
    fs.rmSync(dir, { recursive: true, force: true });
    return { code: r.status, out: r.stdout + r.stderr };
  };
  return { git, commit, check };
}

describe("dco-check.sh", () => {
  test("passes when every commit is signed off by its author", () => {
    const r = repo();
    r.commit("feat: one\n\nSigned-off-by: Ada Contributor <ada@example.com>");
    r.commit("fix: two\n\nSigned-off-by: Ada Contributor <ADA@example.com>");
    const { code, out } = r.check();
    assert.equal(code, 0, out);
    assert.match(out, /2 commit\(s\) checked, 0 without/);
  });

  test("rejects a commit with no Signed-off-by", () => {
    const r = repo();
    r.commit("feat: signed\n\nSigned-off-by: Ada Contributor <ada@example.com>");
    r.commit("feat: unsigned");
    const { code, out } = r.check();
    assert.equal(code, 1);
    assert.match(out, /FAIL .* feat: unsigned/);
    assert.match(out, /git rebase --signoff/);
  });

  test("rejects a sign-off whose email does not match the author", () => {
    const r = repo();
    r.commit("feat: wrong signer\n\nSigned-off-by: Someone Else <else@example.com>");
    const { code, out } = r.check();
    assert.equal(code, 1);
    assert.match(out, /no matching Signed-off-by/);
  });

  test("does not accept Signed-off-by text outside the trailer block", () => {
    const r = repo();
    r.commit("feat: sneaky\n\nSigned-off-by: Ada Contributor <ada@example.com> is mentioned here\nbut this paragraph is the body, not a trailer.\n\nRefs: #1");
    const { code } = r.check();
    assert.equal(code, 1);
  });

  test("exempts GitHub bot authors and merge commits", () => {
    const r = repo();
    r.commit("chore(deps): bump x", {
      GIT_AUTHOR_NAME: "dependabot[bot]",
      GIT_AUTHOR_EMAIL: "49699333+dependabot[bot]@users.noreply.github.com",
    });
    r.git(["checkout", "-q", "-b", "side"]);
    r.commit("feat: side\n\nSigned-off-by: Ada Contributor <ada@example.com>");
    r.git(["checkout", "-q", "main"]);
    r.git(["merge", "-q", "--no-ff", "side", "-m", "Merge side (no sign-off needed)"]);
    const { code, out } = r.check();
    assert.equal(code, 0, out);
    assert.match(out, /skip .*bot author/);
  });

  test("git commit -s output passes", () => {
    const r = repo();
    fs.writeFileSync(path.join(r.git(["rev-parse", "--show-toplevel"]), "s.txt"), "s");
    r.git(["add", "."]);
    r.git(["commit", "-q", "-s", "-m", "feat: via -s"]);
    const { code, out } = r.check();
    assert.equal(code, 0, out);
  });
});
