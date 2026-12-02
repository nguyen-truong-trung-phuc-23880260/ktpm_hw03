import { Page } from '@playwright/test';

// GUI helpers. The generic helpers (test with evidence fixture, ALLOW_WRITES, getComments, deleteOwnComment, ...)
// are shared with the functional area and re-exported unchanged; nothing in ../functional is edited.
export * from '../functional/_helpers';

export const VIEWPORTS = {
  mobile: { width: 375, height: 812 },
  tabletEdge: { width: 767, height: 1024 },
  tablet: { width: 768, height: 1024 },
  desktopBelow: { width: 1199, height: 800 },
  desktopEdge: { width: 1200, height: 800 },
  desktop: { width: 1280, height: 800 },
} as const;

/** True when the page scrolls horizontally (content wider than the viewport). */
export async function hasHorizontalScroll(page: Page): Promise<{ scroll: boolean; scrollWidth: number; clientWidth: number }> {
  return page.evaluate(() => {
    const d = document.documentElement;
    return { scroll: d.scrollWidth > d.clientWidth + 1, scrollWidth: d.scrollWidth, clientWidth: d.clientWidth };
  });
}

/** Elements (img, text blocks) whose right edge is beyond the viewport: cut-off candidates. */
export async function elementsBeyondViewport(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const w = document.documentElement.clientWidth;
    const out: string[] = [];
    document.querySelectorAll('img, h1, h2, h3, p, article, .thumbnail, .alert, footer, li').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.right > w + 1) {
        out.push(`${el.tagName.toLowerCase()} right=${Math.round(r.right)} > ${w}`);
      }
    });
    return out;
  });
}

/** Evidence note for subjective checks: recorded for the student, not asserted. */
export const SUBJECTIVE = 'Subjective check: recorded for the student, not asserted';
