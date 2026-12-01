import { test, expect } from './_helpers';

// TC-LOGIN-001 | FR-LOGIN-01, FR-LOGIN-02 | use-case + checklist (no session before/after)
test('TC-LOGIN-001: Login page is reachable, has no form and creates no session', {
  annotation: [{ type: 'requirement', description: 'FR-LOGIN-01, FR-LOGIN-02' }],
  tag: '@read-only',
}, async ({ page, context }) => {
  await page.goto('/');
  expect.soft(await context.cookies(), 'no cookies before').toEqual([]);

  const [res] = await Promise.all([
    page.waitForResponse((r) => new URL(r.url()).pathname === '/login' && r.request().isNavigationRequest()),
    page.locator('#mainMenu a', { hasText: 'Login' }).click(),
  ]);
  expect.soft(res.status(), 'GET /login status').toBe(200);
  await expect.soft(page).toHaveURL(/\/login$/);
  await expect.soft(page.locator('h1')).toHaveText('Login');
  await expect.soft(page.locator('body')).toContainText(/under construction/i);
  await expect.soft(page.locator('form, input, textarea, select, button:not(.navbar-toggle)'), 'no login form / field / button').toHaveCount(0);
  await expect.soft(page.locator('#mainMenu li.active'), 'Login menu item highlighted').toHaveText(/Login/);

  expect.soft(await context.cookies(), 'no cookie after').toEqual([]);
  expect.soft(await page.evaluate(() => document.cookie), 'document.cookie empty').toBe('');
});
