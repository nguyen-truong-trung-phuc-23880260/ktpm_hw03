import { test, expect } from './_helpers';

// TC-USA-006 | NFR-USA-11 | WCAG 2.1.1 / 2.4.7 keyboard checklist | read-only (Post and delete are NOT activated)
// "Visible focus" is approximated by a non-"none" outline or a box-shadow on the focused element (computed style);
// whether it is actually clearly visible stays a manual judgement (see the screenshot).
// Tabs are capped at 60 for the article page.
test('TC-USA-006: Keyboard operation, focus visibility and order', {
  annotation: [{ type: 'requirement', description: 'NFR-USA-11' }],
  tag: '@read-only',
}, async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/articles/1');
  const seen: { tag: string; text: string; href: string; name: string; visibleFocus: boolean }[] = [];
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press('Tab');
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      const outline = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0;
      const shadow = cs.boxShadow !== 'none';
      return {
        tag: el.tagName.toLowerCase(),
        text: (el.textContent || '').trim().slice(0, 30),
        href: el.getAttribute('href') || '',
        name: el.getAttribute('name') || '',
        visibleFocus: outline || shadow,
      };
    });
    if (!info) break;
    if (seen.length && JSON.stringify(info) === JSON.stringify(seen[0])) break; // wrapped around
    seen.push(info);
  }
  const has = (f: (s: (typeof seen)[number]) => boolean) => seen.some(f);
  expect.soft(has((s) => s.href === '/register'), 'menu link Register reachable by Tab').toBe(true);
  expect.soft(has((s) => s.href === '/login'), 'menu link Login reachable by Tab').toBe(true);
  expect.soft(has((s) => s.name === 'comment'), 'comment field reachable by Tab').toBe(true);
  expect.soft(has((s) => s.tag === 'button' && /^Post$/.test(s.text)), 'Post button reachable by Tab').toBe(true);
  expect.soft(has((s) => s.tag === 'button' && s.text === ''), 'delete (X) buttons reachable by Tab').toBe(true);
  expect.soft(has((s) => s.href.startsWith('?page=')), 'pager links reachable by Tab').toBe(true);
  const idx = (f: (s: (typeof seen)[number]) => boolean) => seen.findIndex(f);
  expect.soft(idx((s) => s.name === 'comment'), 'logical order: comment field comes before the Post button').toBeLessThan(idx((s) => s.tag === 'button' && /^Post$/.test(s.text)));
  const noFocus = seen.filter((s) => !s.visibleFocus).map((s) => `${s.tag}:${s.text || s.href || s.name}`);
  expect.soft(noFocus, 'elements whose computed style shows no outline or shadow when focused (proxy for visible focus)').toEqual([]);

  // Hamburger on mobile: focusable and opens the menu with Enter.
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const toggle = page.locator('button.navbar-toggle');
  await expect.soft(toggle, 'hamburger toggle visible at 375 px').toBeVisible();
  await page.keyboard.press('Tab');
  let focusedToggle = await toggle.evaluate((el) => el === document.activeElement);
  for (let i = 0; i < 3 && !focusedToggle; i++) {
    await page.keyboard.press('Tab');
    focusedToggle = await toggle.evaluate((el) => el === document.activeElement);
  }
  expect.soft(focusedToggle, 'hamburger toggle receives keyboard focus within 4 Tab presses').toBe(true);
  if (focusedToggle) {
    await page.keyboard.press('Enter');
    await expect.soft(page.locator('#mainMenu a', { hasText: /^Register/ }), 'menu opens with Enter and Register link becomes visible').toBeVisible();
  }
});
