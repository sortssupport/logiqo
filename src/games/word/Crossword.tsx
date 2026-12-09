import { useEffect, useMemo, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay, Segmented } from '../../components/ui';
import { useStopwatch } from '../../lib/hooks';
import { formatTime } from '../../lib/random';
import { sfx } from '../../lib/sound';
import { CROSSWORD_SETS } from '../../data/crosswordClues';
import { cellKey, cellsOf, generateCrossword, type Dir, type Entry, type Layout } from './crosswordGen';
import './crossword.css';

type Diff = 'Easy' | 'Medium' | 'Hard';
const TARGET: Record<Diff, number> = { Easy: 9, Medium: 11, Hard: 12 };

export default function Crossword() {
  const [diff, setDiff] = useState<Diff>('Easy');
  const [layout, setLayout] = useState<Layout>(() => generateCrossword(CROSSWORD_SETS.Easy, TARGET.Easy));
  const [fill, setFill] = useState<Map<string, string>>(new Map());
  const [sel, setSel] = useState<{ r: number; c: number; dir: Dir } | null>(null);
  const [wrong, setWrong] = useState<Set<string>>(new Set());
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [checks, setChecks] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const solved = useMemo(() => [...layout.letters].every(([k, v]) => fill.get(k) === v), [layout, fill]);
  const [secs, resetSecs] = useStopwatch(!solved);

  const newPuzzle = (d = diff) => {
    setLayout(generateCrossword(CROSSWORD_SETS[d], TARGET[d]));
    setFill(new Map());
    setSel(null);
    setWrong(new Set());
    setRevealed(new Set());
    setChecks(0);
    resetSecs();
  };
  useEffect(() => {
    newPuzzle(diff);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diff]);
  useEffect(() => {
    if (solved) sfx.win();
  }, [solved]);

  const entriesAt = (r: number, c: number) => layout.entries.filter((e) => cellsOf(e).includes(cellKey(r, c)));
  const active: Entry | undefined = sel ? entriesAt(sel.r, sel.c).find((e) => e.dir === sel.dir) ?? entriesAt(sel.r, sel.c)[0] : undefined;
  const activeCells = new Set(active ? cellsOf(active) : []);

  const select = (r: number, c: number) => {
    const here = entriesAt(r, c);
    if (!here.length) return;
    let dir: Dir = sel && sel.r === r && sel.c === c ? (sel.dir === 'across' ? 'down' : 'across') : sel?.dir ?? 'across';
    if (!here.some((e) => e.dir === dir)) dir = here[0].dir;
    setSel({ r, c, dir });
    inputRef.current?.focus({ preventScroll: true });
  };
  const selectEntry = (e: Entry) => {
    const first = cellsOf(e).find((k) => !fill.get(k)) ?? cellsOf(e)[0];
    const [r, c] = first.split(',').map(Number);
    setSel({ r, c, dir: e.dir });
    inputRef.current?.focus({ preventScroll: true });
  };
  const step = (delta: number) => {
    if (!sel || !active) return;
    const cells = cellsOf(active);
    const i = cells.indexOf(cellKey(sel.r, sel.c));
    const ni = Math.max(0, Math.min(cells.length - 1, i + delta));
    const [r, c] = cells[ni].split(',').map(Number);
    setSel({ ...sel, r, c });
  };
  const typeLetter = (ch: string) => {
    if (!sel || solved) return;
    const k = cellKey(sel.r, sel.c);
    if (revealed.has(k)) return step(1);
    const f = new Map(fill);
    f.set(k, ch);
    setFill(f);
    if (wrong.has(k)) setWrong((w) => { const n = new Set(w); n.delete(k); return n; });
    step(1);
  };
  const backspace = () => {
    if (!sel) return;
    const k = cellKey(sel.r, sel.c);
    if (fill.get(k) && !revealed.has(k)) {
      const f = new Map(fill);
      f.delete(k);
      setFill(f);
    } else {
      step(-1);
      if (active) {
        const cells = cellsOf(active);
        const i = cells.indexOf(k);
        const pk = cells[Math.max(0, i - 1)];
        if (!revealed.has(pk)) {
          const f = new Map(fill);
          f.delete(pk);
          setFill(f);
        }
      }
    }
  };
  const move = (dr: number, dc: number) => {
    if (!sel) return;
    let r = sel.r + dr, c = sel.c + dc;
    while (r >= 0 && c >= 0 && r < layout.rows && c < layout.cols) {
      if (layout.letters.has(cellKey(r, c))) {
        const dir: Dir = dr ? 'down' : 'across';
        setSel({ r, c, dir: entriesAt(r, c).some((e) => e.dir === dir) ? dir : sel.dir });
        return;
      }
      r += dr;
      c += dc;
    }
  };
  const nextClue = (back = false) => {
    const order = [...layout.entries].sort((a, b) => (a.dir === b.dir ? a.num - b.num : a.dir === 'across' ? -1 : 1));
    const i = active ? order.indexOf(active) : -1;
    selectEntry(order[(i + (back ? -1 : 1) + order.length) % order.length]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') { e.preventDefault(); backspace(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1, 0); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); move(1, 0); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); move(0, -1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); move(0, 1); }
    else if (e.key === 'Tab' || e.key === 'Enter') { e.preventDefault(); nextClue(e.shiftKey); }
    else if (e.key === ' ') { e.preventDefault(); if (sel) select(sel.r, sel.c); }
    else if (/^[a-zA-Z]$/.test(e.key)) { e.preventDefault(); typeLetter(e.key.toUpperCase()); }
  };
  // mobile keyboards may not send key codes: read the input's value instead
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    if (v.length === 0) backspace();
    else {
      const ch = v.replace(/[^a-zA-Z]/g, '').slice(-1).toUpperCase();
      if (ch) typeLetter(ch);
    }
    e.target.value = ' ';
  };

  const check = () => {
    const w = new Set<string>();
    layout.letters.forEach((v, k) => {
      const f = fill.get(k);
      if (f && f !== v) w.add(k);
    });
    setWrong(w);
    setChecks((c) => c + 1);
    w.size ? sfx.bad() : sfx.good();
  };
  const revealLetter = () => {
    if (!sel) return;
    const k = cellKey(sel.r, sel.c);
    const f = new Map(fill);
    f.set(k, layout.letters.get(k)!);
    setFill(f);
    setRevealed((r) => new Set(r).add(k));
    setWrong((w) => { const n = new Set(w); n.delete(k); return n; });
    step(1);
  };
  const revealWord = () => {
    if (!active) return;
    const f = new Map(fill);
    const rv = new Set(revealed);
    cellsOf(active).forEach((k) => { f.set(k, layout.letters.get(k)!); rv.add(k); });
    setFill(f);
    setRevealed(rv);
  };
  const restart = () => {
    setFill(new Map());
    setWrong(new Set());
    setRevealed(new Set());
    setChecks(0);
    resetSecs();
  };

  const numAt = new Map(layout.entries.map((e) => [cellKey(e.r, e.c), e.num]));
  const across = layout.entries.filter((e) => e.dir === 'across').sort((a, b) => a.num - b.num);
  const down = layout.entries.filter((e) => e.dir === 'down').sort((a, b) => a.num - b.num);
  const filled = [...layout.letters.keys()].filter((k) => fill.get(k)).length;
  const clueItem = (e: Entry) => {
    const done = cellsOf(e).every((k) => fill.get(k));
    return (
      <li key={e.dir + e.num} className={`cw-clue ${active === e ? 'active' : ''} ${done ? 'done' : ''}`} onClick={() => selectEntry(e)}>
        <b>{e.num}</b> {e.clue} <span className="muted">({e.answer.length})</span>
      </li>
    );
  };

  return (
    <GameShell
      title="Crossword"
      sound
      width="wide"
      stats={[
        { label: 'Time', value: formatTime(secs), tone: 'accent' },
        { label: 'Filled', value: `${filled}/${layout.letters.size}` },
        { label: 'Revealed', value: revealed.size },
        { label: 'Checks', value: checks },
      ]}
      toolbar={
        <>
          <Segmented label="Difficulty" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} />
          <Button onClick={check}>✔ Check puzzle</Button>
          <Button onClick={revealLetter} disabled={!sel}>Reveal letter</Button>
          <Button onClick={revealWord} disabled={!active}>Reveal word</Button>
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={restart}>↻ Restart</Button>
            <Button variant="primary" onClick={() => newPuzzle()}>New puzzle</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>Click a white square or a clue, then type the answer. The active word is highlighted.</li>
          <li>Click the same square again (or press <kbd>Space</kbd>) to switch between Across and Down. Arrow keys move; <kbd>Tab</kbd>/<kbd>Enter</kbd> jumps to the next clue.</li>
          <li><b>Check puzzle</b> marks incorrect letters in red. <b>Reveal letter</b> and <b>Reveal word</b> fill in the answer for you.</li>
          <li>Each new puzzle is assembled from our bundled clue lists. Easy, Medium and Hard use different vocabulary.</li>
          <li>The puzzle is complete when every square is correct.</li>
        </ul>
      }
    >
      <div className="cw-layout">
        <div className="cw-grid-wrap">
          {active && (
            <div className="cw-current">
              <b>{active.num} {active.dir === 'across' ? 'Across' : 'Down'}:</b> {active.clue}
            </div>
          )}
          <div className="cw-grid" style={{ gridTemplateColumns: `repeat(${layout.cols}, 1fr)`, maxWidth: Math.min(640, layout.cols * 46) }}>
            {Array.from({ length: layout.rows * layout.cols }, (_, i) => {
              const r = Math.floor(i / layout.cols), c = i % layout.cols;
              const k = cellKey(r, c);
              if (!layout.letters.has(k)) return <div key={k} className="cw-block" />;
              return (
                <div
                  key={k}
                  className={`cw-cell ${activeCells.has(k) ? 'in-word' : ''} ${sel && sel.r === r && sel.c === c ? 'sel' : ''} ${wrong.has(k) ? 'wrong' : ''} ${revealed.has(k) ? 'revealed' : ''}`}
                  onClick={() => select(r, c)}
                >
                  {numAt.has(k) && <span className="cw-num">{numAt.get(k)}</span>}
                  <span className="cw-letter">{fill.get(k) ?? ''}</span>
                </div>
              );
            })}
          </div>
          <input ref={inputRef} className="cw-input" defaultValue=" " onKeyDown={onKeyDown} onChange={onChange} autoCapitalize="characters" autoCorrect="off" autoComplete="off" spellCheck={false} aria-label="Crossword input" />
          {solved && (
            <Overlay title="🎉 Crossword complete!" subtitle={`${diff} · ${formatTime(secs)} · ${revealed.size} letters revealed`}>
              <Button variant="primary" onClick={() => newPuzzle()}>New puzzle</Button>
            </Overlay>
          )}
        </div>
        <div className="cw-clues">
          <div className="panel">
            <h3>Across</h3>
            <ol>{across.map(clueItem)}</ol>
          </div>
          <div className="panel">
            <h3>Down</h3>
            <ol>{down.map(clueItem)}</ol>
          </div>
        </div>
      </div>
    </GameShell>
  );
}
