import { useEffect, useMemo, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay, Segmented } from '../../components/ui';
import { useAutoPause, useKeyDown, useStopwatch } from '../../lib/hooks';
import { formatTime } from '../../lib/random';
import { sfx } from '../../lib/sound';
import { box, conflicts, generate, type Difficulty, type Grid } from './sudokuLogic';
import './sudoku.css';

const HINTS = 3;

export default function Sudoku() {
  const [diff, setDiff] = useState<Difficulty>('Easy');
  const [puzzle, setPuzzle] = useState<Grid | null>(null);
  const [solution, setSolution] = useState<Grid>([]);
  const [values, setValues] = useState<Grid>([]);
  const [notes, setNotes] = useState<number[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [noteMode, setNoteMode] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [hints, setHints] = useState(HINTS);
  const [paused, setPaused] = useState(false);
  const [done, setDone] = useState(false);
  const [hinted, setHinted] = useState<Set<number>>(new Set());
  const running = !!puzzle && !paused && !done;
  const [secs, resetSecs] = useStopwatch(running);

  const newPuzzle = (d: Difficulty = diff) => {
    setPuzzle(null);
    setTimeout(() => {
      const { puzzle: p, solution: s } = generate(d);
      setPuzzle(p);
      setSolution(s);
      setValues(p.slice());
      setNotes(Array(81).fill(0));
      setSel(null);
      setMistakes(0);
      setHints(HINTS);
      setHinted(new Set());
      setPaused(false);
      setDone(false);
      resetSecs();
    }, 20);
  };
  useEffect(() => {
    newPuzzle(diff);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diff]);

  const restart = () => {
    if (!puzzle) return;
    setValues(puzzle.slice());
    setNotes(Array(81).fill(0));
    setMistakes(0);
    setHints(HINTS);
    setHinted(new Set());
    setDone(false);
    setPaused(false);
    resetSecs();
  };

  const bad = useMemo(() => conflicts(values), [values]);
  const counts = useMemo(() => {
    const c = Array(10).fill(0);
    values.forEach((v, i) => v && v === solution[i] && c[v]++);
    return c;
  }, [values, solution]);

  const checkDone = (v: Grid) => {
    if (v.every((x, i) => x === solution[i])) {
      setDone(true);
      sfx.win();
    }
  };

  const input = (n: number) => {
    if (sel === null || !puzzle || puzzle[sel] || done || paused) return;
    if (noteMode && n) {
      if (values[sel]) return;
      setNotes((ns) => ns.map((m, i) => (i === sel ? m ^ (1 << n) : m)));
      return;
    }
    const v = values.slice();
    v[sel] = n;
    setValues(v);
    if (n) {
      // clear this number from notes of peers
      setNotes((ns) =>
        ns.map((m, i) => {
          if (i === sel) return 0;
          const peer = Math.floor(i / 9) === Math.floor(sel / 9) || i % 9 === sel % 9 || box(i) === box(sel);
          return peer ? m & ~(1 << n) : m;
        }),
      );
      if (n !== solution[sel]) {
        setMistakes((m) => m + 1);
        sfx.bad();
      } else sfx.click();
    }
    checkDone(v);
  };

  const hint = () => {
    if (!puzzle || hints <= 0 || done || paused) return;
    let target = sel !== null && !puzzle[sel] && values[sel] !== solution[sel] ? sel : -1;
    if (target < 0) {
      const options = values.map((v, i) => (v !== solution[i] ? i : -1)).filter((i) => i >= 0);
      if (!options.length) return;
      target = options[Math.floor(Math.random() * options.length)];
    }
    const v = values.slice();
    v[target] = solution[target];
    setValues(v);
    setHints((h) => h - 1);
    setHinted((s) => new Set(s).add(target));
    setSel(target);
    sfx.good();
    checkDone(v);
  };

  useAutoPause(() => !done && setPaused(true));
  useKeyDown((e) => {
    if (!puzzle) return;
    if (/^[1-9]$/.test(e.key)) input(Number(e.key));
    else if (['Backspace', 'Delete', '0'].includes(e.key)) input(0);
    else if (e.key === 'n' || e.key === 'N') setNoteMode((m) => !m);
    else if (e.key === 'h' || e.key === 'H') hint();
    else if (e.key === 'p' || e.key === 'P') setPaused((p) => !p);
    else if (e.key.startsWith('Arrow')) {
      e.preventDefault();
      const s = sel ?? 40;
      const r = Math.floor(s / 9), c = s % 9;
      const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]!;
      setSel(((r + d[0] + 9) % 9) * 9 + ((c + d[1] + 9) % 9));
    }
  });

  const selVal = sel !== null ? values[sel] : 0;
  return (
    <GameShell
      title="Sudoku"
      sound
      width="normal"
      stats={[
        { label: 'Time', value: formatTime(secs), tone: 'accent' },
        { label: 'Mistakes', value: mistakes, tone: mistakes ? 'bad' : undefined },
        { label: 'Hints left', value: hints },
        { label: 'Level', value: diff },
      ]}
      toolbar={
        <>
          <Segmented label="Difficulty" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} />
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={() => setPaused((p) => !p)} disabled={!puzzle || done}>{paused ? '▶ Resume' : '⏸ Pause'}</Button>
            <Button onClick={restart} disabled={!puzzle}>↻ Restart</Button>
            <Button variant="primary" onClick={() => newPuzzle()}>New puzzle</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>Fill every empty cell so that each <b>row</b>, <b>column</b> and <b>3×3 box</b> contains the digits 1–9 exactly once.</li>
          <li>Select a cell, then tap a number on the pad or type <kbd>1</kbd>–<kbd>9</kbd>. <kbd>Backspace</kbd> erases. Arrow keys move the selection.</li>
          <li>Turn on <b>Notes</b> (<kbd>N</kbd>) to pencil in small candidate numbers.</li>
          <li>Numbers that clash with another in the same row, column or box are shown in red. Every wrong entry adds to the mistake counter.</li>
          <li><b>Hint</b> (<kbd>H</kbd>) fills the selected cell (or a random one) — you have {HINTS} per puzzle.</li>
        </ul>
      }
    >
      <div className="sudoku-layout">
        <div className="sudoku-board-wrap">
          {!puzzle ? (
            <div className="sudoku-board loading">Generating puzzle…</div>
          ) : (
            <div className={`sudoku-board ${paused ? 'blurred' : ''}`} role="grid" aria-label="Sudoku grid">
              {values.map((v, i) => {
                const given = !!puzzle[i];
                const peer = sel !== null && (Math.floor(i / 9) === Math.floor(sel / 9) || i % 9 === sel % 9 || box(i) === box(sel));
                const cls = [
                  'sudoku-cell',
                  given ? 'given' : 'user',
                  sel === i ? 'sel' : peer ? 'peer' : '',
                  v && selVal && v === selVal ? 'same' : '',
                  bad.has(i) ? 'conflict' : '',
                  !given && v && v !== solution[i] ? 'wrong' : '',
                  hinted.has(i) ? 'hinted' : '',
                  i % 9 === 2 || i % 9 === 5 ? 'br' : '',
                  Math.floor(i / 9) === 2 || Math.floor(i / 9) === 5 ? 'bb' : '',
                ].join(' ');
                return (
                  <button key={i} className={cls} onClick={() => setSel(i)} aria-label={`Row ${Math.floor(i / 9) + 1} column ${(i % 9) + 1}: ${v || 'empty'}`}>
                    {v ? (
                      v
                    ) : notes[i] ? (
                      <span className="notes">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                          <span key={n}>{notes[i] & (1 << n) ? n : ''}</span>
                        ))}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          )}
          {paused && !done && (
            <Overlay title="Paused" subtitle="The board is hidden while paused.">
              <Button variant="primary" onClick={() => setPaused(false)}>Resume</Button>
            </Overlay>
          )}
          {done && (
            <Overlay title="🎉 Solved!" subtitle={`${diff} puzzle in ${formatTime(secs)} with ${mistakes} mistake${mistakes === 1 ? '' : 's'} and ${HINTS - hints} hint${HINTS - hints === 1 ? '' : 's'}.`}>
              <Button variant="primary" onClick={() => newPuzzle()}>New puzzle</Button>
            </Overlay>
          )}
        </div>
        <div className="sudoku-side">
          <div className="sudoku-pad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <button key={n} className="pad-btn" onClick={() => input(n)} disabled={counts[n] >= 9}>
                {n}
                <small>{9 - counts[n]}</small>
              </button>
            ))}
          </div>
          <div className="row row-center">
            <Button onClick={() => input(0)}>⌫ Erase</Button>
            <Button variant={noteMode ? 'primary' : 'secondary'} onClick={() => setNoteMode((m) => !m)}>
              ✎ Notes {noteMode ? 'ON' : 'OFF'}
            </Button>
            <Button onClick={hint} disabled={hints <= 0}>💡 Hint ({hints})</Button>
          </div>
        </div>
      </div>
    </GameShell>
  );
}
