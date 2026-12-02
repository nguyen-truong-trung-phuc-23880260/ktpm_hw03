import { test, expect, annotate, ALLOW_WRITES, WRITE_SKIP_MSG, VIEWPORTS, hasHorizontalScroll } from './_helpers';
import type { Page } from '@playwright/test';

// TC-GUI-007 | NFR-GUI-10 | Error guessing (255 chars, no spaces)
// WRITES to the shared SUT (Rule R-02): needs --allow-writes. Posts 2 comments on article 5 and deletes only those.
// Script fix after run 1: comment order differs between builds (the buggy build lists oldest first), so the new
// comments are searched on every page and deleted by id; run 1 left 2 comments behind (ids 292, 293), deleted by hand.
const LABEL = '[HW03-TC-GUI-007]';
const A = `${LABEL} ` + 'W'.repeat(230); // 18 + 230 = 248 chars, one unbroken word
const B = `${LABEL} ` + 'lorem ipsum '.repeat(30).slice(0, 255 - LABEL.length - 1); // total <= 255

async function post(page: Page, text: string) {
  await page.goto('/articles/5');
  await page.getByPlaceholder('Comment').fill(text);
  await page.getByRole('button', { name: 'Post' }).click();
  await page.waitForLoadState('load');
}

/** All of this case's comments on article 5: id and the page they are on (scans pages until an empty one, cap 60). */
async function findMine(page: Page): Promise<{ id: number; pageNo: number }[]> {
  const mine: { id: number; pageNo: number }[] = [];
  for (let n = 1; n <= 60; n++) {
    await page.goto(`/articles/5?page=${n}`);
    const rows = await page.$$eval('ul.list-unstyled > li', (lis, label) =>
      lis.map((li) => ({ id: Number(li.querySelector('form')?.getAttribute('action')?.match(/(\d+)$/)?.[1] ?? -1), mine: (li.textContent ?? '').includes(label) })), LABEL);
    if (rows.length === 0) break;
    for (const r of rows) if (r.mine && r.id > 0) mine.push({ id: r.id, pageNo: n });
  }
  return mine;
}

test('TC-GUI-007: Long and unbroken comment text wraps inside the comment area', {
  annotation: [{ type: 'requirement', description: 'NFR-GUI-10' }],
  tag: '@write',
}, async ({ page }, testInfo) => {
  test.skip(!ALLOW_WRITES, WRITE_SKIP_MSG);
  test.setTimeout(240_000);
  let created = false;
  try {
    await post(page, A);
    await post(page, B);
    created = true;
    const mine = await findMine(page);
    annotate(testInfo, 'observation', `my comments: ${mine.map((m) => `id ${m.id} on page ${m.pageNo}`).join(', ') || 'none found'}`);
    expect.soft(mine.length, 'both test comments are listed on some page of article 5').toBe(2);

    for (const vp of [VIEWPORTS.mobile, VIEWPORTS.desktop]) {
      await test.step(`${vp.width}px`, async () => {
        await page.setViewportSize(vp);
        for (const pageNo of [...new Set(mine.map((m) => m.pageNo))]) {
          await page.goto(`/articles/5?page=${pageNo}`);
          const rows = await page.$$eval('ul.list-unstyled > li', (lis, label) =>
            lis.filter((li) => (li.textContent ?? '').includes(label)).map((li) => {
              const r = li.getBoundingClientRect();
              const btn = li.querySelector('button')?.getBoundingClientRect();
              return {
                overflow: li.scrollWidth > li.clientWidth + 1 || r.right > document.documentElement.clientWidth + 1,
                btnRight: btn ? Math.round(btn.right) : -1, vw: document.documentElement.clientWidth,
              };
            }), LABEL);
          for (const r of rows) {
            expect.soft(r.overflow, `${vp.width}px page ${pageNo}: long comment stays inside the comment area`).toBe(false);
            expect.soft(r.btnRight, `${vp.width}px page ${pageNo}: delete icon stays inside the viewport`).toBeLessThanOrEqual(r.vw);
          }
          const h = await hasHorizontalScroll(page);
          expect.soft(h.scroll, `${vp.width}px page ${pageNo}: no horizontal scroll (scrollWidth ${h.scrollWidth} vs ${h.clientWidth})`).toBe(false);
        }
      });
    }
  } finally {
    // Delete only the comments created here, by id (the delete form posts articleId; the id is in the URL).
    if (created) {
      await page.setViewportSize(VIEWPORTS.desktop);
      for (const m of await findMine(page)) {
        await page.request.post(`/comments/${m.id}`, { form: { articleId: '5' } });
      }
      const left = await findMine(page);
      annotate(testInfo, 'cleanup', `comments left behind: ${left.length}`);
    }
  }
});
