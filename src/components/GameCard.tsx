import { Link } from 'react-router-dom';
import type { Category, GameMeta } from '../games/meta';

export const CAT_ICON: Record<Category, string> = {
  Arcade: '🕹️',
  Puzzle: '🧩',
  Brain: '🧠',
  Word: '🔤',
  Quiz: '🎯',
};

/** `delay` is accepted for older call sites but no longer animates anything. */
export function GameCard({ game: g }: { game: GameMeta; delay?: number }) {
  return (
    <Link to={`/games/${g.slug}/`} className="game-card" data-cat={g.category} data-testid={`card-${g.slug}`}>
      <div className="gc-cover">
        <span className="gc-num">No.{String(g.id).padStart(2, '0')}</span>
        <span className="gc-icon" aria-hidden>
          {g.icon}
        </span>
        <span className="gc-play" aria-hidden>
          ▶
        </span>
      </div>
      <div className="gc-body">
        <h3>{g.title}</h3>
        <p>{g.description}</p>
        <div className="gc-foot">
          <span className="gc-tag">{g.category}</span>
          <span className="gc-ctrl">{g.controls}</span>
        </div>
      </div>
    </Link>
  );
}
