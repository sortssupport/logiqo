import { useEffect, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay, Segmented } from '../../components/ui';
import { useKeyDown, useSessionBest, useStopwatch } from '../../lib/hooks';
import { formatTime } from '../../lib/random';
import { sfx } from '../../lib/sound';

/** tiles[i] = number at position i, 0 = empty. */
export function solved(n: number) {
  return [...Array(n * n - 1).keys()].map((k) => k + 1).concat(0);
}
export function isSolved(t: number[]) {
  return t.every((v, i) => (i === t.length - 1 ? v === 0 : v === i + 1));
}
/** Shuffle with random legal moves from the solved state — always solvable. */
export function shuffleBoard(n: number) {
  let t = solved(n);
  let empty = n * n - 1;
  let prev = -1;
  const steps = n * n * 40;
  for (let k = 0; k < steps; k++) {
    const r = Math.floor(empty / n), c = empty % n;
    const opts = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([a, b]) => a >= 0 && a < n && b >= 0 && b < n).map(([a, b]) => a * n + b).filter((i) => i !== prev);
    const pick = opts[Math.floor(Math.random() * opts.length)];
    t = t.slice();
    t[empty] = t[pick];
    t[pick] = 0;
    prev = empty;
    empty = pick;
  }
  if (isSolved(t)) return shuffleBoard(n);
  return t;
}

export default function SlidingPuzzle() {
  const [n, setN] = useState(4);
  const [tiles, setTiles] = useState<number[]>(() => shuffleBoard(4));
  const [moves, setMoves] = useState(0);
  const [started, setStarted] = useState(false);
  const [won, setWon] = useState(false);
  const [secs, resetSecs] = useStopwatch(started && !won);
  const [best, submitBest] = useSessionBest('slide-' + n, true);

  const reset = (size = n) => {
    setTiles(shuffleBoard(size));
    setMoves(0);
    setStarted(false);
    setWon(false);
    resetSecs();
  };
  useEffect(() => {
    reset(n);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  /** Click a tile in the same row/column as the gap to slide one or more tiles. */
  const clickTile = (i: number) => {
    if (won) return;
    const e = tiles.indexOf(0);
    const r = Math.floor(i / n), c = i % n, er = Math.floor(e / n), ec = e % n;
    if (r !== er && c !== ec) return;
    if (i === e) return;
    const t = tiles.slice();
    const step = r === er ? (c < ec ? -1 : 1) : (r < er ? -n : n);
    let cur = e;
    let count = 0;
    while (cur !== i) {
      t[cur] = t[cur + step];
      cur += step;
      count++;
    }
    t[i] = 0;
    setTiles(t);
    setMoves((m) => m + count);
    setStarted(true);
    sfx.click();
    if (isSolved(t)) {
      setWon(true);
      submitBest(moves + count);
      sfx.win();
    }
  };

  useKeyDown((ev) => {
    const e = tiles.indexOf(0);
    const er = Math.floor(e / n), ec = e % n;
    // arrow = direction a tile moves into the gap
    const map: Record<string, [number, number]> = { ArrowUp: [er + 1, ec], ArrowDown: [er - 1, ec], ArrowLeft: [er, ec + 1], ArrowRight: [er, ec - 1] };
    const tgt = map[ev.key];
    if (!tgt) return;
    ev.preventDefault();
    const [r, c] = tgt;
    if (r >= 0 && r < n && c >= 0 && c < n) clickTile(r * n + c);
  });

  return (
    <GameShell
      title="Sliding Puzzle"
      sound
      width="narrow"
      stats={[
        { label: 'Moves', value: moves, tone: 'accent' },
        { label: 'Time', value: formatTime(secs) },
        { label: 'Fewest moves', value: best ?? '—' },
      ]}
      toolbar={
        <>
          <Segmented label="Size" options={[{ value: 3, label: '3×3' }, { value: 4, label: '4×4' }, { value: 5, label: '5×5' }]} value={n} onChange={setN} />
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={() => reset()}>🔀 Shuffle</Button>
            <Button variant="primary" onClick={() => reset()}>↻ Restart</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>Put the tiles in order from 1 to {n * n - 1}, reading left-to-right, top-to-bottom, with the empty space in the bottom-right corner.</li>
          <li>Click or tap a tile next to the empty space to slide it. Clicking a tile further along the same row or column slides the whole line.</li>
          <li>Arrow keys slide the tile next to the gap in that direction.</li>
          <li>Every board is shuffled with legal moves, so it is always solvable. The timer starts on your first move.</li>
        </ul>
      }
    >
      <div style={{ position: 'relative', maxWidth: 440, margin: '0 auto' }}>
        <div style={{ position: 'relative', aspectRatio: '1', background: '#13172b', borderRadius: 14, border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
          {tiles.map((v, i) =>
            v === 0 ? null : (
              <button
                key={v}
                onClick={() => clickTile(i)}
                style={{
                  position: 'absolute',
                  left: `calc(6px + ${i % n} * (100% - 6px) / ${n})`,
                  top: `calc(6px + ${Math.floor(i / n)} * (100% - 6px) / ${n})`,
                  width: `calc((100% - ${6 * (n + 1)}px) / ${n})`,
                  height: `calc((100% - ${6 * (n + 1)}px) / ${n})`,
                  transition: 'left .12s, top .12s',
                  border: 0,
                  borderRadius: 10,
                  cursor: 'pointer',
                  fontWeight: 800,
                  fontSize: `clamp(1rem, ${18 / n}vw, ${4.2 / n}rem)`,
                  color: '#fff',
                  background: v === i + 1 ? 'linear-gradient(145deg,#22c55e,#15803d)' : 'linear-gradient(145deg,#7c5cff,#4f46e5)',
                  boxShadow: 'inset 0 -4px 0 rgba(0,0,0,.25)',
                  touchAction: 'manipulation',
                }}
                aria-label={`Tile ${v}`}
              >
                {v}
              </button>
            ),
          )}
        </div>
        {won && (
          <Overlay title="🎉 Solved!" subtitle={`${n}×${n} in ${moves} moves and ${formatTime(secs)}`}>
            <Button variant="primary" onClick={() => reset()}>Play again</Button>
          </Overlay>
        )}
      </div>
    </GameShell>
  );
}
