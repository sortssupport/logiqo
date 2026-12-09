import { Link } from 'react-router-dom';
import { breadcrumbJsonLd, useSeo } from '../lib/seo';

export default function About() {
  useSeo({
    title: 'About PlayHub — Free Browser Games',
    description:
      'PlayHub is a free HTML5 gaming site with 50 arcade, puzzle, brain, word and quiz games. No sign-up, no downloads, nothing permanently saved.',
    path: '/about',
    jsonLd: breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ]),
  });

  return (
    <article className="wrap legal-page">
      <nav className="page-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>About</span>
      </nav>
      <h1>About PlayHub</h1>
      <p>
        PlayHub is a static, frontend-only collection of <strong>50 free browser games</strong>. Play arcade classics, puzzles, brain
        trainers, word challenges and quizzes instantly — no installs, no accounts, and no permanent game-data storage.
      </p>
      <h2>What you can play</h2>
      <ul>
        <li>
          <Link to="/category/arcade">Arcade</Link> — snake, runners, shooters and more
        </li>
        <li>
          <Link to="/category/puzzle">Puzzle</Link> — 2048, Sudoku, Minesweeper and logic games
        </li>
        <li>
          <Link to="/category/brain">Brain &amp; strategy</Link> — chess, memory, reaction tests
        </li>
        <li>
          <Link to="/category/word">Word &amp; number</Link> — typing, hangman, crossword
        </li>
        <li>
          <Link to="/category/quiz">Quizzes</Link> — science, geography, grammar and more
        </li>
      </ul>
      <h2>How PlayHub works</h2>
      <p>
        Every game runs locally in your browser as HTML5. Scores and progress live only in memory for your current tab and reset when
        you close it. We do not require registration.
      </p>
      <h2>Advertising</h2>
      <p>
        PlayHub is prepared for Google AdSense. When advertising is enabled with a real publisher configuration, third-party ads may
        appear in labeled placements. See the <Link to="/privacy-policy">Privacy Policy</Link> for details.
      </p>
      <p>
        Questions? Visit <Link to="/contact">Contact</Link>.
      </p>
    </article>
  );
}
