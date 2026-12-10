const PROPERTIES = [
  { name: 'SortsToolStack Hub', url: 'https://sortstoolstack.in' },
  { name: 'DevTools', url: 'https://devtools.sortstoolstack.in' },
  { name: 'IMVORA', url: 'https://imvora.sortstoolstack.in' },
  { name: 'PulseGrid', url: 'https://pulsegrid.sortstoolstack.in' },
  { name: 'PageOx', url: 'https://pageox.sortstoolstack.in' },
  { name: 'Numix', url: 'https://numix.sortstoolstack.in' },
  { name: 'Plagix', url: 'https://plagix.sortstoolstack.in' },
];

export function EcosystemLinks() {
  return (
    <section className="ecosystem-links" aria-label="More free tools and games from SortsToolStack">
      <h2>More Free Tools &amp; Games from SortsToolStack</h2>
      <nav aria-label="SortsToolStack properties">
        {PROPERTIES.map((property) => (
          <a key={property.name} href={property.url} target="_blank" rel="noopener">
            {property.name}
          </a>
        ))}
      </nav>
    </section>
  );
}
