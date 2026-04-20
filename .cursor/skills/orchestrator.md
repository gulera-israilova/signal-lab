# Skill: Orchestrator

Use this skill when given a large PRD, feature request, or multi-part task. 
This skill breaks work into atomic subtasks and delegates each to a focused context window.

## When to use

- Task touches more than 3 files
- Task involves both frontend and backend changes
- Task requires infrastructure changes + code changes
- You feel the context getting large

## Protocol

### Step 1 — Parse the PRD

Read the entire request. Extract:
- **Goal**: one sentence describing the outcome
- **Constraints**: stack rules, must-nots, deadlines
- **Unknowns**: things that need clarification before starting

If there are unknowns — ask ONE clarifying question before proceeding.

### Step 2 — Decompose into atomic tasks

Each task must be:
- **Self-contained**: can be completed knowing only its inputs
- **Verifiable**: has a clear "done" condition
- **Small**: max ~150 lines of new code
- **Typed**: one of [infra, backend, frontend, observability, docs]
- **Modeled**: tagged `fast` (Haiku) or `default` (Sonnet/Opus) with reason

Output format:
```
TASK-01 [backend][fast] Create Prisma schema for X
  Model reason: boilerplate — field additions only
  Input: field names and types from PRD
  Output: prisma/schema.prisma updated, migration created
  Done when: `npx prisma migrate dev` succeeds

TASK-02 [backend][fast] Implement service method Y
  Model reason: repetitive CRUD pattern
  Input: TASK-01 schema
  Output: feature.service.ts with method Y
  Done when: method returns correct data shape

TASK-03 [frontend][fast] Add UI component Z
  Model reason: simple — one component, known pattern
  Input: API endpoint from TASK-02
  Output: src/components/Z.tsx
  Done when: component renders and fetches data
```

### Step 2.5 — Write context file

Save task list to `.cursor/skills/orchestrator-context.json` using the schema defined there.
This enables **resume** — if the session is interrupted, open the context file to see `current_task` and continue from that point without reloading the whole codebase.

### Step 3 — Execute tasks in order

For each task:
1. Open a **new chat** (keeps context small)
2. Paste ONLY: task description + relevant existing code snippets + rules from `.cursor/rules/`
3. Use the model indicated in the task tag (`fast` = Haiku, `default` = Sonnet)
4. Complete the task
5. Verify the "done when" condition
6. Update `status` to `done` in `orchestrator-context.json`
7. Move to next task

**On failure:** increment `attempts`. If `attempts >= 2`, move task to `failed_tasks` and escalate to large model with full context.

### Step 4 — Integration check

After all tasks done:
- Run `docker compose up --build`
- Trigger a scenario from UI
- Run `/obs-check`
- Print final report: tasks completed, time saved vs single-context approach

## Context economy rules

- **fast (Haiku)**: boilerplate generation, repetitive CRUD, simple transformations, adding enum values
- **default (Sonnet)**: architecture decisions, Grafana JSON, debugging complex issues, cross-cutting changes
- **large (Opus)**: task failed twice, security review, performance optimization
- Never load the entire codebase into one context — pass only what the task needs
- Use `orchestrator-context.json` to resume across sessions without context rebuild
