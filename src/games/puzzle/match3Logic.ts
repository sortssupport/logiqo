export const SIZE = 8;
export const TYPES = 6;
export type Special = null | 'row' | 'col' | 'bomb' | 'color';
export type Gem = { id: number; type: number; special: Special; r: number; c: number; clearing?: boolean };

let nid = 1;
export const gid = () => nid++;
export const randType = () => Math.floor(Math.random() * TYPES);

export function makeGrid(gems: Gem[]): (Gem | null)[][] {
  const g: (Gem | null)[][] = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  gems.forEach((x) => {
    if (x.r >= 0) g[x.r][x.c] = x;
  });
  return g;
}

export function initialBoard(): Gem[] {
  const types: number[][] = Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++) {
      let t: number;
      do t = randType();
      while ((c >= 2 && types[r][c - 1] === t && types[r][c - 2] === t) || (r >= 2 && types[r - 1][c] === t && types[r - 2][c] === t));
      types[r][c] = t;
    }
  const gems = types.flatMap((row, r) => row.map((t, c) => ({ id: gid(), type: t, special: null as Special, r, c })));
  return hasMove(gems) ? gems : initialBoard();
}

export type Run = { cells: [number, number][]; dir: 'h' | 'v' };
export function findRuns(gems: Gem[]): Run[] {
  const g = makeGrid(gems);
  const runs: Run[] = [];
  const t = (r: number, c: number) => {
    const x = g[r][c];
    return x && x.special !== 'color' ? x.type : -1;
  };
  for (let r = 0; r < SIZE; r++) {
    let c = 0;
    while (c < SIZE) {
      const ty = t(r, c);
      let e = c + 1;
      while (e < SIZE && ty !== -1 && t(r, e) === ty) e++;
      if (ty !== -1 && e - c >= 3) runs.push({ dir: 'h', cells: Array.from({ length: e - c }, (_, k) => [r, c + k] as [number, number]) });
      c = e;
    }
  }
  for (let c = 0; c < SIZE; c++) {
    let r = 0;
    while (r < SIZE) {
      const ty = t(r, c);
      let e = r + 1;
      while (e < SIZE && ty !== -1 && t(e, c) === ty) e++;
      if (ty !== -1 && e - r >= 3) runs.push({ dir: 'v', cells: Array.from({ length: e - r }, (_, k) => [r + k, c] as [number, number]) });
      r = e;
    }
  }
  return runs;
}

export function hasMove(gems: Gem[]): boolean {
  if (gems.some((g) => g.special === 'color')) return true;
  const g = makeGrid(gems);
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      for (const [dr, dc] of [[0, 1], [1, 0]]) {
        const r2 = r + dr, c2 = c + dc;
        if (r2 >= SIZE || c2 >= SIZE) continue;
        const a = g[r][c]!, b = g[r2][c2]!;
        const test = gems.map((x) => (x === a ? { ...x, r: r2, c: c2 } : x === b ? { ...x, r, c } : x));
        if (findRuns(test).length) return true;
      }
  return false;
}

/** Expand a set of cells to clear by triggering any specials inside it. */
export function expandSpecials(gems: Gem[], clear: Set<Gem>, colorTarget?: number) {
  const g = makeGrid(gems);
  const queue = [...clear];
  const done = new Set<Gem>();
  while (queue.length) {
    const x = queue.pop()!;
    if (done.has(x)) continue;
    done.add(x);
    clear.add(x);
    const add = (r: number, c: number) => {
      if (r < 0 || c < 0 || r >= SIZE || c >= SIZE) return;
      const y = g[r][c];
      if (y && !done.has(y)) queue.push(y);
    };
    if (x.special === 'row') for (let c = 0; c < SIZE; c++) add(x.r, c);
    if (x.special === 'col') for (let r = 0; r < SIZE; r++) add(r, x.c);
    if (x.special === 'bomb') for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) add(x.r + dr, x.c + dc);
    if (x.special === 'color') {
      const target = colorTarget ?? gems.find((y) => y.special !== 'color')?.type ?? 0;
      gems.forEach((y) => y.type === target && y.special !== 'color' && add(y.r, y.c));
    }
  }
  return clear;
}
