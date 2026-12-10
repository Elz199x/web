// PostToolUse: format the file Claude just edited.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const input = JSON.parse(readFileSync(0, 'utf8'));
const file = input.tool_input?.file_path;

if (file && /\.(ts|tsx|js|mjs|css|json)$/.test(file)) {
  const require = createRequire(import.meta.url);
  const prettier = join(dirname(require.resolve('prettier/package.json')), 'bin/prettier.cjs');
  execFileSync(process.execPath, [prettier, '--write', '--ignore-unknown', file], {
    stdio: 'ignore',
  });
}
