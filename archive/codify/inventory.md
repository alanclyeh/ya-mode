# CLAUDE.md inventory

Scope: issue #14, option (1). Only `CLAUDE.md`, the instructions for agents working on this repo. The plugin's skills and agents are the product and are out of scope. The ablation eval (step 3 of the `codify` skill) has not run yet.

Classes: **code** restates code or a fact one `ls`/`grep` answers (deleted). **check** is enforceable, so a check now enforces it (prose deleted). **judgment** has no check (kept, shortened).

| # | Claim (CLAUDE.md before) | Class | Replaced by / kept as |
|---|---|---|---|
| 1 | `ya-mode/` is a plugin named `ya`; manifest path; exposed via `.claude-plugin/marketplace.json` | code | `plugin.json`, `marketplace.json` |
| 2 | Mostly Markdown, plus a few Node scripts | code | `git ls-files` |
| 3 | Began as a fork of pstack's poteto-mode, no longer tracks upstream; this tree is the source | judgment | kept |
| 4 | `evals/` measures whether a plugin change makes runs better and more stable | judgment | kept, merged with 24 |
| 5 | Load with `claude --plugin-dir ./ya-mode` | judgment | kept (how to run) |
| 6 | Plugin check commands (`check.sh`, `bun test`, statechart, `refgraph`) | judgment | kept (how to run the checks) |
| 7 | What `tests/check.sh` checks (links, banned names, upstream leftovers) | code | `ya-mode/tests/check.sh` prints each check |
| 8 | Statechart TLC tests skip unless `TLA2TOOLS` is set | judgment | kept |
| 9 | Eval commands; `run.sh` costs money; `MODEL`, `BUDGET` | judgment | kept |
| 10 | `refs/` is gitignored, holds upstream clones, refreshed by `scripts/sync-refs.sh` | code | `.gitignore`, `README.md`, the script header |
| 11 | Entry skill routes each task to one playbook; list of playbooks | code | `ya-mode/skills/ya-mode/SKILL.md` |
| 12 | Code flow: Plan → Implement → Tests → Gates → Review (3 rounds) → PR | code | `SKILL.md` "Code flow", `docs/code-flow.md` |
| 13 | `references/principles.md` holds the principles read at task start | code | `SKILL.md` |
| 14 | `## Models` names default models; overrides in `~/.claude/ya-models.md` via `setup-ya` | code | `SKILL.md`, `setup-ya` |
| 15 | Leaf skills are the other `skills/*/SKILL.md`, referenced by name | code | directory layout |
| 16 | Renaming a skill or reference can break links only `tests/check.sh` catches | check | `tests/check.sh` (refgraph `check`), already in place |
| 17 | Agents: `ya:ya-agent`, `ya:ya-reviewer` | code | `ya-mode/agents/` |
| 18 | Scripts in `skills/ya-mode/scripts/` are tested from `tests/scripts/` | check | new: `tests/check.sh` "every skill script has a test in tests/scripts" |
| 19 | `check-playbooks.mjs` validates `.agents/playbooks` overrides | code | `SKILL.md` "Project playbooks" |
| 20 | Eval fixture is a billing library run with `node --test` | code | `evals/fixture/package.json` |
| 21 | Each task has `prompt.md`, `kind` (bug/feature/refactor), `hidden/`, `reference/`, optional `overlay/` | check | new: `evals/check.sh` "has a prompt.md and a kind of bug, feature or refactor"; `hidden/` and `reference/` were already required by its pass/fail checks |
| 22 | Results land in `evals/results/<label>/` (`summary.tsv`, per-run files) | code | `evals/run.sh` |
| 23 | Never put hints about the measurement into the fixture, overlay, or prompt | judgment | kept |
| 24 | Changing the fixture invalidates baselines, so task code goes in `overlay/` | judgment | kept |
| 25 | Banned names list (`tools/banned.txt`) and rejected upstream leftovers | check | `tests/check.sh`, already in place |
| 26 | Keep `LICENSE*`/`NOTICE*` with the code they cover | judgment | kept |
| 27 | `docs/code-flow.md` mirrors the Code flow section | judgment | kept (no check compares the drawing with the prose) |
| 28 | Code-flow images are versioned with the plugin version (`code-flow-v<version>.svg/png`) | check | new: `tests/check.sh` "docs/code-flow is drawn for plugin version" |
| 29 | After a skill behaviour change, rerun evals under a new label and compare with `baseline` | judgment | kept; `run.sh` now refuses a reused label (#9) |
| 30 | Changes land via a branch and a pull request, not direct commits to `main` | judgment | kept (enforcing it needs GitHub branch protection, outside the repo) |

## New checks, each seen failing once

- `ya-mode/tests/check.sh`, every skill script has a test: moving `tests/scripts/log.test.mjs` away gave `FAIL ... (missing: log)`.
- `ya-mode/tests/check.sh`, code-flow version: bumping `plugin.json` to `0.2.0` gave `FAIL docs/code-flow is drawn for plugin version 0.2.0`.
- `evals/check.sh`, task layout: setting `rounding-bug/kind` to `bugfix` gave `FAIL rounding-bug: ... (kind 'bugfix')`.

All three pass on the restored tree.

## Size

`CLAUDE.md`: 4,085 bytes before, 1,555 after (-62%).
