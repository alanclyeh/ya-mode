---
name: issue-to-trial
description: "Take an issue from a one-line request to a build the user tries on their own machine: agree on the spec, build, install, verify with scripts, then ask for a trial. Use for /issue-to-trial, 'work on the open issues', 'flesh out this issue', or a feature or bug fix that ends with replacing an app, plugin, or tool the user already runs."
---

# Issue to trial

Script every check a script can make. The user does only what you cannot do and decides only what is theirs to decide.

Read the project's notes first for its repositories, install method, and release rules. Work on one issue per session.

## 1. Agree on the spec

An issue can be one line that names a solution and not the problem. Write no product code until the need is clear.

1. Before you file an issue, search the open and closed ones. If one already covers the request, name it and file nothing.
2. Look up what the code, the docs, and the issue history can answer. Ask the user only about intent and preference.
3. Ask about the problem first, then the open decisions. If the requested solution does not fit the problem, say so and offer another.
4. Ask one question at a time, with options and a recommended answer. Stop when no open decision would change what you build. If the issue is already clear, ask nothing.
5. Suggest the issue text in the user's language, short enough to fit on one screen. Update the issue only after the user agrees, and keep their original words at the top.

```markdown
## Problem
Who gets stuck, and when.

## Desired behavior
What the user does and sees, with one example.

## Acceptance criteria
- [ ] A result that can pass or fail. Mark one only a person can judge with (trial).
```

Add a section only when the issue needs it: steps to reproduce for a bug, rules and exceptions, out of scope, or open questions. Describe what the user sees, not how the code does it, and use real numbers.

## 2. Build

Follow the **Feature** or **Bug fix** playbook of [ya-mode](../ya-mode/SKILL.md), through **Gates** and **Review**. In addition:

- Read the version installed on the user's machine first, because an update can replace a custom build. If it is not the one you expected, stop and ask. Build on the custom build installed there, so that earlier features stay.
- Put a new feature behind a setting that is off by default. With the setting off, nothing changes. A bug fix gets no setting.
- Test each acceptance criterion a script can check, the existing features the change runs beside, and any way it could lose the user's data.
- When an existing test fails, run it on the unchanged version, and report a failure that was already there.
- If you cannot push to the code's repository, save a patch in the project's shared files and record the version it applies to.

## 3. Install

Start only after **Gates** and **Review** pass. Let one session at a time install on a machine.

1. Check that the installed version is still the one you built on. If it changed, stop and ask.
2. Back up the app, settings, and user data to a new folder, and check that the backup restores. Leave older backups alone.
3. Get the user's consent, then install and keep their settings. A request to install is consent. If the install fails, restore the backup and report it.

Hand over to the user when a step needs an admin password, a logout, or a system permission.

## 4. Verify

Write one command that drives the installed build and prints pass or fail for each check. Use a separate profile, so that it never writes to the user's settings or data.

Script the checks that take over the screen or keyboard too, but get consent before every run of them. On an error, stop and restore the settings.

## 5. Trial

Ask the user to try it only after every script they allowed passes. Report:

- What changed, and the current settings.
- The test results, and what you did not verify.
- Where the backup is, and how to restore it.
- A short list to try, with only what a script cannot judge.

## 6. Close out

1. When the user is satisfied, close the issue. Then ask whether to send the change upstream, and track that apart from the issue.
2. Show the user the upstream PR text before it is sent. If you cannot write to upstream, the user sends it.
3. Record the decisions, the installed version, and the file locations in the project's notes.
