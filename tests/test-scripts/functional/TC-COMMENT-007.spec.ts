import { test, expect, openArticle, getComments, walkPages, pagerItemState, pagerLocator } from './_helpers';

// TC-COMMENT-007 | FR-COMMENT-01, -09, -10 | use-case + BVA on page position – read-only
// Note: the live data contains comments with empty text (written by other testers), so "has text" is not asserted;
// the date-time and ordering are.
test('TC-COMMENT-007: Comment list is scoped per article, newest first, with correct 3-per-page paging', {
  annotation: [{ type: 'requirement', description: 'FR-COMMENT-01, FR-COMMENT-09, FR-COMMENT-10' }],
  tag: '@read-only',
}, async ({ page }) => {
  await test.step('Article 1 page 1: max 3, date-time, newest first, pager', async () => {
    const { comments } = await openArticle(page, 1, 1);
    expect.soft(comments.length, 'max 3 comments on a page').toBeLessThanOrEqual(3);
    expect.soft(comments.length, 'page 1 not empty').toBeGreaterThan(0);
    for (const c of comments) expect.soft(c.date, `comment ${c.id} has a date-time`).not.toBe('');
    const ids = comments.map((c) => c.id);
    expect.soft(ids, 'ids descending (newest first)').toEqual([...ids].sort((a, b) => b - a));
    await expect.soft(pagerLocator(page), 'pager shown').toHaveCount(1);
    expect.soft(await pagerItemState(page, 'Prev'), 'Prev disabled on page 1').toBe('disabled');
  });

  await test.step('Next / number / Prev links', async () => {
    const p1 = (await openArticle(page, 1, 1)).comments;
    await page.locator('a[href^="?page="]', { hasText: /^Next$/ }).click();
    await expect.soft(page).toHaveURL(/page=2$/);
    const p2 = await getComments(page);
    expect.soft(Math.max(...p2.map((c) => c.id)), 'page 2 is older than page 1').toBeLessThan(Math.min(...p1.map((c) => c.id)));
    await page.locator('a[href="?page=3"]', { hasText: /^3$/ }).click();
    await expect.soft(page, 'number link opens that page').toHaveURL(/page=3$/);
    await page.locator('a[href^="?page="]', { hasText: /^Prev$/ }).click();
    await expect.soft(page, 'Prev goes back exactly one page').toHaveURL(/page=2$/);
  });

  await test.step('Walk all pages: no repeat, no skip, last page state', async () => {
    const { pages, last } = await walkPages(page, 1);
    expect.soft(last, 'article 1 has at least 4 pages (precondition)').toBeGreaterThanOrEqual(4);
    const all = pages.flat().map((c) => c.id);
    expect.soft(new Set(all).size, 'no comment repeated across pages').toBe(all.length);
    expect.soft(all, 'strictly newest-first across pages').toEqual([...all].sort((a, b) => b - a));
    pages.slice(0, -1).forEach((p, i) => expect.soft(p.length, `page ${i + 1} is full (3)`).toBe(3));
    await openArticle(page, 1, last);
    expect.soft(await pagerItemState(page, 'Next'), `Next on the last page (${last})`).not.toBe('enabled');
  });

  for (const id of [2, 3, 4, 5]) {
    await test.step(`Article ${id}: own comments only, no pager when one page`, async () => {
      const { comments } = await openArticle(page, id);
      for (const c of comments) expect.soft(c.articleId, `comment ${c.id} belongs to article ${id}`).toBe(String(id));
      if (comments.length <= 3) await expect.soft(pagerLocator(page), `article ${id}: pager hidden`).toHaveCount(0);
    });
  }
});
