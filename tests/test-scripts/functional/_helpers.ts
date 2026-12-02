import { test as base, expect, Page, Locator } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

export { expect };

/** Build under test, set by run.js / playwright.config.ts (buggy | fixed). */
export const BUILD = (process.env.BUILD ?? '').toLowerCase();
/** Tests that write to the shared SUT only run when this is true (Rule R-02). */
export const ALLOW_WRITES = process.env.ALLOW_WRITES === '1';

export const EVIDENCE_DIR = path.resolve(__dirname, '..', '..', 'test-runs', `${BUILD}-build`, 'evidence');

export const ARTICLES = [
  { id: 1, title: 'Design Research' },
  { id: 2, title: 'Web & Mobile' },
  { id: 3, title: 'Usability' },
  { id: 4, title: 'Our Mission' },
  { id: 5, title: 'Customer Support' },
];

/** Anything that looks like a stack trace, file path or framework detail. */
export const INTERNAL_LEAK =
  /\bat\s+\S+\s+\(.*:\d+:\d+\)|node_modules|\/usr\/|\/home\/|\/var\/www|[A-Z]:\\|ReferenceError|TypeError|SyntaxError|Cannot (GET|POST)|ENOENT|stack\s*trace|express/i;

/**
 * `test` with an auto `evidence` fixture: after every test a full-page screenshot is saved to
 * tests/test-runs/<build>-build/evidence/<TC-ID>_<build>_<passed|failed|...>.png (naming scheme of CLAUDE.md §10).
 * The TC id is taken from the test title ("TC-XXX-nnn: ...").
 */
export const test = base.extend<{ evidence: void }>({
  evidence: [
    async ({ page }, use, testInfo) => {
      await use();
      const id = testInfo.title.match(/^TC-[A-Z]+-\d{3}/)?.[0] ?? 'TC-UNKNOWN';
      try {
        if (page.isClosed()) return;
        fs.mkdirSync(EVIDENCE_DIR, { recursive: true });
        await page.screenshot({
          path: path.join(EVIDENCE_DIR, `${id}_${BUILD}_${testInfo.status}.png`),
          fullPage: true,
        });
      } catch {
        /* evidence is best effort */
      }
    },
    { auto: true },
  ],
});

export const WRITE_SKIP_MSG =
  "Writes to the shared SUT: re-run with --allow-writes after the student's go-ahead (Rule R-02)";

export interface Comment {
  id: number;
  text: string;
  date: string;
  articleId: string;
}

/** Comments listed on the current article page (newest first as rendered). */
export async function getComments(page: Page): Promise<Comment[]> {
  return page.$$eval('ul.list-unstyled > li', (lis) =>
    lis.map((li) => {
      const form = li.querySelector('form') as HTMLFormElement | null;
      const m = form?.getAttribute('action')?.match(/\/comments\/(\d+)/);
      // Works on both builds: the fixed build wraps the text in <div style="word-wrap">, the buggy build does not.
      const date = li.querySelector('small')?.textContent?.trim() ?? '';
      const clone = li.cloneNode(true) as HTMLElement;
      clone.querySelector('form')?.remove();
      clone.querySelector('small')?.remove();
      const text = (clone.textContent ?? '').replace(/\s*\(\s*\)\s*$/, '').trim();
      const articleId = (form?.querySelector('input[name="articleId"]') as HTMLInputElement | null)?.value ?? '';
      return { id: m ? Number(m[1]) : -1, text, date, articleId };
    }),
  );
}

/** Open an article page (optionally a page of comments) and return its comments. */
export async function openArticle(page: Page, id: number, pageNo?: number | string) {
  const res = await page.goto(`/articles/${id}${pageNo !== undefined ? `?page=${pageNo}` : ''}`);
  return { res: res!, comments: await getComments(page) };
}

const pagerLi = (page: Page, label: 'Prev' | 'Next'): Locator =>
  page.locator('li').filter({ has: page.locator('a[href^="?page="]', { hasText: new RegExp(`^${label}$`) }) });

/** State of the Prev / Next pager item: absent (no pager), disabled or enabled. */
export async function pagerItemState(page: Page, label: 'Prev' | 'Next'): Promise<'absent' | 'disabled' | 'enabled'> {
  const li = pagerLi(page, label);
  if ((await li.count()) === 0) return 'absent';
  return ((await li.first().getAttribute('class')) ?? '').includes('disabled') ? 'disabled' : 'enabled';
}

export const pagerLocator = (page: Page) => page.locator('ul').filter({ has: page.locator('a[href^="?page="]') });

/**
 * Walk ?page=1,2,… of an article until a page has no comments (max `cap` GETs, low volume).
 * Returns the comment lists per page and the number of the last non-empty page.
 */
export async function walkPages(page: Page, articleId: number, cap = 40) {
  const pages: Comment[][] = [];
  for (let n = 1; n <= cap; n++) {
    const { comments } = await openArticle(page, articleId, n);
    if (comments.length === 0) break;
    pages.push(comments);
  }
  return { pages, last: pages.length };
}

export async function expectNavbarAndFooter(page: Page) {
  await expect.soft(page.locator('#custom-bootstrap-menu'), 'navbar present').toBeVisible();
  await expect.soft(page.locator('footer'), 'footer present').toContainText('Copyright');
}

/** Delete a comment through the UI (accepts the confirm dialog). Only for comments created by this project. */
export async function deleteOwnComment(page: Page, articleId: number, textStartsWith: string) {
  await page.goto(`/articles/${articleId}`);
  for (let guard = 0; guard < 5; guard++) {
    const comments = await getComments(page);
    const mine = comments.find((c) => c.text.startsWith(textStartsWith));
    if (!mine) return;
    page.once('dialog', (d) => d.accept());
    await page.locator(`form[action="/comments/${mine.id}"] button`).click();
    await page.waitForLoadState('load');
    await page.goto(`/articles/${articleId}`);
  }
}

export function annotate(info: { annotations: { type: string; description?: string }[] }, type: string, description: string) {
  info.annotations.push({ type, description });
}
