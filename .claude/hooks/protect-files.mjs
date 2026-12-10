// PreToolUse: block edits to secrets, the lockfile and applied migrations.
import { readFileSync } from 'node:fs';

const input = JSON.parse(readFileSync(0, 'utf8'));
const file = (input.tool_input?.file_path ?? '').replaceAll('\\', '/');

const rules = [
  [/\/\.env(\.local)?$/, 'secrets file: ask the user to edit it'],
  [/\/pnpm-lock\.yaml$/, 'lockfile: use pnpm add/remove'],
  [/\/prisma\/migrations\//, 'applied migration: create a new one with db:migrate'],
];
const hit = rules.find(([pattern]) => pattern.test(file));

if (hit) {
  console.error(`Blocked ${file} (${hit[1]})`);
  process.exit(2); // exit code 2 blocks the tool call and shows stderr to Claude
}
