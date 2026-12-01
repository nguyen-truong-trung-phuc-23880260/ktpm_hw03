import { test, expect, INTERNAL_LEAK, expectNavbarAndFooter } from './_helpers';

// TC-ARTICLE-003 | FR-ARTICLE-05, FR-ARTICLE-06 | EP (invalid ids) + error guessing
test('TC-ARTICLE-003: Invalid article ids give a 404 "not found" page and never a server error', {
  annotation: [{ type: 'requirement', description: 'FR-ARTICLE-05, FR-ARTICLE-06' }],
  tag: '@read-only',
}, async ({ page }) => {
  for (const id of ['0', '6', 'abc', '-1', '1.5']) {
    await test.step(`/articles/${id}`, async () => {
      const res = await page.goto(`/articles/${id}`);
      const status = res?.status() ?? 0;
      expect.soft(status, `/articles/${id}: HTTP status must be 404 (and never 5xx)`).toBe(404);
      await expect.soft(page.locator('.alert'), `/articles/${id}: friendly "not found" message`).toContainText(/not found/i);
      await expectNavbarAndFooter(page);
      expect.soft(INTERNAL_LEAK.test(await page.content()), `/articles/${id}: no stack trace / internal path`).toBe(false);
    });
  }
  await test.step('valid id still works', async () => {
    const res = await page.goto('/articles/1');
    expect.soft(res?.status()).toBe(200);
    await expect.soft(page.locator('section h2').first()).toHaveText('Design Research');
  });
});
