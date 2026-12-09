import { useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { useSessionBest, useStopwatch } from '../../lib/hooks';
import { sfx } from '../../lib/sound';
import './minesweeper.css';

type Level = 'Beginner' | 'Intermediate' | 'Expert';
const LEVELS: Record<Level, { rows: number; cols: number; mines: number }> = {
  Beginner: { rows: 9, cols: 9, mines: 10 },
  Intermediate: { rows: 16, cols: 16, mines: 40 },
  Expert: { rows: 16, cols: 30, mines: 99 },
};
type Cell = { mine: boolean; n: number; open: boolean; flag: boolean };
type State = 'ready' | 'playing' | 'won' | 'lost';

const emptyBoard = (rows: number, cols: number): Cell[] => Array.from({ length: rows * cols }, () => ({ mine: false, n: 0, open: false, flag: false }));

function neighbors(i: number, rows: number, cols: number) {
  const r = Math.floor(i / cols), c = i % cols;
  const out: number[] = [];
  for (let dr = -1; dr <= 1; dr++)
    for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) out.push(nr * cols + nc);
    }
  return out;
}

export function placeMines(rows: number, cols: number, mines: number, safe: number): Cell[] {
  const b = emptyBoard(rows, cols);
  const forbidden = new Set([safe, ...neighbors(safe, rows, cols)]);
  const pool = [...Array(rows * cols).keys()].filter((i) => !forbidden.has(i));
  for (let k = 0; k < mines; k++) {
    const j = k + Math.floor(Math.random() * (pool.length - k));
    [pool[k], pool[j]] = [pool[j], pool[k]];
    b[pool[k]].mine = true;
  }
  b.forEach((cell, i) => (cell.n = neighbors(i, rows, cols).filter((j) => b[j].mine).length));
  return b;
}

const COLORS = ['', '#60a5fa', '#4ade80', '#f87171', '#a78bfa', '#fb923c', '#22d3ee', '#f472b6', '#e5e7eb'];

export default function Minesweeper() {
  const [level, setLevel] = useState<Level>('Beginner');
  const cfg = LEVELS[level];
  const [board, setBoard] = useState<Cell[]>(() => emptyBoard(cfg.rows, cfg.cols));
  const [state, setState] = useState<State>('ready');
  const [flagMode, setFlagMode] = useState(false);
  const [exploded, setExploded] = useState<number | null>(null);
  const [secs, resetSecs] = useStopwatch(state === 'playing');
  const [best, submitBest] = useSessionBest('mines-' + level, true);
  const longPress = useRef<{ t: number; i: number; fired: boolean } | null>(null);

  const reset = (lv: Level = level) => {
    const c = LEVELS[lv];
    setBoard(emptyBoard(c.rows, c.cols));
    setState('ready');
    setExploded(null);
    resetSecs();
  };

  const flood = (b: Cell[], start: number) => {
    const stack = [start];
    while (stack.length) {
      const i = stack.pop()!;
      const cell = b[i];
      if (cell.open || cell.flag) continue;
      cell.open = true;
      if (cell.n === 0 && !cell.mine) for (const j of neighbors(i, cfg.rows, cfg.cols)) if (!b[j].open) stack.push(j);
    }
  };

  const finishCheck = (b: Cell[]) => {
    const won = b.every((c) => c.mine || c.open);
    if (won) {
      setState('won');
      submitBest(secs);
      sfx.win();
      return b.map((c) => (c.mine ? { ...c, flag: true } : c));
    }
    return b;
  };

  const reveal = (i: number) => {
    if (state === 'won' || state === 'lost') return;
    let b = board.map((c) => ({ ...c }));
    if (state === 'ready') {
      b = placeMines(cfg.rows, cfg.cols, cfg.mines, i);
      setState('playing');
    }
    const cell = b[i];
    if (cell.flag) return;
    if (cell.open) {
      // chord: open neighbours if flags match number
      const nb = neighbors(i, cfg.rows, cfg.cols);
      const flags = nb.filter((j) => b[j].flag).length;
      if (cell.n === 0 || flags !== cell.n) return;
      for (const j of nb) {
        if (b[j].flag || b[j].open) continue;
        if (b[j].mine) return lose(b, j);
        flood(b, j);
      }
      sfx.click();
      setBoard(finishCheck(b));
      return;
    }
    if (cell.mine) return lose(b, i);
    flood(b, i);
    sfx.click();
    setBoard(finishCheck(b));
  };

  const lose = (b: Cell[], i: number) => {
    b.forEach((c) => {
      if (c.mine && !c.flag) c.open = true;
    });
    setExploded(i);
    setBoard(b);
    setState('lost');
    sfx.boom();
  };

  const toggleFlag = (i: number) => {
    if (state !== 'playing') return;
    if (board[i].open) return;
    setBoard((b) => b.map((c, k) => (k === i ? { ...c, flag: !c.flag } : c)));
    sfx.hit();
  };

  const flags = board.filter((c) => c.flag).length;
  const face = state === 'lost' ? '😵' : state === 'won' ? '😎' : '🙂';

  return (
    <GameShell
      title="Minesweeper"
      sound
      width={level === 'Expert' ? 'wide' : 'normal'}
      stats={[
        { label: 'Mines left', value: cfg.mines - flags, tone: 'accent' },
        { label: 'Time', value: `${secs}s` },
        { label: 'Best time', value: best !== null ? `${best}s` : '—' },
      ]}
      toolbar={
        <>
          <Segmented label="Level" options={['Beginner', 'Intermediate', 'Expert'] as const} value={level} onChange={(l) => { setLevel(l); reset(l); }} />
          <Button variant={flagMode ? 'primary' : 'secondary'} onClick={() => setFlagMode((f) => !f)} aria-pressed={flagMode}>
            🚩 Flag mode {flagMode ? 'ON' : 'OFF'}
          </Button>
          <Button onClick={() => reset()} style={{ marginLeft: 'auto' }}>
            {face} Restart
          </Button>
        </>
      }
      instructions={
        <ul>
          <li>Click (or tap) a cell to reveal it. Your first click is always safe.</li>
          <li>A number shows how many of the 8 surrounding cells contain mines. Empty areas open automatically.</li>
          <li><b>Right-click</b> to place or remove a flag where you think a mine is. On touch screens, turn on <b>Flag mode</b> or long-press a cell.</li>
          <li>Click a revealed number whose flags are all placed to open its remaining neighbours at once.</li>
          <li>Reveal every safe cell to win. Revealing a mine loses the game.</li>
          <li>Levels: Beginner 9×9 (10 mines), Intermediate 16×16 (40), Expert 16×30 (99).</li>
        </ul>
      }
    >
      {(state === 'won' || state === 'lost') && (
        <div className={`ms-banner ${state}`}>
          {state === 'won' ? `🎉 Cleared in ${secs}s!` : '💥 Boom! You hit a mine.'}
          <Button size="sm" variant="primary" onClick={() => reset()}>Play again</Button>
        </div>
      )}
      <div className="ms-scroll">
        <div className="ms-board" style={{ gridTemplateColumns: `repeat(${cfg.cols}, var(--ms-cell))`, ['--ms-cell' as string]: level === 'Beginner' ? 'min(9.5vw, 40px)' : level === 'Intermediate' ? 'min(5.6vw, 32px)' : '30px' }} onContextMenu={(e) => e.preventDefault()}>
          {board.map((c, i) => (
            <button
              key={i}
              className={`ms-cell ${c.open ? 'open' : ''} ${exploded === i ? 'exploded' : ''} ${state === 'lost' && c.flag && !c.mine ? 'wrongflag' : ''}`}
              style={{ color: c.open && !c.mine ? COLORS[c.n] : undefined }}
              onClick={() => {
                if (longPress.current?.fired) return;
                if (flagMode && !c.open && state === 'playing') toggleFlag(i);
                else reveal(i);
              }}
              onContextMenu={(e) => {
                e.preventDefault();
                toggleFlag(i);
              }}
              onPointerDown={(e) => {
                if (e.pointerType === 'mouse') return;
                longPress.current = { t: Date.now(), i, fired: false };
                const lp = longPress.current;
                setTimeout(() => {
                  if (longPress.current === lp && !lp.fired) {
                    lp.fired = true;
                    toggleFlag(i);
                    navigator.vibrate?.(30);
                  }
                }, 450);
              }}
              onPointerUp={() => {
                const lp = longPress.current;
                setTimeout(() => {
                  if (longPress.current === lp) longPress.current = null;
                }, 0);
              }}
              onPointerLeave={() => (longPress.current = null)}
              aria-label={c.open ? (c.mine ? 'mine' : `${c.n}`) : c.flag ? 'flagged' : 'hidden'}
            >
              {c.open ? (c.mine ? '💣' : c.n || '') : c.flag ? '🚩' : ''}
            </button>
          ))}
        </div>
      </div>
    </GameShell>
  );
}
