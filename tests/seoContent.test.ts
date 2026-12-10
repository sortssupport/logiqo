import { describe, expect, it } from 'vitest';
import { GAMES } from '../src/games/meta';
import { getGameSeo } from '../src/data/seoContent';

describe('game SEO content', () => {
  it('provides search-length metadata and visible FAQ coverage for every game', () => {
    for (const game of GAMES) {
      const content = getGameSeo(game.slug);
      expect(content.seoTitle.length, `${game.slug} title`).toBeGreaterThanOrEqual(50);
      expect(content.seoTitle.length, `${game.slug} title`).toBeLessThanOrEqual(60);
      expect(content.seoDescription.length, `${game.slug} description`).toBeGreaterThanOrEqual(140);
      expect(content.seoDescription.length, `${game.slug} description`).toBeLessThanOrEqual(160);
      expect(content.faqs.length, `${game.slug} FAQs`).toBeGreaterThanOrEqual(4);
      expect(content.faqs.length, `${game.slug} FAQs`).toBeLessThanOrEqual(6);
      expect(content.faqs.every((faq) => faq.q.length > 0 && faq.a.length > 0)).toBe(true);
    }
  });
});
