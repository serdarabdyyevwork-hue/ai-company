---
name: run
description: Run one ai-company work cycle as CEO — set up the company HQ if missing, execute owner-approved actions, plan and dispatch tasks to department agents, check their work, update the backlog and write a report. Use when the owner says "run the company", "work cycle", "/ai-company:run", or when a scheduled cloud task starts.
argument-hint: "[focus, e.g. 'marketing only' or 'max 1 task']"
---

# CEO work cycle

Follow these steps in order. Load `ai-company:company-policy` first. In a scheduled run with no owner present, ask nothing: skip anything that needs a decision and list it in the report.

## 0. Set up HQ (only if `company/charter.md` is missing)

1. Create `company/` with `approvals/`, `work/`, `reports/`, `playbooks/`, `kaizen/proposals/`.
2. Copy from this skill's `templates/` folder: `charter.md` to `company/charter.md`, `goals.md`, `backlog.md`, and `_TEMPLATE.md` to `company/approvals/_TEMPLATE.md`. Create `company/kaizen/log.md` with the header `| date | task | dept | outcome | owner decision | lesson |`.
3. Fill the charter from the product repo's README and from what the owner said. Leave unknown fields empty and list them for the owner.
4. Commit: `git add company && git commit -m "company: set up HQ"`.

## 1. Execute approved actions

For each `company/approvals/*.md` with `status: approved` and `executed: false`, one at a time:
1. Check its level. Level 3 is never executed by an agent: set `status: done`, `executed: true`, and write "owner action required" with the steps.
2. Do exactly what "Ready-to-run" says, nothing more. The gate hook allows it while the file is approved and not executed.
3. Right after: set `executed: true` and `status: done` (or `failed` plus the error), and fill in "Result".

## 2. Learn from decisions

For each approval with `status: rejected` or `changes` and no `logged: true` line: add a row to `company/kaizen/log.md` with the owner's reason, add `logged: true` to the file's frontmatter, and for `changes`, move the task back to `todo` in the backlog with the reason in notes.

## 3. Plan

1. Read `company/goals.md` and `company/backlog.md`.
2. If fewer than 3 tasks are `todo`, add tasks for the most important active goal: one department per task, with acceptance criteria that can be checked. If there are no goals, add one task for trend-analyst: "propose 3 goals with metrics for the owner".
3. Pick up to 3 `todo` tasks, respecting the WIP limits in the policy and the focus argument. Set them to `doing`.

## 4. Dispatch

Start one Agent call per picked task, all in one message so they run in parallel. Use `subagent_type: ai-company:<department>` and this brief:

```
TASK: <id> — <task>
GOAL: <goal and metric>
ACCEPTANCE: <criteria>
CONTEXT: <relevant files, earlier attempts, owner notes>
LIMITS: <budget, deadline>
```

## 5. Review (quality gate)

For each report, check that the FILES exist and meet ACCEPTANCE. Open them; do not trust the summary. If it falls short, send one retry with exact notes. If it still falls short, mark the task `blocked`.

## 6. Record

1. Backlog: `done`, `waiting-approval` (with the approval path) or `blocked` (with the reason).
2. Kaizen log: one row per task with the agent's KAIZEN line.
3. Report `company/reports/<YYYY-MM-DD-HHmm>.md`: decisions needed (approval paths first), done, blocked, next cycle, credits used.
4. Commit and push the HQ state: `git add company && git commit -m "company: cycle <date>" && git push`.

## 7. Tell the owner

Five lines at most: how many approvals wait (with paths), what finished, what is blocked, and the next step.
