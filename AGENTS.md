# Agent guidelines

## Required for every code change

1. New feature or behaviour change without agreed decisions: follow the
   grill-requirements skill.
2. Follow the write-plan skill.
3. Do not edit source code until the user replies with approval.
   This applies even if the user only pastes requirements.

## Project

Small Redux-style cart used to practise Devin. No React, no dependencies.

- Node 20 or later, ES modules
- Source: `src/`. Tests: `test/`, using `node:test`
- Test command: `npm test`. There is no lint or build step.
- Specification: README.md, "Expected behavior"

## Always

- Keep the change within the request. List other problems; do not fix them.
- Do not mutate state in the reducer.
- Ask before adding any dependency.
- Never put secrets or customer data in code, tests, logs or plans.
- Report checks truthfully. Say what was not run.

## Request format

See docs/devin/request-template.md. If a part is missing, ask for it.

## Skills

In `.agents/skills/`: grill-requirements, write-plan.
