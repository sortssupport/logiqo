import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../lib/site';
import { breadcrumbJsonLd, useSeo } from '../lib/seo';

export default function Contact() {
  const description =
    'Contact the Logiqo team at SORTS ToolStack for game support, privacy questions, accessibility feedback, or partnership inquiries. We aim to reply promptly.';
  useSeo({
    title: 'Contact Logiqo Support | SORTS ToolStack Browser Games',
    description,
    path: '/contact',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Logiqo Support',
        url: 'https://logiqo.sortstoolstack.in/contact/',
        mainEntity: {
          '@type': 'Organization',
          name: 'SortsToolStack',
          email: CONTACT_EMAIL,
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'customer support',
            email: CONTACT_EMAIL,
          },
        },
      },
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ],
  });

  return (
    <article className="wrap legal-page">
      <nav className="page-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Contact</span>
      </nav>
      <h1>Contact</h1>
      <section className="contact-support-card" aria-labelledby="contact-support-heading">
        <h2 id="contact-support-heading">Email Logiqo Support</h2>
        <p>For game support, privacy questions, accessibility feedback, or partnerships, contact the SORTS ToolStack team.</p>
        <a className="contact-email" href="mailto:sortssupport@gmail.com">
          sortssupport@gmail.com
        </a>
        <p>Our team reviews messages and aims to address issues as quickly as possible.</p>
      </section>
      <h2>Reporting a game issue</h2>
      <p>To help us understand and reproduce a problem, include:</p>
      <ul>
        <li>The game name and its page URL.</li>
        <li>A brief description of what happened and what you expected.</li>
        <li>The steps that reproduce the issue, if you know them.</li>
        <li>Your browser name/version and device type or operating system.</li>
      </ul>
      <p>
        Please do not email passwords, private keys, personal identity documents, or other sensitive information. Logiqo does not need
        those details to investigate a gameplay issue.
      </p>
      <h2>Social channels</h2>
      <p>
        Instagram:{' '}
        <a href="https://www.instagram.com/sortstoolstack.in/" target="_blank" rel="noopener noreferrer">
          @sortstoolstack.in
        </a>
      </p>
      <p>YouTube: Coming soon</p>
      <p>
        You may also review our <Link to="/privacy-policy/">Privacy Policy</Link> and <Link to="/terms-and-conditions/">Terms</Link>.
      </p>
    </article>
  );
}
