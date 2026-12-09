import { useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay } from '../../components/ui';
import { sfx } from '../../lib/sound';
import { expandSpecials, findRuns, gid, hasMove, initialBoard, makeGrid, randType, SIZE, type Gem, type Special } from './match3Logic';
import './match3.css';

const levelTarget = (lvl: number) => 1500 + (lvl - 1) * 900;
const levelMoves = (lvl: number) => Math.max(15, 24 - Math.floor((lvl - 1) / 2));
type Status = 'playing' | 'cleared' | 'over';
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const RANK: Record<string, number> = { row: 1, col: 1, bomb: 2, color: 3 };

export default function Match3() {
  const gemsRef = useRef<Gem[]>([]);
  const [gems, setGemsState] = useState<Gem[]>(() => (gemsRef.current = initialBoard()));
  const setGems = (g: Gem[]) => {
    gemsRef.current = g;
    setGemsState(g);
  };
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [moves, setMoves] = useState(levelMoves(1));
  const movesRef = useRef(levelMoves(1));
  const [sel, setSel] = useState<number | null>(null);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState<Status>('playing');
  const [popup, setPopup] = useState<{ text: string; key: number } | null>(null);
  const busy = useRef(false);
  const alive = useRef(true);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const target = levelTarget(level);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const addScore = (n: number) => {
    scoreRef.current += n;
    setScore(scoreRef.current);
  };

  const resolve = async (start: Gem[], prefer: Set<number>, firstClear?: Set<Gem>, colorTarget?: number) => {
    let gs = start;
    let chain = 0;
    let pending = firstClear;
    for (;;) {
      if (!alive.current) return gs;
      let clear: Set<Gem>;
      const creates = new Map<number, Special>();
      if (pending) {
        clear = pending;
        pending = undefined;
      } else {
        const runs = findRuns(gs);
        if (!runs.length) break;
        const grid = makeGrid(gs);
        clear = new Set();
        const h = new Set<string>(), v = new Set<string>();
        runs.forEach((run) => run.cells.forEach(([r, c]) => {
          clear.add(grid[r][c]!);
          (run.dir === 'h' ? h : v).add(`${r},${c}`);
        }));
        const want = (id: number, sp: Special) => {
          const cur = creates.get(id);
          if (!cur || RANK[sp!] > RANK[cur]) creates.set(id, sp);
        };
        for (const run of runs) {
          const len = run.cells.length;
          const inter = run.cells.find(([r, c]) => h.has(`${r},${c}`) && v.has(`${r},${c}`));
          const anchorCell = run.cells.find(([r, c]) => prefer.has(grid[r][c]!.id)) ?? run.cells[Math.floor(len / 2)];
          const anchor = grid[anchorCell[0]][anchorCell[1]]!;
          if (len >= 5) want(anchor.id, 'color');
          else if (inter) want(grid[inter[0]][inter[1]]!.id, 'bomb');
          else if (len === 4) want(anchor.id, run.dir === 'h' ? 'row' : 'col');
        }
      }
      chain++;
      expandSpecials(gs, clear, colorTarget);
      colorTarget = undefined;
      const clearIds = new Set([...clear].map((g) => g.id));
      creates.forEach((_, id) => clearIds.delete(id));
      const pts = clearIds.size * 10 * chain + creates.size * 20;
      addScore(pts);
      setPopup({ text: chain > 1 ? `Chain ×${chain}  +${pts}` : `+${pts}`, key: Date.now() });
      chain > 1 ? sfx.good() : sfx.pop();
      gs = gs.map((x) => (clearIds.has(x.id) ? { ...x, clearing: true } : x));
      setGems(gs);
      await wait(230);
      if (!alive.current) return gs;
      gs = gs.filter((x) => !clearIds.has(x.id)).map((x) => (creates.has(x.id) ? { ...x, special: creates.get(x.id)! } : x));
      // gravity + refill
      const fallen: Gem[] = [];
      const spawned: Gem[] = [];
      for (let c = 0; c < SIZE; c++) {
        const col = gs.filter((x) => x.c === c).sort((a, b) => b.r - a.r);
        col.forEach((x, k) => fallen.push({ ...x, r: SIZE - 1 - k }));
        const missing = SIZE - col.length;
        for (let k = 0; k < missing; k++) spawned.push({ id: gid(), type: randType(), special: null, r: k - missing, c });
      }
      setGems([...fallen, ...spawned]);
      await wait(30);
      const missingByCol = new Map<number, number>();
      spawned.forEach((x) => missingByCol.set(x.c, (missingByCol.get(x.c) ?? 0) + 1));
      gs = [...fallen, ...spawned.map((x) => ({ ...x, r: x.r + missingByCol.get(x.c)! }))];
      setGems(gs);
      await wait(260);
      prefer = new Set();
    }
    // reshuffle if stuck
    if (!hasMove(gs)) {
      setPopup({ text: 'No moves — shuffling!', key: Date.now() });
      let tries = 0;
      do gs = gs.map((x) => (x.special ? x : { ...x, type: randType() }));
      while ((findRuns(gs).length || !hasMove(gs)) && tries++ < 200);
    }
    setGems(gs);
    return gs;
  };

  const trySwap = async (aId: number, bId: number) => {
    if (busy.current || status !== 'playing') return;
    const a = gemsRef.current.find((x) => x.id === aId), b = gemsRef.current.find((x) => x.id === bId);
    if (!a || !b || Math.abs(a.r - b.r) + Math.abs(a.c - b.c) !== 1) return;
    busy.current = true;
    setSel(null);
    let gs = gemsRef.current.map((x) => (x.id === a.id ? { ...x, r: b.r, c: b.c } : x.id === b.id ? { ...x, r: a.r, c: a.c } : x));
    setGems(gs);
    sfx.click();
    await wait(190);
    const A = gs.find((x) => x.id === a.id)!, B = gs.find((x) => x.id === b.id)!;
    let firstClear: Set<Gem> | undefined;
    let colorTarget: number | undefined;
    if (A.special === 'color' && B.special === 'color') firstClear = new Set(gs);
    else if (A.special === 'color' || B.special === 'color') {
      const other = A.special === 'color' ? B : A;
      firstClear = new Set([A, B]);
      colorTarget = other.type;
    } else if (!findRuns(gs).length) {
      gs = gs.map((x) => (x.id === a.id ? { ...x, r: a.r, c: a.c } : x.id === b.id ? { ...x, r: b.r, c: b.c } : x));
      setGems(gs);
      sfx.bad();
      await wait(190);
      busy.current = false;
      return;
    }
    movesRef.current--;
    setMoves(movesRef.current);
    await resolve(gs, new Set([a.id, b.id]), firstClear, colorTarget);
    busy.current = false;
    if (!alive.current) return;
    if (scoreRef.current >= levelTarget(level)) {
      setStatus('cleared');
      sfx.win();
    } else if (movesRef.current <= 0) {
      setStatus('over');
      sfx.lose();
    }
  };

  const startLevel = (lvl: number, keepScore: boolean) => {
    setLevel(lvl);
    if (keepScore) setTotal((t) => t + scoreRef.current);
    else if (lvl === 1) setTotal(0);
    scoreRef.current = 0;
    setScore(0);
    movesRef.current = levelMoves(lvl);
    setMoves(movesRef.current);
    setGems(initialBoard());
    setSel(null);
    setStatus('playing');
  };

  const onDown = (e: React.PointerEvent, g: Gem) => {
    e.preventDefault();
    drag.current = { id: g.id, x: e.clientX, y: e.clientY };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
    drag.current = null;
    const g = gemsRef.current.find((x) => x.id === d.id);
    if (!g) return;
    const [r, c] = Math.abs(dx) > Math.abs(dy) ? [g.r, g.c + Math.sign(dx)] : [g.r + Math.sign(dy), g.c];
    const other = gemsRef.current.find((x) => x.r === r && x.c === c);
    if (other) void trySwap(g.id, other.id);
  };
  const onUp = (g: Gem) => {
    if (!drag.current) return;
    drag.current = null;
    if (sel === null) setSel(g.id);
    else if (sel === g.id) setSel(null);
    else {
      const s = gemsRef.current.find((x) => x.id === sel);
      if (s && Math.abs(s.r - g.r) + Math.abs(s.c - g.c) === 1) void trySwap(sel, g.id);
      else setSel(g.id);
    }
  };

  const progress = Math.min(1, score / target);
  return (
    <GameShell
      title="Gem Match"
      sound
      width="narrow"
      stats={[
        { label: 'Level', value: level },
        { label: 'Score', value: score, tone: 'accent' },
        { label: 'Target', value: target },
        { label: 'Moves', value: moves, tone: moves <= 3 ? 'bad' : undefined },
        { label: 'Total', value: total + score },
      ]}
      toolbar={<Button variant="primary" onClick={() => startLevel(1, false)} style={{ marginLeft: 'auto' }}>↻ Restart</Button>}
      instructions={
        <ul>
          <li>Swap two neighbouring gems (click one then the other, or swipe a gem) to line up <b>3 or more</b> of the same kind.</li>
          <li>Matched gems clear, the gems above fall and new ones drop in — new matches chain for bonus points.</li>
          <li><b>Special gems:</b> match 4 in a line → a striped gem that clears its row or column; an L or T shape → a bomb that clears a 3×3 area; match 5 → a rainbow orb. Swap the rainbow orb with any gem to clear every gem of that colour.</li>
          <li>Reach the level's target score before you run out of moves to advance. Each level has a higher target; your total across levels is shown too.</li>
        </ul>
      }
    >
      <div className="m3-progress"><div style={{ width: `${progress * 100}%` }} /></div>
      <div className="m3-board" onPointerMove={onMove} onPointerLeave={() => (drag.current = null)}>
        {gems.map((g) => (
          <button
            key={g.id}
            className={`m3-gem t${g.type} ${g.special ? 'sp-' + g.special : ''} ${sel === g.id ? 'sel' : ''} ${g.clearing ? 'clearing' : ''}`}
            style={{ transform: `translate(${g.c * 100}%, ${g.r * 100}%)` }}
            onPointerDown={(e) => onDown(e, g)}
            onPointerUp={() => onUp(g)}
            aria-label={`gem ${g.type}${g.special ? ' ' + g.special : ''}`}
          >
            <span className="shape" />
          </button>
        ))}
        {popup && (
          <div key={popup.key} className="m3-popup">
            {popup.text}
          </div>
        )}
        {status === 'cleared' && (
          <Overlay title={`Level ${level} complete!`} subtitle={`Score ${score} with ${moves} moves to spare`}>
            <Button variant="primary" onClick={() => startLevel(level + 1, true)}>Level {level + 1} →</Button>
          </Overlay>
        )}
        {status === 'over' && (
          <Overlay title="Out of moves" subtitle={`You reached ${score} of ${target} on level ${level}.`}>
            <Button variant="primary" onClick={() => startLevel(level, false)}>Retry level</Button>
            <Button onClick={() => startLevel(1, false)}>Start over</Button>
          </Overlay>
        )}
      </div>
    </GameShell>
  );
}
