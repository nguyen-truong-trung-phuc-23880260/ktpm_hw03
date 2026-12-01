import { test, expect, ALLOW_WRITES, WRITE_SKIP_MSG, openArticle, deleteOwnComment, annotate } from './_helpers';

// TC-COMMENT-003 | FR-COMMENT-04, FR-COMMENT-14 | BVA on the 255-char limit (254 / 255 / 256)
// WRITES to the shared SUT (Rule R-02): needs --allow-writes. All comments created here are deleted at the end.
const make = (tag: string, total: number) => {
  const prefix = `[HW03-TC-COMMENT-003-${tag}]`;
  return prefix + 'A'.repeat(total - prefix.length);
};

test('TC-COMMENT-003: Comment length boundary (254 / 255 / 256 chars) and long unbroken text wrapping', {
  annotation: [{ type: 'requirement', description: 'FR-COMMENT-04, FR-COMMENT-14' }],
  tag: '@write',
}, async ({ page }, testInfo) => {
  test.skip(!ALLOW_WRITES, WRITE_SKIP_MSG);
  const t254 = make('254', 254), t255 = make('255', 255), t256 = make('256', 256);
  try {
    for (const [label, text] of [['254', t254], ['255', t255]] as const) {
      await test.step(`${label} chars via the form`, async () => {
        await page.goto('/articles/1');
        await page.getByPlaceholder('Comment').fill(text);
        await page.getByRole('button', { name: 'Post' }).click();
        await page.waitForLoadState('load');
        const top = (await openArticle(page, 1, 1)).comments[0];
        expect.soft(top?.text, `${label}-char comment displayed in full`).toBe(text);
      });
    }

    await test.step('Long unbroken text wraps inside its block', async () => {
      await page.goto('/articles/1');
      const block = page.locator('div[style*="word-wrap"]', { hasText: '[HW03-TC-COMMENT-003-255]' }).first();
      const fits = await block.evaluate((el) => el.scrollWidth <= el.clientWidth + 1);
      expect.soft(fits, 'no overflow of the comment block').toBe(true);
      const pageFits = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
      expect.soft(pageFits, 'no horizontal scrolling on the page').toBe(true);
    });

    await test.step('256 chars: browser truncates at 255 when typing', async () => {
      await page.goto('/articles/1');
      const input = page.getByPlaceholder('Comment');
      await input.click();
      await input.pressSequentially(t256);
      const len = await input.evaluate((el: HTMLInputElement) => el.value.length);
      expect.soft(len, 'typed value length capped by maxlength').toBeLessThanOrEqual(255);
      await input.fill('');
    });

    await test.step('256 chars: bypass maxlength with a direct POST', async () => {
      const r = await page.request.post('/comments', { form: { comment: t256, articleId: '1' }, maxRedirects: 0 });
      annotate(testInfo, 'observation', `POST 256 chars → HTTP ${r.status()}`);
      const stored = (await openArticle(page, 1, 1)).comments.find((c) => c.text.startsWith('[HW03-TC-COMMENT-003-256]'));
      if (stored) expect.soft(stored.text.length, 'stored text must not exceed 255 chars').toBeLessThanOrEqual(255);
      annotate(testInfo, 'observation', stored ? `256-char POST stored with ${stored.text.length} chars` : '256-char POST was rejected (not stored)');
    });
  } finally {
    await deleteOwnComment(page, 1, '[HW03-TC-COMMENT-003-');
  }
});
