import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess, type Square, type PieceSymbol } from 'chess.js';
import { GameShell } from '../../components/GameShell';
import { Button, Modal, Segmented } from '../../components/ui';
import { sfx } from '../../lib/sound';
import type { AiLevel } from './chessAi';
import './chess.css';

const GLYPH: Record<PieceSymbol, string> = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
const FILES = 'abcdefgh';
type Mode = 'cpu' | 'pvp';

export function gameStatus(g: Chess): { text: string; over: boolean } {
  const side = g.turn() === 'w' ? 'White' : 'Black';
  const other = g.turn() === 'w' ? 'Black' : 'White';
  if (g.isCheckmate()) return { text: `Checkmate — ${other} wins!`, over: true };
  if (g.isStalemate()) return { text: 'Draw by stalemate', over: true };
  if (g.isInsufficientMaterial()) return { text: 'Draw — insufficient material', over: true };
  if (g.isThreefoldRepetition()) return { text: 'Draw by threefold repetition', over: true };
  if (g.isDraw()) return { text: 'Draw by the 50-move rule', over: true };
  return { text: g.inCheck() ? `${side} is in check!` : `${side} to move`, over: false };
}

export default function ChessGame() {
  const game = useRef(new Chess());
  const [fen, setFen] = useState(game.current.fen());
  const [mode, setMode] = useState<Mode>('cpu');
  const [level, setLevel] = useState<AiLevel>('Medium');
  const [playerColor, setPlayerColor] = useState<'w' | 'b'>('w');
  const [sel, setSel] = useState<Square | null>(null);
  const [promo, setPromo] = useState<{ from: Square; to: Square } | null>(null);
  const [thinking, setThinking] = useState(false);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const worker = useRef<Worker | null>(null);
  const reqId = useRef(0);
  const g = game.current;
  const status = gameStatus(g);
  const flipped = mode === 'cpu' ? playerColor === 'b' : false;

  useEffect(() => {
    const w = new Worker(new URL('./chess.worker.ts', import.meta.url), { type: 'module' });
    worker.current = w;
    w.onmessage = (e: MessageEvent<{ id: number; move: { from: string; to: string; promotion?: string } | null }>) => {
      if (e.data.id !== reqId.current || !e.data.move) return;
      setThinking(false);
      applyMove(e.data.move.from as Square, e.data.move.to as Square, e.data.move.promotion);
    };
    return () => w.terminate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // computer's turn
  useEffect(() => {
    if (mode !== 'cpu' || status.over || g.turn() === playerColor) return;
    const id = ++reqId.current;
    setThinking(true);
    const t = setTimeout(() => worker.current?.postMessage({ fen: g.fen(), level, id }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen, mode, playerColor, level]);

  const applyMove = (from: Square, to: Square, promotion?: string) => {
    try {
      const m = game.current.move({ from, to, promotion });
      setLastMove({ from: m.from, to: m.to });
      setFen(game.current.fen());
      setSel(null);
      const st = gameStatus(game.current);
      if (st.over) game.current.isCheckmate() ? sfx.win() : sfx.lose();
      else if (game.current.inCheck()) sfx.bad();
      else if (m.captured) sfx.pop();
      else sfx.click();
      return true;
    } catch {
      return false;
    }
  };

  const legalTargets = useMemo(() => {
    if (!sel) return new Map<string, boolean>();
    const ms = g.moves({ square: sel, verbose: true });
    return new Map(ms.map((m) => [m.to, !!m.captured]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel, fen]);

  const humanTurn = !status.over && !thinking && (mode === 'pvp' || g.turn() === playerColor);

  const clickSquare = (sq: Square) => {
    if (!humanTurn) return;
    const piece = g.get(sq);
    if (sel && legalTargets.has(sq)) {
      const p = g.get(sel);
      const rank = sq[1];
      if (p?.type === 'p' && (rank === '8' || rank === '1')) {
        setPromo({ from: sel, to: sq });
        return;
      }
      applyMove(sel, sq);
      return;
    }
    if (piece && piece.color === g.turn()) setSel(sq === sel ? null : sq);
    else setSel(null);
  };

  const undo = () => {
    reqId.current++;
    setThinking(false);
    if (mode === 'cpu') {
      if (g.turn() === playerColor) {
        g.undo();
        g.undo();
      } else g.undo();
    } else g.undo();
    const h = g.history({ verbose: true });
    setLastMove(h.length ? { from: h[h.length - 1].from, to: h[h.length - 1].to } : null);
    setSel(null);
    setFen(g.fen());
  };

  const restart = () => {
    reqId.current++;
    setThinking(false);
    g.reset();
    setSel(null);
    setLastMove(null);
    setPromo(null);
    setFen(g.fen());
  };

  const board = g.board();
  const rows = flipped ? [...board].reverse().map((r) => [...r].reverse()) : board;
  const kingInCheck = g.inCheck() ? board.flat().find((p) => p && p.type === 'k' && p.color === g.turn())?.square : null;
  const history = g.history();
  const captured = useMemo(() => {
    const start: Record<string, number> = { p: 8, n: 2, b: 2, r: 2, q: 1 };
    const cnt = { w: { ...start }, b: { ...start } } as Record<'w' | 'b', Record<string, number>>;
    board.flat().forEach((p) => p && p.type !== 'k' && cnt[p.color][p.type]--);
    return cnt; // pieces missing per colour
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen]);
  const capturedStr = (c: 'w' | 'b') => (['q', 'r', 'b', 'n', 'p'] as PieceSymbol[]).map((t) => GLYPH[t].repeat(Math.max(0, captured[c][t]))).join('');

  return (
    <GameShell
      title="Chess"
      sound
      width="wide"
      stats={[
        { label: 'Status', value: thinking ? 'Computer is thinking…' : status.text, tone: status.over ? 'good' : g.inCheck() ? 'bad' : 'accent' },
        { label: 'Moves', value: Math.ceil(history.length / 2) },
      ]}
      toolbar={
        <>
          <Segmented label="Mode" options={[{ value: 'cpu' as Mode, label: 'vs Computer' }, { value: 'pvp' as Mode, label: '2 Players' }]} value={mode} onChange={(m) => { setMode(m); restart(); }} />
          {mode === 'cpu' && (
            <>
              <Segmented label="AI" options={['Easy', 'Medium', 'Hard'] as const} value={level} onChange={setLevel} />
              <Segmented label="You play" options={[{ value: 'w' as const, label: 'White' }, { value: 'b' as const, label: 'Black' }]} value={playerColor} onChange={(c) => { setPlayerColor(c); restart(); }} />
            </>
          )}
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={undo} disabled={!history.length}>↶ Undo</Button>
            <Button variant="primary" onClick={restart}>↻ Restart</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>Standard chess rules. Click (or tap) one of your pieces to see its legal moves, then click a highlighted square to move.</li>
          <li>Castling, en passant and pawn promotion are supported — when a pawn reaches the last rank you choose the new piece.</li>
          <li>The game detects check, checkmate, stalemate and draws by insufficient material, threefold repetition and the 50-move rule.</li>
          <li><b>vs Computer:</b> choose Easy, Medium or Hard and which colour you play. <b>2 Players:</b> take turns on the same device.</li>
          <li><b>Undo</b> takes back your last move (and the computer's reply).</li>
        </ul>
      }
    >
      <div className="chess-layout">
        <div className="chess-board-wrap">
          <div className="chess-captured">{capturedStr(flipped ? 'b' : 'w')}</div>
          <div className="chess-board">
            {rows.map((row, ri) =>
              row.map((_, ci) => {
                const file = flipped ? 7 - ci : ci;
                const rank = flipped ? ri + 1 : 8 - ri;
                const sq = `${FILES[file]}${rank}` as Square;
                const p = g.get(sq);
                const dark = (file + rank) % 2 === 1; // a1 is a dark square
                const target = legalTargets.get(sq);
                return (
                  <button
                    key={sq}
                    className={`sq ${dark ? 'dark' : 'light'} ${sel === sq ? 'sel' : ''} ${lastMove && (lastMove.from === sq || lastMove.to === sq) ? 'last' : ''} ${kingInCheck === sq ? 'check' : ''}`}
                    onClick={() => clickSquare(sq)}
                    aria-label={`${sq}${p ? ` ${p.color === 'w' ? 'white' : 'black'} ${p.type}` : ''}`}
                  >
                    {p && <span className={`pc ${p.color}`}>{GLYPH[p.type]}</span>}
                    {target !== undefined && <span className={target ? 'cap-ring' : 'dot'} />}
                    {ci === 0 && <span className="coord rank">{rank}</span>}
                    {ri === 7 && <span className="coord file">{FILES[file]}</span>}
                  </button>
                );
              }),
            )}
          </div>
          <div className="chess-captured">{capturedStr(flipped ? 'w' : 'b')}</div>
        </div>
        <div className="chess-side panel">
          <h3>Moves</h3>
          <ol className="chess-moves">
            {Array.from({ length: Math.ceil(history.length / 2) }, (_, i) => (
              <li key={i}>
                <span>{history[i * 2]}</span>
                <span>{history[i * 2 + 1] ?? ''}</span>
              </li>
            ))}
          </ol>
          {status.over && (
            <div className="chess-result">
              <b>{status.text}</b>
              <Button variant="primary" size="sm" onClick={restart}>New game</Button>
            </div>
          )}
        </div>
      </div>
      <Modal open={!!promo} onClose={() => setPromo(null)} title="Promote pawn to…">
        <div className="row row-center">
          {(['q', 'r', 'b', 'n'] as PieceSymbol[]).map((t) => (
            <button
              key={t}
              className="promo-btn"
              onClick={() => {
                if (promo) applyMove(promo.from, promo.to, t);
                setPromo(null);
              }}
            >
              <span className={`pc ${g.turn()}`}>{GLYPH[t]}</span>
            </button>
          ))}
        </div>
      </Modal>
    </GameShell>
  );
}
