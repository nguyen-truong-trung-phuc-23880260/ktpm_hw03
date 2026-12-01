import { test, expect, openArticle, INTERNAL_LEAK } from './_helpers';

// TC-COMMENT-009 | FR-COMMENT-15 | error guessing (HTTP method misuse) – only GET requests are sent
test('TC-COMMENT-009: Comment routes accept POST only (GET /comments and /comments/<id> are not usable)', {
  annotation: [{ type: 'requirement', description: 'FR-COMMENT-15' }],
  tag: '@read-only',
}, async ({ page }) => {
  const before = (await openArticle(page, 1, 1)).comments.map((c) => c.id);

  for (const url of ['/comments', '/comments/1']) {
    await test.step(`GET ${url}`, async () => {
      const res = await page.goto(url);
      expect.soft([404, 405], `${url}: status must be 404 or 405 (got ${res?.status()})`).toContain(res?.status());
      expect.soft(INTERNAL_LEAK.test(await page.content()), `${url}: no internal details`).toBe(false);
    });
  }

  await test.step('No data changed', async () => {
    const after = (await openArticle(page, 1, 1)).comments.map((c) => c.id);
    expect.soft(after, 'page 1 of article 1 unchanged').toEqual(before);
  });
});
