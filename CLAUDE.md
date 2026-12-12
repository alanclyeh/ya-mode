# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

`ya-mode/` is a Claude Code plugin named `ya` (manifest: `ya-mode/.claude-plugin/plugin.json`, exposed locally through `.claude-plugin/marketplace.json`). It is mostly Markdown: skills, playbooks, and agent definitions, plus a few Node scripts. It began as a fork of pstack's poteto-mode but no longer tracks upstream; this tree is the source. `evals/` measures whether a change to the plugin makes agent runs better and more stable.

Load the plugin under development:

```sh
claude --plugin-dir ./ya-mode
```

## Commands

Plugin checks (run from `ya-mode/`):

```sh
sh tests/check.sh                                  # broken relative links, banned skill names (tools/banned.txt), leftover upstream references
bun test tests/scripts                             # script tests; single file: bun test tests/scripts/resume.test.mjs
(cd skills/statechart/scripts && npm install && npm test)   # statechart; TLC tests skip unless TLA2TOOLS points at tla2tools.jar
node tools/refgraph.mjs skills edges               # skill -> skill reference graph; `closure <root>` for what a skill pulls in
```

Evals (run from repo root):

```sh
sh evals/check.sh                                  # proves each task's hidden tests fail on the fixture and pass on reference/
sh evals/run.sh <label> ya-mode [runs] [task...]   # real agent runs (costs money; MODEL, BUDGET env vars)
```

`refs/` (gitignored) holds upstream clones for comparison; refresh with `scripts/sync-refs.sh`.

## Architecture

- **Entry skill** `ya-mode/skills/ya-mode/SKILL.md` routes each task to one file in `playbooks/` (feature, bug-fix, refactoring, perf-issue, investigation, …). Feature/bug-fix/refactoring/perf share the "Code flow": Plan → Implement → Tests → Gates → Review (up to 3 rounds) → open PR. `references/principles.md` holds the principles read at task start. The `## Models` section names default models per role; users override them through `~/.claude/ya-models.md`, written by the `setup-ya` skill.
- **Leaf skills** are the other `ya-mode/skills/*/SKILL.md`; the entry skill and playbooks reference them by name. Renaming or removing a skill or reference file can break links that only `tests/check.sh` (via `tools/refgraph.mjs check`) catches.
- **Agents** in `ya-mode/agents/`: `ya:ya-agent` (implementation delegate) and `ya:ya-reviewer` (independent reviewer).
- **Scripts** in `skills/ya-mode/scripts/` (`resume.mjs`, `check-plan.mjs`, `check-playbooks.mjs`, `worktree-audit.mjs`) are tested from `ya-mode/tests/scripts/`. `check-playbooks.mjs` validates a project's `.agents/playbooks` overrides against the bundled playbooks.
- **Evals**: `evals/fixture/` is a small billing library (`node --test`). Each `evals/tasks/<task>/` has `prompt.md`, `kind` (bug/feature/refactor), `hidden/` acceptance tests copied in only after the run, `reference/` correct solution, and optional `overlay/` files added on top of the fixture for that task alone. Results land in `evals/results/<label>/` (`summary.tsv`, per-run `.patch`/`.json`). Never put hints about the measurement into the fixture, overlay, or prompt; the candidate must not see it. Changing the fixture invalidates existing baselines, so task-specific code goes in `overlay/`.

## Conventions

- Banned names: `tools/banned.txt` lists upstream skill names (`poteto-mode`, `deslop`, …) that must not appear in `skills/`; `tests/check.sh` also rejects `pstack-claude`, `inherit-parent`, and similar upstream leftovers in `skills/` and `agents/`. Keep `LICENSE*`/`NOTICE*` with the code they cover.
- `docs/code-flow.md` mirrors the "Code flow" section of the entry skill and is versioned with the plugin version (`code-flow-v<version>.svg/png`). Update it and bump the file names when that flow changes.
- After a change to skill behaviour, rerun evals under a new label and compare against `evals/results/baseline/`.
- Changes land via a branch and pull request, not direct commits to `main`.
