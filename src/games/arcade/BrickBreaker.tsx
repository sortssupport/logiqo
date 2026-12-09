import { useCallback, useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay } from '../../components/ui';
import { useAutoPause, useCanvas, useGameLoop, useKeyDown, useKeyUp } from '../../lib/hooks';
import { sfx } from '../../lib/sound';

const W = 480, H = 640, PY = 600, PH = 12, BR = 7;
const COLS = 10, BW = 44, BH = 18, GAP = 4, OX = 2, OY = 70;
const LEVELS: string[][] = [
  ['1111111111', '1111111111', '2222222222', '1111111111'],
  ['2.2.2.2.2.', '.2.2.2.2.2', '1111111111', '1.1.1.1.1.', '.1.1.1.1.1'],
  ['....33....', '...2222...', '..222222..', '.11111111.', '1111111111', '1111111111'],
  ['3333333333', '2........2', '2.111111.2', '2.1.33.1.2', '2.111111.2', '2........2', '3333333333'],
  ['3.3.3.3.3.', '2222222222', '3333333333', '1111111111', '2222222222', '.3.3.3.3.3', '1111111111'],
];
const COLORS = ['', '#60a5fa', '#f59e0b', '#ef4444'];
type Brick = { x: number; y: number; hp: number; max: number };
type Ball = { x: number; y: number; vx: number; vy: number; stuck: boolean };
type Power = { x: number; y: number; kind: 'W' | 'M' | 'S' | 'L' };
type Status = 'ready' | 'playing' | 'paused' | 'cleared' | 'over' | 'won';
const POWER_INFO = { W: ['#22c55e', 'Wide paddle'], M: ['#a855f7', 'Multi-ball'], S: ['#06b6d4', 'Slow ball'], L: ['#f43f5e', 'Extra life'] } as const;

function makeBricks(level: number): Brick[] {
  const out: Brick[] = [];
  LEVELS[level].forEach((row, r) =>
    row.split('').forEach((ch, c) => {
      const hp = Number(ch);
      if (hp > 0) out.push({ x: OX + c * (BW + GAP), y: OY + r * (BH + GAP), hp, max: hp });
    }),
  );
  return out;
}

function init(level = 0, lives = 3, score = 0) {
  return {
    level, lives, score,
    px: W / 2, pw: 90, wideT: 0, slowT: 0,
    balls: [{ x: W / 2, y: PY - BR - 1, vx: 0, vy: 0, stuck: true }] as Ball[],
    bricks: makeBricks(level),
    powers: [] as Power[],
    keys: { left: false, right: false },
    pointerX: null as number | null,
    done: false,
  };
}

export default function BrickBreaker() {
  const { ref, getCtx, toLocal } = useCanvas(W, H);
  const g = useRef(init());
  const [status, setStatus] = useState<Status>('ready');
  const [, force] = useState(0);
  const rerender = () => force((n) => n + 1);
  const hudT = useRef(0);

  const baseSpeed = () => 330 + g.current.level * 30;

  const draw = useCallback(() => {
    const ctx = getCtx();
    if (!ctx) return;
    const s = g.current;
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0b1023');
    bg.addColorStop(1, '#1a1240');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    for (const b of s.bricks) {
      ctx.fillStyle = COLORS[b.hp];
      ctx.globalAlpha = 0.55 + 0.45 * (b.hp / b.max);
      ctx.beginPath();
      ctx.roundRect(b.x, b.y, BW, BH, 4);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.fillRect(b.x + 3, b.y + 2, BW - 6, 3);
      if (b.max > 1) {
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.font = 'bold 11px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText(String(b.hp), b.x + BW / 2, b.y + 13);
      }
    }
    for (const p of s.powers) {
      ctx.fillStyle = POWER_INFO[p.kind][0];
      ctx.beginPath();
      ctx.roundRect(p.x - 16, p.y - 9, 32, 18, 9);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(p.kind, p.x, p.y + 4);
    }
    // paddle
    const pg = ctx.createLinearGradient(0, PY, 0, PY + PH);
    pg.addColorStop(0, '#c4b5fd');
    pg.addColorStop(1, '#7c5cff');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.roundRect(s.px - s.pw / 2, PY, s.pw, PH, 6);
    ctx.fill();
    // balls
    ctx.fillStyle = '#fff';
    for (const b of s.balls) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, BR, 0, Math.PI * 2);
      ctx.fill();
    }
    // HUD
    ctx.fillStyle = '#cbd5ff';
    ctx.font = 'bold 15px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText(`Level ${s.level + 1}`, 10, 26);
    ctx.textAlign = 'center';
    ctx.fillText(`Score ${s.score}`, W / 2, 26);
    ctx.textAlign = 'right';
    ctx.fillText('♥'.repeat(Math.max(0, s.lives)), W - 10, 26);
    const active = [s.wideT > 0 && `Wide ${Math.ceil(s.wideT)}s`, s.slowT > 0 && `Slow ${Math.ceil(s.slowT)}s`].filter(Boolean).join('  ');
    if (active) {
      ctx.textAlign = 'left';
      ctx.font = '12px system-ui';
      ctx.fillText(active, 10, 48);
    }
    if (s.balls.some((b) => b.stuck)) {
      ctx.textAlign = 'center';
      ctx.font = '14px system-ui';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('Press Space or tap to launch', W / 2, PY - 40);
    }
  }, [getCtx]);

  useEffect(() => {
    draw();
  }, [draw, status]);

  const launch = () => {
    const s = g.current;
    for (const b of s.balls)
      if (b.stuck) {
        const sp = baseSpeed();
        const a = (Math.random() - 0.5) * 0.8;
        b.vx = sp * Math.sin(a);
        b.vy = -sp * Math.cos(a);
        b.stuck = false;
      }
  };

  const loseLife = () => {
    const s = g.current;
    s.lives--;
    sfx.bad();
    s.powers = [];
    s.wideT = 0;
    s.slowT = 0;
    s.pw = 90;
    if (s.lives <= 0) {
      s.done = true;
      sfx.lose();
      setStatus('over');
    } else s.balls = [{ x: s.px, y: PY - BR - 1, vx: 0, vy: 0, stuck: true }];
    rerender();
  };

  useGameLoop((dt) => {
    const s = g.current;
    if (s.done) return;
    // paddle movement
    const pspeed = 620;
    if (s.keys.left) s.px -= pspeed * dt;
    if (s.keys.right) s.px += pspeed * dt;
    if (s.pointerX !== null) s.px += (s.pointerX - s.px) * Math.min(1, dt * 25);
    s.wideT = Math.max(0, s.wideT - dt);
    s.slowT = Math.max(0, s.slowT - dt);
    s.pw += ((s.wideT > 0 ? 140 : 90) - s.pw) * Math.min(1, dt * 8);
    s.px = Math.max(s.pw / 2, Math.min(W - s.pw / 2, s.px));
    const factor = s.slowT > 0 ? 0.65 : 1;
    // balls
    for (const b of s.balls) {
      if (b.stuck) {
        b.x = s.px;
        b.y = PY - BR - 1;
        continue;
      }
      const dist = Math.hypot(b.vx, b.vy) * factor * dt;
      const steps = Math.max(1, Math.ceil(dist / 4));
      for (let i = 0; i < steps; i++) {
        const px = b.x, py = b.y;
        b.x += (b.vx * factor * dt) / steps;
        b.y += (b.vy * factor * dt) / steps;
        if (b.x < BR) { b.x = BR; b.vx = Math.abs(b.vx); sfx.hit(); }
        if (b.x > W - BR) { b.x = W - BR; b.vx = -Math.abs(b.vx); sfx.hit(); }
        if (b.y < BR) { b.y = BR; b.vy = Math.abs(b.vy); sfx.hit(); }
        // paddle
        if (b.vy > 0 && b.y + BR >= PY && b.y + BR <= PY + PH + 8 && b.x > s.px - s.pw / 2 - BR && b.x < s.px + s.pw / 2 + BR) {
          const rel = Math.max(-1, Math.min(1, (b.x - s.px) / (s.pw / 2)));
          const ang = rel * (Math.PI / 3);
          const sp = Math.min(baseSpeed() * 1.5, Math.hypot(b.vx, b.vy) * 1.015);
          b.vx = sp * Math.sin(ang);
          b.vy = -sp * Math.cos(ang);
          b.y = PY - BR;
          sfx.click();
        }
        // bricks
        for (let k = 0; k < s.bricks.length; k++) {
          const br = s.bricks[k];
          const cx = Math.max(br.x, Math.min(b.x, br.x + BW));
          const cy = Math.max(br.y, Math.min(b.y, br.y + BH));
          if ((b.x - cx) ** 2 + (b.y - cy) ** 2 <= BR * BR) {
            const wasOutsideX = px < br.x || px > br.x + BW;
            const wasOutsideY = py < br.y || py > br.y + BH;
            if (wasOutsideY || !wasOutsideX) b.vy = -b.vy;
            if (wasOutsideX && !wasOutsideY) b.vx = -b.vx;
            b.x = px;
            b.y = py;
            br.hp--;
            s.score += 10;
            if (br.hp <= 0) {
              s.score += 20 * br.max;
              s.bricks.splice(k, 1);
              sfx.pop();
              if (Math.random() < 0.16) {
                const kinds: Power['kind'][] = ['W', 'M', 'S', 'W', 'M', 'L'];
                s.powers.push({ x: br.x + BW / 2, y: br.y + BH / 2, kind: kinds[Math.floor(Math.random() * kinds.length)] });
              }
            } else sfx.hit();
            break;
          }
        }
      }
    }
    // keep vertical speed from going too flat
    for (const b of s.balls) if (!b.stuck && Math.abs(b.vy) < 90) b.vy = b.vy < 0 ? -90 : 90;
    s.balls = s.balls.filter((b) => b.y - BR < H);
    // power-ups
    for (const p of s.powers) p.y += 150 * dt;
    s.powers = s.powers.filter((p) => {
      if (p.y + 9 >= PY && p.y - 9 <= PY + PH && Math.abs(p.x - s.px) < s.pw / 2 + 16) {
        sfx.good();
        if (p.kind === 'W') s.wideT = 12;
        if (p.kind === 'S') s.slowT = 10;
        if (p.kind === 'L') s.lives++;
        if (p.kind === 'M') {
          const src = s.balls.find((b) => !b.stuck) ?? s.balls[0];
          if (src) {
            const sp = Math.hypot(src.vx, src.vy) || baseSpeed();
            for (const a of [-0.5, 0.5]) s.balls.push({ x: src.x, y: src.y, vx: sp * Math.sin(a), vy: -sp * Math.cos(a), stuck: false });
          }
        }
        return false;
      }
      return p.y < H + 20;
    });
    hudT.current += dt;
    if (hudT.current > 0.2) {
      hudT.current = 0;
      rerender();
    }
    if (s.balls.length === 0) loseLife();
    else if (s.bricks.length === 0) {
      s.done = true;
      sfx.win();
      setStatus(s.level + 1 >= LEVELS.length ? 'won' : 'cleared');
      rerender();
    }
    draw();
  }, status === 'playing');

  const newGame = () => {
    g.current = init();
    setStatus('playing');
    rerender();
  };
  const nextLevel = () => {
    const s = g.current;
    g.current = init(s.level + 1, s.lives, s.score);
    setStatus('playing');
    rerender();
  };
  const togglePause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  useAutoPause(() => setStatus((s) => (s === 'playing' ? 'paused' : s)));

  useKeyDown((e) => {
    const s = g.current;
    if (['ArrowLeft', 'a', 'A'].includes(e.key)) { s.keys.left = true; s.pointerX = null; e.preventDefault(); }
    else if (['ArrowRight', 'd', 'D'].includes(e.key)) { s.keys.right = true; s.pointerX = null; e.preventDefault(); }
    else if (e.key === ' ') {
      e.preventDefault();
      if (status === 'playing') launch();
      else if (status === 'ready' || status === 'over' || status === 'won') newGame();
      else if (status === 'cleared') nextLevel();
      else if (status === 'paused') togglePause();
    } else if (['p', 'P', 'Escape'].includes(e.key)) togglePause();
  });
  useKeyUp((e) => {
    const s = g.current;
    if (['ArrowLeft', 'a', 'A'].includes(e.key)) s.keys.left = false;
    if (['ArrowRight', 'd', 'D'].includes(e.key)) s.keys.right = false;
  });

  const s = g.current;
  return (
    <GameShell
      title="Brick Breaker"
      sound
      width="narrow"
      stats={[
        { label: 'Score', value: s.score, tone: 'accent' },
        { label: 'Level', value: `${s.level + 1}/${LEVELS.length}` },
        { label: 'Lives', value: s.lives, tone: s.lives <= 1 ? 'bad' : undefined },
      ]}
      toolbar={
        <div className="row" style={{ marginLeft: 'auto' }}>
          <Button onClick={togglePause} disabled={status !== 'playing' && status !== 'paused'}>
            {status === 'paused' ? '▶ Resume' : '⏸ Pause'}
          </Button>
          <Button onClick={newGame}>↻ Restart</Button>
        </div>
      }
      instructions={
        <ul>
          <li>Move the paddle with <kbd>←</kbd>/<kbd>→</kbd> (or <kbd>A</kbd>/<kbd>D</kbd>), the mouse, or by dragging on touch screens.</li>
          <li><kbd>Space</kbd>, click or tap launches the ball.</li>
          <li>Blue bricks take 1 hit, orange 2 and red 3. Clear every brick to finish the level — there are {LEVELS.length} levels.</li>
          <li>Catch falling capsules: <b>W</b> wide paddle, <b>M</b> multi-ball, <b>S</b> slow ball, <b>L</b> extra life.</li>
          <li>You have 3 lives. <kbd>P</kbd> pauses.</li>
        </ul>
      }
    >
      <div
        className="stage"
        style={{ aspectRatio: `${W} / ${H}`, maxWidth: 480 }}
        onPointerMove={(e) => {
          if (status !== 'playing') return;
          g.current.pointerX = toLocal(e.clientX, e.clientY).x;
        }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          if (status !== 'playing') return;
          g.current.pointerX = toLocal(e.clientX, e.clientY).x;
          launch();
        }}
      >
        <canvas ref={ref} aria-label="Brick Breaker" />
        {status === 'ready' && (
          <Overlay title="🧱 Brick Breaker" subtitle={`${LEVELS.length} levels · 3 lives · power-ups`}>
            <Button variant="primary" size="lg" onClick={newGame}>Start</Button>
          </Overlay>
        )}
        {status === 'paused' && (
          <Overlay title="Paused">
            <Button variant="primary" onClick={togglePause}>Resume</Button>
            <Button onClick={newGame}>Restart</Button>
          </Overlay>
        )}
        {status === 'cleared' && (
          <Overlay title={`Level ${s.level + 1} cleared!`} subtitle={`Score ${s.score}`}>
            <Button variant="primary" onClick={nextLevel}>Next level →</Button>
          </Overlay>
        )}
        {status === 'won' && (
          <Overlay title="🏆 You beat every level!" subtitle={`Final score ${s.score} with ${s.lives} lives left`}>
            <Button variant="primary" onClick={newGame}>Play again</Button>
          </Overlay>
        )}
        {status === 'over' && (
          <Overlay title="Game over" subtitle={`Reached level ${s.level + 1} · Score ${s.score}`}>
            <Button variant="primary" onClick={newGame}>Try again</Button>
          </Overlay>
        )}
      </div>
    </GameShell>
  );
}
