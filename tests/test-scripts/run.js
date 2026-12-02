#!/usr/bin/env node
/**
 * Runner: choose the build to test against.
 *
 *   node tests/test-scripts/run.js --build=buggy|fixed|both [--area=functional|gui|usability|security|performance] [--allow-writes] [-- <extra playwright args>]
 *   (--area defaults to functional)
 *
 * Examples
 *   node tests/test-scripts/run.js --build=fixed
 *   node tests/test-scripts/run.js --build=buggy --allow-writes
 *   node tests/test-scripts/run.js --build=fixed -- -g "TC-NAV"
 *
 * --allow-writes enables the tests that POST/DELETE comments on the shared SUT (functional TC-COMMENT-001..005, usability TC-USA-003 and TC-USA-004).
 * Without it they are reported as skipped (Rule R-02: writes need the student's explicit go-ahead).
 */
const { spawnSync } = require('child_process');

const argv = process.argv.slice(2);
let build = '';
let area = 'functional';
let allowWrites = false;
const passthrough = [];
let rest = false;
for (const a of argv) {
  if (rest) passthrough.push(a);
  else if (a === '--') rest = true;
  else if (a.startsWith('--build=')) build = a.slice('--build='.length).toLowerCase();
  else if (a.startsWith('--area=')) area = a.slice('--area='.length).toLowerCase();
  else if (a === '--allow-writes') allowWrites = true;
  else passthrough.push(a);
}

if (!/^[a-z]+$/.test(area)) {
  console.error('--area must be a folder name under tests/test-scripts (e.g. functional, gui)');
  process.exit(2);
}
const builds = build === 'both' ? ['buggy', 'fixed'] : [build];
if (!builds.every((b) => b === 'buggy' || b === 'fixed')) {
  console.error('Usage: node tests/test-scripts/run.js --build=buggy|fixed|both [--allow-writes] [-- <playwright args>]');
  process.exit(2);
}

let exit = 0;
for (const b of builds) {
  console.log(`\n=== Running ${area} tests against the ${b.toUpperCase()} build${allowWrites ? ' (writes allowed)' : ''} ===`);
  const env = { ...process.env, BUILD: b, AREA: area, ALLOW_WRITES: allowWrites ? '1' : '0' };
  const isWin = process.platform === 'win32';
  const r = spawnSync(isWin ? 'npx.cmd' : 'npx', ['playwright', 'test', ...passthrough], {
    stdio: 'inherit',
    env,
    shell: isWin,
  });
  if (r.status !== 0) exit = r.status ?? 1;
}
process.exit(exit);
