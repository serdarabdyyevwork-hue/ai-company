// Approval gate: blocks outward actions in a company HQ repo unless the owner approved one.
// Active only when <cwd>/company/charter.md exists, so other projects are untouched.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTWARD_BASH = /\b(git\s+(-C\s+\S+\s+)?push|vercel\s+(deploy|--prod|promote)|wrangler\s+(deploy|publish)|npm\s+publish|gh\s+(pr\s+merge|release\s+create|repo\s+(create|delete|edit))|curl\s+[^|]*-X\s*(POST|PUT|DELETE|PATCH))\b/i;
const OUTWARD_MCP = /(send_message|send_email|__reply$|__forward$|publish|deploy|post_publish|create_event|update_event|delete|trash|share_|update_.*sharing|apply_migration|execute_sql|graphql_mutation|meta_ads_write|outbound_call|submit_batch_call|_purchase|checkout)/i;
// Plain `git push` of the HQ repo itself (state sync) is allowed; force pushes never are.
const HQ_SYNC = /^\s*git\s+push(\s+(origin|-u))*(\s+[\w./:-]+)?\s*$/;

export function isApprovedPending(dir) {
  if (!existsSync(dir)) return false;
  return readdirSync(dir).filter(f => f.endsWith('.md') && !f.startsWith('_')).some(f => {
    const t = readFileSync(join(dir, f), 'utf8');
    // A trailing "# ..." comment is allowed: the approval template keeps one on the status line.
    return /^status:\s*approved\s*(#.*)?$/m.test(t) && /^executed:\s*false\s*(#.*)?$/m.test(t);
  });
}

export function decide(input) {
  const cwd = input.cwd || process.cwd();
  if (!existsSync(join(cwd, 'company', 'charter.md'))) return { allow: true };
  const name = input.tool_name || '';
  const cmd = (input.tool_input && input.tool_input.command) || '';
  let outward = false;
  if (name === 'Bash') {
    if (/\bgit\s+push\b.*(--force|\s-f\b)/.test(cmd)) return { allow: false, reason: 'Force push is never allowed by ai-company.' };
    if (HQ_SYNC.test(cmd)) return { allow: true };
    outward = OUTWARD_BASH.test(cmd);
  } else if (name.startsWith('mcp__')) {
    outward = OUTWARD_MCP.test(name);
  }
  if (!outward) return { allow: true };
  if (isApprovedPending(join(cwd, 'company', 'approvals'))) return { allow: true };
  return { allow: false, reason: `ai-company gate: "${name}" is an outward action. Write an approval request in company/approvals/ and wait for the owner (/ai-company:approve).` };
}

if (process.argv[1] && process.argv[1].endsWith('gate.mjs')) {
  let raw = '';
  process.stdin.on('data', c => (raw += c));
  process.stdin.on('end', () => {
    let input = {};
    try { input = JSON.parse(raw || '{}'); } catch { process.exit(0); } // unparseable input: do not block unrelated work
    const d = decide(input);
    if (!d.allow) { process.stderr.write(d.reason + '\n'); process.exit(2); }
    process.exit(0);
  });
}
