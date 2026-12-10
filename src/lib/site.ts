/** Absolute site origin used for canonical URLs, sitemap, and structured data. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://logiqo.sortstoolstack.in').replace(/\/$/, '');

export const SITE_NAME = 'Logiqo';

export const CONTACT_EMAIL = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || 'support@sortstoolstack.in';

export const absoluteUrl = (path: string) => {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${p}`;
};
