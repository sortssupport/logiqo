import { useEffect } from 'react';
import { absoluteUrl, routeUrl, SITE_NAME, SITE_URL } from './site';

export interface SeoOptions {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article' | 'game';
  image?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function ensureMeta(attr: 'name' | 'property', key: string): HTMLMetaElement {
  const sel = attr === 'name' ? `meta[name="${key}"]` : `meta[property="${key}"]`;
  let m = document.head.querySelector<HTMLMetaElement>(sel);
  if (!m) {
    m = document.createElement('meta');
    m.setAttribute(attr, key);
    document.head.appendChild(m);
  }
  return m;
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  ensureMeta(attr, key).content = value;
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

function setJsonLd(data: Record<string, unknown> | Record<string, unknown>[] | undefined) {
  const id = 'logiqo-jsonld';
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!data) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

/** Runtime document head updates for SPA routes. */
export function useSeo({ title, description, path, type = 'website', image, noindex, jsonLd }: SeoOptions) {
  useEffect(() => {
    const url = routeUrl(path);
    const img = absoluteUrl(image || '/og-default.svg');
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:type', type === 'game' ? 'website' : type);
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:image', img);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', img);
    setCanonical(url);
    setJsonLd(jsonLd);
    return () => {
      /* leave last page tags; next route overwrites */
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- stringify jsonLd for stable compares
  }, [title, description, path, type, image, noindex, JSON.stringify(jsonLd ?? null)]);
}

export function orgJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SortsToolStack',
    url: 'https://sortstoolstack.in/',
    email: 'sortssupport@gmail.com',
    logo: absoluteUrl('/favicon.svg'),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'sortssupport@gmail.com',
      url: routeUrl('/contact'),
    },
    sameAs: ['https://www.instagram.com/sortstoolstack.in/'],
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/games/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: routeUrl(it.path),
    })),
  };
}

export function videoGameJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  genre: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': ['VideoGame', 'WebApplication'],
    name: opts.name,
    description: opts.description,
    url: routeUrl(opts.path),
    image: absoluteUrl(opts.image || '/og-default.svg'),
    genre: opts.genre,
    playMode: 'SinglePlayer',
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
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
