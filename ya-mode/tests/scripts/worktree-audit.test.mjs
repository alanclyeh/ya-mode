import { describe, expect, test } from "bun:test";
import { classify, parseWorktrees, remoteLabel } from "../../skills/ya-mode/scripts/worktree-audit.mjs";

const known = (value) => ({ known: true, value });
const UNKNOWN = { known: false };

// A merged, clean worktree with every fact known: the only shape that may reach `safe`.
const merged = () => ({
  trunk: known(""),
  head: known("abc"),
  age: known(10),
  ancestry: known(true),
  dirty: known({ wip: 0, untracked: 0, ignored: 0 }),
  orphans: known(0),
  remote: known("pushed"),
  pr: known(null),
  recent: known(false),
  locked: known(null),
});

describe("classify", () => {
  test("a merged, clean worktree is safe", () => {
    expect(classify(merged())).toBe("safe");
  });

  test.each([
    ["locked", known("in use"), "hold-locked"],
    ["dirty", known({ wip: 1, untracked: 0, ignored: 0 }), "hold-wip"],
    ["dirty", known({ wip: 0, untracked: 2, ignored: 0 }), "hold-untracked"],
    ["orphans", known(3), "hold-reflog"],
    ["dirty", known({ wip: 0, untracked: 0, ignored: 1 }), "hold-ignored"],
    ["pr", known({ state: "OPEN", headRefOid: "abc" }), "hold-open-pr"],
    ["recent", known(true), "verify-recent-chat"],
  ])("%s %j holds the worktree as %s", (fact, value, bucket) => {
    expect(classify({ ...merged(), [fact]: value })).toBe(bucket);
  });

  test.each(Object.keys(merged()))("an unknown %s never reaches safe", (fact) => {
    expect(classify({ ...merged(), [fact]: UNKNOWN })).not.toBe("safe");
  });

  test("an unmerged head is safe only when its merged PR points at the same commit", () => {
    const unmerged = { ...merged(), ancestry: known(false) };
    expect(classify(unmerged)).toBe("review");
    expect(classify({ ...unmerged, pr: known({ state: "MERGED", headRefOid: "abc" }) })).toBe("safe");
    expect(classify({ ...unmerged, pr: known({ state: "MERGED", headRefOid: "old" }) })).toBe("review");
  });
});

describe("parseWorktrees", () => {
  test("reads paths, prunable, and locked with or without a reason", () => {
    const out = ["worktree /a", "HEAD 1", "", "worktree /b", "locked", "", "worktree /c", "locked why\nnot", "prunable gone", ""].join("\0");
    expect(parseWorktrees(out)).toEqual([
      { path: "/a", prunable: false, locked: null },
      { path: "/b", prunable: false, locked: "" },
      { path: "/c", prunable: true, locked: "why\nnot" },
    ]);
  });
});

describe("remoteLabel", () => {
  test("names commits on either side, so a branch behind its remote does not read as ahead0", () => {
    expect(remoteLabel("0\t2")).toBe("ahead2");
    expect(remoteLabel("3\t0")).toBe("behind3");
    expect(remoteLabel("3\t2")).toBe("ahead2,behind3");
  });
});
