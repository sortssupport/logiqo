import { useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay } from '../../components/ui';
import { useKeyDown, useSessionBest, useSwipe, type SwipeDir } from '../../lib/hooks';
import { sfx } from '../../lib/sound';
import { addRandom, canMove, move, SIZE, type Tile } from './logic2048';
import './g2048.css';

const fresh = () => addRandom(addRandom([]));

export default function Game2048() {
  const [tiles, setTiles] = useState<Tile[]>(fresh);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState<{ tiles: Tile[]; score: number }[]>([]);
  const [won, setWon] = useState(false);
  const [keepGoing, setKeepGoing] = useState(false);
  const [over, setOver] = useState(false);
  const [best, submitBest] = useSessionBest('2048');
  const boardRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (!tiles.some((t) => t.dying)) return;
    const id = setTimeout(() => setTiles((ts) => ts.filter((t) => !t.dying)), 130);
    return () => clearTimeout(id);
  }, [tiles]);

  const doMove = (dir: SwipeDir) => {
    if (over || (won && !keepGoing) || busy.current) return;
    const res = move(tiles, dir);
    if (!res.moved) return;
    busy.current = true;
    setTimeout(() => (busy.current = false), 90);
    const next = addRandom(res.tiles);
    setHistory((h) => [...h.slice(-19), { tiles: tiles.filter((t) => !t.dying), score }]);
    setTiles(next);
    const ns = score + res.gained;
    setScore(ns);
    submitBest(ns);
    if (res.gained) sfx.pop();
    else sfx.click();
    if (!won && next.some((t) => !t.dying && t.v >= 2048)) {
      setWon(true);
      sfx.win();
    }
    if (!canMove(next)) {
      setOver(true);
      sfx.lose();
    }
  };

  const undo = () => {
    const last = history[history.length - 1];
    if (!last) return;
    setHistory((h) => h.slice(0, -1));
    setTiles(last.tiles.map((t) => ({ ...t, isNew: false, merged: false })));
    setScore(last.score);
    setOver(false);
  };

  const restart = () => {
    setTiles(fresh());
    setScore(0);
    setHistory([]);
    setWon(false);
    setKeepGoing(false);
    setOver(false);
  };

  useKeyDown((e) => {
    const map: Record<string, SwipeDir> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' };
    const d = map[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (d) {
      e.preventDefault();
      doMove(d);
    } else if ((e.key === 'z' || e.key === 'Z') && (e.ctrlKey || e.metaKey)) undo();
  });
  useSwipe(boardRef, doMove);

  const maxTile = Math.max(...tiles.filter((t) => !t.dying).map((t) => t.v));
  return (
    <GameShell
      title="2048"
      sound
      width="narrow"
      stats={[
        { label: 'Score', value: score, tone: 'accent' },
        { label: 'Best (session)', value: best ?? 0 },
        { label: 'Highest tile', value: maxTile },
      ]}
      toolbar={
        <div className="row" style={{ marginLeft: 'auto' }}>
          <Button onClick={undo} disabled={!history.length}>↶ Undo</Button>
          <Button variant="primary" onClick={restart}>New game</Button>
        </div>
      }
      instructions={
        <ul>
          <li>Use the <kbd>arrow keys</kbd> (or <kbd>WASD</kbd>), or swipe on the board, to slide every tile.</li>
          <li>When two tiles with the same number touch, they merge into one tile worth their sum. The merged value is added to your score.</li>
          <li>A new 2 or 4 appears after every move. Reach the <b>2048</b> tile to win — then keep going for a higher score.</li>
          <li>The game ends when the board is full and no merges are possible. <b>Undo</b> (or <kbd>Ctrl</kbd>+<kbd>Z</kbd>) reverts your last move.</li>
        </ul>
      }
    >
      <div className="g2048-board" ref={boardRef}>
        {Array.from({ length: SIZE * SIZE }, (_, i) => (
          <div key={i} className="g2048-cell" style={{ left: `calc(10px + ${i % SIZE} * (100% - 10px) / 4)`, top: `calc(10px + ${Math.floor(i / SIZE)} * (100% - 10px) / 4)` }} />
        ))}
        {tiles.map((t) => (
          <div
            key={t.id}
            className={`g2048-tile v${Math.min(t.v, 4096)} ${t.isNew ? 'new' : ''} ${t.merged ? 'merged' : ''} ${t.dying ? 'dying' : ''}`}
            style={{ left: `calc(10px + ${t.c} * (100% - 10px) / 4)`, top: `calc(10px + ${t.r} * (100% - 10px) / 4)` }}
          >
            <span>{t.v}</span>
          </div>
        ))}
        {won && !keepGoing && (
          <Overlay title="🎉 You made 2048!" subtitle={`Score ${score}`}>
            <Button variant="primary" onClick={() => setKeepGoing(true)}>Keep going</Button>
            <Button onClick={restart}>New game</Button>
          </Overlay>
        )}
        {over && (
          <Overlay title="No more moves" subtitle={`Final score ${score} · highest tile ${maxTile}`}>
            <Button variant="primary" onClick={restart}>Try again</Button>
            <Button onClick={undo} disabled={!history.length}>Undo last move</Button>
          </Overlay>
        )}
      </div>
    </GameShell>
  );
}
