# CLAUDE.md

`ya-mode/` is the `ya` Claude Code plugin. It began as a fork of pstack's poteto-mode but no longer tracks upstream: this tree is the source. `evals/` measures whether a plugin change makes agent runs better and more stable.

## Run

```sh
claude --plugin-dir ./ya-mode                      # load the plugin under development
```

From `ya-mode/`:

```sh
sh tests/check.sh                                  # links, banned names, a test per skill script, code-flow version
bun test tests/scripts
```

From the repo root:

```sh
sh evals/check.sh                                  # task layout; hidden tests fail on the fixture and pass on reference/
sh evals/run.sh <label> ya-mode [runs] [task...]   # real agent runs, costs money (MODEL, BUDGET env vars)
```

## Rules no check covers

- After a change to skill behaviour, rerun evals under a new label and compare against `evals/results/baseline/`.
- Never put hints about the measurement into the eval fixture, an overlay, or a prompt: the candidate must not see it.
- Changing `evals/fixture/` invalidates existing baselines, so task-specific code goes in the task's `overlay/`.
- When the "Code flow" section of `ya-mode/skills/ya-mode/SKILL.md` changes, redraw `docs/code-flow.md` and bump the plugin version and the image file names.
- Bump the plugin version in any PR that changes `ya-mode/`, with the `docs/code-flow` file names. `claude plugin update` skips an install whose version did not change.
- Keep `LICENSE*`/`NOTICE*` with the code they cover.
- Changes land via a branch and a pull request, not direct commits to `main`.
