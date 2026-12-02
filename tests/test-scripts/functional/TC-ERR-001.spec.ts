import { test, expect, INTERNAL_LEAK, expectNavbarAndFooter } from './_helpers';

// TC-ERR-001 | FR-ERR-01, FR-ERR-02, FR-ERR-03 | EP on error triggers + error guessing (harmless probes only)
test('TC-ERR-001: Unknown routes give a friendly 404 page without internal details and with consistent wording', {
  annotation: [{ type: 'requirement', description: 'FR-ERR-01, FR-ERR-02, FR-ERR-03' }],
  tag: '@read-only',
}, async ({ page }) => {
  const urls = ['/no-such-page', '/a/b/c', '/articles/1/extra', '/%00', '/%3Cscript%3E'];
  const messages = new Map<string, string>();

  for (const url of [...urls, '/articles/abc']) {
    await test.step(`GET ${url}`, async () => {
      const res = await page.goto(url);
      expect.soft(res?.status(), `${url}: HTTP status must be 404`).toBe(404);
      await expectNavbarAndFooter(page);
      const html = await page.content();
      expect.soft(INTERNAL_LEAK.test(html), `${url}: no stack trace / path / framework detail`).toBe(false);
      messages.set(url, ((await page.locator('.alert').first().textContent({ timeout: 2000 }).catch(() => null)) ?? '(no message)').trim());
    });
  }

  await test.step('Wording and capitalisation identical for all error types', async () => {
    const distinct = [...new Set(messages.values())];
    expect.soft(distinct, `error messages seen: ${JSON.stringify(Object.fromEntries(messages))}`).toHaveLength(1);
  });
});
