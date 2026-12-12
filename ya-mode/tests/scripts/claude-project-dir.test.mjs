import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { projectDir, projectDirName } from "../../skills/reflect/scripts/claude-project-dir.mjs";

const longPath = `/Users/me/${"deep/".repeat(50)}project`;

describe("projectDirName", () => {
  test("turns every character other than an ASCII letter or digit into -", () => {
    expect(projectDirName("/Users/a.b/my_proj é")).toBe("-Users-a-b-my-proj--");
  });

  test("keeps the first 200 characters of a long name and adds a base-36 hash of the path", () => {
    const name = projectDirName(longPath);
    expect(name.slice(0, 201)).toBe(`${longPath.replace(/[^a-zA-Z0-9]/g, "-").slice(0, 200)}-`);
    expect(name.slice(201)).toMatch(/^[0-9a-z]+$/);
    expect(projectDirName(`${longPath}2`).slice(201)).not.toBe(name.slice(201));
  });
});

describe("projectDir", () => {
  let config;
  const projects = () => join(config, "projects");
  const make = (name, file) => {
    mkdirSync(join(projects(), name), { recursive: true });
    if (file) writeFileSync(join(projects(), name, file), "");
    return join(projects(), name);
  };
  const env = (extra = {}) => ({ CLAUDE_CONFIG_DIR: config, ...extra });
  afterEach(() => rmSync(config, { recursive: true, force: true }));

  test("finds the directory that holds this session's transcript, wherever the shell is", () => {
    config = mkdtempSync(join(tmpdir(), "ya-project-dir-"));
    make("-elsewhere");
    const session = make("-started-here", "abc-123.jsonl");
    expect(projectDir("/elsewhere", env({ CLAUDE_CODE_SESSION_ID: "abc-123" }))).toBe(session);
  });

  test("ignores a session id that could name a path", () => {
    config = mkdtempSync(join(tmpdir(), "ya-project-dir-"));
    const derived = make("-work");
    expect(projectDir("/work", env({ CLAUDE_CODE_SESSION_ID: "../x" }))).toBe(derived);
  });

  test("derives the directory from the workspace, and returns null when it is missing", () => {
    config = mkdtempSync(join(tmpdir(), "ya-project-dir-"));
    const derived = make("-work-repo");
    expect(projectDir("/work/repo", env())).toBe(derived);
    expect(projectDir("/work/other", env())).toBeNull();
  });

  test("a long name falls back to the one directory sharing its first 200 characters", () => {
    config = mkdtempSync(join(tmpdir(), "ya-project-dir-"));
    const prefix = projectDirName(longPath).slice(0, 201);
    const other = make(`${prefix}oldhash`);
    expect(projectDir(longPath, env())).toBe(other);
    make(`${prefix}otherhash`);
    expect(projectDir(longPath, env())).toBeNull();
  });

  test("uses CLAUDE_CODE_PROJECT_DIR_NAME only with CLAUDE_CONFIG_DIR and a valid name", () => {
    config = mkdtempSync(join(tmpdir(), "ya-project-dir-"));
    const chosen = make("my_name");
    const derived = make("-work");
    expect(projectDir("/work", env({ CLAUDE_CODE_PROJECT_DIR_NAME: "my_name" }))).toBe(chosen);
    expect(projectDir("/work", env({ CLAUDE_CODE_PROJECT_DIR_NAME: "con" }))).toBe(derived);
    expect(projectDir("/work", env({ CLAUDE_CODE_PROJECT_DIR_NAME: "a/b" }))).toBe(derived);
  });
});
