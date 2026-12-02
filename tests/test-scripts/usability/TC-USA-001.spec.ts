import { test, expect, ARTICLES } from './_helpers';

// TC-USA-001 | NFR-USA-01, NFR-USA-02 | task-based walkthrough + H1 checklist | read-only
// Expectation source: requirements/usability.md (NFR-USA-01/02), not any build's behaviour.
test('TC-USA-001: Navigation walkthrough and "where am I" cues', {
  annotation: [{ type: 'requirement', description: 'NFR-USA-01, NFR-USA-02' }],
  tag: '@read-only',
}, async ({ page }) => {
  // NFR-USA-01: every article reachable from Home in <= 2 clicks; Home reachable again by logo and by menu.
  for (const a of ARTICLES) {
    await page.goto('/');
    await page.locator('article h2 a', { hasText: a.title }).first().click();
    await expect.soft(page, `article ${a.id} reached in 1 click from Home`).toHaveURL(new RegExp(`/articles/${a.id}$`));
    await page.locator('a.navbar-brand').click();
    await expect.soft(page, `logo returns Home from article ${a.id}`).toHaveURL(/\/$/);
    await page.goto(`/articles/${a.id}`);
    await page.locator('#mainMenu a', { hasText: /^Home$/ }).click();
    await expect.soft(page, `Home menu item returns Home from article ${a.id}`).toHaveURL(/\/$/);
  }

  // NFR-USA-02: current menu item highlighted (pages that have a menu item) and distinct, descriptive titles.
  const menuPages = [
    { path: '/', label: 'Home' },
    { path: '/register', label: 'Register' },
    { path: '/login', label: 'Login' },
  ];
  for (const p of menuPages) {
    await page.goto(p.path);
    const active = (await page.locator('#mainMenu li.active').allInnerTexts()).map((t) => t.trim());
    expect.soft(active, `${p.path}: exactly the "${p.label}" menu item is highlighted`).toEqual([p.label]);
  }

  const titles: Record<string, string> = {};
  for (const path of ['/register', '/login', ...ARTICLES.map((a) => `/articles/${a.id}`)]) {
    await page.goto(path);
    titles[path] = (await page.title()).trim();
    expect.soft(titles[path], `${path}: has a title`).not.toBe('');
  }
  const values = Object.values(titles);
  expect.soft(new Set(values).size, `titles of Register, Login and the 5 articles are distinct (got ${JSON.stringify(titles)})`).toBe(values.length);
});
