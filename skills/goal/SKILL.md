---
name: goal
description: Add a business goal to the ai-company and break it into department tasks. Use when the owner says "new goal", "I want to reach…", "/ai-company:goal", or describes an outcome they want the company to work toward.
argument-hint: "<goal in plain words>"
---

# Add a goal

1. Turn the owner's words into one row of `company/goals.md`: goal, metric, target, deadline, status `active`. If the metric or deadline is unclear and the owner is present, ask one short question with a suggested default. Otherwise use the default and say so.
2. Break it into 3–7 backlog rows in `company/backlog.md`. Each row has one department, a task small enough for one cycle, and acceptance criteria that can be checked. Order them so research and data come first and outward actions come last.
3. Show the owner the goal and task table, and ask whether to run a cycle now (`/ai-company:run`).
