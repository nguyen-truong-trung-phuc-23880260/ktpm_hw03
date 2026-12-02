import { test, expect, ALLOW_WRITES, WRITE_SKIP_MSG, openArticle, deleteOwnCommentAnyPage } from './_helpers';

// TC-USA-003 | NFR-USA-04 | H1 use-case | WRITES to the shared SUT (Rule R-02): needs --allow-writes.
// One comment is posted on article 2 and deleted again in `finally`; only [HW03-TC-USA-003] data is touched.
const TEXT = '[HW03-TC-USA-003] usability feedback check';

test('TC-USA-003: Feedback after posting a comment', {
  annotation: [{ type: 'requirement', description: 'NFR-USA-04' }],
  tag: '@write',
}, async ({ page }) => {
  test.skip(!ALLOW_WRITES, WRITE_SKIP_MSG);
  try {
    await page.goto('/articles/2');
    await page.getByPlaceholder('Comment').fill(TEXT);
    await page.getByRole('button', { name: 'Post' }).click();
    await page.waitForLoadState('load');

    // What the user sees right after the submit, without navigating further.
    await expect.soft(page, 'user stays on article 2').toHaveURL(/\/articles\/2(\?.*)?$/);
    const visibleNow = await page.locator('ul.list-unstyled > li', { hasText: TEXT }).count();
    const confirmation = await page.locator('.alert-success, .alert-info, [role="status"]').count();
    expect.soft(
      visibleNow > 0 || confirmation > 0,
      `the new comment is visible on the page shown after posting (found ${visibleNow}) or a confirmation message is shown (found ${confirmation})`,
    ).toBe(true);
    // Also record where the comment really is, to help the student judge (not asserted).
    const p1 = (await openArticle(page, 2, 1)).comments.some((c) => c.text === TEXT);
    test.info().annotations.push({ type: 'observation', description: `comment on page 1 of article 2: ${p1}` });
  } finally {
    await deleteOwnCommentAnyPage(page, 2, '[HW03-TC-USA-003]');
  }
});
