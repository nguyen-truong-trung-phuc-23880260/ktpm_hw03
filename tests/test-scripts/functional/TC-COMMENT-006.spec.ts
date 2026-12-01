import { test, expect, annotate } from './_helpers';

// TC-COMMENT-006 | FR-COMMENT-08 | decision table (role → delete control) ; OWASP A01 – read-only, nothing is deleted
test('TC-COMMENT-006: Only authorised users can delete comments (anonymous visitor)', {
  annotation: [{ type: 'requirement', description: 'FR-COMMENT-08' }],
  tag: '@read-only',
}, async ({ page }, testInfo) => {
  await page.goto('/articles/1');
  const forms = page.locator('form[action^="/comments/"]');
  const count = await forms.count();
  const actions = await forms.evaluateAll((els) =>
    els.map((f) => ({
      action: f.getAttribute('action'),
      hiddenFields: [...f.querySelectorAll('input[type=hidden]')].map((i) => (i as HTMLInputElement).name),
    })),
  );
  annotate(testInfo, 'observation', `delete forms visible to anonymous: ${count}; sample: ${JSON.stringify(actions.slice(0, 3))}`);
  await expect.soft(page.locator('button.delete-comment'), 'anonymous visitor must not see delete buttons').toHaveCount(0);
  expect.soft(count, 'anonymous visitor must not be offered any delete form').toBe(0);
});
