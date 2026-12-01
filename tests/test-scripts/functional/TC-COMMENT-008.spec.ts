import { test, expect, openArticle, walkPages, pagerItemState, annotate } from './_helpers';

// TC-COMMENT-008 | FR-COMMENT-11, FR-COMMENT-12 | EP + BVA on the `page` parameter – read-only
test('TC-COMMENT-008: The page parameter: invalid values fall back to page 1, out-of-range values are handled', {
  annotation: [{ type: 'requirement', description: 'FR-COMMENT-11, FR-COMMENT-12' }],
  tag: '@read-only',
}, async ({ page }, testInfo) => {
  const first = (await openArticle(page, 1, 1)).comments.map((c) => c.id);
  const { pages, last } = await walkPages(page, 1);
  annotate(testInfo, 'observation', `last non-empty page N = ${last}`);

  for (const v of ['0', '-1', 'abc', '1.5']) {
    await test.step(`?page=${v} behaves like page 1`, async () => {
      const { res, comments } = await openArticle(page, 1, v);
      expect.soft(res.status(), 'no 5xx').toBeLessThan(500);
      expect.soft(comments.map((c) => c.id), `?page=${v} shows page 1`).toEqual(first);
      expect.soft(await pagerItemState(page, 'Prev'), 'Prev disabled').toBe('disabled');
    });
  }

  await test.step(`Last page ?page=${last}`, async () => {
    const { comments } = await openArticle(page, 1, last);
    expect.soft(comments.map((c) => c.id)).toEqual(pages[last - 1].map((c) => c.id));
    expect.soft(await pagerItemState(page, 'Next'), 'Next not enabled on the last page').not.toBe('enabled');
  });

  for (const v of [last + 1, 999]) {
    await test.step(`Beyond last ?page=${v}`, async () => {
      const { res, comments } = await openArticle(page, 1, v);
      expect.soft(res.status(), 'no 5xx').toBeLessThan(500);
      const lastIds = pages[last - 1].map((c) => c.id);
      const showsLast = comments.length > 0 && comments.map((c) => c.id).join() === lastIds.join();
      const emptyState = comments.length === 0 && /no (more )?comments/i.test(await page.locator('body').innerText());
      expect.soft(showsLast || emptyState, `?page=${v}: shows the last page or a clear "no more comments" state`).toBe(true);
      expect.soft(await pagerItemState(page, 'Next'), `?page=${v}: Next not enabled`).not.toBe('enabled');
    });
  }
});
