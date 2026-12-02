import { test, expect, annotate, hasHorizontalScroll } from './_helpers';

// TC-GUI-009 | NFR-GUI-14 | Error guessing: block the third-party CDN and observe (the SUT is not changed)
test('TC-GUI-009: Layout survives failure of the third-party icon font CDN', {
  annotation: [{ type: 'requirement', description: 'NFR-GUI-14' }],
  tag: '@read-only',
}, async ({ page }, testInfo) => {
  const failed: string[] = [];
  page.on('requestfailed', (r) => failed.push(r.url()));
  await page.route('**://maxcdn.bootstrapcdn.com/**', (route) => route.abort());

  for (const url of ['/', '/articles/1']) {
    await test.step(url, async () => {
      await page.goto(url);
      await page.waitForLoadState('load');
      const h = await hasHorizontalScroll(page);
      expect.soft(h.scroll, `${url}: no horizontal scroll`).toBe(false);
      await expect.soft(page.locator('#custom-bootstrap-menu'), `${url}: navbar visible`).toBeVisible();
      for (const name of ['Home', 'Register', 'Login']) {
        await expect.soft(page.locator('#mainMenu a', { hasText: name }), `${url}: menu item ${name} readable`).toBeVisible();
      }
      // Controls stay identifiable: every delete button still has a non-zero box.
      const btns = await page.$$eval('button.delete-comment, ul.list-unstyled button', (els) =>
        els.map((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }));
      for (const ok of btns) expect.soft(ok, `${url}: delete button keeps a visible size`).toBe(true);
      // Navbar item icons come from Font Awesome: the text next to them must remain.
      const itemH = await page.locator('#mainMenu li').first().evaluate((e) => e.getBoundingClientRect().height);
      expect.soft(itemH, `${url}: menu items keep a normal height`).toBeLessThan(80);
    });
  }
  const cdn = [...new Set(failed.filter((u) => u.includes('maxcdn.bootstrapcdn.com')))];
  annotate(testInfo, 'observation', `blocked CDN requests: ${cdn.join(', ') || 'none'}; other failed requests: ${failed.filter((u) => !u.includes('maxcdn')).join(', ') || 'none'}`);
});
