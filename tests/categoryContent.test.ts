import { describe, expect, it } from 'vitest';
import { CATEGORY_CONTENT } from '../src/data/categoryContent';
import { CATEGORIES, GAMES } from '../src/games/meta';
import { faqJsonLd } from '../src/lib/seo';

function visibleCopyWords(content: (typeof CATEGORY_CONTENT)[keyof typeof CATEGORY_CONTENT]) {
  const copy = [
    'About category games',
    'Skills you can practise',
    'Choose by time and difficulty',
    'Compare a few picks',
    'Frequently asked questions',
    ...content.overview,
    ...content.skills.flatMap(({ title, text }) => [title, text]),
    ...content.choosing.flatMap(({ title, text }) => [title, text]),
    ...content.comparisons.flatMap(({ title, text }) => [title, text]),
    ...content.faqs.flatMap(({ q, a }) => [q, a]),
  ].join(' ');
  return copy.match(/\b[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*\b/gu)?.length ?? 0;
}

describe('category editorial content', () => {
  it('provides 450–600 visible editorial words and category-specific FAQs per category', () => {
    const overviews = new Set<string>();
    const wordCounts: Record<string, number> = {};
    for (const { id } of CATEGORIES) {
      const content = CATEGORY_CONTENT[id];
      wordCounts[id] = visibleCopyWords(content);
      expect(content.faqs.length, `${id} FAQs`).toBeGreaterThanOrEqual(3);
      expect(content.faqs.length, `${id} FAQs`).toBeLessThanOrEqual(4);
      expect(new Set(content.faqs.map(({ q }) => q)).size).toBe(content.faqs.length);
      expect(content.faqs.every(({ q, a }) => q.length > 0 && a.length > 0)).toBe(true);
      overviews.add(content.overview.join(' '));
    }
    expect(Object.entries(wordCounts).filter(([, count]) => count < 450 || count > 600)).toEqual([]);
    expect(overviews.size).toBe(CATEGORIES.length);
  });

  it('curates only real games from the matching category and emits the same FAQ entries used by the page', () => {
    for (const { id } of CATEGORIES) {
      const content = CATEGORY_CONTENT[id];
      expect(content.comparisons.length).toBeGreaterThanOrEqual(3);
      expect(new Set(content.comparisons.map(({ gameSlug }) => gameSlug)).size).toBe(content.comparisons.length);
      for (const { gameSlug } of content.comparisons) {
        expect(GAMES.find(({ slug, category }) => slug === gameSlug && category === id), `${id}/${gameSlug}`).toBeDefined();
        expect(`/games/${gameSlug}/`).toMatch(/\/$/);
      }

      const schema = faqJsonLd(content.faqs);
      expect(schema).not.toBeNull();
      const entities = schema!.mainEntity as { name: string; acceptedAnswer: { text: string } }[];
      expect(entities.map(({ name, acceptedAnswer }) => ({ q: name, a: acceptedAnswer.text }))).toEqual(content.faqs);
    }
  });
});
