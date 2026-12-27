---
name: write-plan
description: Use when you have requirements or a bug to fix, before changing any code. Writes an implementation plan and gets it approved.
---

<!-- Adapted from obra/superpowers, writing-plans (MIT). See THIRD_PARTY_NOTICES.md -->

# Writing Plans

## Overview

Write the plan for a developer who is new to this codebase and requirement. Record what they cannot work out alone: files, names, signatures, values from the requirement, and the tests that prove each task. Do not change source code until the plan is approved.

**Announce at start:** "I'm using the write-plan skill to create the implementation plan."

**Save plans to:** `docs/plans/YYYY-MM-DD-<feature>.md`

## Scope Check

If the requirement covers independent features, propose one plan for each. Every plan must produce working, testable software on its own.

## File Structure

List the files to create or modify, with one responsibility each, before defining tasks. Follow the patterns of the existing code and tests. Add no dependencies. Do not restructure unrelated code.

## Task Right-Sizing

A task is the smallest change with its own tests that a reviewer could accept or reject alone. Here that is usually one behaviour of the reducer or one selector.

## Step Granularity

Each step is one action with a checkable result: write the failing test, see it fail, implement, see it pass, commit (only if the developer allows commits).

## Plan Document Header

Every plan starts with:

```markdown
# <Feature> Implementation Plan
**Goal:** one sentence
**Architecture:** 2-3 sentences, including the data flow
**Tech Stack:** Node 20+, ES modules, node:test, no dependencies
**Spec:** the request or ticket
## Global Constraints
<project-wide rules, copied from the request>
## Review Focus
<up to five likely failure cases, each with a test in the task that owns it>
```

## Task Structure

```markdown
### Task N: <name>
**Files:** Create / Modify / Test paths
**Interfaces:**
- Consumes: names from earlier tasks
- Produces: action types, action shapes, state shape, function signatures
- [ ] Step 1: write the failing test (name and assertions)
- [ ] Step 2: run <test command>, expect FAIL
- [ ] Step 3: implement <signature> in <file>
- [ ] Step 4: run <test command>, expect PASS
- [ ] Step 5: commit
```

## What a Step Contains

Enough that only one reasonable implementation exists, and no more. Give exact signatures and values, not function bodies. Never write "TBD", "handle edge cases" or "add tests for the above". Name the case and the expected behaviour.

## Self-Review

Check the plan yourself and fix what you find:

1. **Spec coverage:** every requirement maps to a task.
2. **Step scan:** no vague steps and no full implementations.
3. **Name consistency:** types, actions and selectors match across tasks.
4. **Review Focus:** every listed case has a test.
5. **Proportion:** the plan is not mostly code.

## Handoff

Say: "Plan saved to `<path>`. Please review it. Does it capture what you want?" Then stop. After explicit approval, record who approved it and when, and implement task by task. If the plan proves wrong, stop, update it and ask again. Finish by reporting every "Done when" item; say what was not run.

A small fix needs only the goal, files, tasks, tests and the approval line.

In the saved file, keep the line `**Approved by / date:**` and fill it only with what the developer actually approved. CI checks it.
