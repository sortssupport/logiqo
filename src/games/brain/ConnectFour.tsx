import { useEffect, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { useKeyDown } from '../../lib/hooks';
import { sfx } from '../../lib/sound';
import './connectfour.css';

const ROWS = 6, COLS = 7;
type Cell = 0 | 1 | 2; // 1 = red (player 1), 2 = yellow
type Mode = 'cpu' | 'pvp';
type Diff = 'Easy' | 'Medium' | 'Hard';
const DEPTH: Record<Diff, number> = { Easy: 2, Medium: 4, Hard: 7 };

export function dropRow(b: Cell[], c: number) {
  for (let r = ROWS - 1; r >= 0; r--) if (!b[r * COLS + c]) return r;
  return -1;
}
export function findWin(b: Cell[]): number[] | null {
  const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const p = b[r * COLS + c];
      if (!p) continue;
      for (const [dr, dc] of dirs) {
        const cells = [0, 1, 2, 3].map((k) => [r + dr * k, c + dc * k]);
        if (cells.every(([rr, cc]) => rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS && b[rr * COLS + cc] === p)) return cells.map(([rr, cc]) => rr * COLS + cc);
      }
    }
  return null;
}
function scoreWindow(w: Cell[], me: Cell) {
  const opp = me === 1 ? 2 : 1;
  const m = w.filter((x) => x === me).length, o = w.filter((x) => x === opp).length, e = w.filter((x) => !x).length;
  if (m === 4) return 1000;
  if (m === 3 && e === 1) return 6;
  if (m === 2 && e === 2) return 2;
  if (o === 3 && e === 1) return -8;
  return 0;
}
function heuristic(b: Cell[], me: Cell) {
  let s = 0;
  for (let r = 0; r < ROWS; r++) if (b[r * COLS + 3] === me) s += 3;
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
        const er = r + dr * 3, ec = c + dc * 3;
        if (er < 0 || er >= ROWS || ec < 0 || ec >= COLS) continue;
        s += scoreWindow([0, 1, 2, 3].map((k) => b[(r + dr * k) * COLS + c + dc * k]), me);
      }
  return s;
}
const ORDER = [3, 2, 4, 1, 5, 0, 6];
function negamax(b: Cell[], depth: number, alpha: number, beta: number, me: Cell): number {
  const opp: Cell = me === 1 ? 2 : 1;
  if (findWin(b)) return -100000 - depth; // previous mover (opponent) just won
  if (b.every(Boolean)) return 0;
  if (depth === 0) return heuristic(b, me) - heuristic(b, opp);
  let best = -Infinity;
  for (const c of ORDER) {
    const r = dropRow(b, c);
    if (r < 0) continue;
    b[r * COLS + c] = me;
    const v = -negamax(b, depth - 1, -beta, -alpha, opp);
    b[r * COLS + c] = 0;
    if (v > best) best = v;
    if (v > alpha) alpha = v;
    if (alpha >= beta) break;
  }
  return best;
}
export function aiColumn(board: Cell[], me: Cell, depth: number, noise = 0) {
  const b = board.slice();
  let best = -1, bestV = -Infinity;
  for (const c of ORDER) {
    const r = dropRow(b, c);
    if (r < 0) continue;
    b[r * COLS + c] = me;
    const v = -negamax(b, depth - 1, -Infinity, Infinity, me === 1 ? 2 : 1) + (Math.random() - 0.5) * noise;
    b[r * COLS + c] = 0;
    if (v > bestV) { bestV = v; best = c; }
  }
  return best;
}

export default function ConnectFour() {
  const [board, setBoard] = useState<Cell[]>(Array(ROWS * COLS).fill(0));
  const [turn, setTurn] = useState<1 | 2>(1);
  const [mode, setMode] = useState<Mode>('cpu');
  const [diff, setDiff] = useState<Diff>('Medium');
  const [history, setHistory] = useState<number[]>([]);
  const [hover, setHover] = useState<number | null>(null);
  const [lastDrop, setLastDrop] = useState<number | null>(null);
  const win = findWin(board);
  const full = board.every(Boolean);
  const over = !!win || full;
  const human = mode === 'pvp' || turn === 1;

  const drop = (c: number) => {
    if (over) return;
    const r = dropRow(board, c);
    if (r < 0) return;
    const nb = board.slice();
    nb[r * COLS + c] = turn;
    setBoard(nb);
    setHistory((h) => [...h, r * COLS + c]);
    setLastDrop(r * COLS + c);
    setTurn(turn === 1 ? 2 : 1);
    sfx.click();
    if (findWin(nb)) setTimeout(() => (mode === 'cpu' && turn === 2 ? sfx.lose() : sfx.win()), 300);
  };

  useEffect(() => {
    if (mode !== 'cpu' || turn !== 2 || over) return;
    const t = setTimeout(() => drop(aiColumn(board, 2, DEPTH[diff], diff === 'Easy' ? 40 : 0)), 450);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, board, mode, over]);

  const undo = () => {
    if (!history.length) return;
    let h = history.slice();
    const nb = board.slice();
    let steps = mode === 'cpu' ? (turn === 1 ? 2 : 1) : 1;
    steps = Math.min(steps, h.length);
    for (let k = 0; k < steps; k++) nb[h.pop()!] = 0;
    setBoard(nb);
    setHistory(h);
    setTurn(h.length % 2 === 0 ? 1 : 2);
    setLastDrop(null);
  };
  const restart = () => {
    setBoard(Array(ROWS * COLS).fill(0));
    setHistory([]);
    setTurn(1);
    setLastDrop(null);
  };
  useKeyDown((e) => {
    const n = Number(e.key);
    if (n >= 1 && n <= 7 && human) drop(n - 1);
  });

  const name = (p: 1 | 2) => (mode === 'cpu' ? (p === 1 ? 'You' : 'Computer') : p === 1 ? 'Red' : 'Yellow');
  const status = win ? (mode === 'cpu' ? (board[win[0]] === 1 ? 'You win! 🎉' : 'The computer wins') : `${name(board[win[0]] as 1 | 2)} wins! 🎉`) : full ? "It's a draw — the board is full" : mode === 'cpu' && turn === 2 ? 'Computer is thinking…' : `${name(turn)}${mode === 'cpu' ? 'r turn' : "'s turn"}`;

  return (
    <GameShell
      title="Connect Four"
      sound
      width="normal"
      stats={[{ label: 'Status', value: status, tone: over ? 'good' : 'accent' }, { label: 'Moves', value: history.length }]}
      toolbar={
        <>
          <Segmented label="Mode" options={[{ value: 'cpu' as Mode, label: 'vs Computer' }, { value: 'pvp' as Mode, label: '2 Players' }]} value={mode} onChange={(m) => { setMode(m); restart(); }} />
          {mode === 'cpu' && <Segmented label="AI" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} />}
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={undo} disabled={!history.length}>↶ Undo</Button>
            <Button variant="primary" onClick={restart}>↻ Restart</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>Players take turns dropping discs into one of the 7 columns. Discs fall to the lowest empty space.</li>
          <li>Connect <b>four</b> of your discs in a row — horizontally, vertically or diagonally — to win.</li>
          <li>Click/tap a column, or press <kbd>1</kbd>–<kbd>7</kbd>. Red always goes first; vs Computer you play Red.</li>
          <li>If the board fills up with no four-in-a-row, the game is a draw. <b>Undo</b> takes back your last move.</li>
        </ul>
      }
    >
      <div className="c4-board" onPointerLeave={() => setHover(null)}>
        {Array.from({ length: COLS }, (_, c) => (
          <button key={c} className={`c4-col ${hover === c && human && !over ? 'hover' : ''}`} onClick={() => human && drop(c)} onPointerEnter={() => setHover(c)} aria-label={`Drop in column ${c + 1}`} disabled={over || dropRow(board, c) < 0}>
            {Array.from({ length: ROWS }, (_, r) => {
              const i = r * COLS + c;
              const v = board[i];
              return (
                <span key={r} className="c4-hole">
                  {v ? <span className={`c4-disc p${v} ${win?.includes(i) ? 'win' : ''} ${lastDrop === i ? 'drop' : ''}`} style={{ ['--fall' as string]: `${-(r + 1) * 110}%` }} /> : null}
                </span>
              );
            })}
          </button>
        ))}
      </div>
    </GameShell>
  );
}
