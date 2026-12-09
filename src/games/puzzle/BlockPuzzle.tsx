import { useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay } from '../../components/ui';
import { useSessionBest } from '../../lib/hooks';
import { sfx } from '../../lib/sound';
import './blockpuzzle.css';

const N = 10;
type Shape = { cells: [number, number][]; color: string };
const S = (rows: string[], color: string): Shape => {
  const cells: [number, number][] = [];
  rows.forEach((row, r) => row.split('').forEach((ch, c) => ch === '#' && cells.push([r, c])));
  return { cells, color };
};
export const SHAPES: Shape[] = [
  S(['#'], '#f472b6'),
  S(['##'], '#60a5fa'), S(['#', '#'], '#60a5fa'),
  S(['###'], '#34d399'), S(['#', '#', '#'], '#34d399'),
  S(['####'], '#22d3ee'), S(['#', '#', '#', '#'], '#22d3ee'),
  S(['#####'], '#f87171'), S(['#', '#', '#', '#', '#'], '#f87171'),
  S(['##', '##'], '#fbbf24'),
  S(['###', '###', '###'], '#a78bfa'),
  S(['#.', '##'], '#fb923c'), S(['.#', '##'], '#fb923c'), S(['##', '#.'], '#fb923c'), S(['##', '.#'], '#fb923c'),
  S(['#..', '#..', '###'], '#c084fc'), S(['..#', '..#', '###'], '#c084fc'), S(['###', '#..', '#..'], '#c084fc'), S(['###', '..#', '..#'], '#c084fc'),
  S(['###', '.#.'], '#4ade80'), S(['.#.', '###'], '#4ade80'),
  S(['##.', '.##'], '#f59e0b'), S(['.##', '##.'], '#f59e0b'),
];
type Board = (string | null)[];
const randomShape = () => SHAPES[Math.floor(Math.random() * SHAPES.length)];
const newTray = () => [randomShape(), randomShape(), randomShape()];

export function canPlace(b: Board, sh: Shape, r: number, c: number) {
  return sh.cells.every(([dr, dc]) => {
    const rr = r + dr, cc = c + dc;
    return rr >= 0 && rr < N && cc >= 0 && cc < N && !b[rr * N + cc];
  });
}
export function fitsAnywhere(b: Board, sh: Shape) {
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (canPlace(b, sh, r, c)) return true;
  return false;
}
export function fullLines(b: Board) {
  const cells = new Set<number>();
  let lines = 0;
  for (let r = 0; r < N; r++) if ([...Array(N).keys()].every((c) => b[r * N + c])) { lines++; for (let c = 0; c < N; c++) cells.add(r * N + c); }
  for (let c = 0; c < N; c++) if ([...Array(N).keys()].every((r) => b[r * N + c])) { lines++; for (let r = 0; r < N; r++) cells.add(r * N + c); }
  return { cells, lines };
}

export default function BlockPuzzle() {
  const [board, setBoard] = useState<Board>(() => Array(N * N).fill(null));
  const [tray, setTray] = useState<(Shape | null)[]>(newTray);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [clearing, setClearing] = useState<Set<number>>(new Set());
  const [justPlaced, setJustPlaced] = useState<Set<number>>(new Set());
  const [over, setOver] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [hover, setHover] = useState<{ r: number; c: number } | null>(null);
  const [dragging, setDragging] = useState<null | { idx: number; x: number; y: number; offY: number }>(null);
  const [popup, setPopup] = useState<string | null>(null);
  const [best, submitBest] = useSessionBest('blocks');
  const boardRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!popup) return;
    const t = setTimeout(() => setPopup(null), 1100);
    return () => clearTimeout(t);
  }, [popup]);

  const cellSize = () => {
    const el = boardRef.current;
    return el ? el.getBoundingClientRect().width / N : 40;
  };

  /** Board cell under the dragged shape's top-left. */
  const targetFromPointer = (x: number, y: number, sh: Shape, offY: number) => {
    const el = boardRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const cs = rect.width / N;
    const rows = Math.max(...sh.cells.map((p) => p[0])) + 1;
    const cols = Math.max(...sh.cells.map((p) => p[1])) + 1;
    const gx = x - (cols * cs) / 2, gy = y - offY - (rows * cs) / 2;
    const c = Math.round((gx - rect.left) / cs), r = Math.round((gy - rect.top) / cs);
    return { r, c };
  };

  const place = (idx: number, r: number, c: number) => {
    const sh = tray[idx];
    if (!sh || over || clearing.size || !canPlace(board, sh, r, c)) return false;
    const nb = board.slice();
    const placedCells = new Set<number>();
    sh.cells.forEach(([dr, dc]) => {
      nb[(r + dr) * N + (c + dc)] = sh.color;
      placedCells.add((r + dr) * N + (c + dc));
    });
    let gained = sh.cells.length;
    const { cells, lines } = fullLines(nb);
    let nextStreak = 0;
    if (lines) {
      nextStreak = streak + 1;
      const lineScore = 10 * lines * lines;
      const streakBonus = nextStreak > 1 ? 10 * (nextStreak - 1) * lines : 0;
      gained += lineScore + streakBonus;
      setPopup(lines > 1 || nextStreak > 1 ? `${lines} line${lines > 1 ? 's' : ''}${nextStreak > 1 ? ` · combo ×${nextStreak}` : ''}  +${lineScore + streakBonus}` : `+${lineScore}`);
      sfx.win();
    } else sfx.pop();
    setStreak(nextStreak);
    const ns = score + gained;
    setScore(ns);
    submitBest(ns);
    let nt = tray.map((t, i) => (i === idx ? null : t));
    if (nt.every((t) => !t)) nt = newTray();
    setTray(nt);
    setSelected(null);
    setJustPlaced(placedCells);
    setBoard(nb);
    const finalize = () => {
      const cleared = nb.map((v, i) => (cells.has(i) ? null : v));
      setBoard(cleared);
      setClearing(new Set());
      if (!nt.some((t) => t && fitsAnywhere(cleared, t))) {
        setOver(true);
        sfx.lose();
      }
    };
    if (cells.size) {
      setClearing(cells);
      setTimeout(finalize, 280);
    } else finalize();
    return true;
  };

  const restart = () => {
    setBoard(Array(N * N).fill(null));
    setTray(newTray());
    setScore(0);
    setStreak(0);
    setOver(false);
    setSelected(null);
    setClearing(new Set());
  };

  // preview cells
  let preview: { cells: Set<number>; ok: boolean } | null = null;
  const activeIdx = dragging ? dragging.idx : selected;
  const activeShape = activeIdx !== null ? tray[activeIdx] : null;
  let target: { r: number; c: number } | null = null;
  if (activeShape) {
    target = dragging ? targetFromPointer(dragging.x, dragging.y, activeShape, dragging.offY) : hover;
    if (target) {
      const ok = canPlace(board, activeShape, target.r, target.c);
      const cells = new Set<number>();
      activeShape.cells.forEach(([dr, dc]) => {
        const rr = target!.r + dr, cc = target!.c + dc;
        if (rr >= 0 && rr < N && cc >= 0 && cc < N) cells.add(rr * N + cc);
      });
      preview = { cells, ok };
    }
  }

  const onTrayDown = (e: React.PointerEvent, idx: number) => {
    if (!tray[idx] || over) return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragStart.current = { x: e.clientX, y: e.clientY };
    setDragging({ idx, x: e.clientX, y: e.clientY, offY: e.pointerType === 'touch' ? 70 : 0 });
  };
  const onTrayMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    setDragging({ ...dragging, x: e.clientX, y: e.clientY });
  };
  const onTrayUp = (e: React.PointerEvent) => {
    if (!dragging) return;
    const d = dragging;
    setDragging(null);
    const st = dragStart.current;
    if (st && Math.hypot(e.clientX - st.x, e.clientY - st.y) < 8) {
      setSelected((s) => (s === d.idx ? null : d.idx)); // treat as a tap: select for click-to-place
      return;
    }
    const sh = tray[d.idx];
    if (!sh) return;
    const t = targetFromPointer(e.clientX, e.clientY, sh, d.offY);
    if (t && !place(d.idx, t.r, t.c)) sfx.hit();
  };

  const cs = cellSize();
  return (
    <GameShell
      title="Block Puzzle"
      sound
      width="narrow"
      stats={[
        { label: 'Score', value: score, tone: 'accent' },
        { label: 'Combo', value: streak > 1 ? `×${streak}` : '—' },
        { label: 'Best (session)', value: best ?? 0 },
      ]}
      toolbar={<Button variant="primary" onClick={restart} style={{ marginLeft: 'auto' }}>New game</Button>}
      instructions={
        <ul>
          <li>Drag a block from the tray onto the 10×10 board. You can also tap a block to select it, then tap the board cell where its top-left corner should go.</li>
          <li>Fill a complete <b>row</b> or <b>column</b> to clear it. Clearing several lines at once scores more (10 × lines²).</li>
          <li>Clearing lines on consecutive placements builds a <b>combo</b> bonus.</li>
          <li>You get three new blocks when all three are used. The game ends when none of the remaining blocks fit.</li>
          <li>Each placed cell is worth 1 point.</li>
        </ul>
      }
    >
      <div className="bp-wrap">
        <div ref={boardRef} className="bp-board" onPointerLeave={() => setHover(null)}>
          {board.map((v, i) => {
            const inPrev = preview?.cells.has(i);
            return (
              <div
                key={i}
                className={`bp-cell ${v ? 'filled' : ''} ${clearing.has(i) ? 'clearing' : ''} ${justPlaced.has(i) ? 'placed' : ''} ${inPrev ? (preview!.ok ? 'prev-ok' : 'prev-bad') : ''}`}
                style={{ background: v ?? (inPrev && preview!.ok ? activeShape!.color + '66' : undefined) }}
                onPointerEnter={() => selected !== null && setHover({ r: Math.floor(i / N), c: i % N })}
                onClick={() => {
                  if (selected === null) return;
                  if (!place(selected, Math.floor(i / N), i % N)) sfx.hit();
                }}
              />
            );
          })}
          {popup && <div className="bp-popup">{popup}</div>}
          {over && (
            <Overlay title="No moves left" subtitle={`Final score ${score}`}>
              <Button variant="primary" onClick={restart}>Play again</Button>
            </Overlay>
          )}
        </div>
        <div className="bp-tray">
          {tray.map((sh, idx) => (
            <div
              key={idx}
              className={`bp-slot ${selected === idx ? 'selected' : ''} ${sh && !fitsAnywhere(board, sh) ? 'nofit' : ''}`}
              onPointerDown={(e) => onTrayDown(e, idx)}
              onPointerMove={onTrayMove}
              onPointerUp={onTrayUp}
              onPointerCancel={() => setDragging(null)}
              style={{ opacity: dragging?.idx === idx ? 0.25 : 1 }}
            >
              {sh && <ShapeView shape={sh} size={Math.min(22, cs * 0.6)} />}
            </div>
          ))}
        </div>
      </div>
      {dragging && tray[dragging.idx] && (
        <div className="bp-ghost" style={{ left: dragging.x, top: dragging.y - dragging.offY }}>
          <ShapeView shape={tray[dragging.idx]!} size={cs} />
        </div>
      )}
    </GameShell>
  );
}

function ShapeView({ shape, size }: { shape: Shape; size: number }) {
  const rows = Math.max(...shape.cells.map((p) => p[0])) + 1;
  const cols = Math.max(...shape.cells.map((p) => p[1])) + 1;
  return (
    <div className="bp-shape" style={{ width: cols * size, height: rows * size }}>
      {shape.cells.map(([r, c], i) => (
        <div key={i} className="bp-mini" style={{ left: c * size, top: r * size, width: size - 2, height: size - 2, background: shape.color }} />
      ))}
    </div>
  );
}
