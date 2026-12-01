import { test, expect, expectNavbarAndFooter } from './_helpers';

// TC-LOGOUT-001 | FR-LOGOUT-01 | checklist (absence of feature) + error guessing
test('TC-LOGOUT-001: There is no logout feature and /logout returns 404', {
  annotation: [{ type: 'requirement', description: 'FR-LOGOUT-01' }],
  tag: '@read-only',
}, async ({ page }) => {
  await page.goto('/');
  await expect.soft(
    page.locator('a, button').filter({ hasText: /log\s?out|sign\s?out/i }),
    'no Logout link/button in navbar or footer',
  ).toHaveCount(0);

  const res = await page.goto('/logout');
  expect.soft(res?.status(), 'GET /logout status').toBe(404);
  await expect.soft(page.locator('.alert'), 'standard not-found page').toContainText(/not found/i);
  await expectNavbarAndFooter(page);
});
