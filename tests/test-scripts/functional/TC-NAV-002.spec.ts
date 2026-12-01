import { test, expect } from './_helpers';

// TC-NAV-002 | FR-NAV-02 | decision table (page → highlighted item) + error guessing for query strings
const CASES: { id: string; url: string; active: string | null }[] = [
  { id: 'A', url: '/', active: 'Home' },
  { id: 'B', url: '/register', active: 'Register' },
  { id: 'C', url: '/login', active: 'Login' },
  { id: 'D1', url: '/articles/1', active: null },
  { id: 'D2', url: '/no-such-page', active: null },
  { id: 'E1', url: '/articles/1?page=2', active: null },
  { id: 'E2', url: '/?x=1', active: 'Home' }, // assumed expectation: highlight follows the path, not the query
];

test('TC-NAV-002: Active menu item is highlighted for the current page only', {
  annotation: [{ type: 'requirement', description: 'FR-NAV-02' }],
  tag: '@read-only',
}, async ({ page }) => {
  for (const c of CASES) {
    await test.step(`Case ${c.id}: ${c.url}`, async () => {
      await page.goto(c.url);
      const active = (await page.locator('#mainMenu li.active').allInnerTexts()).map((t) => t.trim());
      expect.soft(active, `${c.url}: highlighted item(s)`).toEqual(c.active ? [c.active] : []);
    });
  }
});
