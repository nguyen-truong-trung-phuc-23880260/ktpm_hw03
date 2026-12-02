import { test, expect, annotate, VIEWPORTS, hasHorizontalScroll } from './_helpers';
import type { Page } from '@playwright/test';

// TC-GUI-006 | NFR-GUI-10 | Checklist (alignment, formatting) on existing comments, read-only
const TARGETS = ['/articles/1?page=1', '/articles/1?page=2', '/articles/2'];
const DATE_RE = /^\d{1,2}\/\d{1,2}\/\d{4}, \d{1,2}:\d{2}:\d{2}\s?(AM|PM)$/;

/** Per comment row: vertical overlap of the delete button with the text, overflow, date text. */
async function rowMetrics(page: Page) {
  return page.$$eval('ul.list-unstyled > li', (lis) =>
    lis.map((li) => {
      const btn = li.querySelector('button')?.getBoundingClientRect();
      // Range over the text nodes of the row, excluding the delete form.
      const range = document.createRange();
      const nodes = [...li.childNodes].filter((n) => n.nodeType === 3 && (n.textContent ?? '').trim() !== '');
      let text: DOMRect | null = null;
      if (nodes.length) {
        range.setStartBefore(nodes[0]);
        range.setEndAfter(nodes[nodes.length - 1]);
        text = range.getBoundingClientRect();
      }
      const small = li.querySelector('small')?.textContent?.replace(/[()]/g, '').trim() ?? '';
      const rowR = li.getBoundingClientRect();
      return {
        id: li.querySelector('form')?.getAttribute('action') ?? '',
        hasText: !!text && text.width > 0,
        btnTop: btn?.top ?? 0, btnBottom: btn?.bottom ?? 0,
        textTop: text?.top ?? 0, textBottom: text?.bottom ?? 0,
        overflow: li.scrollWidth > li.clientWidth + 1 || rowR.right > document.documentElement.clientWidth + 1,
        date: small,
      };
    }),
  );
}

test('TC-GUI-006: Existing comments render with aligned delete icon, uniform dates and no overflow', {
  annotation: [{ type: 'requirement', description: 'NFR-GUI-10' }],
  tag: '@read-only',
}, async ({ page }, testInfo) => {
  for (const vp of [VIEWPORTS.mobile, VIEWPORTS.desktop]) {
    await page.setViewportSize(vp);
    for (const url of TARGETS) {
      await test.step(`${vp.width}px ${url}`, async () => {
        await page.goto(url);
        const rows = await rowMetrics(page);
        annotate(testInfo, 'observation', `${vp.width}px ${url}: ${rows.length} rows`);
        for (const r of rows) {
          // Delete icon aligned with its text: the button's vertical span overlaps the text line (rows with text only;
          // empty comments have no text to align with).
          if (r.hasText) {
            const overlap = Math.min(r.btnBottom, r.textBottom) - Math.max(r.btnTop, r.textTop);
            expect.soft(overlap, `${vp.width}px ${url} ${r.id}: delete icon on the same line as the text (overlap px)`).toBeGreaterThan(0);
          }
          expect.soft(r.overflow, `${vp.width}px ${url} ${r.id}: row does not overflow`).toBe(false);
          expect.soft(r.date, `${vp.width}px ${url} ${r.id}: date format uniform (M/D/YYYY, h:mm:ss AM|PM)`).toMatch(DATE_RE);
        }
        const h = await hasHorizontalScroll(page);
        expect.soft(h.scroll, `${vp.width}px ${url}: no horizontal scroll`).toBe(false);
      });
    }
  }
});
