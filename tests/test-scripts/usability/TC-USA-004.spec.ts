import { test, expect, ALLOW_WRITES, WRITE_SKIP_MSG, deleteOwnCommentAnyPage, commentListed } from './_helpers';

// TC-USA-004 | NFR-USA-06 | H5 + state transition | WRITES to the shared SUT (Rule R-02): needs --allow-writes.
// Creates one own comment, cancels the delete prompt (must stay), then confirms (must go). Cleanup in `finally`.
const TEXT = '[HW03-TC-USA-004] delete confirmation check';

test('TC-USA-004: Delete comment is confirmed and cancellable', {
  annotation: [{ type: 'requirement', description: 'NFR-USA-06' }],
  tag: '@write',
}, async ({ page }) => {
  test.skip(!ALLOW_WRITES, WRITE_SKIP_MSG);
  try {
    await page.goto('/articles/2');
    await page.getByPlaceholder('Comment').fill(TEXT);
    await page.getByRole('button', { name: 'Post' }).click();
    await page.waitForLoadState('load');
    expect(await commentListed(page, 2, TEXT), 'precondition: own comment exists').toBe(true);

    // Find the page that lists it and its delete button.
    let found = false;
    for (let n = 1; n <= 30 && !found; n++) {
      await page.goto(`/articles/2?page=${n}`);
      if ((await page.locator('ul.list-unstyled > li').count()) === 0) break;
      found = (await page.locator('ul.list-unstyled > li', { hasText: TEXT }).count()) > 0;
    }
    expect(found, 'precondition: own comment found on some page').toBe(true);
    const url = page.url();
    const item = page.locator('ul.list-unstyled > li', { hasText: TEXT });

    // Cancel path: a dialog must appear; Cancel must keep the comment.
    let dialogText = '';
    page.once('dialog', async (d) => { dialogText = d.message(); await d.dismiss(); });
    await item.locator('button').click();
    await page.waitForLoadState('load');
    expect.soft(dialogText, 'a confirmation dialog is shown before deleting').not.toBe('');
    expect.soft(await commentListed(page, 2, TEXT), 'after Cancel the comment is still there').toBe(true);

    // OK path: Confirm removes the comment.
    await page.goto(url);
    if ((await page.locator('ul.list-unstyled > li', { hasText: TEXT }).count()) > 0) {
      page.once('dialog', (d) => d.accept());
      await page.locator('ul.list-unstyled > li', { hasText: TEXT }).locator('button').click();
      await page.waitForLoadState('load');
    }
    expect.soft(await commentListed(page, 2, TEXT), 'after OK the comment is gone').toBe(false);
  } finally {
    await deleteOwnCommentAnyPage(page, 2, '[HW03-TC-USA-004]');
  }
});
