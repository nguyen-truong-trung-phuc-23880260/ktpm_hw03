import { test, expect, ARTICLES } from './_helpers';

// TC-ARTICLE-002 | FR-ARTICLE-03, FR-ARTICLE-04 | checklist (HTML structure, brand spelling)
// The raw HTTP body is analysed (not the DOM) because the browser silently repairs unclosed <p> tags.
test('TC-ARTICLE-002: Article text is well-formed and the brand name is written consistently', {
  annotation: [{ type: 'requirement', description: 'FR-ARTICLE-03, FR-ARTICLE-04' }],
  tag: '@read-only',
}, async ({ request }) => {
  for (const art of ARTICLES) {
    await test.step(`article ${art.id}`, async () => {
      const res = await request.get(`/articles/${art.id}`);
      const html = await res.text();
      const m = html.match(/<div(?: class="text-justify")?>([\s\S]*?)<\/div>\s*<h3>Comments<\/h3>/);
      expect.soft(m, `article ${art.id}: body block found`).not.toBeNull();
      const body = (m?.[1] ?? '').trim();

      // Well-formed paragraphs: the body starts with <p>, ends with </p>, every <p> is closed before the next opens.
      const tokens = body.match(/<\/?p\b[^>]*>/gi) ?? [];
      let open = false;
      let wellFormed = tokens.length > 0 && /^<p\b/i.test(body) && /<\/p>$/i.test(body);
      for (const t of tokens) {
        if (/^<p/i.test(t)) { if (open) wellFormed = false; open = true; }
        else { if (!open) wellFormed = false; open = false; }
      }
      if (open) wellFormed = false;
      expect.soft(wellFormed, `article ${art.id}: <p>…</p> properly opened and closed`).toBe(true);
      const paragraphs = (body.match(/<p\b/gi) ?? []).length;
      expect.soft(paragraphs, `article ${art.id}: text split into several paragraphs (found ${paragraphs})`).toBeGreaterThanOrEqual(2);

      // Brand spelling: every "node js" variant must be exactly "NodeJS".
      const text = body.replace(/<[^>]+>/g, ' ');
      const variants = [...new Set(text.match(/node\s?js/gi) ?? [])];
      expect.soft(variants.filter((v) => v !== 'NodeJS'), `article ${art.id}: brand spellings other than "NodeJS" (all found: ${variants.join(', ') || 'none'})`).toEqual([]);
    });
  }
});
