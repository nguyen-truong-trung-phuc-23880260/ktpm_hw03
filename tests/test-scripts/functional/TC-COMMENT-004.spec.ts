import { test, expect, ALLOW_WRITES, WRITE_SKIP_MSG, openArticle, deleteOwnComment } from './_helpers';

// TC-COMMENT-004 | FR-COMMENT-05 | EP on character classes (markup, quotes, emoji, diacritics) – harmless payloads only
// WRITES to the shared SUT (Rule R-02): needs --allow-writes. Created comments are deleted at the end.
const SAMPLES = [
  { label: 'markup / quotes', text: `[HW03-TC-COMMENT-004] <b>bold</b> & "q" 'q'` },
  { label: 'emoji', text: '[HW03-TC-COMMENT-004] 😀👍' },
  { label: 'Vietnamese', text: '[HW03-TC-COMMENT-004] Kiểm thử phần mềm – Hà Nội' },
];

test('TC-COMMENT-004: Special characters, emoji and Vietnamese text are stored and shown literally', {
  annotation: [{ type: 'requirement', description: 'FR-COMMENT-05' }],
  tag: '@write',
}, async ({ page }) => {
  test.skip(!ALLOW_WRITES, WRITE_SKIP_MSG);
  try {
    for (const s of SAMPLES) {
      await test.step(s.label, async () => {
        await page.goto('/articles/1');
        await page.getByPlaceholder('Comment').fill(s.text);
        await page.getByRole('button', { name: 'Post' }).click();
        await page.waitForLoadState('load');

        const shown = (await openArticle(page, 1, 1)).comments[0];
        expect.soft(shown?.text, `${s.label}: displayed exactly as typed`).toBe(s.text);
        if (s.label.startsWith('markup')) {
          await expect.soft(
            page.locator('div[style*="word-wrap"]').first().locator('b'),
            '<b> must be text, not rendered bold',
          ).toHaveCount(0);
        }
        await page.reload();
        const reloaded = (await openArticle(page, 1, 1)).comments[0];
        expect.soft(reloaded?.text, `${s.label}: unchanged after reload`).toBe(s.text);
      });
    }
  } finally {
    await deleteOwnComment(page, 1, '[HW03-TC-COMMENT-004]'); // removes every matching comment of ours
  }
});
