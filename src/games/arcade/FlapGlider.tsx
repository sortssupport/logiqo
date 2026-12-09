import { useCallback, useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay } from '../../components/ui';
import { useAutoPause, useCanvas, useGameLoop, useKeyDown, useSessionBest } from '../../lib/hooks';
import { sfx } from '../../lib/sound';

const W = 400, H = 600, GROUND = 540;
const GRAVITY = 1500, FLAP = -430, BIRD_X = 110, R = 15, PIPE_W = 64;
type Status = 'ready' | 'playing' | 'paused' | 'over';
type Pipe = { x: number; gapY: number; gap: number; passed: boolean };

function init() {
  return { y: H / 2 - 40, vy: 0, pipes: [] as Pipe[], dist: 0, nextPipe: 260, score: 0, t: 0, groundX: 0, dead: false };
}

export default function FlapGlider() {
  const { ref, getCtx } = useCanvas(W, H);
  const g = useRef(init());
  const [status, setStatus] = useState<Status>('ready');
  const [score, setScore] = useState(0);
  const [best, submitBest] = useSessionBest('flap');
  const [isBest, setIsBest] = useState(false);

  const speed = () => Math.min(270, 160 + g.current.score * 4);
  const gapSize = () => Math.max(125, 175 - g.current.score * 2);

  const draw = useCallback(() => {
    const ctx = getCtx();
    if (!ctx) return;
    const s = g.current;
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#1b1446');
    sky.addColorStop(0.6, '#7a3b8f');
    sky.addColorStop(1, '#f29e6d');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
    // distant dunes
    ctx.fillStyle = 'rgba(40,20,70,0.55)';
    ctx.beginPath();
    ctx.moveTo(0, GROUND);
    for (let x = 0; x <= W; x += 10) ctx.lineTo(x, GROUND - 60 - Math.sin((x + s.dist * 0.2) / 60) * 25);
    ctx.lineTo(W, GROUND);
    ctx.fill();
    // pillars (crystal columns)
    for (const p of s.pipes) {
      const top = p.gapY - p.gap / 2, bot = p.gapY + p.gap / 2;
      const grad = ctx.createLinearGradient(p.x, 0, p.x + PIPE_W, 0);
      grad.addColorStop(0, '#2dd4bf');
      grad.addColorStop(0.5, '#a5f3fc');
      grad.addColorStop(1, '#0e7490');
      ctx.fillStyle = grad;
      ctx.fillRect(p.x, 0, PIPE_W, top);
      ctx.fillRect(p.x, bot, PIPE_W, GROUND - bot);
      ctx.fillStyle = '#ecfeff';
      ctx.beginPath();
      ctx.moveTo(p.x - 6, top);
      ctx.lineTo(p.x + PIPE_W + 6, top);
      ctx.lineTo(p.x + PIPE_W / 2, top + 16);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(p.x - 6, bot);
      ctx.lineTo(p.x + PIPE_W + 6, bot);
      ctx.lineTo(p.x + PIPE_W / 2, bot - 16);
      ctx.closePath();
      ctx.fill();
    }
    // ground
    ctx.fillStyle = '#3b1f4f';
    ctx.fillRect(0, GROUND, W, H - GROUND);
    ctx.fillStyle = '#5b2f70';
    for (let x = -((s.groundX) % 30); x < W; x += 30) ctx.fillRect(x, GROUND, 15, 8);
    // bird
    const tilt = Math.max(-0.5, Math.min(1.2, s.vy / 500));
    ctx.save();
    ctx.translate(BIRD_X, s.y);
    ctx.rotate(tilt);
    ctx.fillStyle = '#14b8a6';
    ctx.beginPath();
    ctx.ellipse(0, 0, R + 3, R, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5eead4';
    const flap = Math.sin(s.t * 25) * 6;
    ctx.beginPath();
    ctx.ellipse(-4, 2 + flap * 0.4, 9, 5 + Math.abs(flap) * 0.4, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(8, -5, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(9.5, -5, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fb923c';
    ctx.beginPath();
    ctx.moveTo(15, -1);
    ctx.lineTo(25, 3);
    ctx.lineTo(15, 6);
    ctx.fill();
    ctx.restore();
    // score
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 44px system-ui';
    ctx.textAlign = 'center';
    ctx.strokeStyle = 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 6;
    ctx.strokeText(String(s.score), W / 2, 70);
    ctx.fillText(String(s.score), W / 2, 70);
  }, [getCtx]);

  useEffect(() => {
    draw();
  }, [draw, status]);

  const die = () => {
    const s = g.current;
    if (s.dead) return;
    s.dead = true;
    sfx.boom();
    setIsBest(submitBest(s.score));
    setStatus('over');
  };

  useGameLoop((dt) => {
    const s = g.current;
    s.t += dt;
    s.vy += GRAVITY * dt;
    s.y += s.vy * dt;
    const v = speed();
    s.dist += v * dt;
    s.groundX += v * dt;
    s.nextPipe -= v * dt;
    if (s.nextPipe <= 0) {
      const gap = gapSize();
      s.pipes.push({ x: W + 10, gap, gapY: 90 + gap / 2 + Math.random() * (GROUND - 180 - gap), passed: false });
      s.nextPipe = 215 + Math.random() * 40;
    }
    for (const p of s.pipes) {
      p.x -= v * dt;
      if (!p.passed && p.x + PIPE_W < BIRD_X - R) {
        p.passed = true;
        s.score++;
        setScore(s.score);
        sfx.good();
      }
      // collision: circle vs rectangles
      if (BIRD_X + R - 3 > p.x && BIRD_X - R + 3 < p.x + PIPE_W) {
        if (s.y - R + 3 < p.gapY - p.gap / 2 || s.y + R - 3 > p.gapY + p.gap / 2) die();
      }
    }
    s.pipes = s.pipes.filter((p) => p.x > -PIPE_W - 10);
    if (s.y + R >= GROUND) {
      s.y = GROUND - R;
      die();
    }
    if (s.y - R < 0) {
      s.y = R;
      s.vy = 0;
    }
    draw();
  }, status === 'playing');

  const start = () => {
    g.current = init();
    g.current.vy = FLAP;
    setScore(0);
    setIsBest(false);
    setStatus('playing');
  };
  const flap = () => {
    if (status === 'playing') {
      g.current.vy = FLAP;
      sfx.click();
    } else if (status === 'ready' || status === 'over') start();
    else if (status === 'paused') setStatus('playing');
  };
  const togglePause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  useAutoPause(() => setStatus((s) => (s === 'playing' ? 'paused' : s)));
  useKeyDown((e) => {
    if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      e.preventDefault();
      if (!e.repeat) flap();
    } else if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') togglePause();
  });

  return (
    <GameShell
      title="Flap Glider"
      sound
      width="narrow"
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
          <li>Press <kbd>Space</kbd>, <kbd>↑</kbd>, click or tap to flap upward. Gravity pulls you down.</li>
          <li>Fly through the gaps between crystal pillars. Each pillar passed scores 1 point.</li>
          <li>Pillars move faster and gaps shrink as your score rises.</li>
          <li>Touching a pillar or the ground ends the run. <kbd>P</kbd> pauses.</li>
        </ul>
      }
    >
      <div
        className="stage"
        style={{ aspectRatio: `${W} / ${H}`, maxWidth: 420 }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          e.preventDefault();
          flap();
        }}
      >
        <canvas ref={ref} aria-label="Flap Glider" />
        {status === 'ready' && (
          <Overlay title="🐦 Flap Glider" subtitle="Tap, click or press Space to flap.">
            <Button variant="primary" size="lg" onClick={start}>
              Start
            </Button>
          </Overlay>
        )}
        {status === 'paused' && (
          <Overlay title="Paused">
            <Button variant="primary" onClick={togglePause}>Resume</Button>
            <Button onClick={start}>Restart</Button>
          </Overlay>
        )}
        {status === 'over' && (
          <Overlay title="Crashed!" subtitle={<>Score {score}{isBest && ' — new session best! 🎉'}</>}>
            <Button variant="primary" onClick={start}>Fly again</Button>
          </Overlay>
        )}
      </div>
    </GameShell>
  );
}
