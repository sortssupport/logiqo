/** Absolute site origin used for canonical URLs, sitemap, and structured data. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://logiqo.sortstoolstack.in').replace(/\/$/, '');

export const SITE_NAME = 'Logiqo';

export const CONTACT_EMAIL = 'sortssupport@gmail.com';

export const absoluteUrl = (path: string) => {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${p}`;
};

export const routeUrl = (path: string) => {
  const p = path.startsWith('/') ? path : `/${path}`;
  return absoluteUrl(p === '/' ? '/' : `${p.replace(/\/+$/, '')}/`);
};
