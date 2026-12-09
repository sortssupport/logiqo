import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HomepageAd } from '../ads/AdUnit';
import { Button } from '../components/ui';
import { GameCard, CAT_ICON } from '../components/GameCard';
import { CATEGORIES, GAMES, categoryPath, gameBySlug } from '../games/meta';
import { breadcrumbJsonLd, orgJsonLd, useSeo, websiteJsonLd } from '../lib/seo';

const FEATURED = ['chess', 'space-shooter', 'trivia', '2048', 'word-guess', 'fruit-slicer', 'flag-guess'];

function SearchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export default function Home() {
  useSeo({
    title: 'PlayHub — 50 Free Online Browser Games (No Download)',
    description:
      'Play 50 free online games in your browser: arcade, puzzle, brain, word and quiz. Free HTML5 games for mobile and desktop — no sign-up, no downloads.',
    path: '/',
    jsonLd: [orgJsonLd(), websiteJsonLd(), breadcrumbJsonLd([{ name: 'Home', path: '/' }])],
  });
  const navigate = useNavigate();
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return GAMES.filter((g) => !s || g.title.toLowerCase().includes(s) || g.description.toLowerCase().includes(s));
  }, [q]);

  const playRandom = () => {
    const g = GAMES[Math.floor(Math.random() * GAMES.length)];
    navigate(`/games/${g.slug}`);
  };
  const browse = () => document.getElementById('games')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  let delay = 0;
  const midCat = Math.floor(CATEGORIES.length / 2);

  return (
    <>
      <section className="hero wrap">
        <div>
          <div className="eyebrow">
            <b>Free</b> No sign-up · No downloads · Nothing saved
          </div>
          <h1>
            50 free online games.
            <br />
            <span className="grad-text">Zero installs.</span>
          </h1>
          <p className="hero-sub">
            Arcade classics, brain-bending puzzles, strategy board games, word challenges and 1,700+ quiz questions — free HTML5 games
            playable on desktop, tablet or phone.
          </p>
          <div className="hero-cta">
            <Button variant="primary" size="lg" onClick={playRandom}>
              Play a random game
            </Button>
            <Button variant="secondary" size="lg" onClick={browse}>
              Browse all games ↓
            </Button>
            <Link to="/games" className="btn btn-ghost btn-lg">
              All games
            </Link>
          </div>
          <div className="hero-stats">
            <div>
              <strong>50</strong>
              <span>Games</span>
            </div>
            <div>
              <strong>1,700+</strong>
              <span>Quiz questions</span>
            </div>
            <div>
              <strong>84</strong>
              <span>Flags</span>
            </div>
            <div>
              <strong>0</strong>
              <span>Sign-ups</span>
            </div>
          </div>
        </div>
        <div className="hero-art" aria-hidden>
          <div className="hero-ring" />
          <div className="hero-ring r2" />
          {FEATURED.map((slug, i) => {
            const g = gameBySlug(slug)!;
            return (
              <Link key={slug} to={`/games/${slug}`} className={`float-tile ft-${i + 1}`} data-cat={g.category} tabIndex={-1} title={g.title}>
                <span>{g.icon}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="wrap">
        <HomepageAd position="hero" />

        <div className="cat-tiles">
          {CATEGORIES.map((c) => (
            <Link key={c.id} to={categoryPath(c.id)} className="cat-tile" data-cat={c.id}>
              <span className="ct-icon" aria-hidden>
                {CAT_ICON[c.id]}
              </span>
              <strong>{c.label}</strong>
              <small>{c.blurb}</small>
              <span className="ct-count" aria-hidden>
                {GAMES.filter((g) => g.category === c.id).length}
              </span>
            </Link>
          ))}
        </div>

        <div className="filters" id="games" style={{ scrollMarginTop: 70 }}>
          <div className="search-box">
            <SearchIcon />
            <input className="search" placeholder="Search 50 games…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search games" />
          </div>
          <span className="result-count">
            {filtered.length} game{filtered.length === 1 ? '' : 's'}
          </span>
        </div>

        {filtered.length === 0 && (
          <div className="empty">
            <span className="big-emoji">🕵️</span>
            No games match “{q}”.
          </div>
        )}
        {CATEGORIES.map((c, idx) => {
          const list = filtered.filter((g) => g.category === c.id);
          if (!list.length) return null;
          return (
            <section key={c.id} className="cat-section" aria-labelledby={`cat-${c.id}`} data-cat={c.id}>
              {idx === midCat && <HomepageAd position="mid" />}
              <div className="cat-head">
                <span className="ch-bar" />
                <div>
                  <h2 id={`cat-${c.id}`}>
                    <Link to={categoryPath(c.id)}>{c.label}</Link>
                  </h2>
                  <div className="cat-blurb">{c.blurb}</div>
                </div>
                <Link to={categoryPath(c.id)} className="ch-count">
                  {list.length} games →
                </Link>
              </div>
              <div className="grid-cards">
                {list.map((g) => (
                  <GameCard key={g.slug} game={g} delay={Math.min(delay++, 14) * 30} />
                ))}
              </div>
            </section>
          );
        })}

        <HomepageAd position="bottom" />
      </div>
    </>
  );
}
