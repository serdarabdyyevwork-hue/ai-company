---
name: company-policy
description: Rules of the ai-company plugin — approval levels, what counts as an outward action, the approval-file format, WIP limits, budgets and kaizen principles. Use when running, planning or reviewing ai-company work, or when an agent asks "may I do X without approval?".
---

# ai-company policy

## Approval levels

| Level | Examples | Rule |
|---|---|---|
| 0 Internal | research, analysis, drafts, code on a `company/*` branch, files in `company/` | Do it, no approval |
| 1 Outward, reversible | publish a post, send an email or reply, open a PR on the product repo, create a calendar event | Approval file, owner approves |
| 2 Outward, hard to undo | deploy to production, delete data, DB migration, mass email, change DNS or an account | Approval file with a rollback plan, owner approves |
| 3 Money or legal | spend, ads budget, pricing, contracts, signing up for services, anything with personal data | Approval file with the exact amount and terms. The owner does it themself. |

The `hooks/gate.mjs` hook enforces levels 1–3 in any repo that has `company/charter.md`. It allows an outward action only while some approval file has `status: approved` and `executed: false`. Pushing the HQ repo's own state (`git push`, no force) is allowed.

## Approval file

Path: `company/approvals/<YYYY-MM-DD>-<task-id>.md`. Copy `company/approvals/_TEMPLATE.md`. Status goes `pending`, then `approved` or `rejected` or `changes`, then `done` or `failed`. Only the owner sets `approved`. Agents never edit `status` to approved.

## Flow limits

- Work in progress: at most 5 tasks `doing` at once, at most 2 per department.
- Per cycle: at most 3 new tasks dispatched, at most 1 retry per task.
- Paid generation (image, video, voice): stay under `budget.credits_per_cycle` in the charter.
- A task without acceptance criteria is not started. Send it back to planning.

## Kaizen principles

- Small daily improvements beat big rewrites. Each cycle logs one lesson per task in `company/kaizen/log.md`.
- Every owner rejection is a free lesson. Log its reason word for word.
- Find the cause with 5 whys before changing anything. Change the process (a playbook), not just the output.
- Watch for the 7 wastes in AI work: redone tasks, waiting for approval too long, unused output, too many tasks at once, over-polish, missing information, tool failures.
- Every improvement is measured: before, after, the metric.

## Connectors

See `references/connectors.md` for which department uses which service.
