/** American checkers rules: men move diagonally forward, captures are mandatory, multi-jumps continue, kings move both ways. */
export type Color = 'r' | 'b';
export type Piece = { color: Color; king: boolean } | null;
export type Board = Piece[];
export type Move = { path: number[]; caps: number[] };

export const rc = (i: number) => [Math.floor(i / 8), i % 8] as const;
export const idx = (r: number, c: number) => r * 8 + c;
const inside = (r: number, c: number) => r >= 0 && r < 8 && c >= 0 && c < 8;
export const forward = (color: Color) => (color === 'r' ? -1 : 1);

export function initialBoard(): Board {
  const b: Board = Array(64).fill(null);
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      if ((r + c) % 2 === 0) continue;
      if (r < 3) b[idx(r, c)] = { color: 'b', king: false };
      if (r > 4) b[idx(r, c)] = { color: 'r', king: false };
    }
  return b;
}

function dirs(p: NonNullable<Piece>) {
  const f = forward(p.color);
  return p.king ? [[1, 1], [1, -1], [-1, 1], [-1, -1]] : [[f, 1], [f, -1]];
}

function jumpsFrom(b: Board, start: number, p: NonNullable<Piece>): Move[] {
  const out: Move[] = [];
  const dfs = (pos: number, path: number[], caps: number[], king: boolean) => {
    const [r, c] = rc(pos);
    let extended = false;
    for (const [dr, dc] of dirs({ ...p, king })) {
      const mr = r + dr, mc = c + dc, lr = r + 2 * dr, lc = c + 2 * dc;
      if (!inside(lr, lc)) continue;
      const mid = idx(mr, mc), land = idx(lr, lc);
      const mp = b[mid];
      if (!mp || mp.color === p.color || caps.includes(mid)) continue;
      if (b[land] && land !== start) continue;
      const crowned = !king && (lr === 0 || lr === 7) && lr === (p.color === 'r' ? 0 : 7);
      extended = true;
      if (crowned) out.push({ path: [...path, land], caps: [...caps, mid] }); // crowning ends the turn
      else dfs(land, [...path, land], [...caps, mid], king);
    }
    if (!extended && caps.length) out.push({ path, caps });
  };
  dfs(start, [start], [], p.king);
  return out;
}

export function legalMoves(b: Board, color: Color): Move[] {
  const jumps: Move[] = [];
  const simple: Move[] = [];
  b.forEach((p, i) => {
    if (!p || p.color !== color) return;
    jumps.push(...jumpsFrom(b, i, p));
    const [r, c] = rc(i);
    for (const [dr, dc] of dirs(p)) {
      const nr = r + dr, nc = c + dc;
      if (inside(nr, nc) && !b[idx(nr, nc)]) simple.push({ path: [i, idx(nr, nc)], caps: [] });
    }
  });
  return jumps.length ? jumps : simple;
}

export function applyMove(b: Board, m: Move): Board {
  const nb = b.slice();
  const from = m.path[0], to = m.path[m.path.length - 1];
  const p = nb[from]!;
  nb[from] = null;
  m.caps.forEach((i) => (nb[i] = null));
  const [r] = rc(to);
  const king = p.king || (p.color === 'r' ? r === 0 : r === 7);
  nb[to] = { color: p.color, king };
  return nb;
}

export function evaluate(b: Board, color: Color): number {
  let s = 0;
  b.forEach((p, i) => {
    if (!p) return;
    const [r, c] = rc(i);
    let v = p.king ? 175 : 100;
    if (!p.king) v += (p.color === 'r' ? 7 - r : r) * 4; // advancement
    if (c >= 2 && c <= 5 && r >= 2 && r <= 5) v += 6; // centre control
    if (!p.king && (p.color === 'r' ? r === 7 : r === 0)) v += 8; // back-row guard
    s += p.color === color ? v : -v;
  });
  return s;
}

const other = (c: Color): Color => (c === 'r' ? 'b' : 'r');
function search(b: Board, color: Color, depth: number, alpha: number, beta: number): number {
  const moves = legalMoves(b, color);
  if (!moves.length) return -10000 - depth;
  if (depth === 0) return evaluate(b, color);
  let best = -Infinity;
  for (const m of moves.sort((x, y) => y.caps.length - x.caps.length)) {
    const v = -search(applyMove(b, m), other(color), depth - 1, -beta, -alpha);
    if (v > best) best = v;
    if (v > alpha) alpha = v;
    if (alpha >= beta) break;
  }
  return best;
}

export function bestMove(b: Board, color: Color, depth: number, noise = 0): Move | null {
  const moves = legalMoves(b, color);
  if (!moves.length) return null;
  let best = moves[0], bestV = -Infinity;
  for (const m of moves) {
    const v = -search(applyMove(b, m), other(color), depth - 1, -Infinity, Infinity) + (Math.random() - 0.5) * noise;
    if (v > bestV) {
      bestV = v;
      best = m;
    }
  }
  return best;
}
