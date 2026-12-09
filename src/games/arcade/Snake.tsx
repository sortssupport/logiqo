import { useCallback, useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, DPad, Overlay, Segmented } from '../../components/ui';
import { useAutoPause, useCanvas, useGameLoop, useKeyDown, useSessionBest, useSwipe, type SwipeDir } from '../../lib/hooks';
import { sfx } from '../../lib/sound';

const N = 20;
const CELL = 24;
const W = N * CELL;
type Pt = { x: number; y: number };
type Diff = 'Easy' | 'Medium' | 'Hard';
const BASE: Record<Diff, number> = { Easy: 170, Medium: 125, Hard: 90 };
const MIN: Record<Diff, number> = { Easy: 90, Medium: 65, Hard: 45 };
type Status = 'ready' | 'playing' | 'paused' | 'over';
const DIRS: Record<SwipeDir, Pt> = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };

function spawnFood(snake: Pt[]): Pt {
  const free: Pt[] = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!snake.some((s) => s.x === x && s.y === y)) free.push({ x, y });
  return free[Math.floor(Math.random() * free.length)];
}

function initial() {
  const snake = [
    { x: 8, y: 10 },
    { x: 7, y: 10 },
    { x: 6, y: 10 },
  ];
  return { snake, dir: { x: 1, y: 0 }, queue: [] as Pt[], food: spawnFood(snake), acc: 0, eaten: 0, pulse: 0, score: 0, dead: false };
}

export default function Snake() {
  const { ref, getCtx } = useCanvas(W, W);
  const stageRef = useRef<HTMLDivElement>(null);
  const g = useRef(initial());
  const [status, setStatus] = useState<Status>('ready');
  const [diff, setDiff] = useState<Diff>('Medium');
  const [score, setScore] = useState(0);
  const [best, submitBest] = useSessionBest('snake-' + diff);
  const [newBest, setNewBest] = useState(false);

  const speed = () => Math.max(MIN[diff], BASE[diff] - g.current.eaten * 3);

  const draw = useCallback(() => {
    const ctx = getCtx();
    if (!ctx) return;
    const s = g.current;
    ctx.fillStyle = '#0d1424';
    ctx.fillRect(0, 0, W, W);
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        if ((x + y) % 2 === 0) {
          ctx.fillStyle = '#111a2e';
          ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
        }
      }
    // food
    const p = 1 + Math.sin(s.pulse * 6) * 0.08;
    ctx.fillStyle = '#ff4d6d';
    ctx.beginPath();
    ctx.arc(s.food.x * CELL + CELL / 2, s.food.y * CELL + CELL / 2, (CELL / 2 - 3) * p, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5be37d';
    ctx.fillRect(s.food.x * CELL + CELL / 2 - 1, s.food.y * CELL + 2, 3, 5);
    // snake
    s.snake.forEach((seg, i) => {
      const t = i / Math.max(1, s.snake.length - 1);
      ctx.fillStyle = i === 0 ? '#4ade80' : `hsl(${145 - t * 30}, 70%, ${50 - t * 15}%)`;
      const pad = i === 0 ? 1 : 2;
      ctx.beginPath();
      ctx.roundRect(seg.x * CELL + pad, seg.y * CELL + pad, CELL - pad * 2, CELL - pad * 2, 6);
      ctx.fill();
    });
    const h = s.snake[0];
    ctx.fillStyle = '#0d1424';
    const ex = s.dir.x, ey = s.dir.y;
    const cx = h.x * CELL + CELL / 2, cy = h.y * CELL + CELL / 2;
    [-1, 1].forEach((side) => {
      ctx.beginPath();
      ctx.arc(cx + ex * 4 + -ey * side * 5, cy + ey * 4 + ex * side * 5, 2.6, 0, Math.PI * 2);
      ctx.fill();
    });
  }, [getCtx]);

  useEffect(() => {
    draw();
  }, [draw, status]);

  const step = () => {
    const s = g.current;
    const next = s.queue.shift();
    if (next) s.dir = next;
    const head = { x: s.snake[0].x + s.dir.x, y: s.snake[0].y + s.dir.y };
    const hitWall = head.x < 0 || head.y < 0 || head.x >= N || head.y >= N;
    const willEat = head.x === s.food.x && head.y === s.food.y;
    const body = willEat ? s.snake : s.snake.slice(0, -1);
    const hitSelf = body.some((b) => b.x === head.x && b.y === head.y);
    if (hitWall || hitSelf) {
      sfx.boom();
      s.dead = true;
      setStatus('over');
      setNewBest(submitBest(s.score));
      return;
    }
    s.snake = [head, ...body];
    if (willEat) {
      s.eaten++;
      sfx.pop();
      s.score += 10;
      setScore(s.score);
      if (s.snake.length >= N * N) {
        s.dead = true;
        setNewBest(submitBest(s.score));
        setStatus('over');
        return;
      }
      s.food = spawnFood(s.snake);
    }
  };

  useGameLoop((dt) => {
    const s = g.current;
    s.pulse += dt;
    s.acc += dt * 1000;
    const iv = speed();
    while (s.acc >= iv) {
      s.acc -= iv;
      step();
      if (s.dead) break;
    }
    draw();
  }, status === 'playing');

  const start = () => {
    g.current = initial();
    setScore(0);
    setNewBest(false);
    setStatus('playing');
  };
  const togglePause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  useAutoPause(() => setStatus((s) => (s === 'playing' ? 'paused' : s)));

  const turn = (d: SwipeDir) => {
    if (status === 'ready' || status === 'over') return;
    if (status === 'paused') setStatus('playing');
    const s = g.current;
    const nd = DIRS[d];
    const last = s.queue.length ? s.queue[s.queue.length - 1] : s.dir;
    if (last.x + nd.x === 0 && last.y + nd.y === 0) return; // no reversing
    if (last.x === nd.x && last.y === nd.y) return;
    if (s.queue.length < 3) s.queue.push(nd);
  };

  useKeyDown((e) => {
    const map: Record<string, SwipeDir> = {
      ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right',
    };
    if (map[e.key]) {
      e.preventDefault();
      turn(map[e.key]);
    } else if (e.key === ' ' || e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
      e.preventDefault();
      if (status === 'ready' || status === 'over') {
        if (e.key === ' ') start();
      } else togglePause();
    } else if (e.key === 'Enter' && (status === 'ready' || status === 'over')) start();
  });
  useSwipe(stageRef, turn);

  return (
    <GameShell
      title="Snake"
      sound
      width="narrow"
      stats={[
        { label: 'Score', value: score, tone: 'accent' },
        { label: 'Length', value: g.current.snake.length },
        { label: 'Best (session)', value: best ?? '—' },
        { label: 'Speed', value: `${Math.round(1000 / speed())}/s` },
      ]}
      toolbar={
        <>
          <Segmented label="Difficulty" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} disabled={status === 'playing' || status === 'paused'} />
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={togglePause} disabled={status !== 'playing' && status !== 'paused'}>
              {status === 'paused' ? '▶ Resume' : '⏸ Pause'}
            </Button>
            <Button onClick={start}>↻ Restart</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>Steer with <kbd>←</kbd><kbd>↑</kbd><kbd>→</kbd><kbd>↓</kbd> or <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>. On touch screens swipe on the board or use the on-screen pad.</li>
          <li>Eat the red apples to grow and score 10 points each.</li>
          <li>The snake speeds up as you eat. Hitting a wall or your own body ends the game.</li>
          <li><kbd>P</kbd>/<kbd>Space</kbd> pauses, <kbd>Enter</kbd> starts a new game.</li>
        </ul>
      }
    >
      <div ref={stageRef} className="stage" style={{ aspectRatio: '1 / 1', maxWidth: 520 }}>
        <canvas ref={ref} aria-label="Snake board" />
        {status === 'ready' && (
          <Overlay title="🐍 Snake" subtitle={`Difficulty: ${diff}. Eat, grow, survive.`}>
            <Button variant="primary" size="lg" onClick={start}>
              Start game
            </Button>
          </Overlay>
        )}
        {status === 'paused' && (
          <Overlay title="Paused">
            <Button variant="primary" onClick={togglePause}>
              Resume
            </Button>
            <Button onClick={start}>Restart</Button>
          </Overlay>
        )}
        {status === 'over' && (
          <Overlay title={g.current.snake.length >= N * N ? 'You filled the board!' : 'Game over'} subtitle={<>Score {score}{newBest && ' — new session best! 🎉'}</>}>
            <Button variant="primary" onClick={start}>
              Play again
            </Button>
          </Overlay>
        )}
      </div>
      <DPad onPress={turn} />
    </GameShell>
  );
}
