import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../lib/site';
import { breadcrumbJsonLd, useSeo } from '../lib/seo';

export default function Contact() {
  useSeo({
    title: 'Contact PlayHub',
    description: 'Contact PlayHub about free browser games, privacy, or advertising inquiries.',
    path: '/contact',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]),
  });

  return (
    <article className="wrap legal-page">
      <nav className="page-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Contact</span>
      </nav>
      <h1>Contact</h1>
      <p>For privacy questions, takedown requests, partnership notes, or general feedback, email:</p>
      <p>
        <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
      </p>
      <p className="muted">
        Set <code>VITE_CONTACT_EMAIL</code> when deploying with your real address. This page does not submit forms to a server —
        PlayHub remains frontend-only.
      </p>
      <p>
        You may also review our <Link to="/privacy-policy">Privacy Policy</Link> and <Link to="/terms-and-conditions">Terms</Link>.
      </p>
    </article>
  );
}
