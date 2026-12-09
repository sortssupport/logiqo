import { Link } from 'react-router-dom';
import { useSeo } from '../lib/seo';

export default function NotFound() {
  useSeo({
    title: 'Page not found | PlayHub',
    description: 'This page does not exist on PlayHub.',
    path: '/404',
    noindex: true,
  });
  return (
    <div className="loading">
      <h1 className="grad-text">404</h1>
      <p>That page doesn’t exist.</p>
      <div className="row row-center">
        <Link to="/games" className="btn btn-primary btn-lg">
          Browse all games
        </Link>
        <Link to="/" className="btn btn-secondary btn-lg">
          Home
        </Link>
      </div>
    </div>
  );
}
