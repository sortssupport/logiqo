import { useCallback, useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay } from '../../components/ui';
import { useAutoPause, useCanvas, useGameLoop, useKeyDown, useKeyUp, useSessionBest } from '../../lib/hooks';
import { sfx } from '../../lib/sound';

const W = 800, H = 400, SEG = 20, HX = 160;
type Status = 'ready' | 'playing' | 'paused' | 'over';
type Col = { top: number; bot: number };
type Block = { x: number; y: number; h: number };

function init() {
  const cols: Col[] = [];
  let top = 40, bot = H - 40;
  for (let x = 0; x <= W + SEG; x += SEG) cols.push({ top, bot });
  return { y: H / 2, vy: 0, cols, blocks: [] as Block[], offset: 0, dist: 0, speed: 230, nextBlock: 500, drift: 0, top, bot, smoke: [] as { x: number; y: number; life: number }[], t: 0, dead: false };
}
type GS = ReturnType<typeof init>;

function nextCol(s: GS) {
  const progress = Math.min(1, s.dist / 12000);
  const gap = 270 - progress * 120; // cave narrows
  s.drift += (Math.random() - 0.5) * 12;
  s.drift = Math.max(-9, Math.min(9, s.drift));
  let center = (s.top + s.bot) / 2 + s.drift;
  center = Math.max(20 + gap / 2, Math.min(H - 20 - gap / 2, center));
  if (center <= 20 + gap / 2 + 1 || center >= H - 20 - gap / 2 - 1) s.drift = -s.drift;
  s.top = center - gap / 2;
  s.bot = center + gap / 2;
  return { top: s.top, bot: s.bot };
}

export default function Helicopter() {
  const { ref, getCtx } = useCanvas(W, H);
  const g = useRef(init());
  const holding = useRef(false);
  const [status, setStatus] = useState<Status>('ready');
  const [dist, setDist] = useState(0);
  const [best, submitBest] = useSessionBest('heli');
  const [isBest, setIsBest] = useState(false);

  const draw = useCallback(() => {
    const ctx = getCtx();
    if (!ctx) return;
    const s = g.current;
    ctx.fillStyle = '#0b1324';
    ctx.fillRect(0, 0, W, H);
    // cave walls
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.moveTo(-s.offset, 0);
    s.cols.forEach((c, i) => ctx.lineTo(i * SEG - s.offset, c.top));
    ctx.lineTo(W + SEG, 0);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-s.offset, H);
    s.cols.forEach((c, i) => ctx.lineTo(i * SEG - s.offset, c.bot));
    ctx.lineTo(W + SEG, H);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#22c55e';
    for (const b of s.blocks) ctx.fillRect(b.x, b.y, 24, b.h);
    // smoke
    for (const p of s.smoke) {
      ctx.fillStyle = `rgba(200,200,220,${p.life * 0.5})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 6 * (1.4 - p.life), 0, Math.PI * 2);
      ctx.fill();
    }
    // helicopter (original)
    ctx.save();
    ctx.translate(HX, s.y);
    ctx.rotate(Math.max(-0.25, Math.min(0.25, s.vy / 900)));
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-46, -3, 30, 6);
    ctx.fillRect(-50, -10, 6, 14);
    ctx.fillStyle = '#7dd3fc';
    ctx.beginPath();
    ctx.ellipse(9, -3, 9, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#334155';
    ctx.fillRect(-2, -18, 4, 7);
    const blade = 28 * Math.abs(Math.sin(s.t * 40));
    ctx.fillRect(-blade, -20, blade * 2, 3);
    ctx.fillRect(-14, 12, 28, 3);
    ctx.restore();
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 18px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText(`${Math.floor(s.dist / 10)} m`, 14, H - 14);
  }, [getCtx]);

  useEffect(() => {
    draw();
  }, [draw, status]);

  useGameLoop((dt) => {
    const s = g.current;
    if (s.dead) return;
    s.t += dt;
    s.speed = Math.min(520, 230 + s.dist / 60);
    const dx = s.speed * dt;
    s.dist += dx;
    s.offset += dx;
    while (s.offset >= SEG) {
      s.offset -= SEG;
      s.cols.shift();
      s.cols.push(nextCol(s));
    }
    s.nextBlock -= dx;
    if (s.nextBlock <= 0 && s.dist > 600) {
      const c = s.cols[s.cols.length - 1];
      const gap = c.bot - c.top;
      const h = Math.min(50 + Math.random() * 40, gap * 0.38);
      // leave at least 75px of open space above or below the pillar
      const minY = c.top + 10, maxY = c.bot - 10 - h;
      let y = minY + Math.random() * Math.max(0, maxY - minY);
      if (y - c.top < 75 && c.bot - (y + h) < 75) y = c.top + 10;
      s.blocks.push({ x: W + 10, y, h });
      s.nextBlock = Math.max(320, 650 - s.dist / 50) + Math.random() * 250;
    }
    for (const b of s.blocks) b.x -= dx;
    s.blocks = s.blocks.filter((b) => b.x > -30);
    s.vy += (holding.current ? -1100 : 850) * dt;
    s.vy = Math.max(-380, Math.min(420, s.vy));
    s.y += s.vy * dt;
    if (Math.random() < 0.5) s.smoke.push({ x: HX - 50, y: s.y, life: 1 });
    for (const p of s.smoke) { p.x -= dx * 0.9; p.life -= dt * 1.6; }
    s.smoke = s.smoke.filter((p) => p.life > 0);
    // collision: sample cave at helicopter front/back
    const colAt = (x: number) => s.cols[Math.max(0, Math.min(s.cols.length - 1, Math.floor((x + s.offset) / SEG)))];
    let hit = false;
    for (const x of [HX - 40, HX - 10, HX + 20]) {
      const c = colAt(x);
      if (s.y - 12 < c.top || s.y + 14 > c.bot) hit = true;
    }
    for (const b of s.blocks) if (HX + 22 > b.x && HX - 46 < b.x + 24 && s.y + 12 > b.y && s.y - 12 < b.y + b.h) hit = true;
    if (hit) {
      s.dead = true;
      sfx.boom();
      const m = Math.floor(s.dist / 10);
      setDist(m);
      setIsBest(submitBest(m));
      setStatus('over');
    }
    if (Math.floor(s.t * 8) !== Math.floor((s.t - dt) * 8)) setDist(Math.floor(s.dist / 10));
    draw();
  }, status === 'playing');

  const start = () => {
    g.current = init();
    holding.current = false;
    setDist(0);
    setIsBest(false);
    setStatus('playing');
  };
  const togglePause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  useAutoPause(() => setStatus((s) => (s === 'playing' ? 'paused' : s)));
  const press = () => {
    if (status === 'ready' || status === 'over') start();
    else if (status === 'paused') setStatus('playing');
    holding.current = true;
  };
  useKeyDown((e) => {
    if (e.key === ' ' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!e.repeat) press();
    } else if (['p', 'P', 'Escape'].includes(e.key)) togglePause();
  });
  useKeyUp((e) => {
    if (e.key === ' ' || e.key === 'ArrowUp') holding.current = false;
  });

  return (
    <GameShell
      title="Helicopter"
      sound
      width="wide"
      stats={[
        { label: 'Distance', value: `${dist} m`, tone: 'accent' },
        { label: 'Best (session)', value: best !== null ? `${best} m` : '—' },
      ]}
      toolbar={
        <div className="row" style={{ marginLeft: 'auto' }}>
          <Button onClick={togglePause} disabled={status !== 'playing' && status !== 'paused'}>
            {status === 'paused' ? '▶ Resume' : '⏸ Pause'}
          </Button>
          <Button onClick={start}>↻ Restart</Button>
        </div>
      }
      instructions={
        <ul>
          <li>Hold <kbd>Space</kbd>, the mouse button, or your finger on the screen to climb. Let go to descend.</li>
          <li>Avoid the cave walls and the pillars floating in the tunnel.</li>
          <li>The cave narrows and speeds up the further you fly. Your score is the distance travelled.</li>
          <li><kbd>P</kbd> pauses.</li>
        </ul>
      }
    >
      <div
        className="stage"
        style={{ aspectRatio: `${W} / ${H}` }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          e.preventDefault();
          press();
        }}
        onPointerUp={() => (holding.current = false)}
        onPointerLeave={() => (holding.current = false)}
        onPointerCancel={() => (holding.current = false)}
      >
        <canvas ref={ref} aria-label="Helicopter cave" />
        {status === 'ready' && (
          <Overlay title="🚁 Helicopter" subtitle="Hold to rise, release to fall.">
            <Button variant="primary" size="lg" onClick={start}>Take off</Button>
          </Overlay>
        )}
        {status === 'paused' && (
          <Overlay title="Paused">
            <Button variant="primary" onClick={togglePause}>Resume</Button>
            <Button onClick={start}>Restart</Button>
          </Overlay>
        )}
        {status === 'over' && (
          <Overlay title="Crashed!" subtitle={<>You flew {dist} m{isBest && ' — new session best! 🎉'}</>}>
            <Button variant="primary" onClick={start}>Fly again</Button>
          </Overlay>
        )}
      </div>
    </GameShell>
  );
}
