import { useCallback, useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay } from '../../components/ui';
import { useAutoPause, useCanvas, useGameLoop, useKeyDown, useKeyUp, useSessionBest } from '../../lib/hooks';
import { sfx } from '../../lib/sound';

const W = 800, H = 300, GROUND = 250, DX = 70;
const GRAV = 2600, JUMP = -820;
type Status = 'ready' | 'playing' | 'paused' | 'over';
type Obs = { x: number; y: number; w: number; h: number; kind: 'cactus' | 'bird'; n: number };

function init() {
  return { y: 0, vy: 0, ducking: false, obs: [] as Obs[], speed: 380, dist: 0, next: 600, t: 0, clouds: [{ x: 200, y: 60 }, { x: 520, y: 90 }, { x: 760, y: 50 }], dead: false, night: 0, lastMilestone: 0 };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (c1: number[], c2: number[], t: number) => `rgb(${c1.map((v, i) => Math.round(lerp(v, c2[i], t))).join(',')})`;

export default function DinoRunner() {
  const { ref, getCtx } = useCanvas(W, H);
  const g = useRef(init());
  const [status, setStatus] = useState<Status>('ready');
  const [score, setScore] = useState(0);
  const [best, submitBest] = useSessionBest('dino');
  const [isBest, setIsBest] = useState(false);
  const duckKey = useRef(false);

  const draw = useCallback(() => {
    const ctx = getCtx();
    if (!ctx) return;
    const s = g.current;
    const n = s.night;
    ctx.fillStyle = mix([247, 241, 227], [16, 20, 40], n);
    ctx.fillRect(0, 0, W, H);
    // sun / moon
    ctx.fillStyle = mix([255, 196, 87], [230, 233, 255], n);
    ctx.beginPath();
    ctx.arc(680, 60, 24, 0, Math.PI * 2);
    ctx.fill();
    if (n > 0.3) {
      ctx.fillStyle = mix([247, 241, 227], [16, 20, 40], n);
      ctx.beginPath();
      ctx.arc(690, 54, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(255,255,255,${n})`;
      for (let i = 0; i < 25; i++) ctx.fillRect((i * 137 + 40) % W, (i * 71) % 150 + 10, 2, 2);
    }
    // clouds
    ctx.fillStyle = mix([255, 255, 255], [60, 66, 100], n);
    for (const c of s.clouds) {
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, 34, 10, 0, 0, Math.PI * 2);
      ctx.ellipse(c.x + 16, c.y - 7, 18, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const ink = mix([83, 74, 60], [210, 214, 240], n);
    // ground
    ctx.fillStyle = ink;
    ctx.fillRect(0, GROUND, W, 2);
    for (let i = 0; i < 40; i++) {
      const x = ((i * 97 - s.dist) % W + W) % W;
      ctx.fillRect(x, GROUND + 6 + (i % 3) * 7, 4 + (i % 4) * 2, 2);
    }
    // obstacles
    for (const o of s.obs) {
      if (o.kind === 'cactus') {
        ctx.fillStyle = mix([52, 140, 70], [100, 200, 130], n);
        for (let k = 0; k < o.n; k++) {
          const cw = o.w / o.n;
          const x = o.x + k * cw;
          ctx.fillRect(x + cw * 0.3, o.y, cw * 0.4, o.h);
          ctx.fillRect(x, o.y + o.h * 0.35, cw * 0.3, 5);
          ctx.fillRect(x, o.y + o.h * 0.15, 5, o.h * 0.25);
          ctx.fillRect(x + cw * 0.7, o.y + o.h * 0.5, cw * 0.3, 5);
          ctx.fillRect(x + cw - 5, o.y + o.h * 0.3, 5, o.h * 0.25);
        }
      } else {
        ctx.fillStyle = mix([150, 80, 60], [240, 140, 120], n);
        const wing = Math.sin(s.t * 14) > 0 ? -12 : 10;
        ctx.fillRect(o.x + 6, o.y + 8, o.w - 12, 10);
        ctx.fillRect(o.x, o.y + 10, 10, 5);
        ctx.beginPath();
        ctx.moveTo(o.x + 14, o.y + 10);
        ctx.lineTo(o.x + 26, o.y + 10 + wing);
        ctx.lineTo(o.x + 34, o.y + 10);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.fillRect(o.x + 3, o.y + 10, 2, 2);
      }
    }
    // dino (original blocky design)
    const by = GROUND + s.y;
    ctx.fillStyle = mix([96, 85, 200], [167, 139, 250], n);
    const run = s.y === 0 ? (Math.floor(s.t * 12) % 2) : 2;
    if (s.ducking && s.y === 0) {
      ctx.fillRect(DX - 4, by - 26, 52, 20);
      ctx.fillRect(DX + 34, by - 34, 26, 16);
      ctx.fillStyle = '#fff';
      ctx.fillRect(DX + 50, by - 31, 4, 4);
      ctx.fillStyle = mix([96, 85, 200], [167, 139, 250], n);
      ctx.fillRect(DX + 4 + (run === 0 ? 0 : 20), by - 6, 7, 6);
      ctx.fillRect(DX + 24 - (run === 0 ? 0 : 20), by - 6, 7, 6);
    } else {
      ctx.fillRect(DX + 10, by - 48, 22, 30); // body
      ctx.fillRect(DX + 20, by - 62, 24, 18); // head
      ctx.fillRect(DX, by - 40, 12, 8); // tail
      ctx.fillRect(DX + 32, by - 38, 8, 4); // arm
      ctx.fillStyle = '#fff';
      ctx.fillRect(DX + 34, by - 58, 5, 5);
      ctx.fillStyle = '#111';
      ctx.fillRect(DX + 36, by - 56, 2, 2);
      ctx.fillStyle = mix([96, 85, 200], [167, 139, 250], n);
      ctx.fillRect(DX + 12, by - 18, 7, run === 0 ? 18 : 12);
      ctx.fillRect(DX + 23, by - 18, 7, run === 1 ? 18 : 12);
    }
    ctx.fillStyle = ink;
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(String(Math.floor(s.dist / 10)).padStart(5, '0'), W - 16, 28);
  }, [getCtx]);

  useEffect(() => {
    draw();
  }, [draw, status]);

  const hitbox = () => {
    const s = g.current;
    const by = GROUND + s.y;
    if (s.ducking && s.y === 0) return { x: DX, y: by - 32, w: 56, h: 30 };
    return { x: DX + 8, y: by - 60, w: 32, h: 58 };
  };

  useGameLoop((dt) => {
    const s = g.current;
    s.t += dt;
    s.speed = Math.min(950, s.speed + 9 * dt);
    const dx = s.speed * dt;
    s.dist += dx;
    // physics
    s.ducking = duckKey.current;
    s.vy += (s.ducking ? GRAV * 2 : GRAV) * dt;
    s.y += s.vy * dt;
    if (s.y > 0) {
      s.y = 0;
      s.vy = 0;
    }
    // spawning
    s.next -= dx;
    if (s.next <= 0) {
      const sc = s.dist / 10;
      if (sc > 250 && Math.random() < 0.3) {
        const lvl = [GROUND - 40, GROUND - 72, GROUND - 108][Math.floor(Math.random() * 3)];
        s.obs.push({ x: W + 20, y: lvl, w: 40, h: 22, kind: 'bird', n: 1 });
      } else {
        const n = 1 + Math.floor(Math.random() * (sc > 400 ? 3 : 2));
        const h = 34 + Math.random() * 22;
        s.obs.push({ x: W + 20, y: GROUND - h, w: 20 * n, h, kind: 'cactus', n });
      }
      s.next = Math.max(260, 300 + Math.random() * 380 + s.speed * 0.25);
    }
    for (const o of s.obs) o.x -= dx * (o.kind === 'bird' ? 1.08 : 1);
    s.obs = s.obs.filter((o) => o.x + o.w > -20);
    for (const c of s.clouds) {
      c.x -= dx * 0.2;
      if (c.x < -60) c.x = W + 60 + Math.random() * 100;
    }
    // collision
    const hb = hitbox();
    for (const o of s.obs) {
      const ox = o.x + 4, oy = o.y + 3, ow = o.w - 8, oh = o.h - 3;
      if (hb.x < ox + ow && hb.x + hb.w > ox && hb.y < oy + oh && hb.y + hb.h > oy) {
        s.dead = true;
        sfx.boom();
        setScore(Math.floor(s.dist / 10));
        setIsBest(submitBest(Math.floor(s.dist / 10)));
        setStatus('over');
        break;
      }
    }
    // day / night every 700 points
    const sc = Math.floor(s.dist / 10);
    const target = Math.floor(sc / 700) % 2 === 1 ? 1 : 0;
    s.night += (target - s.night) * Math.min(1, dt * 1.5);
    if (Math.floor(sc / 100) > s.lastMilestone) {
      s.lastMilestone = Math.floor(sc / 100);
      sfx.good();
    }
    if (Math.floor(s.t * 10) % 2 === 0) setScore(sc);
    draw();
  }, status === 'playing');

  const start = () => {
    g.current = init();
    setScore(0);
    setIsBest(false);
    setStatus('playing');
  };
  const jump = () => {
    if (status === 'ready' || status === 'over') return start();
    if (status === 'paused') return setStatus('playing');
    const s = g.current;
    if (s.y === 0 && !s.ducking) {
      s.vy = JUMP;
      sfx.click();
    }
  };
  const togglePause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  useAutoPause(() => setStatus((s) => (s === 'playing' ? 'paused' : s)));
  useKeyDown((e) => {
    if ([' ', 'ArrowUp', 'w', 'W'].includes(e.key)) {
      e.preventDefault();
      if (!e.repeat) jump();
    } else if (['ArrowDown', 's', 'S'].includes(e.key)) {
      e.preventDefault();
      duckKey.current = true;
    } else if (['p', 'P', 'Escape'].includes(e.key)) togglePause();
  });
  useKeyUp((e) => {
    if (['ArrowDown', 's', 'S'].includes(e.key)) duckKey.current = false;
  });

  return (
    <GameShell
      title="Dino Runner"
      sound
      width="wide"
      stats={[
        { label: 'Score', value: score, tone: 'accent' },
        { label: 'Best (session)', value: best ?? '—' },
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
          <li>The dino runs on its own. Press <kbd>Space</kbd>/<kbd>↑</kbd> or tap the top of the screen to jump over cacti.</li>
          <li>Hold <kbd>↓</kbd> (or touch and hold the lower half of the screen) to duck under flying critters, which appear after 250 points.</li>
          <li>Speed rises steadily. Day turns to night every 700 points.</li>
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
          const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
          if (status === 'playing' && e.clientY - r.top > r.height * 0.6) duckKey.current = true;
          else jump();
        }}
        onPointerUp={() => (duckKey.current = false)}
        onPointerCancel={() => (duckKey.current = false)}
        onPointerLeave={() => (duckKey.current = false)}
      >
        <canvas ref={ref} aria-label="Dino Runner" />
        {status === 'ready' && (
          <Overlay title="🦖 Dino Runner" subtitle="Jump the cacti, duck the critters.">
            <Button variant="primary" size="lg" onClick={start}>Run!</Button>
          </Overlay>
        )}
        {status === 'paused' && (
          <Overlay title="Paused">
            <Button variant="primary" onClick={togglePause}>Resume</Button>
            <Button onClick={start}>Restart</Button>
          </Overlay>
        )}
        {status === 'over' && (
          <Overlay title="Game over" subtitle={<>Score {score}{isBest && ' — new session best! 🎉'}</>}>
            <Button variant="primary" onClick={start}>Run again</Button>
          </Overlay>
        )}
      </div>
    </GameShell>
  );
}
