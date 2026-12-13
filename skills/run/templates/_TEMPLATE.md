---
id: <YYYY-MM-DD>-<task-id>
department: <agent>
level: 1            # 1 reversible, 2 hard to undo, 3 money or legal (owner does it)
status: pending     # pending | approved | rejected | changes | done | failed
executed: false
cost: 0
---

## What
One sentence: the exact action (for example "Send this email to info@hotel.com", "Deploy branch company/T12 to production").

## Why
The goal and metric it moves.

## Ready-to-run
The exact artifact: file paths, final text, the command or tool call, recipients.

## Risk and rollback
What could go wrong, and how to undo it.

## Owner decision
<!-- owner writes the reason here when rejecting or asking for changes -->

## Result
<!-- filled in after execution -->
