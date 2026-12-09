import { useCallback, useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay, Segmented } from '../../components/ui';
import { useAutoPause, useCanvas, useGameLoop, useKeyDown, useSessionBest } from '../../lib/hooks';
import { sfx } from '../../lib/sound';

const W = 800, H = 560, GRAV = 820;
type Status = 'ready' | 'playing' | 'paused' | 'over';
type Mode = 'classic' | 'timed';
type Kind = 'apple' | 'orange' | 'melon' | 'kiwi' | 'lemon' | 'plum' | 'star' | 'bomb';
const FRUIT: Record<Exclude<Kind, 'bomb'>, { r: number; skin: string; flesh: string; pts: number }> = {
  apple: { r: 28, skin: '#dc2626', flesh: '#fef3c7', pts: 1 },
  orange: { r: 28, skin: '#f97316', flesh: '#fdba74', pts: 1 },
  melon: { r: 40, skin: '#15803d', flesh: '#f43f5e', pts: 1 },
  kiwi: { r: 22, skin: '#78350f', flesh: '#84cc16', pts: 2 },
  lemon: { r: 24, skin: '#facc15', flesh: '#fef08a', pts: 2 },
  plum: { r: 22, skin: '#7e22ce', flesh: '#fbbf24', pts: 3 },
  star: { r: 22, skin: '#fde047', flesh: '#fff7ae', pts: 5 },
};
type Obj = { x: number; y: number; vx: number; vy: number; r: number; kind: Kind; rot: number; vr: number; sliced: boolean };
type Half = { x: number; y: number; vx: number; vy: number; r: number; kind: Kind; rot: number; vr: number; side: 1 | -1; life: number };
type Drop = { x: number; y: number; vx: number; vy: number; life: number; color: string };
type Popup = { x: number; y: number; text: string; life: number; color: string };

function init() {
  return { objs: [] as Obj[], halves: [] as Half[], drops: [] as Drop[], popups: [] as Popup[], trail: [] as { x: number; y: number; t: number }[], nextWave: 0.6, time: 0, score: 0, lives: 3, combo: 0, lastSlice: -1, sliced: 0, missed: 0, bombs: 0, bestCombo: 0, last: null as null | { x: number; y: number }, down: false, dead: false };
}
type GS = ReturnType<typeof init>;

function segCircle(ax: number, ay: number, bx: number, by: number, cx: number, cy: number, r: number) {
  const dx = bx - ax, dy = by - ay;
  const l2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((cx - ax) * dx + (cy - ay) * dy) / l2));
  const px = ax + t * dx, py = ay + t * dy;
  return (px - cx) ** 2 + (py - cy) ** 2 <= r * r;
}

function drawStar(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath();
}

function drawObj(ctx: CanvasRenderingContext2D, o: { kind: Kind; r: number }, t: number) {
  if (o.kind === 'bomb') {
    ctx.fillStyle = '#1f2937';
    ctx.beginPath(); ctx.arc(0, 0, o.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4b5563';
    ctx.beginPath(); ctx.arc(-o.r * 0.35, -o.r * 0.35, o.r * 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#6b7280';
    ctx.fillRect(-4, -o.r - 8, 8, 10);
    ctx.fillStyle = Math.sin(t * 30) > 0 ? '#fbbf24' : '#ef4444';
    ctx.beginPath(); ctx.arc(0, -o.r - 10, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-8, -4); ctx.lineTo(8, 8); ctx.moveTo(8, -4); ctx.lineTo(-8, 8); ctx.stroke();
    return;
  }
  const f = FRUIT[o.kind];
  ctx.fillStyle = f.skin;
  if (o.kind === 'star') { drawStar(ctx, o.r); ctx.fill(); return; }
  ctx.beginPath();
  if (o.kind === 'lemon') ctx.ellipse(0, 0, o.r * 1.2, o.r * 0.9, 0, 0, Math.PI * 2);
  else ctx.arc(0, 0, o.r, 0, Math.PI * 2);
  ctx.fill();
  if (o.kind === 'melon') {
    ctx.strokeStyle = '#166534'; ctx.lineWidth = 5;
    for (const k of [-0.5, 0, 0.5]) { ctx.beginPath(); ctx.ellipse(0, 0, o.r * Math.abs(k) + 2, o.r - 2, 0, 0, Math.PI * 2); ctx.stroke(); }
  }
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.beginPath(); ctx.arc(-o.r * 0.35, -o.r * 0.35, o.r * 0.25, 0, Math.PI * 2); ctx.fill();
  if (o.kind === 'apple' || o.kind === 'plum') {
    ctx.fillStyle = '#65a30d';
    ctx.beginPath(); ctx.ellipse(6, -o.r - 2, 8, 4, -0.5, 0, Math.PI * 2); ctx.fill();
  }
}

export default function FruitSlicer() {
  const { ref, getCtx, toLocal } = useCanvas(W, H);
  const g = useRef(init());
  const [mode, setMode] = useState<Mode>('classic');
  const [status, setStatus] = useState<Status>('ready');
  const [hud, setHud] = useState({ score: 0, lives: 3, time: 0, combo: 0 });
  const [best, submitBest] = useSessionBest('fruit-' + mode);
  const [summary, setSummary] = useState<{ score: number; sliced: number; missed: number; bombs: number; bestCombo: number } | null>(null);
  const hudT = useRef(0);
  const TIME_LIMIT = 60;

  const draw = useCallback(() => {
    const ctx = getCtx();
    if (!ctx) return;
    const s = g.current;
    const bg = ctx.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, W * 0.7);
    bg.addColorStop(0, '#5b3a1f');
    bg.addColorStop(1, '#2a1a0d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(0,0,0,0.18)';
    ctx.lineWidth = 2;
    for (let y = 40; y < H; y += 70) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y + 8); ctx.stroke(); }
    for (const d of s.drops) { ctx.globalAlpha = Math.max(0, d.life); ctx.fillStyle = d.color; ctx.beginPath(); ctx.arc(d.x, d.y, 3, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;
    for (const h of s.halves) {
      ctx.save();
      ctx.translate(h.x, h.y);
      ctx.rotate(h.rot);
      ctx.beginPath();
      ctx.rect(h.side < 0 ? -h.r - 4 : 0, -h.r - 14, h.r + 4, h.r * 2 + 28);
      ctx.clip();
      drawObj(ctx, h, s.time);
      if (h.kind !== 'bomb') {
        ctx.fillStyle = FRUIT[h.kind as Exclude<Kind, 'bomb'>].flesh;
        ctx.fillRect(-2, -h.r * 0.85, 4, h.r * 1.7);
      }
      ctx.restore();
    }
    for (const o of s.objs) {
      ctx.save();
      ctx.translate(o.x, o.y);
      ctx.rotate(o.rot);
      drawObj(ctx, o, s.time);
      ctx.restore();
    }
    // blade trail
    const now = s.time;
    const pts = s.trail.filter((p) => now - p.t < 0.15);
    if (pts.length > 1) {
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineCap = 'round';
      for (let i = 1; i < pts.length; i++) {
        ctx.lineWidth = 2 + (i / pts.length) * 6;
        ctx.beginPath();
        ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
        ctx.lineTo(pts[i].x, pts[i].y);
        ctx.stroke();
      }
    }
    for (const p of s.popups) {
      ctx.globalAlpha = Math.min(1, p.life * 2);
      ctx.fillStyle = p.color;
      ctx.font = 'bold 26px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(p.text, p.x, p.y);
    }
    ctx.globalAlpha = 1;
  }, [getCtx]);

  useEffect(() => {
    draw();
  }, [draw, status]);

  const finish = (s: GS) => {
    if (s.dead) return;
    s.dead = true;
    submitBest(s.score);
    sfx.lose();
    setSummary({ score: s.score, sliced: s.sliced, missed: s.missed, bombs: s.bombs, bestCombo: s.bestCombo });
    setHud({ score: s.score, lives: s.lives, time: s.time, combo: 0 });
    setStatus('over');
  };

  const spawnWave = (s: GS) => {
    const difficulty = Math.min(1, s.time / 90);
    const n = 1 + Math.floor(Math.random() * (2 + difficulty * 3));
    for (let i = 0; i < n; i++) {
      const bombChance = 0.08 + difficulty * 0.12;
      const r = Math.random();
      let kind: Kind;
      if (r < bombChance) kind = 'bomb';
      else {
        const k = Math.random();
        kind = k < 0.04 ? 'star' : k < 0.25 ? 'apple' : k < 0.45 ? 'orange' : k < 0.62 ? 'melon' : k < 0.76 ? 'kiwi' : k < 0.9 ? 'lemon' : 'plum';
      }
      const x = 120 + Math.random() * (W - 240);
      s.objs.push({
        x, y: H + 40, vx: (W / 2 - x) * (0.3 + Math.random() * 0.5) + (Math.random() - 0.5) * 80, vy: -(620 + Math.random() * 180),
        r: kind === 'bomb' ? 26 : FRUIT[kind].r, kind, rot: 0, vr: (Math.random() - 0.5) * 6, sliced: false,
      });
    }
    s.nextWave = Math.max(0.7, 1.6 - difficulty * 0.8) + Math.random() * 0.6;
  };

  useGameLoop((dt) => {
    const s = g.current;
    if (s.dead) return;
    s.time += dt;
    s.nextWave -= dt;
    if (s.nextWave <= 0) spawnWave(s);
    for (const o of s.objs) {
      o.vy += GRAV * dt;
      o.x += o.vx * dt;
      o.y += o.vy * dt;
      o.rot += o.vr * dt;
    }
    const remaining: Obj[] = [];
    for (const o of s.objs) {
      if (o.y > H + 60 && o.vy > 0) {
        if (o.kind !== 'bomb' && !o.sliced) {
          s.missed++;
          if (mode === 'classic') {
            s.lives--;
            sfx.bad();
            s.popups.push({ x: Math.max(40, Math.min(W - 40, o.x)), y: H - 30, text: '✗ missed', color: '#f87171', life: 1 });
          }
        }
      } else remaining.push(o);
    }
    s.objs = remaining;
    for (const h of s.halves) { h.vy += GRAV * dt; h.x += h.vx * dt; h.y += h.vy * dt; h.rot += h.vr * dt; h.life -= dt; }
    s.halves = s.halves.filter((h) => h.y < H + 80 && h.life > 0);
    for (const d of s.drops) { d.vy += GRAV * 0.6 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.life -= dt * 1.5; }
    s.drops = s.drops.filter((d) => d.life > 0);
    for (const p of s.popups) { p.y -= 40 * dt; p.life -= dt; }
    s.popups = s.popups.filter((p) => p.life > 0);
    if (s.combo > 0 && s.time - s.lastSlice > 0.35) {
      if (s.combo >= 3) {
        const bonus = s.combo * 2;
        s.score += bonus;
        s.popups.push({ x: W / 2, y: 90, text: `${s.combo}× COMBO +${bonus}`, color: '#fde047', life: 1.3 });
        sfx.win();
      }
      s.bestCombo = Math.max(s.bestCombo, s.combo);
      s.combo = 0;
    }
    if (mode === 'classic' && s.lives <= 0) finish(s);
    if (mode === 'timed' && s.time >= TIME_LIMIT) finish(s);
    hudT.current += dt;
    if (hudT.current > 0.1) {
      hudT.current = 0;
      setHud({ score: s.score, lives: s.lives, time: s.time, combo: s.combo });
    }
    draw();
  }, status === 'playing');

  const slice = (x: number, y: number) => {
    const s = g.current;
    s.trail.push({ x, y, t: s.time });
    if (s.trail.length > 24) s.trail.shift();
    const last = s.last;
    s.last = { x, y };
    if (!last || status !== 'playing') return;
    if (Math.hypot(x - last.x, y - last.y) < 3) return;
    for (const o of s.objs) {
      if (o.sliced || !segCircle(last.x, last.y, x, y, o.x, o.y, o.r + 4)) continue;
      o.sliced = true;
      o.y = H + 1000; // removed next frame
      o.vy = 1;
      const ang = Math.atan2(y - last.y, x - last.x);
      for (const side of [-1, 1] as const)
        s.halves.push({ x: o.x + Math.cos(ang + Math.PI / 2) * side * 6, y: o.y === H + 1000 ? y : o.y, vx: o.vx * 0.4 + Math.cos(ang + Math.PI / 2) * side * 90, vy: -120, r: o.r, kind: o.kind, rot: ang + Math.PI / 2, vr: side * 3, side, life: 3 });
      // fix halves position to the fruit's actual spot
      s.halves[s.halves.length - 1].y = s.halves[s.halves.length - 2].y = y;
      s.halves[s.halves.length - 1].x = x + 6;
      s.halves[s.halves.length - 2].x = x - 6;
      if (o.kind === 'bomb') {
        s.bombs++;
        sfx.boom();
        for (let i = 0; i < 30; i++) {
          const a = Math.random() * Math.PI * 2, sp = 100 + Math.random() * 300;
          s.drops.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color: i % 2 ? '#f97316' : '#fde047' });
        }
        if (mode === 'classic') {
          s.lives--;
          s.popups.push({ x, y, text: 'BOOM! −1 life', color: '#f87171', life: 1.2 });
        } else {
          s.score = Math.max(0, s.score - 10);
          s.popups.push({ x, y, text: 'BOOM! −10', color: '#f87171', life: 1.2 });
        }
        s.combo = 0;
        continue;
      }
      const f = FRUIT[o.kind as Exclude<Kind, 'bomb'>];
      s.score += f.pts;
      s.sliced++;
      s.combo++;
      s.lastSlice = s.time;
      sfx.pop();
      s.popups.push({ x, y: y - 20, text: `+${f.pts}`, color: '#fff', life: 0.7 });
      for (let i = 0; i < 14; i++) {
        const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 220;
        s.drops.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 80, life: 1, color: f.flesh });
      }
    }
  };

  const start = () => {
    g.current = init();
    setSummary(null);
    setHud({ score: 0, lives: 3, time: 0, combo: 0 });
    setStatus('playing');
  };
  const togglePause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  useAutoPause(() => setStatus((s) => (s === 'playing' ? 'paused' : s)));
  useKeyDown((e) => {
    if (['p', 'P', 'Escape', ' '].includes(e.key)) {
      e.preventDefault();
      if (status === 'playing' || status === 'paused') togglePause();
      else if (e.key === ' ') start();
    }
  });

  return (
    <GameShell
      title="Fruit Slicer"
      sound
      width="wide"
      stats={[
        { label: 'Score', value: hud.score, tone: 'accent' },
        mode === 'classic' ? { label: 'Lives', value: '❤️'.repeat(Math.max(0, hud.lives)) || '—', tone: 'bad' } : { label: 'Time', value: `${Math.max(0, Math.ceil(TIME_LIMIT - hud.time))}s` },
        { label: 'Combo', value: hud.combo > 1 ? `${hud.combo}×` : '—' },
        { label: 'Best', value: best ?? '—' },
      ]}
      toolbar={
        <>
          <Segmented label="Mode" options={[{ value: 'classic' as Mode, label: 'Classic (3 lives)' }, { value: 'timed' as Mode, label: 'Timed (60s)' }]} value={mode} onChange={setMode} disabled={status === 'playing' || status === 'paused'} />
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
          <li>Move the mouse across fruit to slice it — no clicking needed. On touch screens, swipe your finger across the fruit.</li>
          <li>Fruit values: apple, orange and watermelon 1 · kiwi and lemon 2 · plum 3 · golden star 5.</li>
          <li>Slice 3 or more fruit in one quick swipe for a <b>combo bonus</b>.</li>
          <li>Avoid the <b>bombs</b>! In Classic mode a bomb or a dropped fruit costs a life (3 lives). In Timed mode you have 60 seconds and bombs cost 10 points.</li>
          <li><kbd>P</kbd> pauses.</li>
        </ul>
      }
    >
      <div
        className="stage"
        style={{ aspectRatio: `${W} / ${H}`, cursor: status === 'playing' ? 'crosshair' : 'default' }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          g.current.down = true;
          const p = toLocal(e.clientX, e.clientY);
          g.current.last = p;
          g.current.trail = [];
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse' && !g.current.down) return;
          const p = toLocal(e.clientX, e.clientY);
          slice(p.x, p.y);
        }}
        onPointerUp={() => {
          g.current.down = false;
          if (g.current.last) g.current.last = null;
        }}
        onPointerLeave={() => (g.current.last = null)}
      >
        <canvas ref={ref} aria-label="Fruit Slicer" />
        {status === 'ready' && (
          <Overlay title="🍉 Fruit Slicer" subtitle={mode === 'classic' ? 'Slice fruit, avoid bombs, don’t drop more than 3.' : 'Score as much as you can in 60 seconds.'}>
            <Button variant="primary" size="lg" onClick={start}>Start slicing</Button>
          </Overlay>
        )}
        {status === 'paused' && (
          <Overlay title="Paused">
            <Button variant="primary" onClick={togglePause}>Resume</Button>
            <Button onClick={start}>Restart</Button>
          </Overlay>
        )}
        {status === 'over' && summary && (
          <Overlay
            title={mode === 'timed' ? "Time's up!" : 'Game over'}
            subtitle={
              <>
                Score <b>{summary.score}</b>
                <br />
                {summary.sliced} sliced · {summary.missed} dropped · {summary.bombs} bombs hit · best combo {summary.bestCombo}×
              </>
            }
          >
            <Button variant="primary" onClick={start}>Play again</Button>
          </Overlay>
        )}
      </div>
    </GameShell>
  );
}
