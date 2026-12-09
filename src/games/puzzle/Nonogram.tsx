import { useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay, Segmented } from '../../components/ui';
import { useStopwatch } from '../../lib/hooks';
import { formatTime } from '../../lib/random';
import { sfx } from '../../lib/sound';
import { clueOf, generateNonogram } from './nonogramLogic';
import './nonogram.css';

type Diff = 'Easy' | 'Medium' | 'Hard';
const DENSITY: Record<Diff, number> = { Easy: 0.64, Medium: 0.56, Hard: 0.48 };
type Mark = 0 | 1 | 2; // empty, filled, X

export default function Nonogram() {
  const [size, setSize] = useState(5);
  const [diff, setDiff] = useState<Diff>('Easy');
  const [puz, setPuz] = useState(() => generateNonogram(5, DENSITY.Easy));
  const [marks, setMarks] = useState<Mark[]>(() => Array(25).fill(0));
  const [mode, setMode] = useState<'fill' | 'x'>('fill');
  const [mistakes, setMistakes] = useState(0);
  const [errCell, setErrCell] = useState<number | null>(null);
  const [won, setWon] = useState(false);
  const [secs, resetSecs] = useStopwatch(!won);
  const paint = useRef<null | { action: Mark }>(null);
  const marksRef = useRef(marks);
  marksRef.current = marks;

  const newPuzzle = (s = size, d = diff) => {
    setPuz(generateNonogram(s, DENSITY[d]));
    setMarks(Array(s * s).fill(0));
    setMistakes(0);
    setWon(false);
    resetSecs();
  };
  useEffect(() => {
    newPuzzle(size, diff);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, diff]);
  const restart = () => {
    setMarks(Array(size * size).fill(0));
    setMistakes(0);
    setWon(false);
    resetSecs();
  };

  const apply = (i: number, action: Mark) => {
    if (won) return;
    const cur = marksRef.current;
    if (cur[i] === action) return;
    const next = cur.slice() as Mark[];
    if (action === 1 && puz.solution[i] === 0) {
      // wrong fill: count mistake, reveal as X
      next[i] = 2;
      setMistakes((m) => m + 1);
      setErrCell(i);
      setTimeout(() => setErrCell(null), 500);
      sfx.bad();
    } else if (action === 2 && puz.solution[i] === 1 && cur[i] === 0) {
      next[i] = 1;
      setMistakes((m) => m + 1);
      setErrCell(i);
      setTimeout(() => setErrCell(null), 500);
      sfx.bad();
    } else {
      next[i] = action;
      if (action === 1) sfx.click();
    }
    marksRef.current = next;
    setMarks(next);
    if (puz.solution.every((v, k) => (v === 1 ? next[k] === 1 : true))) {
      setWon(true);
      setMarks(next.map((m, k) => (puz.solution[k] ? 1 : 2)) as Mark[]);
      sfx.win();
    }
  };

  const onDown = (e: React.PointerEvent, i: number) => {
    e.preventDefault();
    // release implicit touch capture so dragging paints across cells
    const el = e.currentTarget as HTMLElement;
    if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
    const want: Mark = e.button === 2 || mode === 'x' ? 2 : 1;
    const action: Mark = marks[i] === want ? 0 : want; // toggle off if already marked
    paint.current = { action };
    if (action === 0) {
      const next = marks.slice() as Mark[];
      next[i] = 0;
      setMarks(next);
    } else apply(i, action);
  };
  const onEnter = (i: number) => {
    const p = paint.current;
    if (!p) return;
    if (p.action === 0) {
      if (marksRef.current[i] !== 0 && !won) {
        const next = marksRef.current.slice() as Mark[];
        next[i] = 0;
        marksRef.current = next;
        setMarks(next);
      }
    } else if (marksRef.current[i] === 0) apply(i, p.action);
  };
  useEffect(() => {
    const up = () => (paint.current = null);
    window.addEventListener('pointerup', up);
    return () => window.removeEventListener('pointerup', up);
  }, []);

  const rowDone = (r: number) => clueOf(marks.slice(r * size, r * size + size).map((m) => (m === 1 ? 1 : 0))).join() === puz.rows[r].join();
  const colDone = (c: number) => clueOf(Array.from({ length: size }, (_, r) => (marks[r * size + c] === 1 ? 1 : 0))).join() === puz.cols[c].join();
  const cellPx = size === 5 ? 'min(13vw, 54px)' : size === 10 ? 'min(6.4vw, 34px)' : 'min(4.6vw, 28px)';

  return (
    <GameShell
      title="Nonogram"
      sound
      width="normal"
      stats={[
        { label: 'Time', value: formatTime(secs), tone: 'accent' },
        { label: 'Mistakes', value: mistakes, tone: mistakes ? 'bad' : undefined },
        { label: 'Filled', value: `${marks.filter((m) => m === 1).length}/${puz.solution.filter(Boolean).length}` },
      ]}
      toolbar={
        <>
          <Segmented label="Size" options={[{ value: 5, label: '5×5' }, { value: 10, label: '10×10' }, { value: 15, label: '15×15' }]} value={size} onChange={setSize} />
          <Segmented label="Difficulty" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} />
          <Segmented label="Tap mode" options={[{ value: 'fill' as const, label: '■ Fill' }, { value: 'x' as const, label: '✕ Mark' }]} value={mode} onChange={setMode} />
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={restart}>↻ Restart</Button>
            <Button variant="primary" onClick={() => newPuzzle()}>New puzzle</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>The numbers beside each row and above each column list the lengths of the runs of filled cells in that line, in order. Runs are separated by at least one empty cell.</li>
          <li><b>Left-click</b> fills a cell; <b>right-click</b> marks it with ✕ (known empty). On touch screens switch between <b>Fill</b> and <b>Mark</b> tap modes. Drag to paint several cells.</li>
          <li>Filling a cell that should be empty (or crossing one that should be filled) counts as a mistake and the cell is corrected for you.</li>
          <li>Clues turn green when their line matches. Fill every correct cell to reveal the picture.</li>
          <li>Every puzzle is generated so it has exactly one solution that can be reached by logic alone.</li>
        </ul>
      }
    >
      <div className="ng-scroll">
        <div className="ng-wrap" style={{ ['--ng-cell' as string]: cellPx }} onContextMenu={(e) => e.preventDefault()}>
          <table className={`ng-table size-${size}`}>
            <thead>
              <tr>
                <th className="ng-corner" />
                {puz.cols.map((cl, c) => (
                  <th key={c} className={`ng-colclue ${colDone(c) ? 'done' : ''} ${c % 5 === 4 && c < size - 1 ? 'sep' : ''}`}>
                    {cl.map((n, k) => (
                      <div key={k}>{n}</div>
                    ))}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: size }, (_, r) => (
                <tr key={r} className={r % 5 === 4 && r < size - 1 ? 'sep' : ''}>
                  <th className={`ng-rowclue ${rowDone(r) ? 'done' : ''}`}>{puz.rows[r].join(' ')}</th>
                  {Array.from({ length: size }, (_, c) => {
                    const i = r * size + c;
                    return (
                      <td
                        key={c}
                        className={`ng-cell m${marks[i]} ${errCell === i ? 'err' : ''} ${c % 5 === 4 && c < size - 1 ? 'sep' : ''}`}
                        onPointerDown={(e) => onDown(e, i)}
                        onPointerEnter={() => onEnter(i)}
                      >
                        {marks[i] === 2 ? '✕' : ''}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          {won && (
            <Overlay title="🎉 Picture complete!" subtitle={`${size}×${size} ${diff} · ${formatTime(secs)} · ${mistakes} mistake${mistakes === 1 ? '' : 's'}`}>
              <Button variant="primary" onClick={() => newPuzzle()}>New puzzle</Button>
            </Overlay>
          )}
        </div>
      </div>
    </GameShell>
  );
}
