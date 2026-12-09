import { useCallback, useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay, Segmented } from '../../components/ui';
import { useAutoPause, useCanvas, useGameLoop, useKeyDown, useKeyUp } from '../../lib/hooks';
import { sfx } from '../../lib/sound';

const W = 800, H = 500, PW = 12, PH = 90, BR = 8, MARGIN = 24;
type Mode = 'cpu' | 'pvp';
type Diff = 'Easy' | 'Medium' | 'Hard';
type Status = 'setup' | 'playing' | 'paused' | 'over';
const CPU: Record<Diff, { speed: number; error: number; react: number }> = {
  Easy: { speed: 260, error: 60, react: 0.35 },
  Medium: { speed: 380, error: 30, react: 0.5 },
  Hard: { speed: 540, error: 10, react: 0.75 },
};

function init() {
  return { ly: H / 2, ry: H / 2, bx: W / 2, by: H / 2, vx: 0, vy: 0, serveT: 1, serveDir: Math.random() < 0.5 ? 1 : -1, ls: 0, rs: 0, keys: {} as Record<string, boolean>, touches: new Map<number, { side: 'l' | 'r'; y: number }>(), aiOffset: 0, done: false };
}

export default function Pong() {
  const { ref, getCtx, toLocal } = useCanvas(W, H);
  const g = useRef(init());
  const [status, setStatus] = useState<Status>('setup');
  const [mode, setMode] = useState<Mode>('cpu');
  const [diff, setDiff] = useState<Diff>('Medium');
  const [target, setTarget] = useState(7);
  const [score, setScore] = useState({ l: 0, r: 0 });
  const [winner, setWinner] = useState('');

  const draw = useCallback(() => {
    const ctx = getCtx();
    if (!ctx) return;
    const s = g.current;
    ctx.fillStyle = '#0a0f1f';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.setLineDash([10, 12]);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W / 2, 0);
    ctx.lineTo(W / 2, H);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.font = 'bold 72px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(String(s.ls), W / 2 - 90, 90);
    ctx.fillText(String(s.rs), W / 2 + 90, 90);
    ctx.fillStyle = '#60a5fa';
    ctx.beginPath();
    ctx.roundRect(MARGIN, s.ly - PH / 2, PW, PH, 6);
    ctx.fill();
    ctx.fillStyle = '#f472b6';
    ctx.beginPath();
    ctx.roundRect(W - MARGIN - PW, s.ry - PH / 2, PW, PH, 6);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(s.bx, s.by, BR, 0, Math.PI * 2);
    ctx.fill();
    if (s.serveT > 0 && status === 'playing') {
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.font = '16px system-ui';
      ctx.fillText('Get ready…', W / 2, H - 30);
    }
  }, [getCtx, status]);

  useEffect(() => {
    draw();
  }, [draw, status]);

  const serve = () => {
    const s = g.current;
    s.bx = W / 2;
    s.by = H / 2;
    s.vx = 0;
    s.vy = 0;
    s.serveT = 1;
  };

  useGameLoop((dt) => {
    const s = g.current;
    if (s.done) return;
    const ps = 460;
    // left paddle: W/S (and arrows in cpu mode) + touch
    let lMove = 0, rMove = 0;
    if (s.keys['w'] || (mode === 'cpu' && s.keys['ArrowUp'])) lMove -= 1;
    if (s.keys['s'] || (mode === 'cpu' && s.keys['ArrowDown'])) lMove += 1;
    if (mode === 'pvp') {
      if (s.keys['ArrowUp']) rMove -= 1;
      if (s.keys['ArrowDown']) rMove += 1;
    }
    s.ly += lMove * ps * dt;
    s.ry += rMove * ps * dt;
    for (const t of s.touches.values()) {
      if (t.side === 'l' || mode === 'cpu') s.ly += (t.y - s.ly) * Math.min(1, dt * 18);
      else s.ry += (t.y - s.ry) * Math.min(1, dt * 18);
    }
    if (mode === 'cpu') {
      const c = CPU[diff];
      const tracking = s.vx > 0 && s.bx > W * (1 - c.react);
      const goal = tracking ? s.by + s.aiOffset : H / 2;
      const d = goal - s.ry;
      s.ry += Math.sign(d) * Math.min(Math.abs(d), c.speed * dt);
    }
    s.ly = Math.max(PH / 2, Math.min(H - PH / 2, s.ly));
    s.ry = Math.max(PH / 2, Math.min(H - PH / 2, s.ry));
    // serve
    if (s.serveT > 0) {
      s.serveT -= dt;
      if (s.serveT <= 0) {
        const a = (Math.random() - 0.5) * 0.8;
        s.vx = Math.cos(a) * 360 * s.serveDir;
        s.vy = Math.sin(a) * 360;
        s.aiOffset = (Math.random() - 0.5) * 2 * CPU[diff].error;
      }
      draw();
      return;
    }
    const steps = Math.ceil((Math.hypot(s.vx, s.vy) * dt) / 6);
    for (let i = 0; i < steps; i++) {
      s.bx += (s.vx * dt) / steps;
      s.by += (s.vy * dt) / steps;
      if (s.by < BR) { s.by = BR; s.vy = Math.abs(s.vy); sfx.hit(); }
      if (s.by > H - BR) { s.by = H - BR; s.vy = -Math.abs(s.vy); sfx.hit(); }
      const hitPaddle = (py: number, side: -1 | 1) => {
        const rel = Math.max(-1, Math.min(1, (s.by - py) / (PH / 2)));
        const sp = Math.min(900, Math.hypot(s.vx, s.vy) * 1.06);
        const ang = rel * (Math.PI / 3.2);
        s.vx = Math.cos(ang) * sp * side;
        s.vy = Math.sin(ang) * sp;
        s.aiOffset = (Math.random() - 0.5) * 2 * CPU[diff].error;
        sfx.click();
      };
      if (s.vx < 0 && s.bx - BR <= MARGIN + PW && s.bx - BR >= MARGIN - 6 && Math.abs(s.by - s.ly) <= PH / 2 + BR) {
        s.bx = MARGIN + PW + BR;
        hitPaddle(s.ly, 1);
      }
      if (s.vx > 0 && s.bx + BR >= W - MARGIN - PW && s.bx + BR <= W - MARGIN + 6 && Math.abs(s.by - s.ry) <= PH / 2 + BR) {
        s.bx = W - MARGIN - PW - BR;
        hitPaddle(s.ry, -1);
      }
    }
    if (s.bx < -BR || s.bx > W + BR) {
      const leftScored = s.bx > W;
      if (leftScored) s.ls++;
      else s.rs++;
      s.serveDir = leftScored ? -1 : 1;
      setScore({ l: s.ls, r: s.rs });
      if (s.ls >= target || s.rs >= target) {
        s.done = true;
        const leftWon = s.ls >= target;
        setWinner(mode === 'cpu' ? (leftWon ? 'You win! 🎉' : 'The computer wins') : leftWon ? 'Player 1 (blue) wins! 🎉' : 'Player 2 (pink) wins! 🎉');
        if (mode === 'cpu' && !leftWon) sfx.lose();
        else sfx.win();
        setStatus('over');
      } else {
        sfx.pop();
        serve();
      }
    }
    draw();
  }, status === 'playing');

  const start = () => {
    g.current = init();
    setScore({ l: 0, r: 0 });
    setWinner('');
    setStatus('playing');
  };
  const togglePause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  useAutoPause(() => setStatus((s) => (s === 'playing' ? 'paused' : s)));
  const norm = (k: string) => (k.length === 1 ? k.toLowerCase() : k);
  useKeyDown((e) => {
    const k = norm(e.key);
    if (['ArrowUp', 'ArrowDown', 'w', 's'].includes(k)) {
      e.preventDefault();
      g.current.keys[k] = true;
    } else if (k === ' ' || k === 'p' || k === 'Escape') {
      e.preventDefault();
      if (status === 'playing' || status === 'paused') togglePause();
    }
  });
  useKeyUp((e) => {
    g.current.keys[norm(e.key)] = false;
  });

  const touch = (e: React.PointerEvent, end = false) => {
    if (status !== 'playing') return;
    const s = g.current;
    if (end) return void s.touches.delete(e.pointerId);
    if (e.pointerType === 'mouse' && e.buttons === 0 && e.type !== 'pointermove') return;
    const p = toLocal(e.clientX, e.clientY);
    const existing = s.touches.get(e.pointerId);
    s.touches.set(e.pointerId, { side: existing?.side ?? (p.x < W / 2 ? 'l' : 'r'), y: p.y });
  };

  const setupOpen = status === 'setup' || status === 'over';
  return (
    <GameShell
      title="Pong"
      sound
      width="wide"
      stats={[
        { label: mode === 'cpu' ? 'You' : 'Player 1', value: score.l, tone: 'accent' },
        { label: mode === 'cpu' ? `CPU (${diff})` : 'Player 2', value: score.r },
        { label: 'First to', value: target },
      ]}
      toolbar={
        <>
          <Segmented label="Mode" options={[{ value: 'cpu' as Mode, label: 'vs Computer' }, { value: 'pvp' as Mode, label: '2 Players' }]} value={mode} onChange={setMode} disabled={!setupOpen} />
          {mode === 'cpu' && <Segmented label="CPU" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} disabled={!setupOpen} />}
          <Segmented label="Win at" options={[3, 5, 7, 11] as const} value={target} onChange={(v) => setTarget(v)} disabled={!setupOpen} />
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
          <li><b>vs Computer:</b> move your (blue, left) paddle with <kbd>W</kbd>/<kbd>S</kbd> or <kbd>↑</kbd>/<kbd>↓</kbd>, or by dragging anywhere on touch screens.</li>
          <li><b>2 Players:</b> Player 1 uses <kbd>W</kbd>/<kbd>S</kbd>, Player 2 uses <kbd>↑</kbd>/<kbd>↓</kbd>. On touch screens each player drags on their own half.</li>
          <li>Where the ball hits your paddle sets its bounce angle; the ball speeds up on every hit.</li>
          <li>First to the chosen score wins. <kbd>Space</kbd>/<kbd>P</kbd> pauses.</li>
        </ul>
      }
    >
      <div
        className="stage"
        style={{ aspectRatio: `${W} / ${H}` }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
          touch(e);
        }}
        onPointerMove={(e) => {
          if (g.current.touches.has(e.pointerId) || e.pointerType === 'mouse') touch(e);
        }}
        onPointerUp={(e) => touch(e, true)}
        onPointerCancel={(e) => touch(e, true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && touch(e, true)}
      >
        <canvas ref={ref} aria-label="Pong court" />
        {status === 'setup' && (
          <Overlay title="🏓 Pong" subtitle={mode === 'cpu' ? `You vs the ${diff} computer, first to ${target}.` : `Two players on one device, first to ${target}.`}>
            <Button variant="primary" size="lg" onClick={start}>Start match</Button>
          </Overlay>
        )}
        {status === 'paused' && (
          <Overlay title="Paused">
            <Button variant="primary" onClick={togglePause}>Resume</Button>
            <Button onClick={start}>Restart</Button>
          </Overlay>
        )}
        {status === 'over' && (
          <Overlay title={winner} subtitle={`Final score ${score.l} – ${score.r}`}>
            <Button variant="primary" onClick={start}>Rematch</Button>
            <Button onClick={() => setStatus('setup')}>Change settings</Button>
          </Overlay>
        )}
      </div>
    </GameShell>
  );
}
