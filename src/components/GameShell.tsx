import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button, Modal, SoundToggle, Stat } from './ui';
import { CATEGORIES, categoryPath, gameBySlug } from '../games/meta';

export interface ShellStat {
  label: string;
  value: ReactNode;
  tone?: 'good' | 'bad' | 'accent';
}

/** Common frame for every game: header, how-to-play, stats bar, toolbar, stage. */
export function GameShell({
  title,
  instructions,
  stats = [],
  toolbar,
  children,
  sound = false,
  width = 'normal',
}: {
  title: string;
  instructions: ReactNode;
  stats?: ShellStat[];
  toolbar?: ReactNode;
  children: ReactNode;
  sound?: boolean;
  width?: 'narrow' | 'normal' | 'wide';
}) {
  const [help, setHelp] = useState(false);
  const { pathname } = useLocation();
  const meta = gameBySlug(pathname.split('/').filter(Boolean)[1] ?? '');
  const catLabel = meta ? CATEGORIES.find((c) => c.id === meta.category)?.label : undefined;
  return (
    <div className={`game-shell game-shell-${width}`} data-cat={meta?.category}>
      <header className="game-head">
        <Link to="/games/" className="back-link" aria-label="All games" title="All games">
          ←
        </Link>
        {meta && (
          <div className="gh-icon" aria-hidden>
            <span>{meta.icon}</span>
          </div>
        )}
        <div className="gh-text">
          {meta && (
            <nav className="gh-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/games/">Games</Link>
              <span>/</span>
              <Link to={categoryPath(meta.category)} className="gh-cat">
                {catLabel}
              </Link>
            </nav>
          )}
          <h1>{title}</h1>
        </div>
        <div className="game-head-actions">
          {sound && <SoundToggle />}
          <Button size="sm" variant="ghost" onClick={() => setHelp(true)} aria-label="How to play" title="How to play">
            ?<span className="help-label"> How to play</span>
          </Button>
        </div>
      </header>
      <div className="screen">
        {stats.length > 0 && (
          <div className="stats-bar">
            {stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        )}
        {toolbar && <div className="toolbar">{toolbar}</div>}
        <div className="stage-area">{children}</div>
      </div>
      <Modal open={help} onClose={() => setHelp(false)} title={`How to play ${title}`}>
        <div className="instructions">
          {instructions}
          {meta && (
            <p>
              <b>Controls:</b> {meta.controls}
            </p>
          )}
        </div>
      </Modal>
    </div>
  );
}
