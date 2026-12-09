import { useEffect, useMemo, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { sfx } from '../../lib/sound';
import { applyMove, bestMove, initialBoard, legalMoves, rc, type Board, type Color } from './checkersLogic';
import './checkers.css';

type Mode = 'cpu' | 'pvp';
type Diff = 'Easy' | 'Medium' | 'Hard';
const DEPTH: Record<Diff, number> = { Easy: 1, Medium: 4, Hard: 7 };
const NAME: Record<Color, string> = { r: 'Red', b: 'Black' };
const DRAW_PLIES = 80;

export default function Checkers() {
  const [board, setBoard] = useState<Board>(initialBoard);
  const [turn, setTurn] = useState<Color>('r');
  const [mode, setMode] = useState<Mode>('cpu');
  const [diff, setDiff] = useState<Diff>('Medium');
  const [path, setPath] = useState<number[]>([]);
  const [history, setHistory] = useState<{ board: Board; turn: Color; quiet: number }[]>([]);
  const [quiet, setQuiet] = useState(0); // plies without capture or man move
  const [thinking, setThinking] = useState(false);
  const [last, setLast] = useState<number[]>([]);

  const moves = useMemo(() => legalMoves(board, turn), [board, turn]);
  const winner: Color | null = moves.length === 0 ? (turn === 'r' ? 'b' : 'r') : null;
  const draw = !winner && quiet >= DRAW_PLIES;
  const over = !!winner || draw;
  const human = mode === 'pvp' || turn === 'r';
  const mustCapture = moves.some((m) => m.caps.length);

  const commit = (b: Board, mv: { path: number[]; caps: number[] }) => {
    const piece = b[mv.path[0]]!;
    setHistory((h) => [...h, { board: b, turn, quiet }]);
    const nb = applyMove(b, mv);
    setBoard(nb);
    setQuiet((q) => (mv.caps.length || !piece.king ? 0 : q + 1));
    setTurn((t) => (t === 'r' ? 'b' : 'r'));
    setPath([]);
    setLast(mv.path);
    if (mv.caps.length) sfx.pop();
    else sfx.click();
    if (!legalMoves(nb, turn === 'r' ? 'b' : 'r').length) setTimeout(() => (turn === 'r' || mode === 'pvp' ? sfx.win() : sfx.lose()), 150);
  };

  // computer plays Black
  useEffect(() => {
    if (mode !== 'cpu' || turn !== 'b' || over) return;
    setThinking(true);
    const t = setTimeout(() => {
      const m = bestMove(board, 'b', DEPTH[diff], diff === 'Easy' ? 150 : diff === 'Medium' ? 20 : 0);
      setThinking(false);
      if (m) commit(board, m);
    }, 350);
    return () => {
      clearTimeout(t);
      setThinking(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board, turn, mode, diff]);

  // moves consistent with the partially chosen path
  const candidates = moves.filter((m) => path.every((p, i) => m.path[i] === p));
  const nextSquares = new Set(path.length ? candidates.map((m) => m.path[path.length]).filter((x) => x !== undefined) : []);
  const movable = new Set(moves.map((m) => m.path[0]));

  const click = (i: number) => {
    if (!human || over || thinking) return;
    if (path.length && nextSquares.has(i)) {
      const np = [...path, i];
      const rest = candidates.filter((m) => np.every((p, k) => m.path[k] === p));
      const complete = rest.find((m) => m.path.length === np.length);
      if (complete && rest.length === 1) commit(board, complete);
      else if (complete && rest.every((m) => m.path.length === np.length)) commit(board, complete);
      else setPath(np);
      return;
    }
    if (movable.has(i)) setPath(path[0] === i && path.length === 1 ? [] : [i]);
    else setPath([]);
  };

  // board as shown with a partially-executed multi-jump
  const shown = useMemo(() => {
    if (path.length < 2) return board;
    const m = candidates[0];
    if (!m) return board;
    const nb = board.slice();
    const p = nb[path[0]];
    nb[path[0]] = null;
    m.caps.slice(0, path.length - 1).forEach((c) => (nb[c] = null));
    nb[path[path.length - 1]] = p;
    return nb;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board, path]);

  const undo = () => {
    if (!history.length || thinking) return;
    let h = history.slice();
    let s = h.pop()!;
    if (mode === 'cpu' && s.turn === 'b' && h.length) s = h.pop()!;
    setHistory(h);
    setBoard(s.board);
    setTurn(s.turn);
    setQuiet(s.quiet);
    setPath([]);
    setLast([]);
  };
  const restart = () => {
    setBoard(initialBoard());
    setTurn('r');
    setHistory([]);
    setQuiet(0);
    setPath([]);
    setLast([]);
  };

  const count = (c: Color) => board.filter((p) => p?.color === c).length;
  const statusText = winner
    ? mode === 'cpu'
      ? winner === 'r' ? 'You win! 🎉' : 'The computer wins'
      : `${NAME[winner]} wins! 🎉`
    : draw
      ? 'Draw — 40 moves each without progress'
      : thinking
        ? 'Computer is thinking…'
        : `${mode === 'cpu' ? (turn === 'r' ? 'Your' : "Computer's") : NAME[turn] + "'s"} turn${mustCapture ? ' — capture required!' : ''}`;

  return (
    <GameShell
      title="Checkers"
      sound
      width="normal"
      stats={[
        { label: 'Status', value: statusText, tone: over ? 'good' : mustCapture ? 'bad' : 'accent' },
        { label: 'Red', value: count('r') },
        { label: 'Black', value: count('b') },
      ]}
      toolbar={
        <>
          <Segmented label="Mode" options={[{ value: 'cpu' as Mode, label: 'vs Computer' }, { value: 'pvp' as Mode, label: '2 Players' }]} value={mode} onChange={(m) => { setMode(m); restart(); }} />
          {mode === 'cpu' && <Segmented label="AI" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} />}
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={undo} disabled={!history.length || thinking}>↶ Undo</Button>
            <Button variant="primary" onClick={restart}>↻ Restart</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>Red (bottom) moves first. In vs Computer mode you play Red.</li>
          <li>Pieces move one square diagonally forward onto dark squares. Click a piece, then a highlighted square.</li>
          <li>Jump over an opponent's piece to capture it. <b>Captures are mandatory</b> — if any capture is available you must take one.</li>
          <li>After a jump, keep jumping with the same piece if you can (multi-jump): click each landing square in turn.</li>
          <li>A piece reaching the far row is crowned <b>King</b> (♛) and can move backwards too.</li>
          <li>You win when your opponent has no pieces or no legal moves. 40 moves each with only king moves and no captures is a draw.</li>
        </ul>
      }
    >
      <div className="ck-board">
        {shown.map((p, i) => {
          const [r, c] = rc(i);
          const dark = (r + c) % 2 === 1;
          return (
            <button
              key={i}
              className={`ck-sq ${dark ? 'dark' : 'light'} ${path[0] === i || path[path.length - 1] === i ? 'sel' : ''} ${nextSquares.has(i) ? 'target' : ''} ${last.includes(i) ? 'last' : ''} ${human && !over && !path.length && movable.has(i) ? 'movable' : ''}`}
              onClick={() => click(i)}
              disabled={!dark}
              aria-label={`square ${i}${p ? ` ${NAME[p.color]}${p.king ? ' king' : ''}` : ''}`}
            >
              {p && <span className={`ck-pc ${p.color} ${p.king ? 'king' : ''}`}>{p.king ? '♛' : ''}</span>}
            </button>
          );
        })}
      </div>
      {over && (
        <div className="row row-center" style={{ marginTop: 14 }}>
          <b>{statusText}</b>
          <Button variant="primary" onClick={restart}>Play again</Button>
        </div>
      )}
    </GameShell>
  );
}
