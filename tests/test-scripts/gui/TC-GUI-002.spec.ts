import { test, expect, annotate, VIEWPORTS, hasHorizontalScroll, elementsBeyondViewport, SUBJECTIVE } from './_helpers';

// TC-GUI-002 | NFR-GUI-04, -05, -08 | BVA on Bootstrap 3 breakpoints + viewport matrix
const PAGES = ['/', '/articles/1', '/articles/4', '/register', '/no-such-page'];
const VPS = Object.entries(VIEWPORTS);

test('TC-GUI-002: Responsive layout at mobile, tablet and desktop viewports', {
  annotation: [{ type: 'requirement', description: 'NFR-GUI-04, NFR-GUI-05, NFR-GUI-08' }],
  tag: '@read-only',
}, async ({ page }, testInfo) => {
  for (const [name, vp] of VPS) {
    await page.setViewportSize(vp);
    for (const url of PAGES) {
      await test.step(`${name} ${vp.width}px ${url}`, async () => {
        await page.goto(url);
        const h = await hasHorizontalScroll(page);
        expect.soft(h.scroll, `${name} ${url}: no horizontal scroll (scrollWidth ${h.scrollWidth} vs ${h.clientWidth})`).toBe(false);
        const cut = await elementsBeyondViewport(page);
        expect.soft(cut, `${name} ${url}: nothing cut off beyond the right edge`).toEqual([]);
      });
    }

    await test.step(`${name} ${vp.width}px: navbar`, async () => {
      await page.goto('/');
      const toggle = page.locator('button.navbar-toggle');
      const links = page.locator('#mainMenu a');
      if (vp.width < 768) {
        await expect.soft(toggle, `${name}: hamburger shown below 768px`).toBeVisible();
        await toggle.click();
        await expect.soft(links.filter({ hasText: 'Home' }), `${name}: menu opens with Home`).toBeVisible();
        await expect.soft(links.filter({ hasText: 'Register' }), `${name}: menu opens with Register`).toBeVisible();
        await expect.soft(links.filter({ hasText: 'Login' }), `${name}: menu opens with Login`).toBeVisible();
      } else {
        await expect.soft(toggle, `${name}: no hamburger at 768px and above`).toBeHidden();
        await expect.soft(links.filter({ hasText: 'Login' }), `${name}: full menu visible`).toBeVisible();
      }
    });

    await test.step(`${name} ${vp.width}px: Home card grid`, async () => {
      await page.goto('/');
      const cards = await page.$$eval('.row > [class*="col-md-"]', (els) =>
        els.map((e) => {
          const r = e.getBoundingClientRect();
          const img = e.querySelector('img')?.getBoundingClientRect();
          return { top: Math.round(r.top + window.scrollY), imgH: img ? Math.round(img.height) : 0, imgW: img ? Math.round(img.width) : 0 };
        }),
      );
      const firstRow = cards.filter((c) => c.top === cards[0]?.top);
      annotate(testInfo, 'observation', `${name} ${vp.width}px: ${cards.length} cards, ${firstRow.length} per row, image sizes ${cards.map((c) => `${c.imgW}x${c.imgH}`).join(' ')}`);
      expect.soft(cards.length, `${name}: 5 cards present`).toBe(5);
      // Aligned: cards of one row share the same top (by construction of firstRow); images in a row have the same rendered width.
      expect.soft(new Set(firstRow.map((c) => c.imgW)).size, `${name}: images in the first row have the same rendered width`).toBeLessThanOrEqual(1);
      // Assumed expectation: same rendered HEIGHT too (requirement says "consistent image sizes"; natural sizes differ).
      expect.soft(new Set(firstRow.map((c) => c.imgH)).size, `${name}: images in the first row have the same rendered height`).toBeLessThanOrEqual(1);
    });
  }

  await test.step('NFR-GUI-08: justified text on narrow screen', async () => {
    await page.setViewportSize(VIEWPORTS.mobile);
    await page.goto('/articles/1');
    const align = await page.locator('section > div').nth(1).evaluate((e) => getComputedStyle(e).textAlign);
    annotate(testInfo, 'observation', `375px article 1 body text-align: ${align}. ${SUBJECTIVE}`);
  });
});
