import { useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay, Segmented } from '../../components/ui';
import { useStopwatch } from '../../lib/hooks';
import { formatTime, shuffle } from '../../lib/random';
import { sfx } from '../../lib/sound';
import { CATEGORY_NAMES, WORD_CATEGORIES } from '../../data/words';
import './wordsearch.css';

type Diff = 'Easy' | 'Medium' | 'Hard';
const CFG: Record<Diff, { size: number; words: number; dirs: [number, number][] }> = {
  Easy: { size: 10, words: 6, dirs: [[0, 1], [1, 0], [1, 1]] },
  Medium: { size: 12, words: 8, dirs: [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0]] },
  Hard: { size: 14, words: 10, dirs: [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]] },
};
const COLORS = ['#7c5cff', '#22c55e', '#f59e0b', '#ec4899', '#06b6d4', '#ef4444', '#84cc16', '#a855f7', '#14b8a6', '#f97316'];
type Placed = { word: string; cells: number[] };

export function buildPuzzle(words: string[], size: number, dirs: [number, number][], want: number) {
  for (let attempt = 0; attempt < 50; attempt++) {
    const grid: string[] = Array(size * size).fill('');
    const placed: Placed[] = [];
    for (const word of shuffle(words)) {
      if (placed.length >= want) break;
      if (word.length > size) continue;
      let ok = false;
      for (let t = 0; t < 200 && !ok; t++) {
        const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
        const r0 = Math.floor(Math.random() * size), c0 = Math.floor(Math.random() * size);
        const r1 = r0 + dr * (word.length - 1), c1 = c0 + dc * (word.length - 1);
        if (r1 < 0 || r1 >= size || c1 < 0 || c1 >= size) continue;
        const cells = [...word].map((_, k) => (r0 + dr * k) * size + (c0 + dc * k));
        if (cells.every((ci, k) => grid[ci] === '' || grid[ci] === word[k])) {
          cells.forEach((ci, k) => (grid[ci] = word[k]));
          placed.push({ word, cells });
          ok = true;
        }
      }
    }
    if (placed.length >= Math.min(want, words.length)) {
      const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      for (let i = 0; i < grid.length; i++) if (!grid[i]) grid[i] = A[Math.floor(Math.random() * 26)];
      return { grid, placed };
    }
  }
  throw new Error('could not build word search');
}

export default function WordSearch() {
  const [theme, setTheme] = useState(CATEGORY_NAMES[0]);
  const [diff, setDiff] = useState<Diff>('Easy');
  const [puzzle, setPuzzle] = useState(() => buildPuzzle(WORD_CATEGORIES[CATEGORY_NAMES[0]].map((w) => w.word), 10, CFG.Easy.dirs, 6));
  const [found, setFound] = useState<{ word: string; cells: number[]; color: string }[]>([]);
  const [sel, setSel] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [flash, setFlash] = useState<'good' | 'bad' | null>(null);
  const start = useRef<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [secs, resetSecs] = useStopwatch(!done);
  const size = CFG[diff].size;

  const newPuzzle = (t = theme, d = diff) => {
    const c = CFG[d];
    setPuzzle(buildPuzzle(WORD_CATEGORIES[t].map((w) => w.word), c.size, c.dirs, c.words));
    setFound([]);
    setSel([]);
    setScore(0);
    setDone(false);
    resetSecs();
  };
  useEffect(() => {
    newPuzzle(theme, diff);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, diff]);
  const restart = () => {
    setFound([]);
    setSel([]);
    setScore(0);
    setDone(false);
    resetSecs();
  };

  const cellAt = (x: number, y: number) => {
    const el = gridRef.current;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const pad = 7; // grid padding + border
    const c = Math.floor(((x - r.left - pad) / (r.width - 2 * pad)) * size), rr = Math.floor(((y - r.top - pad) / (r.height - 2 * pad)) * size);
    if (c < 0 || c >= size || rr < 0 || rr >= size) return null;
    return rr * size + c;
  };
  const lineTo = (a: number, b: number) => {
    const r0 = Math.floor(a / size), c0 = a % size, r1 = Math.floor(b / size), c1 = b % size;
    let dr = r1 - r0, dc = c1 - c0;
    const len = Math.max(Math.abs(dr), Math.abs(dc));
    if (len === 0) return [a];
    // snap to nearest of the 8 directions
    const ang = Math.atan2(dr, dc);
    const oct = Math.round(ang / (Math.PI / 4));
    const sdr = Math.round(Math.sin((oct * Math.PI) / 4)), sdc = Math.round(Math.cos((oct * Math.PI) / 4));
    dr = sdr;
    dc = sdc;
    const out: number[] = [];
    for (let k = 0; k <= len; k++) {
      const r = r0 + dr * k, c = c0 + dc * k;
      if (r < 0 || r >= size || c < 0 || c >= size) break;
      out.push(r * size + c);
    }
    return out;
  };

  const onDown = (e: React.PointerEvent) => {
    if (done) return;
    const i = cellAt(e.clientX, e.clientY);
    if (i === null) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    start.current = i;
    setSel([i]);
  };
  const onMove = (e: React.PointerEvent) => {
    if (start.current === null) return;
    const i = cellAt(e.clientX, e.clientY);
    if (i === null) return;
    setSel(lineTo(start.current, i));
  };
  const onUp = () => {
    if (start.current === null) return;
    start.current = null;
    const str = sel.map((i) => puzzle.grid[i]).join('');
    const rev = [...str].reverse().join('');
    const match = puzzle.placed.find((p) => (p.word === str || p.word === rev) && !found.some((f) => f.word === p.word));
    if (match && sel.length > 1) {
      const nf = [...found, { word: match.word, cells: sel, color: COLORS[found.length % COLORS.length] }];
      setFound(nf);
      sfx.good();
      setFlash('good');
      let gained = 100 + match.word.length * 10;
      if (nf.length === puzzle.placed.length) {
        gained += Math.max(0, 300 - secs);
        setDone(true);
        sfx.win();
      }
      setScore((s) => s + gained);
    } else if (sel.length > 1) {
      sfx.bad();
      setFlash('bad');
    }
    setSel([]);
    setTimeout(() => setFlash(null), 400);
  };

  const cellColor = (i: number) => {
    for (let k = found.length - 1; k >= 0; k--) if (found[k].cells.includes(i)) return found[k].color;
    return undefined;
  };
  const clue = (w: string) => WORD_CATEGORIES[theme].find((x) => x.word === w)?.clue;

  return (
    <GameShell
      title="Word Search"
      sound
      width="wide"
      stats={[
        { label: 'Found', value: `${found.length}/${puzzle.placed.length}`, tone: 'accent' },
        { label: 'Score', value: score },
        { label: 'Time', value: formatTime(secs) },
      ]}
      toolbar={
        <>
          <label className="segmented-wrap">
            <span className="segmented-label">Theme</span>
            <select className="text-input" style={{ padding: '6px 10px', fontSize: '0.9rem' }} value={theme} onChange={(e) => setTheme(e.target.value)}>
              {CATEGORY_NAMES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <Segmented label="Difficulty" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} />
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={restart}>↻ Restart</Button>
            <Button variant="primary" onClick={() => newPuzzle()}>New puzzle</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>Find every word from the list hidden in the letter grid.</li>
          <li>Press on the first letter and drag to the last letter (mouse or finger), then release. Your selection snaps to straight lines.</li>
          <li>Words can run horizontally, vertically or diagonally. On Medium and Hard they can also run <b>backwards</b>.</li>
          <li>Easy: 10×10 grid, 6 words. Medium: 12×12, 8 words. Hard: 14×14, 10 words in all 8 directions.</li>
          <li>Each word scores 100 + 10 per letter, plus a time bonus when you finish.</li>
        </ul>
      }
    >
      <div className="ws-layout">
        <div className="ws-grid-wrap">
          <div
            ref={gridRef}
            className={`ws-grid ${flash === 'bad' ? 'flash-bad' : ''}`}
            style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${size}, minmax(0, 1fr))` }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            {puzzle.grid.map((ch, i) => {
              const fc = cellColor(i);
              return (
                <div key={i} className={`ws-cell ${sel.includes(i) ? 'sel' : ''} ${fc ? 'found' : ''}`} style={fc ? { background: fc } : undefined}>
                  {ch}
                </div>
              );
            })}
          </div>
          {done && (
            <Overlay title="🎉 All words found!" subtitle={`Score ${score} · time ${formatTime(secs)}`}>
              <Button variant="primary" onClick={() => newPuzzle()}>New puzzle</Button>
            </Overlay>
          )}
        </div>
        <div className="ws-list panel">
          <h3>{theme}</h3>
          <ul>
            {puzzle.placed.map((p) => {
              const f = found.find((x) => x.word === p.word);
              return (
                <li key={p.word} className={f ? 'done' : ''} title={clue(p.word)}>
                  <span className="dot" style={{ background: f?.color ?? 'var(--surface3)' }} />
                  {p.word}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </GameShell>
  );
}
