import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../lib/site';
import { breadcrumbJsonLd, useSeo } from '../lib/seo';

export default function PrivacyPolicy() {
  useSeo({
    title: 'Privacy Policy | PlayHub',
    description:
      'PlayHub privacy policy: how browser games work, advertising cookies, Google advertising services, and your controls.',
    path: '/privacy-policy',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ]),
  });

  return (
    <article className="wrap legal-page">
      <nav className="page-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Privacy Policy</span>
      </nav>
      <h1>Privacy Policy</h1>
      <p className="muted">Last updated: 10 December 2026</p>

      <h2>Overview</h2>
      <p>
        PlayHub (“we”, “us”) provides free browser games from a static website. This policy explains what information may be processed
        when you visit PlayHub, including when advertising is enabled.
      </p>

      <h2>Gameplay data</h2>
      <p>
        Games keep scores and temporary state <strong>in memory for your current browser tab only</strong>. We do not use LocalStorage,
        SessionStorage, or a backend database to permanently store gameplay progress. Closing the tab clears that in-memory state.
      </p>

      <h2>Advertising and third-party cookies</h2>
      <p>
        PlayHub may display advertisements through <strong>Google AdSense</strong> (or Google advertising services) when a valid
        publisher configuration is active. Google and its partners may use cookies and similar technologies to:
      </p>
      <ul>
        <li>Serve and measure ads</li>
        <li>Limit how often you see an ad</li>
        <li>Show more relevant ads where permitted</li>
      </ul>
      <p>
        These technologies are controlled by third parties. When ads are enabled, this site may set or allow advertising cookies —
        we do <strong>not</strong> claim that PlayHub is cookie-free in that configuration.
      </p>
      <p>
        Learn more about Google advertising and how to control ads:{' '}
        <a href="https://policies.google.com/technologies/ads" rel="noopener noreferrer" target="_blank">
          Google Advertising Policies
        </a>
        . You can also visit{' '}
        <a href="https://adssettings.google.com/" rel="noopener noreferrer" target="_blank">
          Google Ads Settings
        </a>{' '}
        and industry opt-out tools where available.
      </p>

      <h2>Consent</h2>
      <p>
        In regions where consent is required for advertising cookies, PlayHub may show a consent prompt before loading personalized
        advertising scripts. You can accept or decline advertising cookies. Declining may limit or prevent ad delivery while still
        allowing you to play games.
      </p>

      <h2>Analytics</h2>
      <p>
        Google Analytics 4 is not loaded by default. If a site operator later enables analytics with an explicit measurement ID,
        usage data may be collected according to Google’s terms. Until then, PlayHub does not send analytics events.
      </p>

      <h2>Contact information</h2>
      <p>
        For privacy questions, contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or via the{' '}
        <Link to="/contact">Contact</Link> page.
      </p>

      <h2>Changes</h2>
      <p>We may update this policy as the site or advertising setup changes. The “Last updated” date above reflects the latest revision.</p>
    </article>
  );
}
