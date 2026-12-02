import { test, expect, annotate, VIEWPORTS } from './_helpers';
import type { Page } from '@playwright/test';

// TC-GUI-003 | NFR-GUI-06 | Checklist (overlap) + viewport matrix
const PAGES = ['/', '/articles/1', '/register', '/login', '/no-such-page'];
const VPS = [VIEWPORTS.mobile, VIEWPORTS.tablet, VIEWPORTS.desktop];
const FIRST = 'h1, h2, .alert, .thumbnail';

async function geometry(page: Page) {
  return page.evaluate((sel) => {
    window.scrollTo(0, 0);
    const nav = document.querySelector('#custom-bootstrap-menu')!.getBoundingClientRect();
    const first = document.querySelector(sel)!.getBoundingClientRect();
    return { navBottom: Math.round(nav.bottom), firstTop: Math.round(first.top) };
  }, FIRST);
}

test('TC-GUI-003: Fixed navbar does not cover page content', {
  annotation: [{ type: 'requirement', description: 'NFR-GUI-06' }],
  tag: '@read-only',
}, async ({ page }, testInfo) => {
  for (const vp of VPS) {
    await page.setViewportSize(vp);
    for (const url of PAGES) {
      await test.step(`${vp.width}px ${url}`, async () => {
        await page.goto(url);
        const g = await geometry(page);
        annotate(testInfo, 'observation', `${vp.width}px ${url}: navbar bottom ${g.navBottom}, first content top ${g.firstTop}`);
        expect.soft(g.firstTop, `${vp.width}px ${url}: first content starts below the navbar`).toBeGreaterThanOrEqual(g.navBottom);
      });
    }
  }

  await test.step('375px: open hamburger, title not hidden', async () => {
    await page.setViewportSize(VIEWPORTS.mobile);
    await page.goto('/articles/1');
    await page.locator('button.navbar-toggle').click();
    await page.waitForTimeout(500); // Bootstrap collapse animation
    const g = await geometry(page);
    // Case step 3 expects the open menu not to hide the title. Assumed expectation: Bootstrap 3 normally lets an open
    // fixed navbar overlay content, so a failure here may be a convention mismatch rather than a defect: the student decides.
    expect.soft(g.firstTop, 'title stays below the open menu').toBeGreaterThanOrEqual(g.navBottom);
  });
});
