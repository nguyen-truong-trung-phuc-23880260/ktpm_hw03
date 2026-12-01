import { test, expect } from './_helpers';

// TC-HOME-002 | FR-HOME-03, FR-HOME-04 | checklist / content inspection
test('TC-HOME-002: Home card summaries are plain text and every card image loads', {
  annotation: [{ type: 'requirement', description: 'FR-HOME-03, FR-HOME-04' }],
  tag: '@read-only',
}, async ({ page }) => {
  const imageResponses: { url: string; status: number }[] = [];
  page.on('response', (r) => {
    if (r.request().resourceType() === 'image') imageResponses.push({ url: r.url(), status: r.status() });
  });
  await page.goto('/', { waitUntil: 'networkidle' });

  await test.step('Summaries contain no literal HTML tags or entities', async () => {
    const summaries = await page.locator('article div').allInnerTexts();
    expect.soft(summaries, '5 summaries').toHaveLength(5);
    summaries.forEach((s, i) => {
      expect.soft(/<\/?[a-z][^>]*>|&(#\d+|[a-z]+);/i.test(s), `card ${i + 1} summary shows markup: "${s.slice(0, 40)}…"`).toBe(false);
    });
  });

  await test.step('All 5 card images load (HTTP 200, rendered)', async () => {
    const imgs = page.locator('.thumbnail img');
    await expect.soft(imgs).toHaveCount(5);
    const n = await imgs.count();
    for (let i = 0; i < n; i++) {
      const info = await imgs.nth(i).evaluate((el: HTMLImageElement) => ({ src: el.getAttribute('src'), ok: el.complete && el.naturalWidth > 0 }));
      expect.soft(info.ok, `card ${i + 1} image rendered (${info.src})`).toBe(true);
    }
    const bad = imageResponses.filter((r) => r.status >= 400);
    expect.soft(bad, 'no image request returns 4xx/5xx').toEqual([]);
  });
});
