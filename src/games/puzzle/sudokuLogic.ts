/** Sudoku generator & solver. Grids are flat arrays of 81 numbers, 0 = empty. */
export type Grid = number[];
export const box = (i: number) => Math.floor(Math.floor(i / 9) / 3) * 3 + Math.floor((i % 9) / 3);

function candidates(g: Grid, i: number) {
  const r = Math.floor(i / 9), c = i % 9, b = box(i);
  let used = 0;
  for (let k = 0; k < 9; k++) {
    used |= 1 << g[r * 9 + k];
    used |= 1 << g[k * 9 + c];
    const br = Math.floor(b / 3) * 3 + Math.floor(k / 3), bc = (b % 3) * 3 + (k % 3);
    used |= 1 << g[br * 9 + bc];
  }
  const out: number[] = [];
  for (let n = 1; n <= 9; n++) if (!(used & (1 << n))) out.push(n);
  return out;
}

/** Count solutions up to `limit` (MRV backtracking). */
export function countSolutions(grid: Grid, limit = 2): number {
  const g = grid.slice();
  let count = 0;
  const solve = (): boolean => {
    let best = -1, bestC: number[] = [];
    for (let i = 0; i < 81; i++) {
      if (g[i]) continue;
      const c = candidates(g, i);
      if (c.length === 0) return false;
      if (best === -1 || c.length < bestC.length) {
        best = i;
        bestC = c;
        if (c.length === 1) break;
      }
    }
    if (best === -1) {
      count++;
      return count >= limit;
    }
    for (const n of bestC) {
      g[best] = n;
      if (solve()) return true;
    }
    g[best] = 0;
    return false;
  };
  solve();
  return count;
}

export function solve(grid: Grid): Grid | null {
  const g = grid.slice();
  const rec = (): boolean => {
    let best = -1, bestC: number[] = [];
    for (let i = 0; i < 81; i++) {
      if (g[i]) continue;
      const c = candidates(g, i);
      if (!c.length) return false;
      if (best === -1 || c.length < bestC.length) { best = i; bestC = c; }
    }
    if (best === -1) return true;
    for (const n of bestC) {
      g[best] = n;
      if (rec()) return true;
    }
    g[best] = 0;
    return false;
  };
  return rec() ? g : null;
}

function shuffled(n: number[], rng: () => number) {
  const a = n.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function fullGrid(rng = Math.random): Grid {
  const g: Grid = Array(81).fill(0);
  const fill = (i: number): boolean => {
    if (i === 81) return true;
    for (const n of shuffled(candidates(g, i), rng)) {
      g[i] = n;
      if (fill(i + 1)) return true;
    }
    g[i] = 0;
    return false;
  };
  fill(0);
  return g;
}

export type Difficulty = 'Easy' | 'Medium' | 'Hard';
const TARGET_CLUES: Record<Difficulty, number> = { Easy: 40, Medium: 32, Hard: 26 };

/** Remove cells while keeping a unique solution. */
export function generate(diff: Difficulty, rng = Math.random): { puzzle: Grid; solution: Grid } {
  const solution = fullGrid(rng);
  const puzzle = solution.slice();
  let clues = 81;
  const order = shuffled([...Array(81).keys()], rng);
  for (const i of order) {
    if (clues <= TARGET_CLUES[diff]) break;
    const keep = puzzle[i];
    puzzle[i] = 0;
    if (countSolutions(puzzle, 2) !== 1) puzzle[i] = keep;
    else clues--;
  }
  return { puzzle, solution };
}

/** Indices of filled cells that clash with another cell in their row/column/box. */
export function conflicts(g: Grid): Set<number> {
  const out = new Set<number>();
  for (let i = 0; i < 81; i++) {
    if (!g[i]) continue;
    for (let j = i + 1; j < 81; j++) {
      if (g[j] !== g[i]) continue;
      if (Math.floor(i / 9) === Math.floor(j / 9) || i % 9 === j % 9 || box(i) === box(j)) {
        out.add(i);
        out.add(j);
      }
    }
  }
  return out;
}
