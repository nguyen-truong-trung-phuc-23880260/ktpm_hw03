import { test, expect, annotate, openArticle, pagerItemState, walkPages } from './_helpers';

// TC-GUI-005 | NFR-GUI-09 | BVA on the page parameter (first, middle, last, beyond last)
test('TC-GUI-005: Pager shows current page and disabled Prev/Next correctly', {
  annotation: [{ type: 'requirement', description: 'NFR-GUI-09' }],
  tag: '@read-only',
}, async ({ page }, testInfo) => {
  test.setTimeout(120_000); // script fix after run 1: walking ~20-30 comment pages needs more than the 60 s default
  // Script fix after run 2: innerText() waits for the element, so a pager without an active item blocked until the test timeout.
  const activeText = async () => (await page.locator('ul.pagination li.active').first().innerText({ timeout: 2000 }).catch(() => '')).trim();

  const { last } = await walkPages(page, 1); // at most 40 GETs
  annotate(testInfo, 'observation', `article 1: last non-empty comment page = ${last}`);
  expect.soft(last, 'precondition: article 1 has several comment pages').toBeGreaterThanOrEqual(2);

  for (const n of [1, 2, 3, last]) {
    if (n < 1) continue;
    await test.step(`page ${n}`, async () => {
      await openArticle(page, 1, n);
      expect.soft(await activeText(), `page ${n}: current page number highlighted`).toBe(String(n));
      if (n === 1) expect.soft(await pagerItemState(page, 'Prev'), 'page 1: Prev disabled').toBe('disabled');
      if (n === last) expect.soft(await pagerItemState(page, 'Next'), `page ${n} (last): Next disabled`).toBe('disabled');
      if (n > 1) expect.soft(await pagerItemState(page, 'Prev'), `page ${n}: Prev enabled`).toBe('enabled');
    });
  }

  await test.step('page 999 (beyond last)', async () => {
    await openArticle(page, 1, 999);
    // Assumed expectation: beyond the last page Next is disabled as on the last page (not stated in the requirement).
    annotate(testInfo, 'observation', `page=999: Prev ${await pagerItemState(page, 'Prev')}, Next ${await pagerItemState(page, 'Next')}`);
    expect.soft(await pagerItemState(page, 'Next'), 'page 999: Next disabled').not.toBe('enabled');
  });

  await test.step('single-page article', async () => {
    await openArticle(page, 4);
    expect.soft(await page.locator('ul.pagination').count(), '/articles/4: no pager').toBe(0);
  });
});
