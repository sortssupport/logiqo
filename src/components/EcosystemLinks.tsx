const PROPERTIES = [
  { name: 'SortsToolStack Hub', url: 'https://sortstoolstack.in/' },
  { name: 'DevTools', url: 'https://devtools.sortstoolstack.in/' },
  { name: 'IMVORA', url: 'https://imvora.sortstoolstack.in/' },
  { name: 'PulseGrid', url: 'https://pulsegrid.sortstoolstack.in/' },
  { name: 'PageOx', url: 'https://pageox.sortstoolstack.in/' },
  { name: 'Numix', url: 'https://numix.sortstoolstack.in/' },
  { name: 'Plagix', url: 'https://plagix.sortstoolstack.in/' },
];
const INSTAGRAM_URL = 'https://www.instagram.com/sortstoolstack.in/';

export function EcosystemLinks() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'SortsToolStack',
          url: 'https://sortstoolstack.in/',
          email: 'sortssupport@gmail.com',
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'customer support',
            email: 'sortssupport@gmail.com',
            url: 'https://logiqo.sortstoolstack.in/contact/',
          },
          sameAs: ['https://www.instagram.com/sortstoolstack.in/'],
        })}
      </script>
      <section className="ecosystem-links" aria-label="More free tools and games from SortsToolStack">
        <h2>More Free Tools &amp; Games from SortsToolStack</h2>
        <nav aria-label="SortsToolStack properties">
          {PROPERTIES.map((property) => (
            <a key={property.name} href={property.url} target="_blank" rel="noopener">
              {property.name}
            </a>
          ))}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </nav>
      </section>
    </>
  );
}
