import { test, expect } from './_helpers';

// TC-USA-002 | NFR-USA-03, NFR-USA-14 | H1/H9 message checklist | read-only (GET only)
// Spelling: only the known typo list below is checked automatically; clarity/wording is judged by the student (manual).
const TYPOS = [/comeback/i];

test('TC-USA-002: Messages for unavailable features and error pages', {
  annotation: [{ type: 'requirement', description: 'NFR-USA-03, NFR-USA-14' }],
  tag: '@read-only',
}, async ({ page }) => {
  // NFR-USA-03: Register / Login explain the situation and offer a way forward (menu / link).
  for (const path of ['/register', '/login']) {
    await page.goto(path);
    const text = ((await page.locator('.container .col-md-12').first().innerText().catch(() => '')) || '').trim();
    expect.soft(text, `${path}: explains the feature is unavailable`).toMatch(/under construction|not available|coming soon/i);
    await expect.soft(page.locator('#mainMenu a', { hasText: /^Home$/ }), `${path}: a way forward (Home in the menu) is visible`).toBeVisible();
    for (const t of TYPOS) expect.soft(text, `${path}: no known typo ${t}`).not.toMatch(t);
  }

  // NFR-USA-14: error pages say what happened, use the same wording, no raw server error.
  const messages: Record<string, string> = {};
  for (const path of ['/articles/0', '/articles/6', '/articles/abc', '/nonexistent']) {
    await page.goto(path);
    const alert = ((await page.locator('.alert').first().innerText().catch(() => '')) || '').trim();
    messages[path] = alert;
    expect.soft(alert, `${path}: says that the page/article was not found`).toMatch(/not found/i);
    expect.soft(alert, `${path}: is not a raw "Internal Server Error"`).not.toMatch(/internal server error/i);
    await expect.soft(page.locator('#mainMenu a', { hasText: /^Home$/ }), `${path}: user can continue (menu)`).toBeVisible();
  }
  const distinct = new Set(Object.values(messages).map((m) => m.trim()));
  expect.soft(distinct.size, `all not-found messages use one wording, got ${JSON.stringify(messages)}`).toBe(1);
});
