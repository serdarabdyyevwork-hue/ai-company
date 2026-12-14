// Run: node hooks/gate.test.mjs
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { decide } from './gate.mjs';

const hq = mkdtempSync(join(tmpdir(), 'hq-'));
mkdirSync(join(hq, 'company', 'approvals'), { recursive: true });
writeFileSync(join(hq, 'company', 'charter.md'), '# charter');
const other = mkdtempSync(join(tmpdir(), 'other-'));
const bash = (cwd, command) => decide({ cwd, tool_name: 'Bash', tool_input: { command } });
const mcp = (cwd, tool_name) => decide({ cwd, tool_name, tool_input: {} });

assert.equal(bash(other, 'vercel deploy --prod').allow, true, 'inactive outside HQ');
assert.equal(bash(hq, 'git status').allow, true);
assert.equal(bash(hq, 'git push').allow, true, 'HQ state sync');
assert.equal(bash(hq, 'git push origin main').allow, true);
assert.equal(bash(hq, 'git push --force').allow, false);
assert.equal(bash(hq, 'git -C ../istanbul-rota push').allow, false);
assert.equal(bash(hq, 'vercel deploy --prod').allow, false);
assert.equal(mcp(hq, 'mcp__gmail__send_message').allow, false);
assert.equal(mcp(hq, 'mcp__gmail__create_draft').allow, true, 'drafts are fine');
assert.equal(mcp(hq, 'mcp__gmail__search_threads').allow, true);

writeFileSync(join(hq, 'company', 'approvals', 'a.md'), '---\nstatus: approved\nexecuted: false\n---\n');
assert.equal(mcp(hq, 'mcp__gmail__send_message').allow, true, 'approved pending unlocks');
// The real template, filled in the way the approve skill does it, must unlock too (its status line keeps a comment).
const tpl = readFileSync(new URL('../skills/run/templates/_TEMPLATE.md', import.meta.url), 'utf8');
const approvedTpl = tpl.replace(/^status:\s*pending/m, 'status: approved');
assert.notEqual(approvedTpl, tpl, 'template has a status line');
writeFileSync(join(hq, 'company', 'approvals', 'a.md'), approvedTpl);
assert.equal(bash(hq, 'vercel deploy --prod').allow, true, 'approved template (comment kept) unlocks');
writeFileSync(join(hq, 'company', 'approvals', 'a.md'), tpl);
assert.equal(bash(hq, 'vercel deploy --prod').allow, false, 'pending template does not unlock');
writeFileSync(join(hq, 'company', 'approvals', 'a.md'), '---\nstatus: done\nexecuted: true\n---\n');
assert.equal(bash(hq, 'vercel deploy --prod').allow, false, 'executed approval no longer unlocks');
console.log('gate: all tests passed');
