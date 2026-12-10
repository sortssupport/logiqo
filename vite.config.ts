import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { type Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { CATEGORIES, GAMES } from './src/games/meta.js';
import { getGameSeo } from './src/data/seoContent.js';

const SITE_URL = (process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://logiqo.sortstoolstack.in').replace(/\/+$/, '');
const ADSENSE_CLIENT = (process.env.VITE_ADSENSE_CLIENT_ID || process.env.VITE_ADSENSE_CLIENT || '').trim();

interface RouteSeo {
  path: string;
  title: string;
  description: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
}

function absoluteUrl(path: string) {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function routeHtml(template: string, route: RouteSeo): string {
  const canonical = absoluteUrl(route.path);
  const metadataNames = new Set([
    'description',
    'robots',
    'og:title',
    'og:description',
    'og:url',
    'og:type',
    'og:site_name',
    'og:image',
    'twitter:card',
    'twitter:title',
    'twitter:description',
    'twitter:image',
  ]);
  let html = template
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\b[^>]*>/gi, (tag) => {
      const key = tag.match(/(?:name|property)\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();
      return key && metadataNames.has(key) ? '' : tag;
    })
    .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi, '')
    .replace(/<script\b(?=[^>]*\btype=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/gi, '');

  const tags = [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    `<meta name="robots" content="${route.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Logiqo" />',
    `<meta property="og:image" content="${escapeHtml(absoluteUrl('/og-default.svg'))}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(absoluteUrl('/og-default.svg'))}" />`,
  ];
  if (route.jsonLd) {
    const jsonLd = JSON.stringify(route.jsonLd).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json">${jsonLd}</script>`);
  }
  return html.replace('</head>', `  ${tags.join('\n  ')}\n  </head>`);
}

const CATEGORY_SEO: Record<string, { title: string; description: string }> = {
  arcade: {
    title: 'Free Arcade Games Online — Snake, Shooters & More | Logiqo',
    description:
      'Play free arcade games online: snake, flappy-style flyers, dino runner, space shooter, pong and more. No download HTML5 games.',
  },
  puzzle: {
    title: 'Free Puzzle Games Online — 2048, Sudoku, Minesweeper | Logiqo',
    description: 'Play free puzzle games online including 2048, Sudoku, Minesweeper, word search and match-3. No download required.',
  },
  brain: {
    title: 'Brain Games Online Free — Memory, Chess, Reaction | Logiqo',
    description:
      'Play free brain games online: memory matching, chess, checkers, reaction time test and more. Train your mind in the browser.',
  },
  word: {
    title: 'Word Games Online Free — Typing Test, Hangman, Crossword | Logiqo',
    description: 'Play free word games online: word guess, hangman, anagrams, crossword and typing speed test. Browser play, no download.',
  },
  quiz: {
    title: 'Free Quizzes Online — Science, Geography, Grammar & More | Logiqo',
    description: 'Play free quizzes online: general knowledge, science, geography, English grammar, sports and more. Instant browser quizzes.',
  },
};

const PAGE_SEO: RouteSeo[] = [
  {
    path: '/',
    title: 'Logiqo — 50 Free Online Browser Games (No Download)',
    description:
      'Play 50 free online games in your browser: arcade, puzzle, brain, word and quiz. Free HTML5 games for mobile and desktop — no sign-up, no downloads.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Logiqo',
        url: SITE_URL,
        logo: absoluteUrl('/favicon.svg'),
        description: 'Free HTML5 browser games — arcade, puzzle, brain, word and quiz. No download, no sign-up.',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Logiqo',
        url: SITE_URL,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/games?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      breadcrumb([{ name: 'Home', path: '/' }]),
    ],
  },
  {
    path: '/games',
    title: 'All Free Online Games — Logiqo Browser Games',
    description:
      'Browse 50 free HTML5 games: arcade, puzzle, brain, word and quiz. Play free online games without download on mobile, tablet or desktop.',
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Logiqo', url: SITE_URL },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'All games', path: '/games' },
      ]),
    ],
  },
  ...CATEGORIES.map((category) => {
    const seo = CATEGORY_SEO[category.slug];
    return {
      path: `/category/${category.slug}`,
      title: seo.title,
      description: seo.description,
      jsonLd: breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Games', path: '/games' },
        { name: category.label, path: `/category/${category.slug}` },
      ]),
    };
  }),
  {
    path: '/about',
    title: 'About Logiqo — Free Browser Games',
    description:
      'Logiqo is a free HTML5 gaming site with 50 arcade, puzzle, brain, word and quiz games. No sign-up, no downloads, nothing permanently saved.',
    jsonLd: breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ]),
  },
  {
    path: '/contact',
    title: 'Contact Logiqo',
    description: 'Contact Logiqo about free browser games, privacy, or advertising inquiries.',
    jsonLd: breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]),
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Logiqo',
    description:
      'Logiqo privacy policy: how browser games work, advertising cookies, Google advertising services, and your controls.',
    jsonLd: breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ]),
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions | Logiqo',
    description: 'Terms and conditions for using Logiqo free browser games.',
    jsonLd: breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Terms and Conditions', path: '/terms-and-conditions' },
    ]),
  },
  {
    path: '/disclaimer',
    title: 'Disclaimer | Logiqo',
    description:
      'Read the Logiqo disclaimer covering browser games, informational content, service availability, advertising, and third-party websites.',
    jsonLd: breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ]),
  },
];

function seoFiles(): Plugin {
  return {
    name: 'seo-files',
    transformIndexHtml() {
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: `${SITE_URL}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: `${SITE_URL}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: `${SITE_URL}/og-default.svg` }, injectTo: 'head' },
      ];
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const staticPages = [
        { path: '/', priority: '1.0' },
        { path: '/games', priority: '0.95' },
        ...CATEGORIES.map((category) => ({ path: `/category/${category.slug}`, priority: '0.9' })),
        ...GAMES.map((game) => ({ path: `/games/${game.slug}`, priority: '0.8' })),
        { path: '/about', priority: '0.5' },
        { path: '/privacy-policy', priority: '0.5' },
        { path: '/terms-and-conditions', priority: '0.4' },
        { path: '/disclaimer', priority: '0.5' },
        { path: '/contact', priority: '0.5' },
      ];
      const xml =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        staticPages
          .map(
            (page) =>
              `  <url><loc>${SITE_URL}${page.path}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${page.priority}</priority></url>`,
          )
          .join('\n') +
        '\n</urlset>\n';
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nDisallow: /404\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      });
      const adsTxt = ADSENSE_CLIENT
        ? `google.com, ${ADSENSE_CLIENT.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`
        : '# Logiqo ads.txt — add the approved publisher line when AdSense is enabled.\n';
      this.emitFile({ type: 'asset', fileName: 'ads.txt', source: adsTxt });
    },
    async closeBundle() {
      const outputDir = join(process.cwd(), 'dist');
      const indexFile = join(outputDir, 'index.html');
      if (!existsSync(indexFile)) return;
      const template = await readFile(indexFile, 'utf8');

      const writeRoute = async (route: RouteSeo) => {
        const html = routeHtml(template, route);
        if (route.path === '/') {
          await writeFile(indexFile, html);
          return;
        }
        const routeDir = join(outputDir, ...route.path.replace(/^\/+/, '').split('/'));
        await mkdir(routeDir, { recursive: true });
        await writeFile(join(routeDir, 'index.html'), html);
      };

      for (const route of PAGE_SEO) await writeRoute(route);

      for (const game of GAMES) {
        const content = getGameSeo(game.slug);
        const path = `/games/${game.slug}`;
        const faq = {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: content.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        };
        const videoGame = {
          '@context': 'https://schema.org',
          '@type': ['VideoGame', 'WebApplication'],
          name: game.title,
          description: content.seoDescription,
          url: absoluteUrl(path),
          image: absoluteUrl('/og-default.svg'),
          genre: game.category,
          applicationCategory: 'GameApplication',
          operatingSystem: 'Any',
          isAccessibleForFree: true,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
          },
        };
        await writeRoute({
          path,
          title: content.seoTitle,
          description: content.seoDescription,
          jsonLd: [
            breadcrumb([
              { name: 'Home', path: '/' },
              { name: 'Games', path: '/games' },
              {
                name: game.category,
                path: `/category/${CATEGORIES.find((category) => category.id === game.category)?.slug ?? game.category.toLowerCase()}`,
              },
              { name: game.title, path },
            ]),
            videoGame,
            faq,
          ],
        });
      }

      await writeFile(join(outputDir, '404.html'), routeHtml(template, {
        path: '/404',
        title: 'Page not found | Logiqo',
        description: 'This page does not exist on Logiqo.',
        noindex: true,
      }));
    },
  };
}

function productionUrlFallback(): Plugin {
  return {
    name: 'production-url-fallback',
    apply: 'build',
    renderChunk(code) {
      const output = code.replaceAll('http://localhost', SITE_URL);
      return output === code ? null : output;
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFiles(), productionUrlFallback()],
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
});
