import { test, expect } from './_helpers';

// TC-USA-005 | NFR-USA-07, 08, 09 | WCAG DOM checklist (4.1.2, 1.3.1/3.3.2, 1.1.1, 2.4.4) | read-only
test('TC-USA-005: Accessible names, labels and alt text', {
  annotation: [{ type: 'requirement', description: 'NFR-USA-07, NFR-USA-08, NFR-USA-09' }],
  tag: '@read-only',
}, async ({ page }) => {
  // NFR-USA-07 + NFR-USA-08 on an article that has comments.
  await page.goto('/articles/1');
  const deleteButtons = await page.locator('button.delete-comment, form[action^="/comments/"] button').evaluateAll((els) =>
    els.map((b) => {
      const name = (b.getAttribute('aria-label') || b.getAttribute('title') || b.textContent || '').trim();
      // visually hidden text (.sr-only) counts as text content, so textContent is a fair accessible-name source
      return name;
    }),
  );
  expect(deleteButtons.length, 'precondition: article 1 has at least one comment with a delete button').toBeGreaterThan(0);
  expect.soft(deleteButtons.filter((n) => n === '').length, `delete buttons without an accessible name (of ${deleteButtons.length})`).toBe(0);

  const labelState = await page.evaluate(() => {
    const input = document.querySelector('input[name="comment"]') as HTMLInputElement | null;
    const label = document.querySelector('label[for]') as HTMLLabelElement | null;
    return {
      hasInput: !!input,
      forAttr: label?.getAttribute('for') ?? null,
      inputId: input?.id ?? '',
      controlIsInput: !!label && label.control === input,
      ariaLabel: input?.getAttribute('aria-label') ?? '',
    };
  });
  expect(labelState.hasInput, 'comment input exists').toBe(true);
  expect.soft(labelState.controlIsInput || labelState.ariaLabel !== '', `comment input has an associated label (label for="${labelState.forAttr}", input id="${labelState.inputId}")`).toBe(true);

  // NFR-USA-09 on Home and an article.
  for (const path of ['/', '/articles/1']) {
    await page.goto(path);
    const imgs = await page.locator('img').evaluateAll((els) => els.map((e) => ({ src: e.getAttribute('src'), alt: e.getAttribute('alt') })));
    const noAlt = imgs.filter((i) => i.alt === null).map((i) => i.src);
    expect.soft(noAlt, `${path}: images without an alt attribute`).toEqual([]);
    const links = await page.locator('a').evaluateAll((els) =>
      els.map((a) => {
        const t = (a.textContent || '').trim() || a.getAttribute('aria-label') || a.querySelector('img[alt]:not([alt=""])')?.getAttribute('alt') || '';
        return { href: a.getAttribute('href'), name: t.trim() };
      }),
    );
    expect.soft(links.filter((l) => l.name === '').map((l) => l.href), `${path}: links without an accessible name`).toEqual([]);
  }
});
