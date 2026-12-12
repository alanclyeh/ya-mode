---
name: codify
description: "Audit the agent-facing prose in a repo (AGENTS.md, CLAUDE.md, skills, rules, architecture and spec docs), turn every mechanically checkable rule into code, types, lints, or tests, then run a pre-registered, blinded ablation eval and delete the text that does not earn its context window. Use for /codify, or when the user wants to shrink agent instructions or prove which docs help."
---

# Codify

Text an agent must read is the weakest form of a rule. A rule a check enforces needs no prose, and prose that restates code goes stale. Keep only the judgment calls no check can catch, and only those a measurement shows help.

Think, write files, and write code in English. Write everything you say to the user (progress lines, questions, the final report) in Taiwan Traditional Chinese (繁體中文, zh-TW).

## 1. Inventory

1. List every agent-facing text file with its byte size: root instruction files (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `.github/copilot-instructions.md`), skills, rules, playbooks, and the architecture and spec docs they point to. Start from `git ls-files '*.md' '*.mdc' | xargs wc -c | sort -n`, then drop what no agent loads (changelogs, licenses, `NOTICE*`).
2. Split each file into claims, one rule or fact each. Put every claim in one class:
   - **Restates code**: a file layout, a signature, a command the scripts already document, a fact one `grep` answers. Delete it.
   - **Enforceable**: a naming rule, a banned import or name, a layout constraint, a required test, a format, a link that must resolve. Convert it, then delete the prose.
   - **Judgment**: a tradeoff, a priority, a "why", a call no check can make. Keep it as a candidate for step 3, cut to its shortest form.
3. Write the result to `codify/inventory.md`: one row per claim with file, class, and the check that will replace it.

## 2. Prune and enforce

1. For each enforceable claim, add the cheapest check that catches a violation: a type, a compiler flag, a lint rule, a test, or a line in the repo's existing check script. Extend the checks the repo has before you add a tool.
2. Prove each new check: break the rule on purpose and watch the check fail, then restore the code and watch it pass. A check you never saw fail proves nothing.
3. Wire every check into the command CI or the gates already run.
4. Delete the prose each check replaced, and every claim classed as restating code.
5. Shrink the root instruction file to what the checks cannot catch: how to run the checks, and the judgment claims. Commit this as the baseline for step 3.

## 3. Ablation eval

Run this before you keep any remaining text. Real runs cost money: tell the user the run count and a cost estimate, and wait for a yes.

### Pre-register

Before any run, commit `codify/prereg.md` with:

- **Tasks**: 1 or 2 real tasks from this repo's history or backlog, each with an objective rubric (0 to 10) and automated probe tests the candidate never sees. Prefer tasks where the kept text should matter. If the repo has an eval harness, use its tasks and runner.
- **Conditions**, on commits that differ only in the text under test:
  - A: the full current instructions and skills.
  - B: domain-only instructions: the judgment claims about this codebase, no general-practice skills or process docs.
  - C: the minimal root instruction file only: how to run the checks, 0 skills, 0 extra docs.
- **Replicates**: 3 per condition per task.
- **Judge**: a model other than the one doing the runs.
- **Prune rule**, for example: drop the larger text set unless its median beats the smaller set by at least 2 points. Compare A with B, and B with C.

Do not change the rubric, probes, or prune rule after the first run. If one proves broken, fix it, discard every result, and rerun all conditions.

### Run

- Give each replicate a fresh clone of the condition's commit, in a new temp directory, with a new session.
- Keep the user's own instructions, plugins, and hooks out of every run, for example with `claude --setting-sources project,local`. Record the exact command in `codify/prereg.md`.
- Use the same model, budget, prompt, and tool allowlist in every condition. Interleave conditions (A, B, C, A, B, C, …) so drift and rate limits favor none.

### Audit for leaks

From each transcript, list every file the agent opened and every skill it invoked. Flag a run that read text its condition should not have, through git history, a sibling directory, a cache, or a global config. Throw out flagged runs and rerun them. For condition A, also record which files were loaded into context but never opened.

### Grade blind

- Export each run's diff and built artifacts only. Strip branch names, SHAs, commit messages, paths that name the condition, and the agent's notes.
- Give each run a random ID. Keep the key in a file the judge cannot read.
- Run the probe tests, then have the judge score each run against the rubric.
- Unblind only after every score is recorded.

## 4. Report and delete

Report to the user, in Taiwan Traditional Chinese:

- **Scorecard**: per task and condition, the median score with its range, probe pass rate, and cost.
- **Never opened**: the docs and skills no run in condition A opened.
- **Helped or hurt**: where extra text raised or lowered scores, with the run IDs that show it.
- **Verdict**: what the prune rule keeps and what it drops.

Then apply the verdict: delete every file and passage that fails the pre-registered rule. Turn each failure mode seen in two or more runs into a test or lint, never into new prose. Land the changes on a branch with a pull request that links `codify/prereg.md`, the inventory, and the scorecard.
