---
name: kaizen
description: Run the weekly ai-company kaizen (PDCA) review — measure each department, find the top wastes with 5 whys, and propose playbook changes for owner approval; check last week's changes worked. Use when the owner says "kaizen", "retrospective", "improve the team", "/ai-company:kaizen", or on the weekly schedule.
---

# Weekly kaizen (Plan, Do, Check, Act)

Load `ai-company:company-policy`.

## Check (measure the last 7 days)

From `company/kaizen/log.md`, the backlog and the approvals, compute per department: tasks done, first-try pass rate (CEO review), owner approval rate, retries, blocked count, and median days waiting for approval. Compare with last week's `company/kaizen/<week>.md` if it exists.

## Find causes

Take the 3 biggest problems by cost (redone work, rejections, waiting, tool failures). For each, write 5 whys from the log's real rows. Stop at a cause the team can change.

## Plan (propose improvements)

For each cause, write one small change to a playbook file `company/playbooks/<department>.md` or `company/playbooks/processes/<name>.md`, as a diff with the expected metric change. Save it as `company/kaizen/proposals/<date>-<n>.md`, and create a level-1 approval request whose "Ready-to-run" is that diff.

## Act on last week

If last week's approved changes did not move their metric, propose reverting them.

## Record

Write `company/kaizen/<YYYY>-W<week>.md` with the metrics table, causes, proposals and the result of last week's changes. Commit and push. Tell the owner in 5 lines.
