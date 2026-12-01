import { test, expect, ALLOW_WRITES, WRITE_SKIP_MSG, openArticle, deleteOwnComment } from './_helpers';

// TC-COMMENT-005 | FR-COMMENT-07 | state transition (confirm dialog Cancel / OK) + use-case
// WRITES to the shared SUT (Rule R-02): needs --allow-writes. The test creates its OWN comment and deletes only that one.
const TEXT = '[HW03-TC-COMMENT-005] Delete me';

test('TC-COMMENT-005: Delete confirmation: Cancel keeps the comment, OK deletes only that comment', {
  annotation: [{ type: 'requirement', description: 'FR-COMMENT-07' }],
  tag: '@write',
}, async ({ page }) => {
  test.skip(!ALLOW_WRITES, WRITE_SKIP_MSG);
  try {
    await page.goto('/articles/1');
    await page.getByPlaceholder('Comment').fill(TEXT);
    await page.getByRole('button', { name: 'Post' }).click();
    await page.waitForLoadState('load');

    const before = (await openArticle(page, 1, 1)).comments;
    const target = before.find((c) => c.text === TEXT);
    expect(target, 'precondition: own test comment exists').toBeTruthy();
    const art2Before = (await openArticle(page, 2)).comments.map((c) => c.id);
    await page.goto('/articles/1');
    const deleteBtn = page.locator(`form[action="/comments/${target!.id}"] button`);

    await test.step('Cancel keeps the comment', async () => {
      const messages: string[] = [];
      page.once('dialog', async (d) => { messages.push(d.message()); await d.dismiss(); });
      await deleteBtn.click();
      expect.soft(messages, 'dialog text').toEqual(['Delete comment?']);
      const now = (await openArticle(page, 1, 1)).comments;
      expect.soft(now.map((c) => c.id), 'list unchanged after Cancel').toEqual(before.map((c) => c.id));
    });

    await test.step('OK deletes only that comment and stays on the article', async () => {
      await page.goto('/articles/1');
      page.once('dialog', (d) => d.accept());
      await page.locator(`form[action="/comments/${target!.id}"] button`).click();
      await page.waitForLoadState('load');
      await expect.soft(page, 'returns to the same article').toHaveURL(/\/articles\/1(\?.*)?$/);
      const now = (await openArticle(page, 1, 1)).comments;
      expect.soft(now.some((c) => c.id === target!.id), 'target gone').toBe(false);
      const neighbours = before.filter((c) => c.id !== target!.id).map((c) => c.id);
      expect.soft(now.map((c) => c.id).slice(0, neighbours.length), 'neighbouring comments unchanged').toEqual(neighbours);
      expect.soft((await openArticle(page, 2)).comments.map((c) => c.id), 'article 2 unchanged').toEqual(art2Before);
    });
  } finally {
    await deleteOwnComment(page, 1, '[HW03-TC-COMMENT-005]');
  }
});
