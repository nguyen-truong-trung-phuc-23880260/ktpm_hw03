import { test, expect, openArticle, walkPages } from './_helpers';

// TC-USA-008 | NFR-USA-13 | BVA on ?page= (first, middle, last, beyond last, invalid) + H4/H1 | read-only (GET only)
// The last page is found by walking ?page=1,2,... of article 1 (capped at 30 GETs, low volume).
// "Beyond last is explained" = a visible message (.alert or text like "no ... comments") or a fallback to a page that shows comments.

interface PagerLink { label: string; href: string; cls: string }

async function pager(page: import('@playwright/test').Page): Promise<{ links: PagerLink[]; activeLabel: string }> {
  const links: PagerLink[] = await page.locator('ul.pagination li').evaluateAll((lis) =>
    lis.map((li) => ({
      label: (li.textContent || '').trim(),
      href: li.querySelector('a')?.getAttribute('href') || '',
      cls: li.className,
    })),
  );
  return { links, activeLabel: links.find((l) => l.cls.includes('active'))?.label ?? '' };
}
const num = (href: string) => Number((href.match(/page=([^&]*)/) ?? [])[1]);

test('TC-USA-008: Comment pager is understandable and consistent', {
  annotation: [{ type: 'requirement', description: 'NFR-USA-13' }],
  tag: '@read-only',
}, async ({ page }) => {
  const { last } = await walkPages(page, 1, 30);
  test.info().annotations.push({ type: 'observation', description: `article 1 has ${last} non-empty comment pages (walk capped at 30)` });
  expect(last, 'precondition: article 1 has at least 2 comment pages').toBeGreaterThanOrEqual(2);

  for (const n of [1, 2, last]) {
    await openArticle(page, 1, n);
    const { links, activeLabel } = await pager(page);
    expect.soft(activeLabel, `page ${n}: the current page is marked`).toBe(String(n));
    for (const l of links.filter((x) => /^\d+$/.test(x.label))) {
      expect.soft(num(l.href), `page ${n}: number link "${l.label}" goes to that page`).toBe(Number(l.label));
    }
    const prev = links.find((l) => l.label === 'Prev');
    const next = links.find((l) => l.label === 'Next');
    if (n === 1) expect.soft(prev?.cls, 'page 1: Prev is disabled').toContain('disabled');
    else expect.soft(num(prev?.href ?? ''), `page ${n}: Prev goes to ${n - 1}`).toBe(n - 1);
    if (n === last) expect.soft(next?.cls, `last page ${n}: Next is disabled`).toContain('disabled');
    else expect.soft(num(next?.href ?? ''), `page ${n}: Next goes to ${n + 1}`).toBe(n + 1);
  }

  // Click-through: Next from page 1 lands on page 2, Prev goes back.
  await openArticle(page, 1, 1);
  await page.locator('ul.pagination a', { hasText: /^Next$/ }).click();
  await expect.soft(page, 'clicking Next on page 1 shows page 2').toHaveURL(/page=2$/);
  await page.locator('ul.pagination a', { hasText: /^Prev$/ }).click();
  await expect.soft(page, 'clicking Prev on page 2 shows page 1').toHaveURL(/page=1$/);

  // Pages that do not exist or are invalid: explained, or a sensible fallback.
  for (const v of ['999', '0', 'abc']) {
    const { res, comments } = await openArticle(page, 1, v);
    const body = ((await page.locator('body').innerText()) || '').replace(/\s+/g, ' ');
    const explained = (await page.locator('.alert').count()) > 0 || /no (more )?comments|does not exist|not found|no results/i.test(body);
    expect.soft(res.status(), `?page=${v}: not a server error`).toBeLessThan(500);
    expect.soft(comments.length > 0 || explained, `?page=${v}: shows comments (fallback) or explains why there are none (comments: ${comments.length})`).toBe(true);
    const { links } = await pager(page);
    const next = links.find((l) => l.label === 'Next');
    if (next) expect.soft(num(next.href), `?page=${v}: Next target is a plain number (got "${next.href}")`).not.toBeNaN();
    if (next && /^\d+$/.test(v) && v !== '0') {
      expect.soft(num(next.href), `?page=${v}: Next target is ${Number(v) + 1}`).toBe(Number(v) + 1);
    }
  }
});
