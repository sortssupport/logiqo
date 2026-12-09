import { seeded } from '../../lib/random';

/** Original puzzle artwork, painted procedurally at runtime (bundled with the app, no image files). */
export const SCENES = [
  { id: 'mountains', name: 'Sunset Mountains' },
  { id: 'ocean', name: 'Ocean Voyage' },
  { id: 'city', name: 'Night City' },
  { id: 'mosaic', name: 'Color Mosaic' },
  { id: 'balloons', name: 'Balloon Festival' },
] as const;
export type SceneId = (typeof SCENES)[number]['id'];

export function paintScene(id: SceneId, w = 600, h = 400): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  const rnd = seeded(id.length * 977 + w);
  if (id === 'mountains') {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.7);
    sky.addColorStop(0, '#2b1055');
    sky.addColorStop(0.5, '#d53369');
    sky.addColorStop(1, '#fbb03b');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffe29a';
    ctx.beginPath();
    ctx.arc(w * 0.68, h * 0.5, 46, 0, Math.PI * 2);
    ctx.fill();
    const layers = ['#7b2c64', '#5a1f55', '#3b1446', '#220b33'];
    layers.forEach((col, k) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, h);
      let y = h * (0.45 + k * 0.08);
      for (let x = 0; x <= w; x += 20) {
        y += (rnd() - 0.5) * 40;
        y = Math.max(h * (0.3 + k * 0.07), Math.min(h * (0.72 + k * 0.03), y));
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.fill();
    });
    ctx.fillStyle = 'rgba(255,226,154,0.35)';
    for (let i = 0; i < 6; i++) ctx.fillRect(w * 0.6 + rnd() * 60, h * 0.86 + i * 8, 40 + rnd() * 60, 2);
    for (let i = 0; i < 7; i++) {
      const x = rnd() * w, y = h * 0.15 + rnd() * h * 0.2;
      ctx.strokeStyle = '#2b1055';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 8, y);
      ctx.quadraticCurveTo(x - 4, y - 5, x, y);
      ctx.quadraticCurveTo(x + 4, y - 5, x + 8, y);
      ctx.stroke();
    }
  } else if (id === 'ocean') {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.55);
    sky.addColorStop(0, '#38bdf8');
    sky.addColorStop(1, '#e0f2fe');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(w * 0.15, h * 0.18, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 4; i++) {
      const x = 120 + i * 140 + rnd() * 40, y = 40 + rnd() * 70;
      ctx.beginPath();
      ctx.ellipse(x, y, 40, 14, 0, 0, Math.PI * 2);
      ctx.ellipse(x + 22, y - 10, 24, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let k = 0; k < 8; k++) {
      const y0 = h * 0.55 + k * 24;
      ctx.fillStyle = `hsl(${200 + k * 3}, 80%, ${45 - k * 4}%)`;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 8) ctx.lineTo(x, y0 + Math.sin(x / 30 + k) * 6);
      ctx.lineTo(w, h);
      ctx.fill();
    }
    // sailboat
    ctx.fillStyle = '#7c2d12';
    ctx.beginPath();
    ctx.moveTo(330, 250);
    ctx.lineTo(450, 250);
    ctx.lineTo(430, 275);
    ctx.lineTo(350, 275);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(392, 120);
    ctx.lineTo(392, 245);
    ctx.lineTo(340, 245);
    ctx.fill();
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.moveTo(396, 130);
    ctx.lineTo(396, 245);
    ctx.lineTo(445, 245);
    ctx.fill();
    // lighthouse
    ctx.fillStyle = '#a16207';
    ctx.fillRect(520, 200, 80, 30);
    ctx.fillStyle = '#fff';
    ctx.fillRect(545, 110, 26, 92);
    ctx.fillStyle = '#dc2626';
    for (let y = 120; y < 200; y += 28) ctx.fillRect(545, y, 26, 12);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(547, 96, 22, 14);
  } else if (id === 'city') {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#020617');
    sky.addColorStop(1, '#312e81');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 120; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.3 + rnd() * 0.7})`;
      ctx.fillRect(rnd() * w, rnd() * h * 0.6, 1.5, 1.5);
    }
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(w * 0.82, h * 0.18, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.arc(w * 0.82 - 12, h * 0.18 - 6, 26, 0, Math.PI * 2);
    ctx.fill();
    let x = 0;
    while (x < w) {
      const bw = 40 + rnd() * 50, bh = 90 + rnd() * 200;
      const hue = 230 + rnd() * 40;
      ctx.fillStyle = `hsl(${hue}, 30%, ${12 + rnd() * 10}%)`;
      ctx.fillRect(x, h - bh, bw, bh);
      for (let wy = h - bh + 10; wy < h - 10; wy += 16)
        for (let wx = x + 6; wx < x + bw - 8; wx += 12) {
          if (rnd() < 0.55) {
            ctx.fillStyle = rnd() < 0.7 ? '#fde68a' : '#7dd3fc';
            ctx.fillRect(wx, wy, 6, 8);
          }
        }
      x += bw + 4;
    }
    ctx.fillStyle = 'rgba(244,114,182,0.6)';
    ctx.fillRect(0, h - 8, w, 8);
  } else if (id === 'mosaic') {
    const n = 12, m = 8;
    const cw = w / n, ch = h / m;
    for (let i = 0; i < n; i++)
      for (let j = 0; j < m; j++) {
        const hue = (i * 25 + j * 15 + rnd() * 40) % 360;
        ctx.fillStyle = `hsl(${hue}, 75%, 55%)`;
        ctx.fillRect(i * cw, j * ch, cw, ch);
        ctx.fillStyle = `hsl(${(hue + 40) % 360}, 80%, ${40 + rnd() * 25}%)`;
        ctx.beginPath();
        if (rnd() < 0.5) {
          ctx.moveTo(i * cw, j * ch);
          ctx.lineTo((i + 1) * cw, j * ch);
          ctx.lineTo(i * cw, (j + 1) * ch);
        } else {
          ctx.moveTo((i + 1) * cw, j * ch);
          ctx.lineTo((i + 1) * cw, (j + 1) * ch);
          ctx.lineTo(i * cw, (j + 1) * ch);
        }
        ctx.fill();
        if (rnd() < 0.3) {
          ctx.fillStyle = 'rgba(255,255,255,0.75)';
          ctx.beginPath();
          ctx.arc(i * cw + cw / 2, j * ch + ch / 2, Math.min(cw, ch) * 0.22, 0, Math.PI * 2);
          ctx.fill();
        }
      }
  } else {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#93c5fd');
    sky.addColorStop(1, '#fef3c7');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#4d7c0f';
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 10) ctx.lineTo(x, h * 0.82 + Math.sin(x / 70) * 14);
    ctx.lineTo(w, h);
    ctx.fill();
    const cols = ['#ef4444', '#f59e0b', '#8b5cf6', '#10b981', '#ec4899', '#3b82f6', '#f97316'];
    for (let i = 0; i < 9; i++) {
      const bx = 50 + rnd() * (w - 100), by = 60 + rnd() * (h * 0.5), r = 22 + rnd() * 28;
      const col = cols[i % cols.length];
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bx - r * 0.5, by + r * 0.8);
      ctx.lineTo(bx - r * 0.25, by + r * 1.35);
      ctx.moveTo(bx + r * 0.5, by + r * 0.8);
      ctx.lineTo(bx + r * 0.25, by + r * 1.35);
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      for (let s = -1; s <= 1; s += 2) {
        ctx.beginPath();
        ctx.ellipse(bx + s * r * 0.45, by, r * 0.18, r * 0.9, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#92400e';
      ctx.fillRect(bx - r * 0.25, by + r * 1.35, r * 0.5, r * 0.35);
    }
  }
  return c;
}

/** Draw one jigsaw edge from (x1,y1) to (x2,y2). sign: +1 tab outward, -1 blank, 0 flat. */
function edge(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, sign: number, tab: number) {
  if (!sign) return void ctx.lineTo(x2, y2);
  const L = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const nx = uy, ny = -ux; // outward normal for clockwise travel
  const H = sign * tab;
  const P = (t: number, h: number): [number, number] => [x1 + ux * L * t + nx * h, y1 + uy * L * t + ny * h];
  ctx.lineTo(...P(0.37, 0));
  ctx.bezierCurveTo(...P(0.41, H * 0.35), ...P(0.29, H * 1.0), ...P(0.5, H * 1.0));
  ctx.bezierCurveTo(...P(0.71, H * 1.0), ...P(0.59, H * 0.35), ...P(0.63, 0));
  ctx.lineTo(x2, y2);
}

export type EdgeMap = { h: number[][]; v: number[][] };
export function randomEdges(rows: number, cols: number): EdgeMap {
  const r = () => (Math.random() < 0.5 ? 1 : -1);
  return {
    h: Array.from({ length: rows - 1 }, () => Array.from({ length: cols }, r)), // between row i and i+1
    v: Array.from({ length: rows }, () => Array.from({ length: cols - 1 }, r)), // between col j and j+1
  };
}

/** Render one piece to a data URL, including a margin for tabs. */
export function renderPiece(img: HTMLCanvasElement, r: number, c: number, rows: number, cols: number, edges: EdgeMap) {
  const pw = img.width / cols, ph = img.height / rows;
  const m = Math.ceil(Math.min(pw, ph) * 0.26);
  const tab = Math.min(pw, ph) * 0.22;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil(pw + 2 * m);
  cv.height = Math.ceil(ph + 2 * m);
  const ctx = cv.getContext('2d')!;
  const top = r === 0 ? 0 : -edges.h[r - 1][c];
  const bottom = r === rows - 1 ? 0 : edges.h[r][c];
  const left = c === 0 ? 0 : -edges.v[r][c - 1];
  const right = c === cols - 1 ? 0 : edges.v[r][c];
  ctx.beginPath();
  ctx.moveTo(m, m);
  edge(ctx, m, m, m + pw, m, top, tab);
  edge(ctx, m + pw, m, m + pw, m + ph, right, tab);
  edge(ctx, m + pw, m + ph, m, m + ph, bottom, tab);
  edge(ctx, m, m + ph, m, m, left, tab);
  ctx.closePath();
  ctx.save();
  ctx.clip();
  ctx.drawImage(img, -(c * pw - m), -(r * ph - m));
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  return { url: cv.toDataURL(), m, pw, ph, w: cv.width, h: cv.height };
}
