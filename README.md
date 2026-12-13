# ai-company

A Claude Code plugin that runs a business as a team of AI agents. A **CEO** plans the work and dispatches it to ten **departments**. Every outward action waits for **your approval**, and a weekly **kaizen** review improves the team.

| Component | What it does |
|---|---|
| `agents/ceo.md` | Main agent: `claude --agent ai-company:ceo` |
| 10 department agents | engineer, data-scientist, marketing, content-creator, trend-analyst, security, customer-support, sales, finance-analyst, ops |
| `/ai-company:run` | One work cycle: execute approved actions, plan, dispatch, review, report |
| `/ai-company:goal` | Add a goal and break it into tasks |
| `/ai-company:approve` | Review the approval queue and approve, reject or request changes |
| `/ai-company:standup` | Short status report |
| `/ai-company:kaizen` | Weekly PDCA review that proposes playbook changes |
| `hooks/gate.mjs` | Blocks send, publish, deploy, push and similar actions unless you approved them |

## How approval works

Agents do everything internally: research, drafts, code on branches, designs. Anything that leaves the company becomes a file in `company/approvals/`. You approve it with `/ai-company:approve`, and the next step executes it. Money, contracts and accounts stay with you: the agents prepare the steps and you do them yourself.

The gate is active only in a repo that has `company/charter.md`. Other projects are unaffected.

## Setup

1. Create a **private** repo for the company HQ (for example `aigato-hq`). Business plans should not live in the public product repo.
2. Install the plugin. Run it locally while testing:
   ```
   claude --plugin-dir /path/to/ai-company
   ```
   Or, after pushing this repo to GitHub:
   ```
   /plugin marketplace add serdarabdyyevwork-hue/ai-company
   /plugin install ai-company@ai-company
   ```
3. In the HQ repo, run `/ai-company:run`. It creates `company/`. For Aigato, copy `examples/aigato-charter.md` to `company/charter.md` first.
4. Add a goal: `/ai-company:goal reach 1000 weekly users by June`.

## 24/7 with your laptop off

Commit `.claude/settings.json` to the HQ repo so cloud sessions load the plugin:

```json
{
  "extraKnownMarketplaces": {
    "ai-company": { "source": { "source": "github", "repo": "serdarabdyyevwork-hue/ai-company" } }
  },
  "enabledPlugins": { "ai-company@ai-company": true }
}
```

Then create cloud scheduled tasks with `/schedule` on the HQ repo:
- every 4 hours: `/ai-company:run`
- Mondays 09:00: `/ai-company:kaizen`

Each cloud run commits its state to the HQ repo, and approvals wait there until you open `/ai-company:approve` from any device. Check that the connectors you need (Gmail, Canva and others) are available in cloud sessions. Departments that lack one work offline and say so in the report.

## Test the gate

```
node hooks/gate.test.mjs
```

## License

MIT
