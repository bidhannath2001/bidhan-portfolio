import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

// Keep test discovery cross-platform, including Windows shells that do not expand globs.
const utilsDirectory = fileURLToPath(new URL('../src/utils/', import.meta.url));
const testFiles = readdirSync(utilsDirectory)
  .filter((fileName) => fileName.endsWith('.test.ts'))
  .sort()
  .map((fileName) => path.join(utilsDirectory, fileName));

if (testFiles.length === 0) {
  console.error('No utility test files were found.');
  process.exit(1);
}

const result = spawnSync(
  process.execPath,
  ['--import', 'tsx', '--test', ...testFiles],
  { stdio: 'inherit' },
);

process.exit(result.status ?? 1);
