import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HomepageAd } from '../ads/AdUnit';
import { Button } from '../components/ui';
import { GameCard, CAT_ICON } from '../components/GameCard';
import { EcosystemLinks } from '../components/EcosystemLinks';
import { CATEGORIES, GAMES, categoryPath } from '../games/meta';
import { breadcrumbJsonLd, orgJsonLd, useSeo, websiteJsonLd } from '../lib/seo';

function SearchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

/** A different game every day, same for everyone on that date. */
function todaysPick() {
  const d = new Date();
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  return GAMES[(day * 17) % GAMES.length];
}

export default function Home() {
  useSeo({
    title: 'Logiqo — 50 Free Online Browser Games (No Download)',
    description:
      'Play 50 free online games in your browser: arcade, puzzle, brain, word and quiz. Free HTML5 games for mobile and desktop — no sign-up, no downloads.',
    path: '/',
    jsonLd: [orgJsonLd(), websiteJsonLd(), breadcrumbJsonLd([{ name: 'Home', path: '/' }])],
  });
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const pick = useMemo(todaysPick, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return GAMES.filter((g) => !s || g.title.toLowerCase().includes(s) || g.description.toLowerCase().includes(s));
  }, [q]);

  const playRandom = () => {
    const g = GAMES[Math.floor(Math.random() * GAMES.length)];
    navigate(`/games/${g.slug}`);
  };

  const midCat = Math.floor(CATEGORIES.length / 2);

  return (
    <div className="wrap">
      <section className="home-top">
        <div>
          <p className="kicker">Free · no sign-up · nothing saved</p>
          <h1>
            50 free games you can play{' '}
            <span className="scribble">
              right now.
              <svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden>
                <path d="M3 9 C 40 3, 70 12, 105 6 S 170 4, 197 8" />
              </svg>
            </span>
          </h1>
          <p className="home-lede">
            Snake, Sudoku, chess, word puzzles and a pile of quizzes with 1,700+ questions. Open one, play a round, close the tab. No
            accounts and no downloads, and it works on your phone too.
          </p>
          <div className="home-cta">
            <Button variant="primary" size="lg" onClick={playRandom}>
              Surprise me
            </Button>
            <Link to="/games" className="text-link">
              See all 50 games
            </Link>
          </div>
        </div>

        <Link to={`/games/${pick.slug}`} className="pick" data-cat={pick.category} aria-label={`Today's pick: ${pick.title}`}>
          <span className="pick-label">Today’s pick</span>
          <div className="pick-card">
            <div className="pick-art" aria-hidden>
              <span>{pick.icon}</span>
            </div>
            <div className="pick-body">
              <div>
                <h2>{pick.title}</h2>
                <p>{pick.description}</p>
              </div>
              <span className="pick-go" aria-hidden>
                ▶
              </span>
            </div>
          </div>
        </Link>
      </section>

      <HomepageAd position="hero" />

      <p className="shelves-title">Pick a shelf</p>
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

      <div className="filters" id="games">
        <div className="search-box">
          <SearchIcon />
          <input className="search" placeholder="Find a game…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search games" />
        </div>
        <span className="result-count">
          {filtered.length} of {GAMES.length}
        </span>
      </div>

      {filtered.length === 0 && (
        <div className="empty">
          <span className="big-emoji">🤷</span>
          Nothing called “{q}” here yet.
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
                <span className="cat-blurb">{c.blurb}</span>
              </div>
              <Link to={categoryPath(c.id)} className="ch-count">
                All {list.length} →
              </Link>
            </div>
            <div className="grid-cards">
              {list.map((g) => (
                <GameCard key={g.slug} game={g} />
              ))}
            </div>
          </section>
        );
      })}

      <HomepageAd position="bottom" />
      <EcosystemLinks />
    </div>
  );
}
