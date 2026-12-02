import { defineConfig } from '@playwright/test';

/**
 * HW03 Playwright config.
 * The build under test is chosen with the BUILD environment variable (buggy | fixed).
 * Use `npm run test:buggy` / `npm run test:fixed` (or `node tests/test-scripts/run.js --build=<build>`),
 * which set BUILD for you on Windows, macOS and Linux.
 * Only the two hosts allowed by CLAUDE.md §9 can be targeted – there is deliberately no URL override.
 */
const BUILDS: Record<string, string> = {
  buggy: 'https://nodejs1.ttbhanh.com',
  fixed: 'https://nodejs1-fixed.ttbhanh.com',
};

const build = (process.env.BUILD ?? '').toLowerCase();
if (!BUILDS[build]) {
  throw new Error(
    `BUILD must be "buggy" or "fixed" (got "${process.env.BUILD ?? ''}").\n` +
      `Run e.g.:  npm run test:fixed   or   node tests/test-scripts/run.js --build=buggy`,
  );
}

// Evidence of a run goes to tests/test-runs/<build>-build/evidence/ (buggy-build | fixed-build).
const evidenceDir = `tests/test-runs/${build}-build/evidence`;

export default defineConfig({
  // AREA (set by run.js --area=) picks the spec folder under tests/test-scripts; default functional.
  testDir: `./tests/test-scripts/${process.env.AREA || 'functional'}`,
  testMatch: /TC-.*\.spec\.ts/,
  // Low volume on a shared server (CLAUDE.md §9): one worker, no retries (a retry would hide a real failure).
  workers: 1,
  fullyParallel: false,
  retries: 0,
  timeout: 60_000,
  expect: { timeout: 7_000 },
  outputDir: `${evidenceDir}/playwright-output-${build}`,
  reporter: [
    ['list'],
    ['html', { outputFolder: `${evidenceDir}/playwright-report-${build}`, open: 'never' }],
    ['json', { outputFile: `${evidenceDir}/results-${build}.json` }],
  ],
  use: {
    baseURL: BUILDS[build],
    viewport: { width: 1280, height: 800 },
    trace: 'retain-on-failure',
    // Screenshots are taken by the `evidence` fixture in functional/_helpers.ts with the project's naming scheme.
    screenshot: 'off',
  },
  metadata: { build, baseURL: BUILDS[build] },
});
