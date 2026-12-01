import { test, expect, ARTICLES } from './_helpers';

// TC-HOME-001 | FR-HOME-01, FR-HOME-02 | use-case testing
test('TC-HOME-001: Home page lists 5 article cards and each card links to its article', {
  annotation: [{ type: 'requirement', description: 'FR-HOME-01, FR-HOME-02' }],
  tag: '@read-only',
}, async ({ page }) => {
  const res = await page.goto('/');
  expect.soft(res?.status(), 'GET / status').toBe(200);

  const cards = page.locator('article');
  await expect.soft(cards, 'exactly 5 cards').toHaveCount(5);

  for (const art of ARTICLES) {
    const col = page.locator('.col-md-4').nth(art.id - 1);
    await test.step(`card ${art.id}: ${art.title}`, async () => {
      await expect.soft(col.locator('.thumbnail img'), `card ${art.id} has an image`).toHaveCount(1);
      await expect.soft(col.locator('article h2 a'), `card ${art.id} title (in order)`).toHaveText(art.title);
      expect.soft((await col.locator('article div').first().innerText()).trim().length, `card ${art.id} has a summary`).toBeGreaterThan(0);
    });
  }

  for (const art of ARTICLES) {
    for (const how of ['image', 'title'] as const) {
      await test.step(`click ${how} of card ${art.id}`, async () => {
        await page.goto('/');
        const col = page.locator('.col-md-4').nth(art.id - 1);
        await (how === 'image' ? col.locator('.thumbnail a') : col.locator('article h2 a')).click();
        await expect.soft(page, `${how} of card ${art.id} opens /articles/${art.id}`).toHaveURL(new RegExp(`/articles/${art.id}$`));
        await expect.soft(page.locator('section h2').first(), `article title matches card ${art.id}`).toHaveText(art.title);
      });
    }
  }
});
