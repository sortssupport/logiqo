import { describe, expect, it } from 'vitest';
import { GAMES } from '../src/games/meta';
import { getGameSeo } from '../src/data/seoContent';

describe('game SEO content', () => {
  const visibleGuideText = (content: ReturnType<typeof getGameSeo>) =>
    [
      content.intro,
      ...content.howToPlay,
      content.controls,
      ...content.rules,
      ...content.tips,
      ...(content.deepDive ?? []),
      ...content.faqs.flatMap(({ q, a }) => [q, a]),
    ].join(' ');

  it('provides search-length metadata and visible FAQ coverage for every game', () => {
    const guideSignatures = new Set<string>();
    const gameSpecificNotes = new Set<string>();
    const guideParagraphs: { slug: string; text: string }[] = [];
    for (const game of GAMES) {
      const content = getGameSeo(game.slug);
      expect(content.seoTitle.length, `${game.slug} title`).toBeGreaterThanOrEqual(50);
      expect(content.seoTitle.length, `${game.slug} title`).toBeLessThanOrEqual(60);
      expect(content.seoDescription.length, `${game.slug} description`).toBeGreaterThanOrEqual(140);
      expect(content.seoDescription.length, `${game.slug} description`).toBeLessThanOrEqual(160);
      expect(content.faqs.length, `${game.slug} FAQs`).toBeGreaterThanOrEqual(4);
      expect(content.faqs.length, `${game.slug} FAQs`).toBeLessThanOrEqual(6);
      expect(content.faqs.every((faq) => faq.q.length > 0 && faq.a.length > 0)).toBe(true);
      expect(new Set(content.faqs.map((faq) => faq.q)).size, `${game.slug} unique FAQs`).toBe(content.faqs.length);
      expect(content.deepDive?.length, `${game.slug} additional guide paragraphs`).toBe(3);
      const note = content.deepDive![2].toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      expect(gameSpecificNotes.has(note), `${game.slug} unique implementation note`).toBe(false);
      gameSpecificNotes.add(note);
      guideParagraphs.push(...content.deepDive!.map((text) => ({ slug: game.slug, text })));
      const wordCount = visibleGuideText(content).trim().split(/\s+/).length;
      expect(wordCount, `${game.slug} visible guide words`).toBeGreaterThanOrEqual(450);
      expect(wordCount, `${game.slug} visible guide words`).toBeLessThanOrEqual(650);
      const signature = content.intro.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      expect(guideSignatures.has(signature), `${game.slug} unique overview`).toBe(false);
      guideSignatures.add(signature);
    }

    for (let first = 0; first < guideParagraphs.length; first += 1) {
      const firstWords = new Set(guideParagraphs[first].text.toLowerCase().match(/[a-z0-9]{4,}/g) ?? []);
      for (let second = first + 1; second < guideParagraphs.length; second += 1) {
        const secondWords = new Set(guideParagraphs[second].text.toLowerCase().match(/[a-z0-9]{4,}/g) ?? []);
        const shared = [...firstWords].filter((word) => secondWords.has(word)).length;
        const similarity = shared / (firstWords.size + secondWords.size - shared);
        expect(
          similarity,
          `${guideParagraphs[first].slug} and ${guideParagraphs[second].slug} repeated guide wording`,
        ).toBeLessThan(0.65);
      }
    }
  });
});
