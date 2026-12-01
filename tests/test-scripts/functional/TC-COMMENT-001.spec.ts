import { test, expect, ALLOW_WRITES, WRITE_SKIP_MSG, openArticle, deleteOwnComment } from './_helpers';

// TC-COMMENT-001 | FR-COMMENT-02, -06, -13 | use-case (main flow) + state transition (page 1 before/after)
// WRITES to the shared SUT (Rule R-02): needs --allow-writes. The comment is deleted again at the end
// (the manual TC keeps it for TC-COMMENT-005; here every script is self-contained).
const TEXT = '[HW03-TC-COMMENT-001] Test comment 1';

test('TC-COMMENT-001: Post a valid comment: it appears first on the right article and pushes older ones to the next page', {
  annotation: [{ type: 'requirement', description: 'FR-COMMENT-02, FR-COMMENT-06, FR-COMMENT-13' }],
  tag: '@write',
}, async ({ page }) => {
  test.skip(!ALLOW_WRITES, WRITE_SKIP_MSG);
  try {
    const p1 = (await openArticle(page, 1, 1)).comments; // A, B, C
    const p2 = (await openArticle(page, 1, 2)).comments; // D, ...
    expect(p1.length, 'precondition: page 1 is full').toBe(3);
    const art2Before = (await openArticle(page, 2)).comments.map((c) => c.id);

    await page.goto('/articles/1');
    await page.getByPlaceholder('Comment').fill(TEXT);
    await page.getByRole('button', { name: 'Post' }).click();

    await expect.soft(page, 'lands on article 1').toHaveURL(/\/articles\/1(\?.*)?$/);
    const after1 = (await openArticle(page, 1, 1)).comments;
    expect.soft(after1[0]?.text, 'new comment is first').toBe(TEXT);
    expect.soft(after1[0]?.date, 'new comment has a date-time').not.toBe('');
    expect.soft(after1[0]?.articleId).toBe('1');
    expect.soft(after1.slice(1).map((c) => c.id), 'page 1 = new, A, B').toEqual([p1[0].id, p1[1].id]);
    const after2 = (await openArticle(page, 1, 2)).comments;
    expect.soft(after2[0]?.id, 'page 2 starts with C').toBe(p1[2].id);
    expect.soft(after2[1]?.id, 'then D').toBe(p2[0]?.id);

    const art2After = (await openArticle(page, 2)).comments;
    expect.soft(art2After.map((c) => c.id), 'article 2 unchanged').toEqual(art2Before);
    expect.soft(art2After.some((c) => c.text === TEXT)).toBe(false);
  } finally {
    await deleteOwnComment(page, 1, '[HW03-TC-COMMENT-001]');
  }
});
