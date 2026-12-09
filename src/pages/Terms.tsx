import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../lib/site';
import { breadcrumbJsonLd, useSeo } from '../lib/seo';

export default function Terms() {
  useSeo({
    title: 'Terms and Conditions | PlayHub',
    description: 'Terms and conditions for using PlayHub free browser games.',
    path: '/terms-and-conditions',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Terms and Conditions', path: '/terms-and-conditions' },
    ]),
  });

  return (
    <article className="wrap legal-page">
      <nav className="page-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Terms and Conditions</span>
      </nav>
      <h1>Terms and Conditions</h1>
      <p className="muted">Last updated: 10 December 2026</p>

      <h2>Acceptance</h2>
      <p>By accessing PlayHub you agree to these terms. If you do not agree, please do not use the site.</p>

      <h2>Service</h2>
      <p>
        PlayHub provides free HTML5 games for personal, non-commercial entertainment. Games run in your browser. Features may change
        without notice.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>Do not attempt to disrupt, scrape abusively, or misuse the site.</li>
        <li>Do not click ads fraudulently or encourage others to do so.</li>
        <li>Do not use automated means to inflate scores or advertising impressions.</li>
      </ul>

      <h2>Intellectual property</h2>
      <p>
        PlayHub branding, original game implementations, and site content are provided for online play. You may not copy, redistribute,
        or claim ownership of the site’s code or assets without permission, except as allowed by applicable open-source licenses for
        third-party libraries.
      </p>

      <h2>Advertising</h2>
      <p>
        Third-party advertisements may appear when configured. Ad content is provided by third parties; PlayHub does not control every
        advertiser’s offer. Ads are labeled and must not be confused with game controls.
      </p>

      <h2>Disclaimer</h2>
      <p>
        Games and content are provided “as is” without warranties of any kind. We do not guarantee uninterrupted availability or
        error-free gameplay. Reaction tests and quizzes are for entertainment and practice, not professional or medical assessment.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, PlayHub is not liable for indirect, incidental, or consequential damages arising from
        use of the site.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> · <Link to="/contact">Contact page</Link>
      </p>
    </article>
  );
}
