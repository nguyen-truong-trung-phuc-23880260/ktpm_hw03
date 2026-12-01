import { test, expect, BUILD } from './_helpers';

// TC-NAV-001 | FR-NAV-01, FR-NAV-04 | EP on page types (one representative per class)
const PAGES = ['/', '/articles/1', '/register', '/login', '/no-such-page'];
const LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Register', href: '/register' },
  { name: 'Login', href: '/login' },
];

test('TC-NAV-001: Navbar and footer are present and correct on every page type', {
  annotation: [{ type: 'requirement', description: 'FR-NAV-01, FR-NAV-04' }],
  tag: '@read-only',
}, async ({ page }) => {
  for (const url of PAGES) {
    await test.step(`navbar + footer on ${url}`, async () => {
      await page.goto(url);
      await expect.soft(page.locator('a.navbar-brand'), `${url}: logo link`).toHaveAttribute('href', '/');
      for (const l of LINKS) {
        await expect.soft(page.locator('#mainMenu a', { hasText: l.name }), `${url}: ${l.name} link`).toHaveAttribute('href', l.href);
      }
      await page.locator('footer').scrollIntoViewIfNeeded();
      await expect.soft(page.locator('footer'), `${url}: copyright`).toContainText('Copyright');
      await expect.soft(page.locator('footer'), `${url}: build label shows "${BUILD}"`).toContainText(new RegExp(BUILD, 'i'));
    });
  }

  await test.step('Click each navbar item from one page', async () => {
    const targets: [string, string][] = [['a.navbar-brand', '/'], ['#mainMenu a >> text=Home', '/'], ['#mainMenu a >> text=Register', '/register'], ['#mainMenu a >> text=Login', '/login']];
    for (const [sel, path] of targets) {
      await page.goto('/articles/1');
      await page.locator(sel).first().click();
      await expect.soft(page, `${sel} → ${path}`).toHaveURL(new RegExp(`${path === '/' ? '/$' : path + '$'}`));
    }
  });
});
