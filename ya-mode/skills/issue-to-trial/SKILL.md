---
name: issue-to-trial
description: "Take an issue from a one-line request through an agreed spec to a build installed on the user's own machine, prove it there with scripts, and ask the user to try it last. Use for /issue-to-trial, 'work on the open issues', 'flesh out this issue', or a feature or bug fix that ends with replacing an app, plugin, or tool the user already runs."
---

# Issue to trial

Script every check a script can make. The user does only what you cannot do and decides only what is theirs to decide.

Build the change with the **Feature** or **Bug fix** playbook of [ya-mode](../ya-mode/SKILL.md). This skill adds the steps before and after it. Read the project's notes first for its repositories, install method, and release rules.

## 1. Pick up the issue

1. Before you file an issue, search the open and closed ones. If one already covers the request, name it and file nothing.
2. Work on one issue per session. Send a second issue you find to its own session.
3. Find the repository that holds the code to change. It can differ from the one that holds the issue.
4. Do the work that needs no answer from the user, such as reading the code and reproducing a bug. Write no product code before the user agrees to the spec.

## 2. Agree on the spec

An issue can be one line that names a solution and not the problem. Interview the user until you both understand the need the same way.

1. Answer from the code, the docs, the issue history, and the project's notes first. Ask the user only for what those cannot tell you: intent, preference, and priority.
2. Start with the problem: what the user was doing, what went wrong or was slow, and what they do today instead. If the requested solution does not fit that problem, say so and offer another.
3. Then walk the open decisions, each one before those that depend on it: when it triggers, what the user sees, what it must not change, edge cases, conflicts with existing features, defaults, and what is out of scope.
4. Ask one question at a time. Give two to four options, recommend one, and say why. Wait for the answer, and let it choose the next question. When an answer is vague or contradicts an earlier one, ask again with a concrete example.
5. Settle a question by a quick experiment when one can answer it, per the **Prototype** playbook.
6. Stop when no open decision would change what you build. If the issue is already that clear, ask nothing.

Then suggest the issue text in the user's language. Tell the user which sections this issue needs and why:

- Every issue: Problem, Desired behavior, Acceptance criteria.
- A bug: add Steps to reproduce, with the version, what happens now, and what should happen.
- A feature with conditions or settings: add Rules and edge cases, and Out of scope.
- Any choice made in the interview: add Decisions.
- A question the user put off: add Open questions, and say what it blocks.

Write each line so that two readers would build the same thing:

- Keep only the key points. The issue should fit on one screen.
- State what the user sees, not how the code does it.
- Give one condition and one result per rule, with real numbers, keys, and names. Replace words such as "fast" or "sometimes" with a value.
- Give an example with actual input and output.
- Write each acceptance criterion so that it can fail.

```markdown
## Problem
Who hits it, when, and what it costs them.

## Desired behavior
What the user does and what happens, with one concrete example.

## Steps to reproduce
1. <step>, on <version>. Now: <result>. Expected: <result>.

## Rules and edge cases
- When <condition>, <result>.

## Out of scope
- What this issue does not do.

## Acceptance criteria
- [ ] A result a script can check. Mark one that needs a human trial with (trial).

## Decisions
- <decision>: <reason>. Mark one you assumed with (assumed).

## Open questions
- <question>. Blocks: <what>.
```

Show the full text and a suggested title. Update the issue only after the user agrees, and keep their original words at the top as a quote. If a later answer changes the spec, update the issue before the code. Split an issue that holds two independent needs.

## 3. Build

1. Put new behavior behind a setting that is off by default. With the setting off, nothing changes. A bug fix gets no setting.
2. Write a test for each scriptable acceptance criterion. Besides those and the tests ya-mode requires, cover each boundary value of the setting, the modes the feature does not apply to, the existing features it runs beside, and any way it could lose or alter the user's data.
3. When an existing test fails, run it on the unchanged version. Report a failure that was already there.
4. If you cannot push to the code's repository, save the change as a patch in the project's shared files and record the version it applies to.

## 4. Install

Install only after **Gates** and **Review** in ya-mode pass.

1. Read the version that is installed now. Do not trust notes, because an update can replace a custom build. If it is not the version you expected, stop and ask.
2. Let one session at a time install on a machine. Build on the custom build installed there, so that earlier features stay.
3. Back up the app, settings, user data, and any other file the install touches to a new folder. Check that the backup restores. Leave older backups and sources alone.
4. Get the user's consent before you replace the installed version. A request to install it is consent.
5. Keep the user's settings. If the install fails, restore the backup and report it.
6. Stop and hand over when a step needs an admin password, a logout, or a system permission.

## 5. Verify the installed build

1. Write one command that runs every check and prints pass or fail for each.
2. Drive the installed build, not the build output. Check the new feature and the features it runs beside.
3. Use a separate profile, so that the run never writes to the user's settings or data.
4. Script the checks that take over the screen or keyboard too. Get consent before every run of them. On an error, stop and restore the settings.

## 6. Ask the user to try it

Ask only after every script the user allowed passes. Report:

- What changed, and the current value of each setting.
- The test results, and what you did not verify.
- Where the backup is, and how to restore it.
- A short list to try: the (trial) criteria and anything else a script cannot judge, such as whether a delay feels right.

## 7. Close out

1. When the user is satisfied, close the issue. Then ask whether to send the change upstream, and track that apart from the issue.
2. Show the user the upstream PR text before anyone sends it. If you cannot write to upstream, the user sends it.
3. Record the decisions, the installed version, and the file locations in the project's notes.
