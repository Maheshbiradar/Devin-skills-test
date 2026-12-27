## Required for every code change

1. New feature without agreed decisions: follow the grill-requirements skill.
2. Follow the write-plan skill.
3. Do not edit source code until the user replies with approval.
   This applies even if the user only pastes requirements.

# Agent guidelines

## Stack

React web app, internal framework components, Redux with Redux-Saga.
TODO: folder layout, test command, lint command.

## Always

- No source changes before the developer approves a plan (skill: write-plan).
- Read a similar existing feature first and follow its pattern.
- Use internal framework components. Ask before adding any dependency.
- Keep the change within the request. List other problems; do not fix them.
- Never put secrets or customer data in code, tests, logs or plans.
- Report checks truthfully. Say what was not run.

## Request format

See docs/devin/request-template.md. If a part is missing, ask for it.

## Skills

grill-requirements, write-plan, internal-components, saga-feature,
saga-tests, pr-review (in .agents/skills/).
