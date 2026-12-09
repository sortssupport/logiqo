import { useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay, Segmented } from '../../components/ui';
import { useSessionBest, useStopwatch } from '../../lib/hooks';
import { formatTime, shuffle } from '../../lib/random';
import { sfx } from '../../lib/sound';
import './memory.css';

type Diff = 'Easy' | 'Medium' | 'Hard';
const GRID: Record<Diff, { cols: number; pairs: number }> = { Easy: { cols: 4, pairs: 6 }, Medium: { cols: 4, pairs: 8 }, Hard: { cols: 6, pairs: 15 } };
const SYMBOLS = ['🍎', '🚀', '🎸', '🐙', '🌵', '⚽', '🎈', '🦋', '🍩', '🌙', '🔥', '🐢', '🎲', '🍄', '⭐', '🦊', '🎧', '🍉'];
type Card = { id: number; sym: string; flipped: boolean; matched: boolean };

const deal = (pairs: number): Card[] => shuffle(shuffle(SYMBOLS).slice(0, pairs).flatMap((s) => [s, s])).map((sym, id) => ({ id, sym, flipped: false, matched: false }));

export function memoryScore(pairs: number, moves: number, secs: number) {
  return Math.max(0, pairs * 100 + 500 - Math.max(0, moves - pairs) * 15 - secs * 2);
}

export default function MemoryMatch() {
  const [diff, setDiff] = useState<Diff>('Easy');
  const [cards, setCards] = useState<Card[]>(() => deal(GRID.Easy.pairs));
  const [open, setOpen] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [started, setStarted] = useState(false);
  const done = cards.every((c) => c.matched);
  const [secs, resetSecs] = useStopwatch(started && !done);
  const [best, submitBest] = useSessionBest('memory-' + diff);
  const lock = useRef(false);
  const { cols, pairs } = GRID[diff];

  const reset = (d = diff) => {
    setCards(deal(GRID[d].pairs));
    setOpen([]);
    setMoves(0);
    setStarted(false);
    lock.current = false;
    resetSecs();
  };
  useEffect(() => {
    reset(diff);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diff]);

  useEffect(() => {
    if (done && started) {
      submitBest(memoryScore(pairs, moves, secs));
      sfx.win();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const flip = (i: number) => {
    if (lock.current || cards[i].flipped || cards[i].matched || open.length >= 2) return;
    setStarted(true);
    const next = cards.map((c, k) => (k === i ? { ...c, flipped: true } : c));
    const nowOpen = [...open, i];
    setCards(next);
    sfx.click();
    if (nowOpen.length < 2) return setOpen(nowOpen);
    setMoves((m) => m + 1);
    const [a, b] = nowOpen;
    if (next[a].sym === next[b].sym) {
      setCards(next.map((c, k) => (k === a || k === b ? { ...c, matched: true } : c)));
      setOpen([]);
      sfx.good();
    } else {
      setOpen(nowOpen);
      lock.current = true;
      setTimeout(() => {
        setCards((cs) => cs.map((c, k) => (k === a || k === b ? { ...c, flipped: false } : c)));
        setOpen([]);
        lock.current = false;
      }, 850);
    }
  };

  const matched = cards.filter((c) => c.matched).length / 2;
  const score = memoryScore(pairs, moves, secs);
  return (
    <GameShell
      title="Memory Match"
      sound
      width="normal"
      stats={[
        { label: 'Pairs', value: `${matched}/${pairs}`, tone: 'accent' },
        { label: 'Moves', value: moves },
        { label: 'Time', value: formatTime(secs) },
        { label: 'Score', value: score },
        { label: 'Best', value: best ?? '—' },
      ]}
      toolbar={
        <>
          <Segmented label="Difficulty" options={[{ value: 'Easy' as Diff, label: 'Easy 4×3' }, { value: 'Medium' as Diff, label: 'Medium 4×4' }, { value: 'Hard' as Diff, label: 'Hard 6×5' }]} value={diff} onChange={setDiff} />
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={() => reset()}>↻ Restart</Button>
            <Button variant="primary" onClick={() => reset()}>New game</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>All cards start face down. Click or tap two cards to flip them.</li>
          <li>If the symbols match, the pair stays face up. If not, they flip back — remember where they were!</li>
          <li>Each pair of flips counts as one move. Find every pair to win.</li>
          <li>Score = 100 per pair + 500, minus 15 for each extra move and 2 per second.</li>
        </ul>
      }
    >
      <div style={{ position: 'relative' }}>
        <div className="mem-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, maxWidth: cols === 6 ? 620 : 460 }}>
          {cards.map((c, i) => (
            <button key={c.id} className={`mem-card ${c.flipped || c.matched ? 'up' : ''} ${c.matched ? 'matched' : ''}`} onClick={() => flip(i)} aria-label={c.flipped || c.matched ? c.sym : 'hidden card'}>
              <span className="mem-inner">
                <span className="mem-back">?</span>
                <span className="mem-front">{c.sym}</span>
              </span>
            </button>
          ))}
        </div>
        {done && started && (
          <Overlay title="🎉 All pairs found!" subtitle={`${moves} moves · ${formatTime(secs)} · score ${score}`}>
            <Button variant="primary" onClick={() => reset()}>Play again</Button>
          </Overlay>
        )}
      </div>
    </GameShell>
  );
}
