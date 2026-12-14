import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../lib/site';
import { breadcrumbJsonLd, useSeo } from '../lib/seo';

export default function About() {
  const description =
    'Discover Logiqo by SORTS ToolStack: free browser-based brain games and logic puzzles for students, teachers, families, and everyday players.';
  useSeo({
    title: 'About Logiqo | Free Browser Brain Games and Logic Puzzles',
    description,
    path: '/about',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Logiqo',
        url: 'https://logiqo.sortstoolstack.in/about/',
        about: {
          '@type': 'Organization',
          name: 'SortsToolStack',
          url: 'https://sortstoolstack.in/',
        },
      },
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
  });

  return (
    <article className="wrap legal-page">
      <nav className="page-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>About</span>
      </nav>
      <h1>About Logiqo</h1>
      <p>
        Logiqo is part of SORTS ToolStack, whose mission is “Making Technology, Knowledge, and Digital Tools Easy for Everyone.” We
        build for students, teachers, families, and everyday users who want approachable digital experiences.
      </p>
      <p>
        Logiqo offers free, browser-based brain games and logic puzzles, alongside arcade, word, and quiz games. They run locally in
        your browser without requiring an account sign-up or uploading gameplay to a Logiqo server.
      </p>
      <h2>What you can play</h2>
      <ul>
        <li>
          <Link to="/category/arcade/">Arcade</Link> — snake, runners, shooters and more
        </li>
        <li>
          <Link to="/category/puzzle/">Puzzle</Link> — 2048, Sudoku, Minesweeper and logic games
        </li>
        <li>
          <Link to="/category/brain/">Brain &amp; strategy</Link> — chess, memory, reaction tests
        </li>
        <li>
          <Link to="/category/word/">Word &amp; number</Link> — typing, hangman, crossword
        </li>
        <li>
          <Link to="/category/quiz/">Quizzes</Link> — science, geography, grammar and more
        </li>
      </ul>
      <h2>How Logiqo works</h2>
      <p>
        Game interactions run in the browser. Scores and progress are kept in memory for the current tab and reset when you close it;
        there is no Logiqo account system for saving game progress. You can open a game and begin without installing an app.
      </p>
      <h2>Advertising</h2>
      <p>
        Logiqo is prepared for Google AdSense. When advertising is enabled with a real publisher configuration, third-party ads may
        appear in labeled placements. See the <Link to="/privacy-policy/">Privacy Policy</Link> for details.
      </p>
      <p>
        Questions? Visit <Link to="/contact/">Contact</Link> or email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </article>
  );
}
