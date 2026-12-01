import { test, expect } from './_helpers';

// TC-REGISTER-001 | FR-REGISTER-01, FR-REGISTER-02 | use-case + checklist
test('TC-REGISTER-001: Register page is reachable and shows only an "under construction" message', {
  annotation: [{ type: 'requirement', description: 'FR-REGISTER-01, FR-REGISTER-02' }],
  tag: '@read-only',
}, async ({ page }) => {
  await page.goto('/');
  const [res] = await Promise.all([
    page.waitForResponse((r) => new URL(r.url()).pathname === '/register' && r.request().isNavigationRequest()),
    page.locator('#mainMenu a', { hasText: 'Register' }).click(),
  ]);
  expect.soft(res.status(), 'GET /register status').toBe(200);
  await expect.soft(page).toHaveURL(/\/register$/);
  await expect.soft(page.locator('h1')).toHaveText('Register');
  await expect.soft(page.locator('body')).toContainText(/under construction/i);
  await expect.soft(page.locator('#mainMenu li.active'), 'Register menu item highlighted').toHaveText(/Register/);
  await expect.soft(page.locator('form, input, textarea, select, button:not(.navbar-toggle)'), 'no registration form / field / button').toHaveCount(0);
});
