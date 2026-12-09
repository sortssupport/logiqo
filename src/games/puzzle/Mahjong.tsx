import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay, Segmented } from '../../components/ui';
import { useStopwatch } from '../../lib/hooks';
import { formatTime } from '../../lib/random';
import { sfx } from '../../lib/sound';
import { deal, findMove, isFree, LAYOUTS, reshuffle, type Tile } from './mahjongLogic';
import './mahjong.css';

const TW = 46, TH = 60, DEPTH = 5;
const SHUFFLES = 3;
const HONORS = ['☀', '☾', '★', '☁', '❄', '⚡', '✿', '♥'];
const HONOR_COLORS = ['#f59e0b', '#6366f1', '#eab308', '#0ea5e9', '#38bdf8', '#f97316', '#ec4899', '#e11d48'];

/** Original tile faces: 0-8 dots, 9-17 bars, 18-26 numerals, 27-34 symbols. */
function Face({ f }: { f: number }) {
  if (f < 9) {
    const n = f + 1;
    return (
      <div className="mj-dots" data-n={n}>
        {Array.from({ length: n }, (_, i) => (
          <span key={i} style={{ background: ['#2563eb', '#dc2626', '#16a34a'][i % 3] }} />
        ))}
      </div>
    );
  }
  if (f < 18) {
    const n = f - 8;
    return (
      <div className="mj-bars" data-n={n}>
        {Array.from({ length: n }, (_, i) => (
          <span key={i} style={{ background: i % 2 ? '#15803d' : '#22c55e' }} />
        ))}
      </div>
    );
  }
  if (f < 27)
    return (
      <div className="mj-num">
        <b>{f - 17}</b>
        <small>✦</small>
      </div>
    );
  const k = f - 27;
  return (
    <div className="mj-honor" style={{ color: HONOR_COLORS[k] }}>
      {HONORS[k]}
    </div>
  );
}

type Snapshot = { tiles: Tile[]; score: number };

export default function Mahjong() {
  const [layout, setLayout] = useState('Pyramid');
  const [tiles, setTiles] = useState<Tile[]>(() => deal('Pyramid'));
  const [sel, setSel] = useState<number | null>(null);
  const [hint, setHint] = useState<number[]>([]);
  const [history, setHistory] = useState<Snapshot[]>([]);
  const [score, setScore] = useState(0);
  const [shuffles, setShuffles] = useState(SHUFFLES);
  const [showFree, setShowFree] = useState(true);
  const [shake, setShake] = useState<number | null>(null);
  const won = tiles.length === 0;
  const stuck = !won && !findMove(tiles);
  const [secs, resetSecs] = useStopwatch(!won && !stuck);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const total = LAYOUTS[layout].length;

  const bounds = useMemo(() => {
    const all = LAYOUTS[layout];
    const minX = Math.min(...all.map((p) => p.x)), maxX = Math.max(...all.map((p) => p.x));
    const minY = Math.min(...all.map((p) => p.y)), maxY = Math.max(...all.map((p) => p.y));
    const maxZ = Math.max(...all.map((p) => p.z));
    return { minX, minY, w: ((maxX - minX) / 2 + 1) * TW + maxZ * DEPTH + 10, h: ((maxY - minY) / 2 + 1) * TH + maxZ * DEPTH + 10, maxZ };
  }, [layout]);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(1.25, el.clientWidth / bounds.w)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [bounds.w]);

  const freeSet = useMemo(() => new Set(tiles.filter((t) => isFree(t, tiles)).map((t) => t.id)), [tiles]);

  const newGame = (l = layout) => {
    setTiles(deal(l));
    setSel(null);
    setHint([]);
    setHistory([]);
    setScore(0);
    setShuffles(SHUFFLES);
    resetSecs();
  };

  const click = (t: Tile) => {
    if (!freeSet.has(t.id)) {
      setShake(t.id);
      setTimeout(() => setShake(null), 300);
      sfx.hit();
      return;
    }
    setHint([]);
    if (sel === null || sel === t.id) {
      setSel(sel === t.id ? null : t.id);
      sfx.click();
      return;
    }
    const other = tiles.find((x) => x.id === sel)!;
    if (other.face === t.face) {
      setHistory((h) => [...h, { tiles, score }]);
      setTiles(tiles.filter((x) => x.id !== t.id && x.id !== sel));
      setScore((s) => s + 10);
      setSel(null);
      sfx.pop();
      if (tiles.length === 2) sfx.win();
    } else {
      setSel(t.id);
      sfx.click();
    }
  };

  const doHint = () => {
    const m = findMove(tiles);
    if (m) {
      setHint([m[0].id, m[1].id]);
      setScore((s) => Math.max(0, s - 5));
    }
  };
  const undo = () => {
    const last = history[history.length - 1];
    if (!last) return;
    setTiles(last.tiles);
    setScore(last.score);
    setHistory((h) => h.slice(0, -1));
    setSel(null);
    setHint([]);
  };
  const shuffle = () => {
    if (shuffles <= 0 || won) return;
    setTiles(reshuffle(tiles));
    setShuffles((s) => s - 1);
    setSel(null);
    setHint([]);
    sfx.good();
  };

  const ordered = [...tiles].sort((a, b) => a.z - b.z || a.x - b.x || a.y - b.y);
  return (
    <GameShell
      title="Mahjong Solitaire"
      sound
      width="wide"
      stats={[
        { label: 'Tiles left', value: `${tiles.length}/${total}`, tone: 'accent' },
        { label: 'Score', value: score },
        { label: 'Time', value: formatTime(secs) },
        { label: 'Moves available', value: tiles.length ? countMoves(tiles) : 0 },
      ]}
      toolbar={
        <>
          <Segmented label="Layout" options={Object.keys(LAYOUTS)} value={layout} onChange={(l) => { setLayout(l); newGame(l); }} />
          <Button onClick={doHint} disabled={won || stuck}>💡 Hint</Button>
          <Button onClick={undo} disabled={!history.length}>↶ Undo</Button>
          <Button onClick={shuffle} disabled={shuffles <= 0 || won}>🔀 Shuffle ({shuffles})</Button>
          <Button variant="ghost" onClick={() => setShowFree((s) => !s)}>{showFree ? 'Dim blocked: on' : 'Dim blocked: off'}</Button>
          <Button variant="primary" onClick={() => newGame()} style={{ marginLeft: 'auto' }}>↻ Restart</Button>
        </>
      }
      instructions={
        <ul>
          <li>Remove all tiles by matching <b>pairs of identical free tiles</b>.</li>
          <li>A tile is <b>free</b> if no tile sits on top of it and its left or right side is open. Blocked tiles are dimmed (toggle with “Dim blocked”).</li>
          <li>Click one free tile, then its twin. Each pair scores 10 points.</li>
          <li><b>Hint</b> highlights a valid pair (−5 points). <b>Undo</b> takes back your last match. <b>Shuffle</b> re-deals the remaining tiles ({SHUFFLES} per game) — reshuffled boards are always solvable.</li>
          <li>Every new deal is generated so that it can be solved.</li>
        </ul>
      }
    >
      <div ref={wrapRef} className="mj-wrap" style={{ height: bounds.h * scale + 20 }}>
        <div className="mj-board" style={{ width: bounds.w, height: bounds.h, transform: `translateX(-50%) scale(${scale})` }}>
          {ordered.map((t) => {
            const free = freeSet.has(t.id);
            return (
              <button
                key={t.id}
                className={`mj-tile ${sel === t.id ? 'sel' : ''} ${hint.includes(t.id) ? 'hint' : ''} ${showFree && !free ? 'blocked' : ''} ${shake === t.id ? 'flash-bad' : ''}`}
                style={{ left: ((t.x - bounds.minX) / 2) * TW + (bounds.maxZ - t.z) * DEPTH, top: ((t.y - bounds.minY) / 2) * TH + (bounds.maxZ - t.z) * DEPTH, width: TW, height: TH }}
                onClick={() => click(t)}
                aria-label={`Tile ${t.face}${free ? '' : ' (blocked)'}`}
              >
                <Face f={t.face} />
              </button>
            );
          })}
        </div>
        {won && (
          <Overlay title="🎉 Board cleared!" subtitle={`Score ${score} · ${formatTime(secs)}`}>
            <Button variant="primary" onClick={() => newGame()}>Play again</Button>
          </Overlay>
        )}
        {stuck && (
          <Overlay title="No more moves" subtitle={shuffles > 0 ? 'Shuffle the remaining tiles, undo, or start over.' : 'No shuffles left. Undo or start a new game.'}>
            {shuffles > 0 && <Button variant="primary" onClick={shuffle}>🔀 Shuffle ({shuffles})</Button>}
            <Button onClick={undo} disabled={!history.length}>↶ Undo</Button>
            <Button onClick={() => newGame()}>New game</Button>
          </Overlay>
        )}
      </div>
    </GameShell>
  );
}

function countMoves(tiles: Tile[]) {
  const free = tiles.filter((t) => isFree(t, tiles));
  const counts = new Map<number, number>();
  free.forEach((t) => counts.set(t.face, (counts.get(t.face) ?? 0) + 1));
  let n = 0;
  counts.forEach((c) => (n += (c * (c - 1)) / 2));
  return n;
}
