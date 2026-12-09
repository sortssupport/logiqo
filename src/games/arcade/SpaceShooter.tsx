import { useCallback, useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, DPad, Overlay } from '../../components/ui';
import { useAutoPause, useCanvas, useGameLoop, useKeyDown, useKeyUp, useSessionBest } from '../../lib/hooks';
import { sfx } from '../../lib/sound';

const W = 480, H = 640;
type Status = 'ready' | 'playing' | 'paused' | 'over';
type EKind = 'drone' | 'zig' | 'gunner' | 'tank' | 'boss';
type Enemy = { kind: EKind; x: number; y: number; vx: number; vy: number; hp: number; max: number; r: number; t: number; fire: number; ty: number };
type Bullet = { x: number; y: number; vx: number; vy: number };
type Power = { x: number; y: number; kind: 'P' | 'S' | '+' };
type Particle = { x: number; y: number; vx: number; vy: number; life: number; color: string };

const STATS: Record<EKind, { hp: number; r: number; pts: number }> = {
  drone: { hp: 1, r: 14, pts: 100 },
  zig: { hp: 1, r: 13, pts: 150 },
  gunner: { hp: 3, r: 16, pts: 250 },
  tank: { hp: 5, r: 20, pts: 350 },
  boss: { hp: 80, r: 56, pts: 3000 },
};
const isBossLevel = (lvl: number) => lvl % 3 === 0;

function init() {
  const stars = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, z: Math.random() * 0.8 + 0.2 }));
  return {
    x: W / 2, y: H - 80, lives: 3, score: 0, level: 1, weapon: 1, shield: 0, invuln: 0, cool: 0,
    enemies: [] as Enemy[], bullets: [] as Bullet[], ebullets: [] as Bullet[], powers: [] as Power[], parts: [] as Particle[],
    stars, toSpawn: 0, spawnT: 0, banner: 2.5, keys: { up: false, down: false, left: false, right: false, fire: false },
    touch: null as null | { sx: number; sy: number; px: number; py: number }, dead: false,
  };
}
type GS = ReturnType<typeof init>;

function setupLevel(s: GS) {
  s.toSpawn = isBossLevel(s.level) ? 4 : 8 + s.level * 4;
  s.spawnT = 1;
  s.banner = 2.5;
  if (isBossLevel(s.level)) {
    const hp = STATS.boss.hp + s.level * 20;
    s.enemies.push({ kind: 'boss', x: W / 2, y: -80, vx: 90, vy: 60, hp, max: hp, r: STATS.boss.r, t: 0, fire: 2, ty: 120 });
  }
}

function spawnEnemy(s: GS) {
  const pool: EKind[] = ['drone', 'drone', 'zig'];
  if (s.level >= 2) pool.push('gunner', 'zig');
  if (s.level >= 4) pool.push('tank', 'gunner');
  const kind = pool[Math.floor(Math.random() * pool.length)];
  const st = STATS[kind];
  const hp = st.hp + Math.floor(s.level / 4);
  const x = 30 + Math.random() * (W - 60);
  const e: Enemy = { kind, x, y: -30, vx: 0, vy: 110 + s.level * 6, hp, max: hp, r: st.r, t: Math.random() * 6, fire: 1 + Math.random() * 1.5, ty: 70 + Math.random() * 160 };
  if (kind === 'zig') { e.vx = (Math.random() < 0.5 ? -1 : 1) * (140 + s.level * 8); e.vy = 90; }
  if (kind === 'gunner') e.vy = 120;
  if (kind === 'tank') e.vy = 55;
  s.enemies.push(e);
}

export default function SpaceShooter() {
  const { ref, getCtx, toLocal } = useCanvas(W, H);
  const g = useRef(init());
  const [status, setStatus] = useState<Status>('ready');
  const [hud, setHud] = useState({ score: 0, lives: 3, level: 1, weapon: 1, shield: 0 });
  const [best, submitBest] = useSessionBest('shooter');
  const hudT = useRef(0);

  const draw = useCallback(() => {
    const ctx = getCtx();
    if (!ctx) return;
    const s = g.current;
    ctx.fillStyle = '#05060f';
    ctx.fillRect(0, 0, W, H);
    for (const st of s.stars) {
      ctx.fillStyle = `rgba(200,210,255,${st.z})`;
      ctx.fillRect(st.x, st.y, st.z * 2.2, st.z * 2.2);
    }
    // power-ups
    for (const p of s.powers) {
      ctx.fillStyle = p.kind === 'P' ? '#f59e0b' : p.kind === 'S' ? '#22d3ee' : '#f43f5e';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#05060f';
      ctx.font = 'bold 13px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(p.kind, p.x, p.y + 5);
    }
    // enemies
    for (const e of s.enemies) {
      ctx.save();
      ctx.translate(e.x, e.y);
      if (e.kind === 'boss') {
        ctx.fillStyle = '#7f1d1d';
        ctx.beginPath();
        ctx.moveTo(-70, -20); ctx.lineTo(70, -20); ctx.lineTo(50, 30); ctx.lineTo(20, 45); ctx.lineTo(-20, 45); ctx.lineTo(-50, 30);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(-60, -10, 120, 14);
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(0, 14, 12, 0, Math.PI * 2); ctx.fill();
      } else {
        const col = { drone: '#a78bfa', zig: '#34d399', gunner: '#fb923c', tank: '#f87171' }[e.kind];
        ctx.fillStyle = col;
        ctx.beginPath();
        if (e.kind === 'drone') { ctx.moveTo(0, e.r); ctx.lineTo(e.r, -e.r * 0.6); ctx.lineTo(0, -e.r * 0.2); ctx.lineTo(-e.r, -e.r * 0.6); }
        else if (e.kind === 'zig') { ctx.moveTo(0, e.r); ctx.lineTo(e.r, 0); ctx.lineTo(0, -e.r); ctx.lineTo(-e.r, 0); }
        else if (e.kind === 'gunner') { ctx.arc(0, 0, e.r, 0, Math.PI * 2); }
        else { ctx.rect(-e.r, -e.r * 0.8, e.r * 2, e.r * 1.6); }
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath(); ctx.arc(0, 0, e.r * 0.35, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      if (e.max > 1) {
        const bw = e.kind === 'boss' ? 300 : e.r * 2;
        const bx = e.kind === 'boss' ? W / 2 - 150 : e.x - e.r;
        const by = e.kind === 'boss' ? 46 : e.y - e.r - 8;
        ctx.fillStyle = '#333';
        ctx.fillRect(bx, by, bw, 4);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(bx, by, bw * (e.hp / e.max), 4);
      }
    }
    // bullets
    ctx.fillStyle = '#fef08a';
    for (const b of s.bullets) ctx.fillRect(b.x - 2, b.y - 8, 4, 12);
    ctx.fillStyle = '#f472b6';
    for (const b of s.ebullets) { ctx.beginPath(); ctx.arc(b.x, b.y, 4, 0, Math.PI * 2); ctx.fill(); }
    // particles
    for (const p of s.parts) { ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.color; ctx.fillRect(p.x, p.y, 3, 3); }
    ctx.globalAlpha = 1;
    // player
    if (!(s.invuln > 0 && Math.floor(s.invuln * 10) % 2 === 0)) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.fillStyle = '#60a5fa';
      ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(16, 16); ctx.lineTo(0, 8); ctx.lineTo(-16, 16); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath(); ctx.ellipse(0, -4, 4, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f97316';
      ctx.fillRect(-4, 12, 8, 4 + Math.random() * 6);
      ctx.restore();
    }
    if (s.shield > 0) {
      ctx.strokeStyle = `rgba(34,211,238,${0.5 + 0.3 * Math.sin(Date.now() / 100)})`;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(s.x, s.y, 28, 0, Math.PI * 2); ctx.stroke();
    }
    if (s.banner > 0) {
      ctx.globalAlpha = Math.min(1, s.banner);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 34px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(isBossLevel(s.level) ? `Level ${s.level} — BOSS` : `Level ${s.level}`, W / 2, H / 2);
      ctx.globalAlpha = 1;
    }
  }, [getCtx]);

  useEffect(() => {
    draw();
  }, [draw, status]);

  const boom = (x: number, y: number, color: string, n = 14) => {
    const s = g.current;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 180;
      s.parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.6 + Math.random() * 0.5, color });
    }
  };

  const hurt = () => {
    const s = g.current;
    if (s.invuln > 0) return;
    if (s.shield > 0) { s.shield = 0; s.invuln = 1; sfx.hit(); return; }
    s.lives--;
    s.weapon = Math.max(1, s.weapon - 1);
    s.invuln = 2.2;
    boom(s.x, s.y, '#60a5fa', 24);
    sfx.boom();
    if (s.lives <= 0) {
      s.dead = true;
      submitBest(s.score);
      sfx.lose();
      setHud({ score: s.score, lives: 0, level: s.level, weapon: s.weapon, shield: 0 });
      setStatus('over');
    }
  };

  useGameLoop((dt) => {
    const s = g.current;
    if (s.dead) return;
    for (const st of s.stars) { st.y += st.z * 120 * dt; if (st.y > H) { st.y = 0; st.x = Math.random() * W; } }
    s.banner = Math.max(0, s.banner - dt);
    s.invuln = Math.max(0, s.invuln - dt);
    s.shield = Math.max(0, s.shield - dt);
    // movement
    const sp = 300;
    const k = s.keys;
    s.x += ((k.right ? 1 : 0) - (k.left ? 1 : 0)) * sp * dt;
    s.y += ((k.down ? 1 : 0) - (k.up ? 1 : 0)) * sp * dt;
    s.x = Math.max(18, Math.min(W - 18, s.x));
    s.y = Math.max(H * 0.35, Math.min(H - 24, s.y));
    // fire
    s.cool -= dt;
    if ((k.fire || s.touch) && s.cool <= 0) {
      s.cool = s.weapon >= 2 ? 0.17 : 0.22;
      if (s.weapon === 1) s.bullets.push({ x: s.x, y: s.y - 20, vx: 0, vy: -560 });
      else if (s.weapon === 2) s.bullets.push({ x: s.x - 8, y: s.y - 16, vx: 0, vy: -580 }, { x: s.x + 8, y: s.y - 16, vx: 0, vy: -580 });
      else s.bullets.push({ x: s.x, y: s.y - 20, vx: 0, vy: -600 }, { x: s.x - 8, y: s.y - 14, vx: -120, vy: -570 }, { x: s.x + 8, y: s.y - 14, vx: 120, vy: -570 });
      sfx.click();
    }
    for (const b of s.bullets) { b.x += b.vx * dt; b.y += b.vy * dt; }
    s.bullets = s.bullets.filter((b) => b.y > -20 && b.x > -10 && b.x < W + 10);
    // spawn
    if (s.banner < 1.5 && s.toSpawn > 0) {
      s.spawnT -= dt;
      if (s.spawnT <= 0) {
        spawnEnemy(s);
        s.toSpawn--;
        s.spawnT = Math.max(0.35, 1.05 - s.level * 0.07) * (isBossLevel(s.level) ? 3 : 1);
      }
    }
    // enemies
    for (const e of s.enemies) {
      e.t += dt;
      if (e.kind === 'boss') {
        if (e.y < e.ty) e.y += e.vy * dt;
        else {
          e.x += e.vx * dt;
          if (e.x < 80 || e.x > W - 80) e.vx = -e.vx;
          e.fire -= dt;
          if (e.fire <= 0) {
            const phase = Math.floor(e.t / 4) % 2;
            if (phase === 0) for (let i = -2; i <= 2; i++) s.ebullets.push({ x: e.x, y: e.y + 40, vx: i * 70, vy: 220 });
            else {
              const a = Math.atan2(s.y - e.y, s.x - e.x);
              for (const d of [-0.15, 0, 0.15]) s.ebullets.push({ x: e.x, y: e.y + 40, vx: Math.cos(a + d) * 260, vy: Math.sin(a + d) * 260 });
            }
            e.fire = Math.max(0.6, 1.3 - s.level * 0.04);
          }
        }
        continue;
      }
      if (e.kind === 'drone') { e.y += e.vy * dt; e.x += Math.sin(e.t * 3) * 60 * dt; }
      else if (e.kind === 'zig') { e.y += e.vy * dt; e.x += e.vx * dt; if (e.x < 20 || e.x > W - 20) e.vx = -e.vx; }
      else if (e.kind === 'gunner') {
        if (e.y < e.ty) e.y += e.vy * dt;
        else { e.x += Math.sin(e.t) * 70 * dt; e.y += 12 * dt; }
      } else e.y += e.vy * dt;
      if (e.kind === 'gunner' || e.kind === 'tank') {
        e.fire -= dt;
        if (e.fire <= 0 && e.y > 0) {
          if (e.kind === 'gunner') {
            const a = Math.atan2(s.y - e.y, s.x - e.x);
            s.ebullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 230, vy: Math.sin(a) * 230 });
            e.fire = 1.8;
          } else {
            s.ebullets.push({ x: e.x, y: e.y + 16, vx: 0, vy: 240 });
            e.fire = 2.2;
          }
        }
      }
    }
    // bullet vs enemy
    for (const b of s.bullets) {
      for (const e of s.enemies) {
        if (e.hp > 0 && Math.hypot(b.x - e.x, b.y - e.y) < e.r + 4) {
          e.hp--;
          b.y = -100;
          if (e.hp <= 0) {
            s.score += STATS[e.kind].pts;
            boom(e.x, e.y, e.kind === 'boss' ? '#fde047' : '#fca5a5', e.kind === 'boss' ? 60 : 14);
            sfx.boom();
            const drops = e.kind === 'boss' ? 2 : Math.random() < 0.12 ? 1 : 0;
            for (let i = 0; i < drops; i++) {
              const r = Math.random();
              s.powers.push({ x: e.x + i * 30, y: e.y, kind: r < 0.5 ? 'P' : r < 0.85 ? 'S' : '+' });
            }
          } else sfx.hit();
          break;
        }
      }
    }
    // enemy vs player
    for (const e of s.enemies) {
      if (e.hp > 0 && Math.hypot(s.x - e.x, s.y - e.y) < e.r + 14) {
        if (e.kind !== 'boss') { e.hp = 0; boom(e.x, e.y, '#fca5a5'); }
        hurt();
      }
    }
    s.enemies = s.enemies.filter((e) => e.hp > 0 && e.y < H + 40);
    for (const b of s.ebullets) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (Math.hypot(b.x - s.x, b.y - s.y) < 14) { b.y = H + 100; hurt(); }
    }
    s.ebullets = s.ebullets.filter((b) => b.y < H + 10 && b.y > -10 && b.x > -10 && b.x < W + 10);
    for (const p of s.powers) {
      p.y += 120 * dt;
      if (Math.hypot(p.x - s.x, p.y - s.y) < 28) {
        p.y = H + 100;
        sfx.good();
        if (p.kind === 'P') s.weapon = Math.min(3, s.weapon + 1);
        else if (p.kind === 'S') s.shield = 8;
        else s.lives++;
      }
    }
    s.powers = s.powers.filter((p) => p.y < H + 20);
    for (const p of s.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; }
    s.parts = s.parts.filter((p) => p.life > 0);
    // level complete
    if (!s.dead && s.toSpawn === 0 && s.enemies.length === 0 && s.banner === 0) {
      s.level++;
      s.score += 500;
      sfx.win();
      setupLevel(s);
    }
    hudT.current += dt;
    if (hudT.current > 0.15) {
      hudT.current = 0;
      setHud({ score: s.score, lives: s.lives, level: s.level, weapon: s.weapon, shield: s.shield });
    }
    draw();
  }, status === 'playing');

  const start = () => {
    g.current = init();
    setupLevel(g.current);
    setHud({ score: 0, lives: 3, level: 1, weapon: 1, shield: 0 });
    setStatus('playing');
  };
  const togglePause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  useAutoPause(() => setStatus((s) => (s === 'playing' ? 'paused' : s)));
  const keyMap: Record<string, keyof GS['keys']> = {
    ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right', ' ': 'fire',
  };
  useKeyDown((e) => {
    if (keyMap[e.key]) {
      e.preventDefault();
      if (e.key === ' ' && (status === 'ready' || status === 'over')) return start();
      g.current.keys[keyMap[e.key]] = true;
    } else if (['p', 'P', 'Escape'].includes(e.key)) togglePause();
  });
  useKeyUp((e) => {
    if (keyMap[e.key]) g.current.keys[keyMap[e.key]] = false;
  });

  return (
    <GameShell
      title="Space Shooter"
      sound
      width="narrow"
      stats={[
        { label: 'Score', value: hud.score, tone: 'accent' },
        { label: 'Level', value: hud.level },
        { label: 'Lives', value: hud.lives, tone: hud.lives <= 1 ? 'bad' : undefined },
        { label: 'Weapon', value: ['', 'Single', 'Double', 'Spread'][hud.weapon] },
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
          <li>Move with <kbd>←</kbd><kbd>↑</kbd><kbd>→</kbd><kbd>↓</kbd> or <kbd>WASD</kbd>; hold <kbd>Space</kbd> to fire.</li>
          <li>On touch screens, drag anywhere on the screen to steer — your ship fires automatically while your finger is down. You can also use the on-screen pad.</li>
          <li>Enemies: purple drones, green zig-zaggers, orange gunners (aim at you) and red tanks (tough, fire downward).</li>
          <li>Every 3rd level is a <b>boss</b> fight.</li>
          <li>Power-ups: <b>P</b> weapon upgrade, <b>S</b> shield (8s), <b>+</b> extra life. Getting hit costs a life and a weapon level.</li>
          <li><kbd>P</kbd> pauses.</li>
        </ul>
      }
    >
      <div
        className="stage"
        style={{ aspectRatio: `${W} / ${H}`, maxWidth: 480 }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button') || status !== 'playing') return;
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          const p = toLocal(e.clientX, e.clientY);
          g.current.touch = { sx: p.x, sy: p.y, px: g.current.x, py: g.current.y };
        }}
        onPointerMove={(e) => {
          const t = g.current.touch;
          if (!t) return;
          const p = toLocal(e.clientX, e.clientY);
          g.current.x = Math.max(18, Math.min(W - 18, t.px + (p.x - t.sx) * 1.2));
          g.current.y = Math.max(H * 0.35, Math.min(H - 24, t.py + (p.y - t.sy) * 1.2));
        }}
        onPointerUp={() => (g.current.touch = null)}
        onPointerCancel={() => (g.current.touch = null)}
      >
        <canvas ref={ref} aria-label="Space Shooter" />
        {status === 'ready' && (
          <Overlay title="🚀 Space Shooter" subtitle="Survive the waves and defeat the bosses.">
            <Button variant="primary" size="lg" onClick={start}>Launch</Button>
          </Overlay>
        )}
        {status === 'paused' && (
          <Overlay title="Paused">
            <Button variant="primary" onClick={togglePause}>Resume</Button>
            <Button onClick={start}>Restart</Button>
          </Overlay>
        )}
        {status === 'over' && (
          <Overlay title="Ship destroyed" subtitle={`Reached level ${hud.level} · Score ${hud.score}`}>
            <Button variant="primary" onClick={start}>Play again</Button>
          </Overlay>
        )}
      </div>
      <DPad
        onPress={(d) => {
          g.current.keys[d] = true;
          g.current.keys.fire = true;
        }}
        onRelease={(d) => {
          g.current.keys[d] = false;
          g.current.keys.fire = false;
        }}
      />
    </GameShell>
  );
}
