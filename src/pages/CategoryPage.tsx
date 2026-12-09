import { Fragment } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { CategoryAd } from '../ads/AdUnit';
import { GameCard, CAT_ICON } from '../components/GameCard';
import { CATEGORIES, GAMES, categoryPath, slugToCategory } from '../games/meta';
import { breadcrumbJsonLd, useSeo } from '../lib/seo';
import NotFound from './NotFound';

const SEO: Record<string, { title: string; description: string; h1: string; intro: string }> = {
  arcade: {
    title: 'Free Arcade Games Online — Snake, Shooters & More | PlayHub',
    description:
      'Play free arcade games online: snake, flappy-style flyers, dino runner, space shooter, pong and more. No download HTML5 games.',
    h1: 'Free arcade games online',
    intro: 'Fast reflex games and high-score chases. Play free HTML5 arcade classics in your browser on phone, tablet or desktop.',
  },
  puzzle: {
    title: 'Free Puzzle Games Online — 2048, Sudoku, Minesweeper | PlayHub',
    description:
      'Play free puzzle games online including 2048, Sudoku, Minesweeper, word search and match-3. No download required.',
    h1: 'Free puzzle games online',
    intro: 'Logic, patterns and tiles — from 2048 and Sudoku to Minesweeper and nonograms. All free in your browser.',
  },
  brain: {
    title: 'Brain Games Online Free — Memory, Chess, Reaction | PlayHub',
    description:
      'Play free brain games online: memory matching, chess, checkers, reaction time test and more. Train your mind in the browser.',
    h1: 'Brain games online',
    intro: 'Board games and mind training — chess, memory match, reaction tests, Simon and strategy classics.',
  },
  word: {
    title: 'Word Games Online Free — Typing Test, Hangman, Crossword | PlayHub',
    description:
      'Play free word games online: word guess, hangman, anagrams, crossword and typing speed test. Browser play, no download.',
    h1: 'Word and number games',
    intro: 'Letters, typing and guessing challenges — word scramble, crossword, hangman and a free typing speed test.',
  },
  quiz: {
    title: 'Free Quizzes Online — Science, Geography, Grammar & More | PlayHub',
    description:
      'Play free quizzes online: general knowledge, science, geography, English grammar, sports and more. Instant browser quizzes.',
    h1: 'Free online quizzes',
    intro: 'Test what you know with topic quizzes — science, history, geography, grammar, movies, animals and more.',
  },
};

export default function CategoryPage() {
  const { slug = '' } = useParams();
  const category = slugToCategory(slug);
  if (!category) {
    if (slug && slugToCategory(slug.toLowerCase())) return <Navigate to={`/category/${slug.toLowerCase()}`} replace />;
    return <NotFound />;
  }
  const meta = CATEGORIES.find((c) => c.id === category)!;
  const seo = SEO[meta.slug];
  const list = GAMES.filter((g) => g.category === category);
  const path = categoryPath(category);

  useSeo({
    title: seo.title,
    description: seo.description,
    path,
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Games', path: '/games' },
      { name: meta.label, path },
    ]),
  });

  const mid = Math.ceil(list.length / 2);

  return (
    <div className="wrap page-category" data-cat={category}>
      <nav className="page-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/games">Games</Link>
        <span>/</span>
        <span>{meta.label}</span>
      </nav>
      <header className="page-hero">
        <p className="eyebrow">
          <span aria-hidden>{CAT_ICON[category]}</span> {meta.label}
        </p>
        <h1>{seo.h1}</h1>
        <p>{seo.intro}</p>
      </header>

      <CategoryAd position="top" />

      <div className="grid-cards">
        {list.map((g, i) => (
          <Fragment key={g.slug}>
            {i === mid && (
              <div className="ad-span-full">
                <CategoryAd position="mid" />
              </div>
            )}
            <GameCard game={g} delay={Math.min(i, 14) * 30} />
          </Fragment>
        ))}
      </div>

      <section className="seo-block related-cats">
        <h2>More categories</h2>
        <div className="cat-chip-row">
          {CATEGORIES.filter((c) => c.id !== category).map((c) => (
            <Link key={c.id} to={categoryPath(c.id)} className="cat-chip" data-cat={c.id}>
              {c.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
