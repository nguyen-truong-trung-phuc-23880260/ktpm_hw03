import { test, expect, ARTICLES } from './_helpers';

// TC-ARTICLE-001 | FR-ARTICLE-01, FR-ARTICLE-02 | EP (5 valid ids) + checklist
test('TC-ARTICLE-001: Each article page shows matching content and its own page title', {
  annotation: [{ type: 'requirement', description: 'FR-ARTICLE-01, FR-ARTICLE-02' }],
  tag: '@read-only',
}, async ({ page }) => {
  await test.step('Read the 5 cards on Home (title + image)', async () => {
    await page.goto('/');
  });
  const cards = await page.locator('article').evaluateAll((els) =>
    els.map((a) => {
      const col = a.closest('.col-md-4');
      return {
        title: a.querySelector('h2 a')?.textContent?.trim() ?? '',
        img: col?.querySelector('.thumbnail img')?.getAttribute('src') ?? '',
      };
    }),
  );
  expect.soft(cards, 'Home lists 5 cards').toHaveLength(5);

  for (const art of ARTICLES) {
    await test.step(`/articles/${art.id}`, async () => {
      const res = await page.goto(`/articles/${art.id}`);
      expect.soft(res?.status(), `/articles/${art.id} HTTP status`).toBe(200);
      const card = cards[art.id - 1];
      await expect.soft(page.locator('section h2').first(), `article ${art.id} heading matches Home card`).toHaveText(card?.title ?? art.title);
      await expect.soft(page.locator('.thumbnail img').first(), `article ${art.id} image matches Home card`).toHaveAttribute('src', card?.img ?? /.+/);
      const body = (await page.locator('section > div:not(.thumbnail)').first().innerText()).trim();
      expect.soft(body.length, `article ${art.id} body text present`).toBeGreaterThan(50);
      await expect.soft(page, `article ${art.id} browser-tab title`).toHaveTitle(art.title);
    });
  }

  for (const [url, title] of [['/register', 'Register'], ['/login', 'Login']] as const) {
    await test.step(`${url} title`, async () => {
      await page.goto(url);
      await expect.soft(page, `${url} browser-tab title`).toHaveTitle(title);
    });
  }
});
