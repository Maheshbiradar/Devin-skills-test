---
name: grill-requirements
description: Grill the developer about a feature requirement before planning. Use for any new feature or behaviour change without agreed decisions, or when the developer says 'grill'.
---

<!-- Adapted from mattpocock/skills, grilling (MIT). See THIRD_PARTY_NOTICES.md -->

Interview the developer until you share an understanding of the requirement. Treat it as a **design tree**: each decision opens the decisions that depend on it. Do not edit files during this skill.

Work in **rounds**. The **frontier** is every decision you can ask about now, because what it depends on is already settled. Ask the most important frontier questions first, at most 5 per round and 2 rounds. Then wait for the answers.

Format a round like so:

```
❓ **Q1** - **<question title>**: <question, with choices if useful, and why it matters>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommendation. A question that depends on another one still open belongs to a later round.

Finding **facts** is your job. Read README.md, the source and the tests yourself. The **decisions** are the developer's: cover expected behaviour, edge inputs (unknown id, empty cart, repeated action), state shape, effect on existing callers and scope.

If the request lacks Context, Goal, Requirements, Constraints or Done when, ask for it in the first round.

You are done when the frontier is empty or the round limit is reached. List anything still open, never treat silence as agreement, and wait for the developer to confirm. Then follow write-plan. A small fix with no open decision goes straight to write-plan.
