export const SORTS_PROPERTIES = [
  { name: 'SortsToolStack Hub', url: 'https://sortstoolstack.in/' },
  { name: 'DevTools', url: 'https://devtools.sortstoolstack.in/' },
  { name: 'IMVORA', url: 'https://imvora.sortstoolstack.in/' },
  { name: 'PulseGrid', url: 'https://pulsegrid.sortstoolstack.in/' },
  { name: 'PageOx', url: 'https://pageox.sortstoolstack.in/' },
  { name: 'Numix', url: 'https://numix.sortstoolstack.in/' },
  { name: 'Plagix', url: 'https://plagix.sortstoolstack.in/' },
  { name: 'Logiqo', url: 'https://logiqo.sortstoolstack.in/' },
] as const;

export const INSTAGRAM_URL = 'https://www.instagram.com/sortstoolstack.in/';

export function organizationJsonLd(contactUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SortsToolStack',
    url: 'https://sortstoolstack.in/',
    email: 'sortssupport@gmail.com',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'sortssupport@gmail.com',
      url: contactUrl,
    },
    sameAs: [INSTAGRAM_URL],
    hasPart: SORTS_PROPERTIES.map((property) => ({
      '@type': 'WebSite',
      name: property.name,
      url: property.url,
    })),
  };
}
