import { useEffect, useId, useRef, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import { FooterAd } from './ads/AdUnit';
import { ConsentBanner } from './components/ConsentBanner';
import { EcosystemLinks } from './components/EcosystemLinks';
import { CATEGORIES, categoryPath, slugToCategory } from './games/meta';
import { CONTACT_EMAIL } from './lib/site';
import About from './pages/About';
import CategoryPage from './pages/CategoryPage';
import Contact from './pages/Contact';
import Disclaimer from './pages/Disclaimer';
import GamePage from './pages/GamePage';
import GamesIndex from './pages/GamesIndex';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';

function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link to="/" className="brand" aria-label="Logiqo home" onClick={onNavigate}>
      <img src="/favicon.svg" alt="" className="brand-logo" width={34} height={34} />
      <span>
        Logi<b>q</b>o
      </span>
    </Link>
  );
}

/** Legacy `/?cat=Arcade` → `/category/arcade/` */
function HomeOrRedirect() {
  const [params] = useSearchParams();
  const cat = params.get('cat');
  if (cat) {
    const id = slugToCategory(cat) || (CATEGORIES.some((c) => c.id === cat) ? (cat as (typeof CATEGORIES)[number]['id']) : undefined);
    if (id) return <Navigate to={categoryPath(id)} replace />;
  }
  return <Home />;
}

function SkipLink() {
  return (
    <a href="#main-content" className="skip-link">
      Skip to content
    </a>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const activeCat = pathname.startsWith('/category/') ? pathname.split('/')[2] : null;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('nav-open');
    closeBtnRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('nav-open');
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      <SkipLink />
      <header className="topbar">
        <Brand />
        <nav className="topnav" aria-label="Primary">
          <Link to="/games/">All games</Link>
          {CATEGORIES.map((c) => (
            <Link key={c.id} to={categoryPath(c.id)} className={activeCat === c.slug ? 'active' : ''}>
              {c.label}
            </Link>
          ))}
        </nav>
        <div className="spacer" />
        <Link to="/games/" className="top-search" aria-label="Search games">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </Link>
        <span className="top-pill">
          <span className="live-dot" /> 50 games · nothing saved
        </span>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="nav-toggle-bars" data-open={menuOpen || undefined} />
        </button>
      </header>

      <div
        className={`mobile-nav-backdrop ${menuOpen ? 'open' : ''}`}
        hidden={!menuOpen}
        onClick={closeMenu}
        aria-hidden
      />
      <nav id={menuId} className={`mobile-nav ${menuOpen ? 'open' : ''}`} aria-label="Mobile">
        <div className="mobile-nav-head">
          <span>Menu</span>
          <button type="button" className="icon-btn" ref={closeBtnRef} aria-label="Close menu" onClick={closeMenu}>
            ✕
          </button>
        </div>
        <Link to="/" onClick={closeMenu}>
          Home
        </Link>
        <Link to="/games/" onClick={closeMenu}>
          All games
        </Link>
        {CATEGORIES.map((c) => (
          <Link key={c.id} to={categoryPath(c.id)} className={activeCat === c.slug ? 'active' : ''} onClick={closeMenu}>
            {c.label}
          </Link>
        ))}
        <hr />
        <Link to="/about/" onClick={closeMenu}>
          About
        </Link>
        <Link to="/contact/" onClick={closeMenu}>
          Contact
        </Link>
        <Link to="/privacy-policy/" onClick={closeMenu}>
          Privacy
        </Link>
      </nav>

      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomeOrRedirect />} />
          <Route path="/games" element={<GamesIndex />} />
          <Route path="/games/:slug" element={<GamePage />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<Terms />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <FooterAd />
      <footer className="footer">
        <div className="footer-inner">
          <Brand />
          <nav className="footer-nav" aria-label="Footer">
            <Link to="/games/">All games</Link>
            <Link to="/about/">About</Link>
            <Link to="/privacy-policy/">Privacy</Link>
            <Link to="/terms-and-conditions/">Terms</Link>
            <Link to="/disclaimer/">Disclaimer</Link>
            <Link to="/contact/">Contact</Link>
          </nav>
          <EcosystemLinks />
          <p className="footer-note">
            Every game runs locally in your browser. Scores live only in memory and reset when you close the tab. Advertising may use
            cookies when AdSense is configured — see Privacy. Questions? Email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      </footer>
      <ConsentBanner />
    </div>
  );
}
