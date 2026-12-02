import { test, expect, annotate, expectNavbarAndFooter } from './_helpers';

// TC-GUI-008 | NFR-GUI-12 | EP on error types (unknown route, invalid article id)
const PAGES = ['/no-such-page', '/articles/6'];

/** WCAG contrast ratio between two CSS rgb()/rgba() colours. */
function contrast(a: string, b: string): number {
  const lum = (c: string) => {
    const m = c.match(/[\d.]+/g)!.slice(0, 3).map(Number).map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2];
  };
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

test('TC-GUI-008: Error pages keep the site layout with a readable alert', {
  annotation: [{ type: 'requirement', description: 'NFR-GUI-12' }],
  tag: '@read-only',
}, async ({ page }, testInfo) => {
  for (const url of PAGES) {
    await test.step(url, async () => {
      await page.goto(url);
      await expectNavbarAndFooter(page);
      const alert = page.locator('.alert.alert-danger');
      await expect.soft(alert, `${url}: red alert shown`).toBeVisible();
      const s = await alert.first().evaluate((e) => {
        const cs = getComputedStyle(e);
        return { align: cs.textAlign, size: parseFloat(cs.fontSize), color: cs.color, bg: cs.backgroundColor, text: (e.textContent ?? '').trim() };
      }).catch(() => null);
      if (!s) return;
      const ratio = contrast(s.color, s.bg);
      annotate(testInfo, 'observation', `${url}: "${s.text}" align ${s.align}, ${s.size}px, contrast ${ratio.toFixed(2)}`);
      expect.soft(s.align, `${url}: message centred`).toBe('center');
      expect.soft(s.size, `${url}: font size readable (>= 14px)`).toBeGreaterThanOrEqual(14);
      // Assumed expectation: WCAG AA contrast (4.5:1) is the meaning of "readable" (basis: CLAUDE.md §8 basic WCAG checks).
      expect.soft(ratio, `${url}: text/background contrast >= 4.5`).toBeGreaterThanOrEqual(4.5);
    });
  }
});
