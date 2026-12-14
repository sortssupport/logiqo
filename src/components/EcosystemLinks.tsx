import { INSTAGRAM_URL, SORTS_PROPERTIES } from '../data/ecosystem';

export function EcosystemLinks() {
  return (
    <section className="ecosystem-links" aria-label="More free tools and games from SortsToolStack">
      <h2>More Free Tools &amp; Games from SortsToolStack</h2>
      <nav aria-label="SortsToolStack properties">
        {SORTS_PROPERTIES.map((property) => (
          <a key={property.name} href={property.url} target="_blank" rel="noopener">
            {property.name}
          </a>
        ))}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        <span>YouTube — Coming soon</span>
      </nav>
    </section>
  );
}
