import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { GamesListAd } from '../ads/AdUnit';
import { GameCard } from '../components/GameCard';
import { CATEGORIES, GAMES, categoryPath, type Category } from '../games/meta';
import { breadcrumbJsonLd, orgJsonLd, useSeo, websiteJsonLd } from '../lib/seo';

export default function GamesIndex() {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return GAMES.filter(
      (g) => !s || g.title.toLowerCase().includes(s) || g.description.toLowerCase().includes(s) || g.category.toLowerCase().includes(s),
    );
  }, [q]);

  useSeo({
    title: 'All Free Online Games — PlayHub Browser Games',
    description:
      'Browse 50 free HTML5 games: arcade, puzzle, brain, word and quiz. Play free online games without download on mobile, tablet or desktop.',
    path: '/games',
    jsonLd: [
      orgJsonLd(),
      websiteJsonLd(),
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'All games', path: '/games' },
      ]),
    ],
  });

  let delay = 0;
  const mid = Math.ceil(CATEGORIES.length / 2);

  return (
    <div className="wrap page-games">
      <nav className="page-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>All games</span>
      </nav>
      <header className="page-hero">
        <h1>All free online games</h1>
        <p>Play 50 free browser games without download. Search or jump to a category.</p>
      </header>

      <GamesListAd position="top" />

      <div className="filters sticky-filters">
        <div className="search-box">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            className="search"
            placeholder="Search 50 games…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search games"
          />
        </div>
        <div className="cat-chip-row" aria-label="Categories">
          {CATEGORIES.map((c) => (
            <Link key={c.id} to={categoryPath(c.id as Category)} className="cat-chip" data-cat={c.id}>
              {c.label}
            </Link>
          ))}
        </div>
        <span className="result-count">
          {filtered.length} game{filtered.length === 1 ? '' : 's'}
        </span>
      </div>

      {CATEGORIES.map((c, i) => {
        const list = filtered.filter((g) => g.category === c.id);
        if (!list.length) return null;
        return (
          <section key={c.id} className="cat-section" data-cat={c.id} aria-labelledby={`games-cat-${c.id}`}>
            {i === mid && <GamesListAd position="mid" />}
            <div className="cat-head">
              <span className="ch-bar" />
              <div>
                <h2 id={`games-cat-${c.id}`}>
                  <Link to={categoryPath(c.id)}>{c.label}</Link>
                </h2>
                <div className="cat-blurb">{c.blurb}</div>
              </div>
              <span className="ch-count">{list.length}</span>
            </div>
            <div className="grid-cards">
              {list.map((g) => (
                <GameCard key={g.slug} game={g} delay={Math.min(delay++, 14) * 30} />
              ))}
            </div>
          </section>
        );
      })}

      {filtered.length === 0 && (
        <div className="empty">
          <span className="big-emoji">🕵️</span>
          No games match “{q}”.
        </div>
      )}

      <GamesListAd position="bottom" />
    </div>
  );
}
