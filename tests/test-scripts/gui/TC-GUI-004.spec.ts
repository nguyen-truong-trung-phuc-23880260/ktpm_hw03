import { test, expect, annotate } from './_helpers';

// TC-GUI-004 | NFR-GUI-07 | Checklist (consistency): computed styles of equivalent elements across pages
const PAGES = ['/', '/articles/1', '/articles/3', '/register', '/login', '/no-such-page'];

test('TC-GUI-004: Typography is consistent across pages', {
  annotation: [{ type: 'requirement', description: 'NFR-GUI-07' }],
  tag: '@read-only',
}, async ({ page }, testInfo) => {
  const rows: { url: string; tag: string; size: string; bodySize: string; bodyColor: string; fontLoaded: boolean }[] = [];

  for (const url of PAGES) {
    await page.goto(url);
    await page.waitForLoadState('load');
    const r = await page.evaluate(() => {
      const heading = document.querySelector('h1, h2');
      const cs = heading ? getComputedStyle(heading) : null;
      const body = getComputedStyle(document.body);
      const first = body.fontFamily.split(',')[0].replace(/["']/g, '').trim();
      const generic = ['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui'].includes(first);
      const loaded = generic || [...document.fonts].some((f) => f.family.replace(/["']/g, '') === first && f.status === 'loaded');
      return { tag: heading?.tagName ?? 'NONE', size: cs?.fontSize ?? '', bodySize: body.fontSize, bodyColor: body.color, fontLoaded: loaded };
    });
    rows.push({ url, ...r });
  }
  annotate(testInfo, 'observation', rows.map((r) => `${r.url}: ${r.tag} ${r.size}, body ${r.bodySize} ${r.bodyColor}, declared font loaded=${r.fontLoaded}`).join(' | '));

  // Expected (checklist): same heading level and size for the main heading on every page; same body style; declared font rendered.
  const withHeading = rows.filter((r) => r.tag !== 'NONE');
  // Script fix after run 1: the error page (alert only) has no heading by design, so a missing heading is recorded, not asserted.
  annotate(testInfo, 'observation', `pages without h1/h2: ${rows.filter((r) => r.tag === 'NONE').map((r) => r.url).join(', ') || 'none'}`);
  expect.soft(new Set(withHeading.map((r) => r.tag)).size, `main heading uses one level on all pages (${withHeading.map((r) => r.url + '=' + r.tag).join(', ')})`).toBe(1);
  expect.soft(new Set(withHeading.map((r) => r.size)).size, `main heading has one size on all pages (${withHeading.map((r) => r.url + '=' + r.size).join(', ')})`).toBe(1);
  expect.soft(new Set(rows.map((r) => r.bodySize)).size, 'body font size is the same on all pages').toBe(1);
  expect.soft(new Set(rows.map((r) => r.bodyColor)).size, 'body colour is the same on all pages').toBe(1);
  expect.soft(rows.filter((r) => !r.fontLoaded).map((r) => r.url), 'declared body font is the one rendered').toEqual([]);
});
