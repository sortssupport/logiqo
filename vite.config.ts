import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { type Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { CATEGORIES, GAMES } from './src/games/meta.js';
import { CATEGORY_CONTENT } from './src/data/categoryContent.js';
import { INSTAGRAM_URL, organizationJsonLd, SORTS_PROPERTIES } from './src/data/ecosystem.js';
import { getGameSeo } from './src/data/seoContent.js';

const SITE_URL = (process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://logiqo.sortstoolstack.in').replace(/\/+$/, '');
const ADSENSE_CLIENT = (process.env.VITE_ADSENSE_CLIENT_ID || process.env.VITE_ADSENSE_CLIENT || '').trim();

interface RouteSeo {
  path: string;
  title: string;
  description: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
  bodyHtml?: string;
}

function absoluteUrl(path: string) {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

function routeUrl(path: string) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return absoluteUrl(normalized === '/' ? '/' : `${normalized.replace(/\/+$/, '')}/`);
}

function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: routeUrl(item.path),
    })),
  };
}

function faqPage(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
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
  const canonical = routeUrl(route.path);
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
  {
    const routeData = route.jsonLd ? (Array.isArray(route.jsonLd) ? route.jsonLd : [route.jsonLd]) : [];
    const page = { '@context': 'https://schema.org', '@type': 'WebPage', name: route.title, url: canonical };
    const jsonLd = JSON.stringify([organizationJsonLd(routeUrl('/contact')), page, ...routeData]).replace(/</g, '\\u003c');
    tags.push(`<script id="logiqo-jsonld" type="application/ld+json">${jsonLd}</script>`);
  }
  html = html.replace('</head>', `  ${tags.join('\n  ')}\n  </head>`);
  if (route.bodyHtml) {
    html = html.replace(/<div id="root"[^>]*>[\s\S]*?<\/div>/, `<div id="root">${route.bodyHtml}</div>`);
  }
  return html;
}

function staticFooterHtml() {
  const properties = SORTS_PROPERTIES.map(
    (property) => `<a href="${property.url}" target="_blank" rel="noopener">${escapeHtml(property.name)}</a>`,
  ).join('');
  return `<footer class="footer"><div class="footer-inner"><nav class="footer-nav" aria-label="Footer"><a href="${routeUrl('/games')}">All games</a><a href="${routeUrl('/about')}">About</a><a href="${routeUrl('/privacy-policy')}">Privacy</a><a href="${routeUrl('/terms-and-conditions')}">Terms</a><a href="${routeUrl('/disclaimer')}">Disclaimer</a><a href="${routeUrl('/contact')}">Contact</a></nav><p>Questions? Email <a href="mailto:sortssupport@gmail.com">sortssupport@gmail.com</a>. Logiqo is part of SORTS ToolStack.</p><nav class="footer-social" aria-label="Social channels"><a href="${INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">Instagram</a><span>YouTube — Coming soon</span></nav><section class="ecosystem-links" aria-label="More free tools and games from SortsToolStack"><h2>More Free Tools &amp; Games from SortsToolStack</h2><nav aria-label="SortsToolStack properties">${properties}</nav></section></div></footer>`;
}

function staticPageBody(path: string): string | undefined {
  const categoryMatch = path.match(/^\/category\/([^/]+)$/);
  if (categoryMatch) return categoryBody(categoryMatch[1]);
  const content: Record<string, string> = {
    '/': `<main class="wrap"><h1>Free browser games from Logiqo</h1><p>Logiqo by SORTS ToolStack offers 50 free arcade, puzzle, brain, word, and quiz games that run directly in your browser. Play on desktop, tablet, or mobile without creating an account or downloading an app.</p><p>All games run locally in your active browser tab; gameplay is not uploaded to a Logiqo game server. Explore the five categories below or browse the <a href="${routeUrl('/games')}">complete game catalogue</a> to find a quick challenge.</p><section><h2>Browse by category</h2><ul><li><a href="${routeUrl('/category/arcade')}">Arcade Games</a> — Fast-paced action and timing challenges including <a href="${routeUrl('/games/snake')}">Snake</a>, <a href="${routeUrl('/games/flap-glider')}">Flap Glider</a>, <a href="${routeUrl('/games/dino-runner')}">Dino Runner</a>, <a href="${routeUrl('/games/brick-breaker')}">Brick Breaker</a>, and <a href="${routeUrl('/games/space-shooter')}">Space Shooter</a>.</li><li><a href="${routeUrl('/category/puzzle')}">Puzzle Games</a> — Pattern, logic, and board-clearing classics such as <a href="${routeUrl('/games/2048')}">2048</a>, <a href="${routeUrl('/games/sudoku')}">Sudoku</a>, <a href="${routeUrl('/games/minesweeper')}">Minesweeper</a>, <a href="${routeUrl('/games/nonogram')}">Nonogram</a>, and <a href="${routeUrl('/games/mahjong-solitaire')}">Mahjong Solitaire</a>.</li><li><a href="${routeUrl('/category/brain')}">Brain &amp; Strategy Games</a> — Turn-based and memory formats including <a href="${routeUrl('/games/chess')}">Chess</a>, <a href="${routeUrl('/games/checkers')}">Checkers</a>, <a href="${routeUrl('/games/connect-four')}">Connect Four</a>, <a href="${routeUrl('/games/memory-match')}">Memory Match</a>, and <a href="${routeUrl('/games/reaction-test')}">Reaction Test</a>.</li><li><a href="${routeUrl('/category/word')}">Word &amp; Number Games</a> — Vocabulary, spelling, and speed challenges such as <a href="${routeUrl('/games/word-guess')}">Word Guess</a>, <a href="${routeUrl('/games/hangman')}">Hangman</a>, <a href="${routeUrl('/games/crossword')}">Crossword</a>, <a href="${routeUrl('/games/anagram')}">Anagram</a>, and <a href="${routeUrl('/games/typing-test')}">Typing Test</a>.</li><li><a href="${routeUrl('/category/quiz')}">Quizzes</a> — Subject-focused trivia including <a href="${routeUrl('/games/general-knowledge')}">General Knowledge</a>, <a href="${routeUrl('/games/science-quiz')}">Science Quiz</a>, <a href="${routeUrl('/games/geography-quiz')}">Geography Quiz</a>, <a href="${routeUrl('/games/grammar-quiz')}">Grammar Quiz</a>, and <a href="${routeUrl('/games/computer-quiz')}">Computer Knowledge Quiz</a>.</li></ul></section></main>`,
    '/games': `<main class="wrap"><h1>All free online games</h1><p>Browse 50 free browser games across arcade, puzzle, brain, word, and quiz categories. Play on mobile, tablet, or desktop without installing an app or creating an account.</p><ul>${GAMES.map((game) => `<li><a href="${routeUrl(`/games/${game.slug}`)}">${escapeHtml(game.title)}</a> — ${escapeHtml(game.description)}</li>`).join('')}</ul></main>`,
    '/about': `<main class="wrap legal-page"><nav aria-label="Breadcrumb"><a href="${routeUrl('/')}">Home</a> / About</nav><h1>About Logiqo</h1><p>Logiqo is part of SORTS ToolStack, whose mission is “Making Technology, Knowledge, and Digital Tools Easy for Everyone.” We build approachable digital experiences for students, teachers, families, and everyday users.</p><p>Logiqo offers free browser-based brain games and logic puzzles alongside arcade, word, and quiz games. They run locally in your browser without requiring an account sign-up or uploading gameplay to a Logiqo server.</p><h2>Explore the games</h2><p>Choose from arcade games that reward timing, puzzles that ask you to spot patterns, board games that invite planning, word challenges, and topic quizzes. The collection is designed for short sessions and can be opened directly in a modern browser.</p><h2>Privacy and access</h2><p>You can start playing without installing an app or creating a Logiqo account. Game progress is kept in the current tab and is not sent to a Logiqo gameplay server. See our <a href="${routeUrl('/privacy-policy')}">Privacy Policy</a> for information about the website and advertising configuration.</p><p>Visit <a href="${routeUrl('/contact')}">Contact</a> to report an issue or ask a question.</p></main>`,
    '/contact': `<main class="wrap legal-page"><nav aria-label="Breadcrumb"><a href="${routeUrl('/')}">Home</a> / Contact</nav><h1>Contact</h1><section><h2>Email Logiqo Support</h2><p>For game support, privacy questions, accessibility feedback, or partnerships, contact the SORTS ToolStack team.</p><p><a href="mailto:sortssupport@gmail.com">sortssupport@gmail.com</a></p><p>Our team reviews messages and aims to address issues as quickly as possible.</p></section><h2>Reporting a game issue</h2><p>To help us understand and reproduce a problem, include:</p><ul><li>The game name and its page URL.</li><li>A brief description of what happened and what you expected.</li><li>The steps that reproduce the issue, if you know them.</li><li>Your browser name/version and device type or operating system.</li></ul><p>Please do not email passwords, private keys, personal identity documents, or other sensitive information. Logiqo does not need those details to investigate a gameplay issue.</p><h2>Social channels</h2><p>Instagram: <a href="https://www.instagram.com/sortstoolstack.in/" target="_blank" rel="noopener noreferrer">@sortstoolstack.in</a></p><p>YouTube: Coming soon</p></main>`,
    '/privacy-policy': `<main class="wrap legal-page"><nav aria-label="Breadcrumb"><a href="${routeUrl('/')}">Home</a> / Privacy Policy</nav><h1>Privacy Policy</h1><p>Last updated: 14 December 2026</p><p>Logiqo is a browser-games service from SORTS ToolStack. This policy explains how the site and its games work, what information may be processed when you visit, and how third-party advertising behaves when enabled.</p><h2>Gameplay data</h2><p>Games keep scores and temporary state in memory for your current tab. Logiqo does not use a backend database to permanently store gameplay progress. Closing the tab clears that in-memory state.</p><h2>Advertising and choices</h2><p>When a valid publisher configuration is active, Google advertising services may use cookies or similar technologies to serve and measure ads, limit frequency, or personalize ads where permitted. Third-party providers control their own technologies and privacy practices. Consent choices may be available depending on your region.</p><p>Google advertising information is available at <a href="https://policies.google.com/technologies/ads">Google Advertising Policies</a> and <a href="https://adssettings.google.com/">Google Ads Settings</a>.</p><h2>Analytics and contact</h2><p>Google Analytics is not loaded by default. For privacy questions, contact <a href="mailto:sortssupport@gmail.com">sortssupport@gmail.com</a> or use the <a href="${routeUrl('/contact')}">Contact page</a>. Do not send passwords, private keys, or identity documents by email.</p><h2>Changes</h2><p>SORTS ToolStack may update this policy if Logiqo or its advertising setup changes. The date above reflects the latest revision.</p></main>`,
    '/terms-and-conditions': `<main class="wrap legal-page"><nav aria-label="Breadcrumb"><a href="${routeUrl('/')}">Home</a> / Terms and Conditions</nav><h1>Terms and Conditions</h1><p>Last updated: 14 December 2026</p><p>These terms govern access to Logiqo, a free browser-games service from SORTS ToolStack. By using the website, you agree to use it lawfully and responsibly.</p><h2>Service and acceptable use</h2><p>Logiqo provides free browser games for personal entertainment. Features may change without notice, and availability is not guaranteed. Do not disrupt the service, misuse automated tools, manipulate scores, or click advertisements fraudulently.</p><h2>Content and intellectual property</h2><p>Logiqo branding, original implementations, and site content may not be copied or redistributed without permission, except where applicable third-party open-source licenses permit it. Games and information are provided as is and may contain errors.</p><h2>Advertising and liability</h2><p>Third-party advertisements may appear when configured. Advertisers control their own offers and content. To the fullest extent permitted by law, SORTS ToolStack is not liable for indirect or consequential loss from use of the site.</p><h2>Contact</h2><p>Questions about these terms: <a href="mailto:sortssupport@gmail.com">sortssupport@gmail.com</a> or the <a href="${routeUrl('/contact')}">Contact page</a>.</p></main>`,
    '/disclaimer': `<main class="wrap legal-page"><nav aria-label="Breadcrumb"><a href="${routeUrl('/')}">Home</a> / Disclaimer</nav><h1>Disclaimer</h1><p>Logiqo, a free browser-games service from SORTS ToolStack, provides games and related information for general entertainment. Game content, scores, and tips are provided as is and may change without notice.</p><h2>No professional advice</h2><p>Quizzes, reaction tests, and other activities are for fun and practice only. They are not professional, educational, psychological, medical, or other specialist assessments. Results should not be used as a substitute for advice from a qualified professional.</p><h2>Availability and third parties</h2><p>We make no guarantee that the website will always be available or error-free. Advertising and third-party links may appear when configured; those services have their own content, terms, and privacy practices. A link does not mean SORTS ToolStack endorses every third-party product or statement.</p><h2>Contact</h2><p>Questions? Email <a href="mailto:sortssupport@gmail.com">sortssupport@gmail.com</a> or visit the <a href="${routeUrl('/contact')}">Contact page</a>. Review our <a href="${routeUrl('/terms-and-conditions')}">Terms</a> and <a href="${routeUrl('/privacy-policy')}">Privacy Policy</a>.</p></main>`,
  };
  const additions: Record<string, string> = {
    '/': `<section><h2>Choose a game that fits your session</h2><p>Start in <a href="${routeUrl('/category/arcade')}">Arcade</a> for direct movement and timing, open <a href="${routeUrl('/category/puzzle')}">Puzzle</a> for boards and clues, or visit <a href="${routeUrl('/category/brain')}">Brain &amp; Strategy</a> for memory and turn-based play. The <a href="${routeUrl('/category/word')}">Word &amp; Number</a> collection focuses on clues, letters, and typing; <a href="${routeUrl('/category/quiz')}">Quizzes</a> cover a range of subjects. Browse the <a href="${routeUrl('/games')}">complete game list</a> when you already know what you want to try.</p><p>Each game page explains its controls, rules, and practical strategy tips before you play. Scores and temporary game state stay in the current tab and are not saved to a Logiqo account. Choose a pace that feels comfortable, and use the restart or pause controls when available.</p><h2>Why play browser games on Logiqo?</h2><p>Every title on Logiqo is built with lightweight HTML5, Canvas, and TypeScript so it loads quickly on both mobile phones and desktop monitors. Whether you have two minutes for a quick <a href="${routeUrl('/games/reaction-test')}">Reaction Test</a> or twenty minutes for a full <a href="${routeUrl('/games/sudoku')}">Sudoku</a> or <a href="${routeUrl('/games/chess')}">Chess</a> match, there are no installers, no pop-up sign-up walls, and no hidden fees. Difficulty levels let you practise at your own pace, and every game includes clear keyboard, mouse, and touch instructions.</p><h2>Designed for students, families, and quick breaks</h2><p>Logiqo is part of SORTS ToolStack, focused on making useful digital tools and approachable games easy for everyone. Teachers and students can use <a href="${routeUrl('/games/math-challenge')}">Math Challenge</a>, <a href="${routeUrl('/games/typing-test')}">Typing Test</a>, and <a href="${routeUrl('/games/flag-guess')}">Flag Guess</a> for short classroom warm-ups, while puzzle fans can unwind with <a href="${routeUrl('/games/sliding-puzzle')}">Sliding Puzzle</a> or <a href="${routeUrl('/games/word-search')}">Word Search</a>. Visit <a href="${routeUrl('/about')}">About Logiqo</a> to learn more or <a href="${routeUrl('/contact')}">Contact</a> to share feedback.</p></section>`,
    '/games': `<section class="seo-block"><h2>How to choose from the game collection</h2><p>Use the category links to narrow the list by the kind of activity you want. Arcade games emphasize direct action and timing; puzzle games ask you to work with a board, pattern, or set of clues. Brain games include memory and strategy formats, word games use letters and language, and quizzes let you focus on subjects such as science, history, geography, or sport. The descriptions beside each title provide a quick overview, while each game page has its own instructions, controls, rules, tips, and frequently asked questions.</p><h2>Play on your device</h2><p>Games run in a current desktop or mobile browser without installing an app or creating an account. Controls depend on the title: some use keyboard keys, some accept a pointer or touch, and others offer more than one input method. Check the game page before starting, especially if you are using a touchscreen or keyboard-first game. If an input does not respond, try the listed alternative or restart the round; gameplay data is kept in the active tab only.</p><h2>Understand the rules before a round</h2><p>Choose a game because its mechanics interest you, not because a score promises an outcome outside the game. A puzzle may reward careful elimination, a runner may require an early response, and a quiz may offer explanations after an answer. Difficulty settings are game-specific rather than a universal ranking across the collection. Browse a category, read a game’s guide, and use its own feedback to understand progress. Nothing needs to be downloaded, and you can return to this catalogue at any time using the All games navigation.</p></section>`,
    '/about': `<section><h2>Design and access</h2><p>Logiqo groups familiar formats with original browser implementations so visitors can choose a quick arcade round, a quiet puzzle, or a subject quiz from one catalogue. Pages include descriptions and instructions alongside the interactive area. The collection is designed for modern browsers on desktop, tablet, and phone, though the best input method varies by game; keyboard-first activities may be easier with a physical keyboard.</p><p>The games do not require a Logiqo account. Temporary scores and game state live in the active page session and reset when the tab is closed. For details about advertising technology, consent, and third-party services, read the <a href="${routeUrl('/privacy-policy')}">Privacy Policy</a>. The <a href="${routeUrl('/terms-and-conditions')}">Terms</a> and <a href="${routeUrl('/disclaimer')}">Disclaimer</a> explain intended use and limitations.</p><h2>Part of SORTS ToolStack</h2><p>SORTS ToolStack builds web properties intended to make technology, knowledge, and digital tools easier to use. Logiqo is its games and puzzles property. If you find an accessibility barrier, a broken game, or unclear instructions, contact <a href="mailto:sortssupport@gmail.com">sortssupport@gmail.com</a> with the page name, device, browser, and steps to reproduce the issue.</p></section>`,
    '/contact': `<section><h2>What to include in a support message</h2><p>Use <a href="mailto:sortssupport@gmail.com">sortssupport@gmail.com</a> for Logiqo questions. A clear subject line and the page URL help SORTS ToolStack route a request. For a gameplay bug, include the game title, the steps you took, what you expected, what happened, and whether the issue repeats after restarting. Browser name and version, device type, and operating system can help distinguish an input issue from a game rule.</p><p>For accessibility feedback, describe the control or content that was difficult to use and the assistive technology or input method involved, if relevant. For privacy requests, identify the topic without sending passwords, payment information, identity documents, or other sensitive material. Never email credentials or private keys. Logiqo does not need such information to investigate ordinary gameplay or content reports.</p><h2>Other ways to get help</h2><p>Review the game’s instructions and the <a href="${routeUrl('/games')}">game catalogue</a> first; game-specific controls and rules are listed on each page. The <a href="${routeUrl('/privacy-policy')}">Privacy Policy</a> covers advertising and data handling, while the <a href="${routeUrl('/terms-and-conditions')}">Terms</a> describe acceptable use. SORTS ToolStack also shares updates on its official Instagram account. YouTube is not active yet and is marked Coming soon.</p></section>`,
    '/privacy-policy': `<section><h2>Information handled by Logiqo</h2><p>Logiqo does not require account registration to play. Game scores and temporary state are held in the active page session; the games do not send gameplay data to a Logiqo game server or store it in browser storage. The site uses a consent cookie only for the advertising choice described above. If you contact support, your email provider and the SORTS ToolStack support inbox will process the message and any details you choose to include; avoid sending sensitive credentials or identity documents.</p><h2>Third-party advertising</h2><p>When an approved AdSense configuration is enabled, Google and its advertising partners may process device and browser information, use cookies or similar technologies, and deliver or measure ads subject to their own policies and applicable consent choices. Logiqo does not control third-party ad systems. Review Google’s advertising information and settings using the links above, and consult the provider’s current privacy documentation for details about its processing and available controls.</p><h2>Children and policy changes</h2><p>Parents and guardians should supervise children’s web use and review any advertising or consent choices presented on the device. Logiqo does not claim that third-party advertising is suitable for every audience. This policy may be revised when the website or its services change; the displayed revision date should be updated with any material change. Questions or privacy requests can be sent to <a href="mailto:sortssupport@gmail.com">sortssupport@gmail.com</a>.</p></section>`,
    '/terms-and-conditions': `<section><h2>Using the games</h2><p>Use Logiqo for personal entertainment and follow the instructions shown on each game page. You are responsible for choosing an appropriate device, browser, and play environment. Do not attempt to interfere with site availability, bypass reasonable technical controls, submit harmful material through support channels, or use automated activity to manipulate scores, traffic, or advertising impressions. The site may be changed, paused, or discontinued as needed.</p><h2>Third-party services and availability</h2><p>Some features may rely on third-party advertising or external websites. Those providers publish their own terms and privacy notices, and SORTS ToolStack does not control their services. External links are provided for convenience and do not guarantee endorsement or availability. Internet access, browser compatibility, and device performance can affect gameplay; no uninterrupted or error-free service is promised.</p><h2>Questions and updates</h2><p>These terms should be read with the <a href="${routeUrl('/privacy-policy')}">Privacy Policy</a> and <a href="${routeUrl('/disclaimer')}">Disclaimer</a>. SORTS ToolStack may update them when Logiqo changes; continued use after a posted update indicates acceptance where permitted by applicable law. If you have a question about these terms, contact <a href="mailto:sortssupport@gmail.com">sortssupport@gmail.com</a>.</p></section>`,
    '/disclaimer': `<section><h2>Games, scores, and information</h2><p>Game pages explain the rules and controls for the current version, but interfaces and mechanics may change. Scores reflect a particular session and are not verified records, rankings, or guarantees of future results. Quiz answers and explanations are provided for general interest and may contain errors or omissions. Reaction tests can be affected by device latency, browser scheduling, display refresh, and input hardware, so their times are not laboratory measurements or professional evaluations.</p><h2>Advertising and external links</h2><p>When AdSense is enabled, advertisements are supplied by third parties. Their claims, destinations, products, and privacy practices are controlled by those providers and advertisers. Do not treat an advertisement as a Logiqo game control, and do not click ads to support the site. Links to other websites are supplied for convenience; check their policies and offers independently before using them.</p><h2>Contact and related policies</h2><p>Report an error or ask a question by emailing <a href="mailto:sortssupport@gmail.com">sortssupport@gmail.com</a>. The <a href="${routeUrl('/privacy-policy')}">Privacy Policy</a> describes data and advertising practices, and the <a href="${routeUrl('/terms-and-conditions')}">Terms</a> describe use of the service. Nothing on Logiqo replaces professional advice where it is needed.</p></section>`,
  };
  const page = content[path];
  return page ? page.replace('</main>', `${additions[path] ?? ''}</main>`) : undefined;
}

function gameBody(game: (typeof GAMES)[number], content: ReturnType<typeof getGameSeo>) {
  const sameCategory = GAMES.filter((candidate) => candidate.category === game.category && candidate.slug !== game.slug);
  const start = (game.id * 7) % Math.max(1, sameCategory.length);
  const related = [...sameCategory.slice(start), ...sameCategory.slice(0, start)].slice(0, 5);
  const catSlug = CATEGORIES.find((c) => c.id === game.category)?.slug ?? game.category.toLowerCase();
  const categoryNav = CATEGORIES.map(
    (c) => `<a href="${routeUrl(`/category/${c.slug}`)}">${escapeHtml(c.label)}</a>`,
  ).join(' · ');
  const quickRefTable = `<section><h2>Quick reference</h2><table><thead><tr><th>Attribute</th><th>Details</th></tr></thead><tbody><tr><td>Category</td><td><a href="${routeUrl(`/category/${catSlug}`)}">${escapeHtml(game.category)}</a></td></tr><tr><td>Controls</td><td>${escapeHtml(game.controls)}</td></tr><tr><td>Objective</td><td>${escapeHtml(game.description)}</td></tr><tr><td>Access</td><td>Free, no download, runs in browser</td></tr></tbody></table></section>`;
  const deepDive = content.deepDive?.length
    ? `<section><h2>Reading the game and refining your approach</h2>${content.deepDive.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}</section>`
    : '';
  return `<main class="wrap game-seo"><nav aria-label="Breadcrumb"><a href="${routeUrl('/')}">Home</a> / <a href="${routeUrl('/games')}">Games</a> / <a href="${routeUrl(`/category/${catSlug}`)}">${escapeHtml(game.category)}</a> / ${escapeHtml(game.title)}</nav><h1>${escapeHtml(game.title)} — Free Online Game</h1><p>${escapeHtml(content.intro)}</p>${quickRefTable}<section><h2>How to play</h2><ol>${content.howToPlay.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol></section><section><h2>Controls</h2><p>${escapeHtml(content.controls)}</p></section><section><h2>Rules</h2><ul>${content.rules.map((rule) => `<li>${escapeHtml(rule)}</li>`).join('')}</ul></section><section><h2>Tips and strategies</h2><ul>${content.tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join('')}</ul></section>${deepDive}<section><h2>Frequently asked questions</h2>${content.faqs.map((faq) => `<details><summary>${escapeHtml(faq.q)}</summary><p>${escapeHtml(faq.a)}</p></details>`).join('')}</section><section><h2>Related ${escapeHtml(game.category)} games</h2><ul>${related.map((candidate) => `<li><a href="${routeUrl(`/games/${candidate.slug}`)}">${escapeHtml(candidate.title)}</a> — ${escapeHtml(candidate.description)}</li>`).join('')}</ul><nav aria-label="All categories">Browse categories: ${categoryNav}</nav></section></main>`;
}

function categoryBody(slug: string) {
  const category = CATEGORIES.find((item) => item.slug === slug);
  if (!category) return '';
  const games = GAMES.filter((game) => game.category === category.id);
  const content = CATEGORY_CONTENT[category.id];
  const editorial = [
    `<section><h2>About ${escapeHtml(category.label)} games</h2>${content.overview.map((text) => `<p>${escapeHtml(text)}</p>`).join('')}</section>`,
    `<section><h2>Skills you can practise</h2>${content.skills.map((item) => `<p><strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.text)}</p>`).join('')}</section>`,
    `<section><h2>Choose by time and difficulty</h2>${content.choosing.map((item) => `<p><strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.text)}</p>`).join('')}</section>`,
    `<section><h2>Compare a few picks</h2>${content.comparisons.map((item) => `<p><strong><a href="${routeUrl(`/games/${item.gameSlug}`)}">${escapeHtml(item.title)}</a>:</strong> ${escapeHtml(item.text)}</p>`).join('')}</section>`,
    `<section><h2>Frequently asked questions</h2>${content.faqs.map((item) => `<details><summary>${escapeHtml(item.q)}</summary><p>${escapeHtml(item.a)}</p></details>`).join('')}</section>`,
  ].join('');
  return `<main class="wrap page-category"><nav aria-label="Breadcrumb"><a href="${routeUrl('/')}">Home</a> / <a href="${routeUrl('/games')}">Games</a> / ${escapeHtml(category.label)}</nav><h1>${escapeHtml(CATEGORY_SEO[slug].title.split(' | ')[0])}</h1><p>${escapeHtml(CATEGORY_SEO[slug].description)}</p><p>${escapeHtml(category.blurb)}. Find a game that suits your time and mood, read the instructions, then play directly in your browser. The collection works on phones, tablets, and desktop screens without a download or account.</p><ul>${games.map((game) => `<li><a href="${routeUrl(`/games/${game.slug}`)}">${escapeHtml(game.title)}</a> — ${escapeHtml(game.description)} Controls: ${escapeHtml(game.controls)}.</li>`).join('')}</ul><article class="seo-block category-editorial">${editorial}</article><p>Each game has its own instructions, rules, and practical tips on its game page. Scores are kept in the active tab and are not uploaded to a Logiqo game server. Browse other <a href="${routeUrl('/games')}">free online games</a> or return to the <a href="${routeUrl('/')}">Logiqo home page</a>.</p></main>`;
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
    title: 'Free Word Games Online — Typing & Crossword | Logiqo',
    description: 'Play free word games online: word guess, hangman, anagrams, crossword and typing speed test. Browser play, no download.',
  },
  quiz: {
    title: 'Free Online Quizzes — Science, GK & Grammar | Logiqo',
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
        '@type': 'WebSite',
        name: 'Logiqo',
        url: `${SITE_URL}/`,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/games/?q={search_term_string}`,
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
      { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'All Free Online Games', url: routeUrl('/games') },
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
      jsonLd: [
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Games', path: '/games' },
          { name: category.label, path: `/category/${category.slug}` },
        ]),
        faqPage(CATEGORY_CONTENT[category.id].faqs),
      ],
    };
  }),
  {
    path: '/about',
    title: 'About Logiqo | Free Browser Brain Games and Logic Puzzles',
    description:
      'Discover Logiqo by SORTS ToolStack: free browser-based brain games and logic puzzles for students, teachers, families, and everyday players.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Logiqo',
        url: routeUrl('/about'),
        about: { '@type': 'Organization', name: 'SortsToolStack', url: 'https://sortstoolstack.in/' },
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
  },
  {
    path: '/contact',
    title: 'Contact Logiqo Support | SORTS ToolStack Browser Games',
    description:
      'Contact the Logiqo team at SORTS ToolStack for game support, privacy questions, accessibility feedback, or partnership inquiries. We aim to reply promptly.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Logiqo Support',
        url: routeUrl('/contact'),
        mainEntity: {
          '@type': 'Organization',
          name: 'SortsToolStack',
          email: 'sortssupport@gmail.com',
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'customer support',
            email: 'sortssupport@gmail.com',
          },
        },
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ],
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Logiqo Games by SORTS ToolStack Online',
    description:
      'Read the Logiqo privacy policy from SORTS ToolStack, including browser gameplay, data handling, advertising cookies, consent choices, and contact details.',
    jsonLd: breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ]),
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions for Logiqo | SORTS ToolStack Games',
    description:
      'Review the terms for using Logiqo games by SORTS ToolStack, including acceptable use, intellectual property, advertising, availability, and support contacts.',
    jsonLd: breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Terms and Conditions', path: '/terms-and-conditions' },
    ]),
  },
  {
    path: '/disclaimer',
    title: 'Logiqo Games Disclaimer | SORTS ToolStack Online Service',
    description:
      'Understand the Logiqo disclaimer from SORTS ToolStack covering entertainment content, game accuracy, availability, advertising, and third-party links.',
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
        { tag: 'link', attrs: { rel: 'canonical', href: routeUrl('/') }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: routeUrl('/') }, injectTo: 'head' },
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
      const sitemap =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        staticPages
          .map(
            (page) =>
              `  <url><loc>${routeUrl(page.path)}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${page.priority}</priority></url>`,
          )
          .join('\n') +
        '\n</urlset>\n';
      const sitemapIndex =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        `  <sitemap><loc>${SITE_URL}/sitemap-0.xml</loc><lastmod>${today}</lastmod></sitemap>\n` +
        '</sitemapindex>\n';
      this.emitFile({ type: 'asset', fileName: 'sitemap-0.xml', source: sitemap });
      this.emitFile({ type: 'asset', fileName: 'sitemap-index.xml', source: sitemapIndex });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nAllow: /sitemap-index.xml\nAllow: /sitemap-0.xml\nDisallow: /404\nSitemap: ${SITE_URL}/sitemap-index.xml\n`,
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

      for (const route of PAGE_SEO) {
        const bodyHtml = staticPageBody(route.path);
        await writeRoute({ ...route, bodyHtml: bodyHtml ? `${bodyHtml}${staticFooterHtml()}` : undefined });
      }

      for (const game of GAMES) {
        const content = getGameSeo(game.slug);
        const path = `/games/${game.slug}`;
        const faq = faqPage(content.faqs);
        const videoGame = {
          '@context': 'https://schema.org',
          '@type': ['VideoGame', 'WebApplication'],
          name: game.title,
          description: content.seoDescription,
          url: routeUrl(path),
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
          bodyHtml: `${gameBody(game, content)}${staticFooterHtml()}`,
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
