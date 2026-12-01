import { test, expect, ALLOW_WRITES, WRITE_SKIP_MSG, openArticle, annotate } from './_helpers';

// TC-COMMENT-002 | FR-COMMENT-03 | EP (valid / empty / whitespace) + error guessing (bypass client validation)
// WRITES to the shared SUT only if the server wrongly accepts the input: needs --allow-writes (Rule R-02).
// Any empty/whitespace comment created by this test (id above the baseline) is removed again.
test('TC-COMMENT-002: Empty and whitespace-only comments are rejected by the browser and by the server', {
  annotation: [{ type: 'requirement', description: 'FR-COMMENT-03' }],
  tag: '@write',
}, async ({ page }, testInfo) => {
  test.skip(!ALLOW_WRITES, WRITE_SKIP_MSG);
  const baseline = (await openArticle(page, 1, 1)).comments;
  const baseTop = Math.max(...baseline.map((c) => c.id));
  const baseIds = baseline.map((c) => c.id);

  await test.step('Browser blocks the empty submit', async () => {
    await page.goto('/articles/1');
    const input = page.getByPlaceholder('Comment');
    await input.fill('');
    await page.getByRole('button', { name: 'Post' }).click();
    expect.soft(await input.evaluate((el: HTMLInputElement) => el.validity.valueMissing), 'required message shown').toBe(true);
    await expect.soft(page, 'no navigation').toHaveURL(/\/articles\/1$/);
  });

  await test.step('Whitespace-only via the form', async () => {
    await page.goto('/articles/1');
    await page.getByPlaceholder('Comment').fill('   ');
    await page.getByRole('button', { name: 'Post' }).click();
    await page.waitForLoadState('load');
  });
  await test.step('Direct POST: empty and whitespace-only (client validation bypassed)', async () => {
    for (const comment of ['', '   ']) {
      const r = await page.request.post('/comments', { form: { comment, articleId: '1' }, maxRedirects: 0 });
      annotate(testInfo, 'observation', `POST comment="${comment}" → HTTP ${r.status()}`);
    }
  });

  const after = (await openArticle(page, 1, 1)).comments;
  const created = after.filter((c) => c.id > baseTop);
  try {
    expect.soft(created.map((c) => c.id), 'server must not store empty / whitespace-only comments').toEqual([]);
    expect.soft(after.map((c) => c.id)).toEqual(baseIds);
  } finally {
    // clean up only what this test created (id above the baseline AND blank text)
    for (const c of created.filter((c) => c.text === '')) {
      page.once('dialog', (d) => d.accept());
      await page.locator(`form[action="/comments/${c.id}"] button`).click();
      await page.waitForLoadState('load');
      await page.goto('/articles/1');
    }
  }
});
