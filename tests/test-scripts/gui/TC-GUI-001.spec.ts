import { test, expect, annotate } from './_helpers';

// TC-GUI-001 | NFR-GUI-01, -02, -03, -11 | Checklist (content): images, favicon, raw markup, brand spelling
const PAGES = ['/', '/articles/1', '/articles/2', '/articles/3', '/articles/4', '/articles/5', '/register', '/login'];

test('TC-GUI-001: Page content: images, favicon, no raw markup, consistent spelling', {
  annotation: [{ type: 'requirement', description: 'NFR-GUI-01, NFR-GUI-02, NFR-GUI-03, NFR-GUI-11' }],
  tag: '@read-only',
}, async ({ page }, testInfo) => {
  const brandVariants = new Map<string, string[]>();

  for (const url of PAGES) {
    await test.step(`content of ${url}`, async () => {
      await page.goto(url);
      await page.waitForLoadState('load');

      // NFR-GUI-01: every image loaded (complete and naturalWidth > 0)
      const imgs = await page.$$eval('img', (els) => els.map((i) => ({ src: i.getAttribute('src') ?? '', ok: i.complete && i.naturalWidth > 0 })));
      for (const i of imgs) expect.soft(i.ok, `${url}: image ${i.src} loads (no broken-image icon)`).toBe(true);

      // Visible site text only: article pages are cut at the "Comments" heading so user comments are not judged.
      const full = await page.locator('body').innerText();
      const text = full.split(/\nComments\n/)[0];

      // NFR-GUI-02: no raw / escaped markup in visible text
      expect.soft(text, `${url}: no raw markup in visible text`).not.toMatch(/<\/?[a-z][^>]*>|&lt;|&amp;|&gt;/i);

      // NFR-GUI-03: collect brand-name spellings (title, alt text, visible text)
      const title = await page.title();
      const alts = await page.$$eval('img[alt]', (els) => els.map((e) => e.getAttribute('alt') ?? ''));
      const found = [title, ...alts, text].join('\n').match(/node\s*js/gi) ?? [];
      for (const f of found) brandVariants.set(f, [...(brandVariants.get(f) ?? []), url]);
    });
  }

  await test.step('brand spelling', async () => {
    const variants = [...brandVariants.keys()];
    annotate(testInfo, 'observation', `brand spellings: ${variants.map((v) => `"${v}" on ${[...new Set(brandVariants.get(v))].join(',')}`).join(' | ')}`);
    expect.soft(variants.length, `brand name has one spelling (found: ${variants.join(', ')})`).toBeLessThanOrEqual(1);
  });

  await test.step('favicon', async () => {
    await page.goto('/');
    const href = await page.locator('link[rel~="icon"]').first().getAttribute('href');
    expect.soft(href, 'page declares a favicon').toBeTruthy();
    const res = await page.request.get(new URL(href ?? '/favicon.ico', page.url()).toString());
    expect.soft(res.status(), `favicon ${href} status`).toBe(200);
    expect.soft(res.headers()['content-type'] ?? '', `favicon ${href} content type`).toMatch(/^image\//);
  });
});
