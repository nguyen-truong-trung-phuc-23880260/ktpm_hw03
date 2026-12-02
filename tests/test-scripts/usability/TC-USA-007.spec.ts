import { test, expect } from './_helpers';

// TC-USA-007 | NFR-USA-12 | WCAG 1.3.1 / 2.4.6 heading outline checklist | read-only
test('TC-USA-007: Heading structure', {
  annotation: [{ type: 'requirement', description: 'NFR-USA-12' }],
  tag: '@read-only',
}, async ({ page }) => {
  for (const path of ['/', '/register', '/login', '/articles/1', '/articles/3']) {
    await page.goto(path);
    const heads = await page.locator('h1, h2, h3, h4, h5, h6').evaluateAll((els) =>
      els.map((h) => ({ level: Number(h.tagName[1]), text: (h.textContent || '').trim() })),
    );
    const outline = heads.map((h) => `h${h.level} ${h.text.slice(0, 25)}`).join(' | ');
    const h1s = heads.filter((h) => h.level === 1);
    expect.soft(h1s.length, `${path}: exactly one h1 (outline: ${outline})`).toBe(1);
    if (h1s.length) expect.soft(h1s[0].text, `${path}: h1 is descriptive (not empty)`).not.toBe('');
    let prev = 0;
    const skips: string[] = [];
    for (const h of heads) {
      if (h.level > prev + 1) skips.push(`h${prev || 0}->h${h.level} at "${h.text.slice(0, 20)}"`);
      prev = h.level;
    }
    expect.soft(skips, `${path}: heading levels do not skip (outline: ${outline})`).toEqual([]);
  }
});
