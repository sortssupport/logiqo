import { Component, Suspense, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { GamePageAd, SidebarAd } from '../ads/AdUnit';
import { GameCard } from '../components/GameCard';
import { GameSeoSections } from '../components/GameSeo';
import { getGameSeo } from '../data/seoContent';
import { GAMES, categoryPath, gameBySlug } from '../games/meta';
import { getGameComponent } from '../games/registry';
import { breadcrumbJsonLd, faqJsonLd, useSeo, videoGameJsonLd } from '../lib/seo';
import NotFound from './NotFound';

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error)
      return (
        <div className="loading">
          <span style={{ fontSize: '3rem' }}>⚠️</span>
          <p>Something went wrong loading this game.</p>
          <Link to="/games/" className="btn btn-primary btn-md">
            Back to all games
          </Link>
        </div>
      );
    return this.props.children;
  }
}

function Seo({ slug }: { slug: string }) {
  const g = gameBySlug(slug)!;
  const content = getGameSeo(slug);
  const path = `/games/${slug}`;
  const faq = faqJsonLd(content.faqs);
  const jsonLd = [
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Games', path: '/games/' },
      { name: g.category, path: categoryPath(g.category) },
      { name: g.title, path },
    ]),
    videoGameJsonLd({
      name: g.title,
      description: content.seoDescription,
      path,
      genre: g.category,
    }),
    ...(faq ? [faq] : []),
  ];
  useSeo({
    title: content.seoTitle,
    description: content.seoDescription,
    path,
    type: 'game',
    jsonLd,
  });
  return null;
}

function MoreGames({ slug }: { slug: string }) {
  const g = gameBySlug(slug)!;
  const same = GAMES.filter((x) => x.category === g.category && x.slug !== slug);
  const start = (g.id * 7) % Math.max(1, same.length);
  const picks = [...same.slice(start), ...same.slice(0, start)].slice(0, 5);
  return (
    <section className="more-games" data-cat={g.category} aria-label="Related games">
      <div className="cat-head">
        <span className="ch-bar" />
        <div>
          <h2>Related games</h2>
          <div className="cat-blurb">Other {g.category.toLowerCase()} games you might enjoy</div>
        </div>
        <Link to={categoryPath(g.category)} className="ch-count">
          See all →
        </Link>
      </div>
      <div className="grid-cards">
        {picks.map((x) => (
          <GameCard key={x.slug} game={x} />
        ))}
      </div>
    </section>
  );
}

export default function GamePage() {
  const { slug = '' } = useParams();
  const meta = gameBySlug(slug);
  const Game = getGameComponent(slug);
  if (!meta || !Game) return <NotFound />;
  const content = getGameSeo(slug);
  return (
    <ErrorBoundary key={slug}>
      <Seo slug={slug} />
      <div className="game-layout">
        <div className="game-layout-main">
          <GamePageAd position="top" />
          <Suspense
            fallback={
              <div className="loading">
                <div className="spinner" />
                Loading {meta.title}…
              </div>
            }
          >
            <Game key={slug} />
          </Suspense>
          <GamePageAd position="bottom" />
          <GameSeoSections game={meta} content={content} />
          <MoreGames slug={slug} />
        </div>
        <aside className="game-layout-sidebar" aria-label="Sidebar">
          <SidebarAd />
        </aside>
      </div>
    </ErrorBoundary>
  );
}
