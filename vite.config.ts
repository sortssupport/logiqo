import { type Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { CATEGORIES, GAMES } from './src/games/meta.js';

const SITE_URL = (process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://playhub.example.com').replace(/\/$/, '');
const ADSENSE_CLIENT = (process.env.VITE_ADSENSE_CLIENT || '').trim();

/** Emits sitemap.xml, robots.txt, and ads.txt at build time. */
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
        ...CATEGORIES.map((c) => ({ path: `/category/${c.slug}`, priority: '0.9' })),
        ...GAMES.map((g) => ({ path: `/games/${g.slug}`, priority: '0.8' })),
        { path: '/about', priority: '0.5' },
        { path: '/privacy-policy', priority: '0.5' },
        { path: '/terms-and-conditions', priority: '0.4' },
        { path: '/contact', priority: '0.5' },
      ];
      const xml =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        staticPages
          .map(
            (u) =>
              `  <url><loc>${SITE_URL}${u.path}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${u.priority}</priority></url>`,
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
        : `# PlayHub ads.txt — replace with your publisher line after AdSense approval:\n# google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0\n`;
      this.emitFile({ type: 'asset', fileName: 'ads.txt', source: adsTxt });
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFiles()],
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
});
