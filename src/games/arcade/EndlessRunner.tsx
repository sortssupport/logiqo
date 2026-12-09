import { useCallback, useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay } from '../../components/ui';
import { useAutoPause, useCanvas, useGameLoop, useKeyDown, useSessionBest, useSwipe } from '../../lib/hooks';
import { sfx } from '../../lib/sound';

const W = 800, H = 360, GROUND = 300, PX = 120, PW = 30, PH = 56, SLIDE_H = 26;
type Status = 'ready' | 'playing' | 'paused' | 'over';
type Obs = { x: number; w: number; top: number; bot: number; kind: 'block' | 'tall' | 'beam' };
type Coin = { x: number; y: number; taken: boolean };
type PowerKind = 'magnet' | 'shield' | 'double';
type Power = { x: number; y: number; kind: PowerKind };
const THEMES = [
  { name: 'Neon City', sky: ['#1e1b4b', '#4c1d95'], far: '#312e81', near: '#1e1b4b', ground: '#334155', accent: '#f472b6' },
  { name: 'Pine Forest', sky: ['#0c4a6e', '#38bdf8'], far: '#166534', near: '#14532d', ground: '#3f6212', accent: '#a3e635' },
  { name: 'Sunset Desert', sky: ['#7c2d12', '#fb923c'], far: '#b45309', near: '#92400e', ground: '#a16207', accent: '#fde047' },
  { name: 'Moon Base', sky: ['#020617', '#1e293b'], far: '#334155', near: '#1e293b', ground: '#475569', accent: '#22d3ee' },
];
const THEME_LEN = 800; // metres per theme
const themeIndex = (dist: number) => Math.max(0, Math.floor(dist / 10 / THEME_LEN)) % THEMES.length;
const POWER_ICON: Record<PowerKind, string> = { magnet: '🧲', shield: '🛡️', double: '✖2' };

function init() {
  return {
    y: 0, vy: 0, slideT: 0, speed: 330, dist: 0, coins: 0, obs: [] as Obs[], coinList: [] as Coin[], powers: [] as Power[],
    nextObs: 500, nextCoins: 300, nextPower: 1800, magnet: 0, shield: false, double: 0, t: 0, dead: false, jumps: 0,
  };
}
type GS = ReturnType<typeof init>;

function hitbox(s: GS) {
  const h = s.slideT > 0 && s.y === 0 ? SLIDE_H : PH;
  return { x: PX, y: GROUND + s.y - h, w: PW, h };
}

export default function EndlessRunner() {
  const { ref, getCtx } = useCanvas(W, H);
  const stageRef = useRef<HTMLDivElement>(null);
  const g = useRef(init());
  const [status, setStatus] = useState<Status>('ready');
  const [hud, setHud] = useState({ dist: 0, coins: 0, theme: 0, magnet: 0, shield: false, double: 0 });
  const [best, submitBest] = useSessionBest('runner');
  const hudT = useRef(0);
  const tapStart = useRef<{ x: number; y: number } | null>(null);

  const draw = useCallback(() => {
    const ctx = getCtx();
    if (!ctx) return;
    const s = g.current;
    const th = THEMES[themeIndex(s.dist)];
    const sky = ctx.createLinearGradient(0, 0, 0, GROUND);
    sky.addColorStop(0, th.sky[0]);
    sky.addColorStop(1, th.sky[1]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
    // parallax layers
    ctx.fillStyle = th.far;
    for (let i = -1; i < 10; i++) {
      const x = i * 110 - ((s.dist * 0.15) % 110);
      const h = 60 + ((i * 7919 + Math.floor(s.dist * 0.15 / 110)) % 5) * 18;
      ctx.fillRect(x, GROUND - h - 20, 80, h + 20);
    }
    ctx.fillStyle = th.near;
    for (let i = -1; i < 14; i++) {
      const x = i * 70 - ((s.dist * 0.4) % 70);
      ctx.beginPath();
      ctx.moveTo(x, GROUND);
      ctx.lineTo(x + 35, GROUND - 50);
      ctx.lineTo(x + 70, GROUND);
      ctx.fill();
    }
    ctx.fillStyle = th.ground;
    ctx.fillRect(0, GROUND, W, H - GROUND);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    for (let i = 0; i < 20; i++) ctx.fillRect(i * 50 - (s.dist % 50), GROUND + 12, 26, 4);
    // obstacles
    for (const o of s.obs) {
      ctx.fillStyle = o.kind === 'beam' ? '#ef4444' : '#f97316';
      ctx.fillRect(o.x, o.top, o.w, o.bot - o.top);
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      for (let y = o.top + 6; y < o.bot - 4; y += 16) ctx.fillRect(o.x + 4, y, o.w - 8, 6);
      if (o.kind === 'beam') {
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 13px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText('↓', o.x + o.w / 2, o.bot - 8);
      }
    }
    // coins
    for (const c of s.coinList) {
      if (c.taken) continue;
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, 8 * Math.abs(Math.cos(s.t * 4 + c.x / 50)) + 2, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const p of s.powers) {
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '16px system-ui';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#111';
      ctx.fillText(POWER_ICON[p.kind], p.x, p.y + 6);
    }
    // player
    const hb = hitbox(s);
    ctx.fillStyle = th.accent;
    if (hb.h === SLIDE_H) {
      ctx.beginPath();
      ctx.roundRect(hb.x - 8, hb.y, hb.w + 16, hb.h, 10);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.roundRect(hb.x, hb.y + 16, hb.w, hb.h - 30, 8);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(hb.x + hb.w / 2, hb.y + 10, 11, 0, Math.PI * 2);
      ctx.fill();
      const leg = s.y === 0 ? Math.sin(s.t * 18) * 8 : 4;
      ctx.fillRect(hb.x + 4 + leg, hb.y + hb.h - 14, 7, 14);
      ctx.fillRect(hb.x + hb.w - 11 - leg, hb.y + hb.h - 14, 7, 14);
    }
    ctx.fillStyle = '#111';
    ctx.fillRect(hb.x + hb.w / 2 + 3, hb.y + (hb.h === SLIDE_H ? 7 : 7), 3, 3);
    if (s.shield) {
      ctx.strokeStyle = 'rgba(34,211,238,0.8)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(hb.x + hb.w / 2, hb.y + hb.h / 2, 38, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = 'bold 14px system-ui';
    ctx.textAlign = 'right';
    ctx.fillText(th.name, W - 14, 24);
  }, [getCtx]);

  useEffect(() => {
    draw();
  }, [draw, status]);

  const end = () => {
    const s = g.current;
    s.dead = true;
    sfx.boom();
    const score = Math.floor(s.dist / 10) + s.coins * 5;
    submitBest(score);
    setHud((h) => ({ ...h, dist: Math.floor(s.dist / 10), coins: s.coins }));
    setStatus('over');
  };

  useGameLoop((dt) => {
    const s = g.current;
    if (s.dead) return;
    s.t += dt;
    s.speed = Math.min(780, s.speed + 8 * dt);
    const dx = s.speed * dt;
    s.dist += dx;
    s.vy += 2300 * dt;
    s.y += s.vy * dt;
    if (s.y >= 0) { s.y = 0; s.vy = 0; s.jumps = 0; }
    s.slideT = Math.max(0, s.slideT - dt);
    s.magnet = Math.max(0, s.magnet - dt);
    s.double = Math.max(0, s.double - dt);
    // spawn obstacles
    s.nextObs -= dx;
    if (s.nextObs <= 0) {
      const r = Math.random();
      if (r < 0.4) s.obs.push({ x: W + 20, w: 34, top: GROUND - 38, bot: GROUND, kind: 'block' });
      else if (r < 0.65) s.obs.push({ x: W + 20, w: 28, top: GROUND - 64, bot: GROUND, kind: 'tall' });
      else s.obs.push({ x: W + 20, w: 60, top: 0, bot: GROUND - 34, kind: 'beam' });
      s.nextObs = 320 + Math.random() * 360 + s.speed * 0.3;
    }
    s.nextCoins -= dx;
    if (s.nextCoins <= 0) {
      const high = Math.random() < 0.4;
      for (let i = 0; i < 6; i++) {
        const y = high ? GROUND - 70 - Math.sin((i / 5) * Math.PI) * 70 : GROUND - 18;
        s.coinList.push({ x: W + 30 + i * 32, y, taken: false });
      }
      s.nextCoins = 500 + Math.random() * 500;
    }
    s.nextPower -= dx;
    if (s.nextPower <= 0) {
      const kinds: PowerKind[] = ['magnet', 'shield', 'double'];
      s.powers.push({ x: W + 30, y: GROUND - 90, kind: kinds[Math.floor(Math.random() * 3)] });
      s.nextPower = 2200 + Math.random() * 1800;
    }
    for (const o of s.obs) o.x -= dx;
    for (const c of s.coinList) {
      c.x -= dx;
      if (s.magnet > 0 && !c.taken && c.x - PX < 260 && c.x > PX - 40) {
        const hb = hitbox(s);
        c.x += (hb.x + hb.w / 2 - c.x) * Math.min(1, dt * 8);
        c.y += (hb.y + hb.h / 2 - c.y) * Math.min(1, dt * 8);
      }
    }
    for (const p of s.powers) p.x -= dx;
    // remove obstacles overlapping each other's landing zone is not needed; prune offscreen
    s.obs = s.obs.filter((o) => o.x + o.w > -10);
    s.coinList = s.coinList.filter((c) => c.x > -20 && !c.taken);
    s.powers = s.powers.filter((p) => p.x > -20);
    const hb = hitbox(s);
    for (const c of s.coinList) {
      if (!c.taken && c.x > hb.x - 10 && c.x < hb.x + hb.w + 10 && c.y > hb.y - 10 && c.y < hb.y + hb.h + 10) {
        c.taken = true;
        s.coins += s.double > 0 ? 2 : 1;
        sfx.pop();
      }
    }
    for (const p of s.powers) {
      if (Math.abs(p.x - (hb.x + hb.w / 2)) < 30 && p.y > hb.y - 20 && p.y < hb.y + hb.h + 20) {
        p.x = -100;
        sfx.good();
        if (p.kind === 'magnet') s.magnet = 8;
        if (p.kind === 'shield') s.shield = true;
        if (p.kind === 'double') s.double = 10;
      }
    }
    for (const o of s.obs) {
      if (hb.x + 4 < o.x + o.w && hb.x + hb.w - 4 > o.x && hb.y + 4 < o.bot && hb.y + hb.h > o.top + 2) {
        if (s.shield) {
          s.shield = false;
          o.x = -200;
          sfx.hit();
        } else {
          end();
          break;
        }
      }
    }
    hudT.current += dt;
    if (hudT.current > 0.15) {
      hudT.current = 0;
      setHud({ dist: Math.floor(s.dist / 10), coins: s.coins, theme: themeIndex(s.dist), magnet: s.magnet, shield: s.shield, double: s.double });
    }
    draw();
  }, status === 'playing');

  const start = () => {
    g.current = init();
    setHud({ dist: 0, coins: 0, theme: 0, magnet: 0, shield: false, double: 0 });
    setStatus('playing');
  };
  const jump = () => {
    if (status === 'ready' || status === 'over') return start();
    if (status === 'paused') return setStatus('playing');
    const s = g.current;
    if (s.y === 0 || s.jumps < 1) {
      s.vy = -760;
      s.slideT = 0;
      if (s.y < 0) s.jumps++;
      sfx.click();
    }
  };
  const slide = () => {
    if (status !== 'playing') return;
    const s = g.current;
    s.slideT = 0.75;
    if (s.y < 0) s.vy = 900; // fast-fall
  };
  const togglePause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  useAutoPause(() => setStatus((s) => (s === 'playing' ? 'paused' : s)));
  useKeyDown((e) => {
    if ([' ', 'ArrowUp', 'w', 'W'].includes(e.key)) {
      e.preventDefault();
      if (!e.repeat) jump();
    } else if (['ArrowDown', 's', 'S'].includes(e.key)) {
      e.preventDefault();
      slide();
    } else if (['p', 'P', 'Escape'].includes(e.key)) togglePause();
  });
  useSwipe(stageRef, (d) => {
    if (d === 'up') jump();
    else if (d === 'down') slide();
  });

  const score = hud.dist + hud.coins * 5;
  return (
    <GameShell
      title="Endless Runner"
      sound
      width="wide"
      stats={[
        { label: 'Distance', value: `${hud.dist} m`, tone: 'accent' },
        { label: 'Coins', value: hud.coins },
        { label: 'Score', value: score },
        { label: 'World', value: THEMES[hud.theme].name },
        { label: 'Power', value: [hud.shield && '🛡️', hud.magnet > 0 && `🧲${Math.ceil(hud.magnet)}`, hud.double > 0 && `✖2 ${Math.ceil(hud.double)}`].filter(Boolean).join(' ') || '—' },
        { label: 'Best', value: best ?? '—' },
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
          <li>Jump with <kbd>Space</kbd>/<kbd>↑</kbd>, swipe up or tap. You can jump once more in mid-air.</li>
          <li>Slide with <kbd>↓</kbd> or swipe down to pass under red barriers. Sliding in mid-air drops you quickly.</li>
          <li>Jump over orange crates and pillars. Collect gold coins.</li>
          <li>Power-ups: 🧲 magnet pulls in coins, 🛡️ shield absorbs one hit, ✖2 doubles coins.</li>
          <li>The world changes every {THEME_LEN} m and you keep getting faster. Score = distance + 5 × coins. <kbd>P</kbd> pauses.</li>
        </ul>
      }
    >
      <div
        ref={stageRef}
        className="stage"
        style={{ aspectRatio: `${W} / ${H}` }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          if (e.pointerType === 'mouse' || status !== 'playing') jump();
          else tapStart.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const t = tapStart.current;
          tapStart.current = null;
          if (t && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 20) jump();
        }}
      >
        <canvas ref={ref} aria-label="Endless Runner" />
        {status === 'ready' && (
          <Overlay title="🏃 Endless Runner" subtitle="Jump, slide, collect. How far can you go?">
            <Button variant="primary" size="lg" onClick={start}>Run</Button>
          </Overlay>
        )}
        {status === 'paused' && (
          <Overlay title="Paused">
            <Button variant="primary" onClick={togglePause}>Resume</Button>
            <Button onClick={start}>Restart</Button>
          </Overlay>
        )}
        {status === 'over' && (
          <Overlay title="Game over" subtitle={`${hud.dist} m · ${hud.coins} coins · score ${score}`}>
            <Button variant="primary" onClick={start}>Run again</Button>
          </Overlay>
        )}
      </div>
      <div className="touch-only" style={{ marginTop: 12 }}>
        <div className="row row-center">
          <Button size="lg" onPointerDown={(e) => { e.preventDefault(); jump(); }}>⤒ Jump</Button>
          <Button size="lg" onPointerDown={(e) => { e.preventDefault(); slide(); }}>⤓ Slide</Button>
        </div>
      </div>
    </GameShell>
  );
}
