---
name: standup
description: Give the owner a short ai-company status report — pending approvals, finished work, blocked tasks, goal progress and credits used. Use when the owner asks "status", "standup", "what did the company do", "/ai-company:standup".
---

# Standup

1. `git pull` the HQ repo. Read the newest files in `company/reports/`, the backlog, the goals and the pending approvals.
2. Reply in at most 12 lines:
   - Decisions needed: pending approvals (id, one line each). Put this first.
   - Done since the last standup.
   - Blocked, and what unblocks each item.
   - Goals: metric now vs target.
   - Credits/money used this week.
3. End with the one most useful next action for the owner.
