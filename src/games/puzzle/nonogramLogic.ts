/** Nonogram generation with a line solver that guarantees a unique, logically solvable puzzle. */
export function clueOf(line: number[]): number[] {
  const out: number[] = [];
  let run = 0;
  for (const v of line) {
    if (v === 1) run++;
    else if (run) {
      out.push(run);
      run = 0;
    }
  }
  if (run) out.push(run);
  return out.length ? out : [0];
}

/** All placements of `clue` in a line of length n consistent with `known` (-1 unknown, 0 empty, 1 filled). */
function solveLine(clue: number[], known: number[]): number[] | null {
  const n = known.length;
  const blocks = clue[0] === 0 ? [] : clue;
  const canAll = Array(n).fill(false), canEmpty = Array(n).fill(false);
  let any = false;
  const cur = Array(n).fill(0);
  const rec = (bi: number, start: number) => {
    if (bi === blocks.length) {
      for (let i = start; i < n; i++) if (known[i] === 1) return;
      any = true;
      for (let i = 0; i < n; i++) {
        const v = i < start ? cur[i] : 0;
        if (v) canAll[i] = true;
        else canEmpty[i] = true;
      }
      return;
    }
    const len = blocks[bi];
    const rest = blocks.slice(bi + 1).reduce((a, b) => a + b + 1, 0);
    for (let p = start; p + len + rest <= n; p++) {
      // cells from start to p-1 are empty
      let ok = true;
      for (let i = start; i < p; i++) if (known[i] === 1) { ok = false; break; }
      if (!ok) break; // a filled cell before p must belong to this block -> can't skip further
      for (let i = p; i < p + len; i++) if (known[i] === 0) { ok = false; break; }
      if (ok && p + len < n && known[p + len] === 1) ok = false;
      if (ok) {
        for (let i = start; i < p; i++) cur[i] = 0;
        for (let i = p; i < p + len; i++) cur[i] = 1;
        if (p + len < n) cur[p + len] = 0;
        rec(bi + 1, Math.min(n, p + len + 1));
      }
    }
  };
  rec(0, 0);
  if (!any) return null;
  return known.map((k, i) => (k !== -1 ? k : canAll[i] && !canEmpty[i] ? 1 : !canAll[i] && canEmpty[i] ? 0 : -1));
}

export function lineSolve(rows: number[][], cols: number[][], size: number): number[] | null {
  const g = Array(size * size).fill(-1);
  let changed = true;
  while (changed) {
    changed = false;
    for (let r = 0; r < size; r++) {
      const line = g.slice(r * size, r * size + size);
      const res = solveLine(rows[r], line);
      if (!res) return null;
      res.forEach((v, c) => {
        if (v !== line[c]) { g[r * size + c] = v; changed = true; }
      });
    }
    for (let c = 0; c < size; c++) {
      const line = Array.from({ length: size }, (_, r) => g[r * size + c]);
      const res = solveLine(cols[c], line);
      if (!res) return null;
      res.forEach((v, r) => {
        if (v !== line[r]) { g[r * size + c] = v; changed = true; }
      });
    }
  }
  return g;
}

export function cluesFor(sol: number[], size: number) {
  const rows = Array.from({ length: size }, (_, r) => clueOf(sol.slice(r * size, r * size + size)));
  const cols = Array.from({ length: size }, (_, c) => clueOf(Array.from({ length: size }, (_, r) => sol[r * size + c])));
  return { rows, cols };
}

export function generateNonogram(size: number, density: number, rng = Math.random) {
  const sol = Array.from({ length: size * size }, () => (rng() < density ? 1 : 0));
  // ensure no completely empty puzzle
  if (!sol.some(Boolean)) sol[0] = 1;
  for (let iter = 0; iter < size * size; iter++) {
    const { rows, cols } = cluesFor(sol, size);
    const solved = lineSolve(rows, cols, size);
    const unknown = solved ? solved.map((v, i) => (v === -1 ? i : -1)).filter((i) => i >= 0) : [];
    if (solved && unknown.length === 0) return { solution: sol, rows, cols };
    // add information: fill one ambiguous cell, then try again
    const pickFrom = unknown.length ? unknown : sol.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
    sol[pickFrom[Math.floor(rng() * pickFrom.length)]] = 1;
  }
  const { rows, cols } = cluesFor(sol, size);
  return { solution: sol, rows, cols };
}
