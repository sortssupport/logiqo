import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../lib/site';
import { breadcrumbJsonLd, useSeo } from '../lib/seo';

export default function Disclaimer() {
  const description =
    'Understand the Logiqo disclaimer from SORTS ToolStack covering entertainment content, game accuracy, availability, advertising, and third-party links.';
  useSeo({
    title: 'Logiqo Games Disclaimer | SORTS ToolStack Online Service',
    description,
    path: '/disclaimer',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ]),
  });

  return (
    <article className="wrap legal-page">
      <nav className="page-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Disclaimer</span>
      </nav>
      <h1>Disclaimer</h1>
      <p>
        Logiqo, a free browser-games service from SORTS ToolStack, provides games and related information for general entertainment.
        Game content, scores, and tips are provided “as is” and may change without notice.
      </p>
      <h2>No professional advice</h2>
      <p>
        Quizzes, reaction tests, and other activities are for fun and practice only. They are not professional, educational,
        psychological, or medical assessments.
      </p>
      <h2>Availability and third parties</h2>
      <p>
        We make no guarantee that the site will always be available or error-free. Advertising and links to third-party services may
        appear when configured; those services have their own content, terms, and privacy practices. A link does not mean SORTS
        ToolStack endorses every third-party product or statement.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about this disclaimer? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use our{' '}
        <Link to="/contact/">Contact page</Link>. See the <Link to="/terms-and-conditions/">Terms</Link> and{' '}
        <Link to="/privacy-policy/">Privacy Policy</Link> for more information.
      </p>
    </article>
  );
}
