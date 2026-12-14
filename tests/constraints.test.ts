import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { GAMES } from '../src/games/meta';
import { loaders } from '../src/games/registry';
import { getGameSeo } from '../src/data/seoContent';
import { organizationJsonLd, SORTS_PROPERTIES } from '../src/data/ecosystem';

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const ROOT = join(__dirname, '..', 'src');
const SRC = walk(ROOT).filter((f) => /\.(tsx?|css)$/.test(f));
const rel = (f: string) => relative(ROOT, f).replace(/\\/g, '/');

describe('project constraints', () => {
  it('never uses browser storage or network APIs for game data', () => {
    const bannedStorage = /\b(localStorage|sessionStorage|indexedDB)\b/;
    const bannedNet = /\b(fetch\(|XMLHttpRequest|WebSocket|navigator\.sendBeacon)\b/;
    const storageOffenders = SRC.filter((f) => bannedStorage.test(readFileSync(f, 'utf8')));
    const netOffenders = SRC.filter((f) => bannedNet.test(readFileSync(f, 'utf8')));
    expect(storageOffenders).toEqual([]);
    expect(netOffenders).toEqual([]);
  });

  it('limits document.cookie to the AdSense consent helper', () => {
    const cookieUse = SRC.filter((f) => /\bdocument\.cookie\b/.test(readFileSync(f, 'utf8')));
    expect(cookieUse.map(rel)).toEqual(['ads/consent.ts']);
  });

  it('loads no remote game assets (images, fonts); legal/ad links may use https', () => {
    const remote = /(src|href)=["']https?:|url\(\s*["']?https?:|@import\s+["']?https?:/;
    const allow = new Set([
      'pages/PrivacyPolicy.tsx', // Google ads / privacy policy outbound links
      'pages/Terms.tsx',
      'pages/About.tsx',
      'pages/Contact.tsx',
      'ads/AdUnit.tsx', // loads AdSense script only when configured
    ]);
    const offenders = SRC.filter((f) => remote.test(readFileSync(f, 'utf8')) && !allow.has(rel(f)));
    expect(offenders).toEqual([]);
  });

  it('has 50 games with unique slugs, each with a loader', () => {
    expect(GAMES).toHaveLength(50);
    expect(new Set(GAMES.map((g) => g.slug)).size).toBe(50);
    for (const g of GAMES) expect(typeof loaders[g.slug], g.slug).toBe('function');
  });

  it('every game has unique SEO content', () => {
    const titles = new Set<string>();
    const intros = new Set<string>();
    for (const g of GAMES) {
      const seo = getGameSeo(g.slug);
      expect(seo.seoTitle.length).toBeGreaterThan(10);
      expect(seo.seoDescription.length).toBeGreaterThan(40);
      expect(seo.faqs.length).toBeGreaterThan(0);
      titles.add(seo.seoTitle);
      intros.add(seo.intro);
    }
    expect(titles.size).toBe(50);
    expect(intros.size).toBe(50);
  });

  it('every game guide has substantive copy and four or five specific FAQs', () => {
    for (const game of GAMES) {
      const seo = getGameSeo(game.slug);
      const words = [
        seo.intro,
        ...seo.howToPlay,
        seo.controls,
        ...seo.rules,
        ...seo.tips,
        ...seo.faqs.flatMap(({ q, a }) => [q, a]),
        ...(seo.deepDive ?? []),
      ]
        .join(' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
      expect(words.length, game.slug).toBeGreaterThanOrEqual(650);
      expect(seo.faqs.length, game.slug).toBeGreaterThanOrEqual(4);
      expect(seo.faqs.length, game.slug).toBeLessThanOrEqual(5);
    }
  });

  it('publishes the eight SORTS properties in organization data', () => {
    expect(SORTS_PROPERTIES).toHaveLength(8);
    const org = organizationJsonLd('https://logiqo.sortstoolstack.in/contact/');
    expect(org.sameAs).toContain('https://www.instagram.com/sortstoolstack.in/');
    expect(org.hasPart.map((site) => site.url)).toEqual(SORTS_PROPERTIES.map((site) => site.url));
  });

  it('every game module loads and default-exports a component', async () => {
    for (const g of GAMES) {
      const mod = await loaders[g.slug]();
      expect(typeof mod.default, g.slug).toBe('function');
    }
  }, 60000);
});
