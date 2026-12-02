import { Page } from '@playwright/test';
import { openArticle } from '../functional/_helpers';

// Shared fixture/helpers (build, ALLOW_WRITES, evidence screenshot, getComments, ...) come from the functional helpers.
// The evidence fixture names screenshots from the title prefix "TC-<AREA>-nnn", so it works for TC-USA-nnn too.
export * from '../functional/_helpers';

/** Delete a comment created by this project, wherever it is listed (the buggy build lists oldest first). */
export async function deleteOwnCommentAnyPage(page: Page, articleId: number, textStartsWith: string, cap = 30) {
  for (let n = 1; n <= cap; n++) {
    const { comments } = await openArticle(page, articleId, n);
    if (comments.length === 0) return;
    const mine = comments.find((c) => c.text.startsWith(textStartsWith));
    if (mine) {
      page.once('dialog', (d) => d.accept());
      await page.locator(`form[action="/comments/${mine.id}"] button`).click();
      await page.waitForLoadState('load');
      return;
    }
  }
}

/** True if `text` is listed on any page (up to `cap`) of the article. */
export async function commentListed(page: Page, articleId: number, textStartsWith: string, cap = 30): Promise<boolean> {
  for (let n = 1; n <= cap; n++) {
    const { comments } = await openArticle(page, articleId, n);
    if (comments.length === 0) return false;
    if (comments.some((c) => c.text.startsWith(textStartsWith))) return true;
  }
  return false;
}
