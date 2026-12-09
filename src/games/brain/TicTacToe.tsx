import { useEffect, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { sfx } from '../../lib/sound';
import './tictactoe.css';

type P = 'X' | 'O' | null;
type Mode = 'cpu' | 'pvp';
type Diff = 'Easy' | 'Medium' | 'Hard';
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

export function winnerOf(b: P[]): { p: P; line: number[] } | null {
  for (const l of LINES) if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return { p: b[l[0]], line: l };
  return null;
}
function minimax(b: P[], turn: 'X' | 'O', me: 'X' | 'O'): number {
  const w = winnerOf(b);
  if (w) return w.p === me ? 10 : -10;
  if (b.every(Boolean)) return 0;
  const scores = b.map((v, i) => {
    if (v) return null;
    const nb = b.slice();
    nb[i] = turn;
    return minimax(nb, turn === 'X' ? 'O' : 'X', me) * 0.9;
  }).filter((x): x is number => x !== null);
  return turn === me ? Math.max(...scores) : Math.min(...scores);
}
export function perfectMove(b: P[], me: 'X' | 'O'): number {
  let best = -Infinity, moves: number[] = [];
  b.forEach((v, i) => {
    if (v) return;
    const nb = b.slice();
    nb[i] = me;
    const s = minimax(nb, me === 'X' ? 'O' : 'X', me);
    if (s > best) { best = s; moves = [i]; } else if (s === best) moves.push(i);
  });
  return moves[Math.floor(Math.random() * moves.length)];
}
function cpuMove(b: P[], me: 'X' | 'O', diff: Diff): number {
  const empty = b.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
  const random = () => empty[Math.floor(Math.random() * empty.length)];
  if (diff === 'Easy') return Math.random() < 0.8 ? random() : perfectMove(b, me);
  if (diff === 'Medium') {
    const opp: P = me === 'X' ? 'O' : 'X';
    for (const who of [me, opp] as P[]) for (const i of empty) { const nb = b.slice(); nb[i] = who; if (winnerOf(nb)) return i; }
    return Math.random() < 0.5 ? perfectMove(b, me) : random();
  }
  return perfectMove(b, me);
}

export default function TicTacToe() {
  const [board, setBoard] = useState<P[]>(Array(9).fill(null));
  const [mode, setMode] = useState<Mode>('cpu');
  const [diff, setDiff] = useState<Diff>('Medium');
  const [starter, setStarter] = useState<'X' | 'O'>('X');
  const [turn, setTurn] = useState<'X' | 'O'>('X');
  const [score, setScore] = useState({ X: 0, O: 0, draw: 0 });
  const win = winnerOf(board);
  const full = board.every(Boolean);
  const over = !!win || full;
  const human = mode === 'pvp' || turn === 'X';

  const finish = (b: P[]) => {
    const w = winnerOf(b);
    if (w) {
      setScore((s) => ({ ...s, [w.p as 'X' | 'O']: s[w.p as 'X' | 'O'] + 1 }));
      mode === 'cpu' && w.p === 'O' ? sfx.lose() : sfx.win();
    } else if (b.every(Boolean)) {
      setScore((s) => ({ ...s, draw: s.draw + 1 }));
      sfx.hit();
    }
  };

  const play = (i: number) => {
    if (board[i] || over) return;
    const nb = board.slice();
    nb[i] = turn;
    setBoard(nb);
    setTurn(turn === 'X' ? 'O' : 'X');
    sfx.click();
    finish(nb);
  };

  useEffect(() => {
    if (mode !== 'cpu' || turn !== 'O' || over) return;
    const t = setTimeout(() => play(cpuMove(board, 'O', diff)), 450);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, board, mode, over]);

  const nextRound = () => {
    const s = starter === 'X' ? 'O' : 'X';
    setStarter(s);
    setTurn(s);
    setBoard(Array(9).fill(null));
  };
  const restartRound = () => {
    setTurn(starter);
    setBoard(Array(9).fill(null));
  };
  const newMatch = () => {
    setScore({ X: 0, O: 0, draw: 0 });
    setStarter('X');
    setTurn('X');
    setBoard(Array(9).fill(null));
  };

  const labelX = mode === 'cpu' ? 'You (X)' : 'Player X';
  const labelO = mode === 'cpu' ? `CPU (O)` : 'Player O';
  const status = win ? (mode === 'cpu' ? (win.p === 'X' ? 'You win! 🎉' : 'The computer wins') : `${win.p} wins! 🎉`) : full ? "It's a draw" : mode === 'cpu' ? (turn === 'X' ? 'Your turn' : 'Computer is thinking…') : `${turn} to play`;

  return (
    <GameShell
      title="Tic Tac Toe"
      sound
      width="narrow"
      stats={[
        { label: labelX, value: score.X, tone: 'accent' },
        { label: labelO, value: score.O },
        { label: 'Draws', value: score.draw },
      ]}
      toolbar={
        <>
          <Segmented label="Mode" options={[{ value: 'cpu' as Mode, label: 'vs Computer' }, { value: 'pvp' as Mode, label: '2 Players' }]} value={mode} onChange={(m) => { setMode(m); newMatch(); }} />
          {mode === 'cpu' && <Segmented label="AI" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} />}
        </>
      }
      instructions={
        <ul>
          <li>Take turns placing X and O on the 3×3 grid. Get three in a row — across, down or diagonally — to win the round.</li>
          <li>If all nine squares fill up with no winner, the round is a draw.</li>
          <li><b>vs Computer:</b> you are X. Easy plays mostly at random, Medium wins and blocks when it can, Hard never loses.</li>
          <li>The starting player alternates every round. The scoreboard tracks this match; <b>New match</b> resets it.</li>
        </ul>
      }
    >
      <div className={`ttt-status ${over ? 'over' : ''}`}>{status}</div>
      <div className="ttt-board">
        {board.map((v, i) => (
          <button key={i} className={`ttt-cell ${v ?? ''} ${win?.line.includes(i) ? 'win' : ''}`} onClick={() => human && play(i)} disabled={!!v || over || !human} aria-label={`cell ${i + 1} ${v ?? 'empty'}`}>
            {v}
          </button>
        ))}
      </div>
      <div className="row row-center" style={{ marginTop: 16 }}>
        <Button onClick={restartRound}>↻ Restart round</Button>
        <Button variant="primary" onClick={nextRound} disabled={!over}>Next round →</Button>
        <Button variant="ghost" onClick={newMatch}>New match</Button>
      </div>
    </GameShell>
  );
}
