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

// Test area (folder under tests/test-scripts/). Set by run.js --area=<area>; default keeps the original functional behaviour.
const AREAS = ['functional', 'gui', 'usability', 'security', 'performance'];
const area = (process.env.AREA ?? 'functional').toLowerCase();
if (!AREAS.includes(area)) {
  throw new Error(`AREA must be one of ${AREAS.join(', ')} (got "${process.env.AREA ?? ''}").`);
}

// Evidence of a run goes to tests/test-runs/<build>-build/evidence/ (buggy-build | fixed-build).
const evidenceDir = `tests/test-runs/${build}-build/evidence`;
// Report/results files of non-functional areas get an area suffix so they never overwrite the functional run's files.
const suffix = area === 'functional' ? '' : `-${area}`;

export default defineConfig({
  testDir: `./tests/test-scripts/${area}`,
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
    ['html', { outputFolder: `${evidenceDir}/playwright-report-${build}${suffix}`, open: 'never' }],
    ['json', { outputFile: `${evidenceDir}/results-${build}${suffix}.json` }],
  ],
  use: {
    baseURL: BUILDS[build],
    viewport: { width: 1280, height: 800 },
    trace: 'retain-on-failure',
    // Screenshots are taken by the `evidence` fixture in functional/_helpers.ts with the project's naming scheme.
    screenshot: 'off',
  },
  metadata: { build, area, baseURL: BUILDS[build] },
});
