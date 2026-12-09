import type { Clue } from '../../data/crosswordClues';
import { shuffle } from '../../lib/random';

export type Dir = 'across' | 'down';
export type Entry = Clue & { r: number; c: number; dir: Dir; num: number };
export type Layout = { rows: number; cols: number; entries: Entry[]; letters: Map<string, string> };
const key = (r: number, c: number) => `${r},${c}`;

function tryBuild(words: Clue[], target: number) {
  const letters = new Map<string, string>();
  const dirs = new Map<string, Set<Dir>>();
  const placed: (Clue & { r: number; c: number; dir: Dir })[] = [];
  const put = (w: Clue, r: number, c: number, dir: Dir) => {
    [...w.answer].forEach((ch, k) => {
      const rr = dir === 'down' ? r + k : r, cc = dir === 'across' ? c + k : c;
      letters.set(key(rr, cc), ch);
      if (!dirs.has(key(rr, cc))) dirs.set(key(rr, cc), new Set());
      dirs.get(key(rr, cc))!.add(dir);
    });
    placed.push({ ...w, r, c, dir });
  };
  const fits = (w: string, r: number, c: number, dir: Dir) => {
    const dr = dir === 'down' ? 1 : 0, dc = dir === 'across' ? 1 : 0;
    if (letters.has(key(r - dr, c - dc)) || letters.has(key(r + dr * w.length, c + dc * w.length))) return -1;
    let inter = 0;
    for (let k = 0; k < w.length; k++) {
      const rr = r + dr * k, cc = c + dc * k;
      const cur = letters.get(key(rr, cc));
      if (cur) {
        if (cur !== w[k] || dirs.get(key(rr, cc))!.has(dir)) return -1;
        inter++;
      } else {
        // perpendicular neighbours must be empty
        if (letters.has(key(rr + dc, cc + dr)) || letters.has(key(rr - dc, cc - dr))) return -1;
      }
    }
    return inter > 0 && inter < w.length ? inter : -1;
  };
  const sorted = [...words].sort((a, b) => b.answer.length - a.answer.length);
  put(sorted[0], 0, 0, 'across');
  for (const w of sorted.slice(1)) {
    if (placed.length >= target) break;
    let best: { r: number; c: number; dir: Dir; score: number }[] = [];
    for (const [k, ch] of letters) {
      const [r, c] = k.split(',').map(Number);
      for (let i = 0; i < w.answer.length; i++) {
        if (w.answer[i] !== ch) continue;
        for (const dir of ['across', 'down'] as Dir[]) {
          const sr = dir === 'down' ? r - i : r, sc = dir === 'across' ? c - i : c;
          const s = fits(w.answer, sr, sc, dir);
          if (s < 0) continue;
          if (!best.length || s > best[0].score) best = [{ r: sr, c: sc, dir, score: s }];
          else if (s === best[0].score) best.push({ r: sr, c: sc, dir, score: s });
        }
      }
    }
    if (best.length) {
      const b = best[Math.floor(Math.random() * best.length)];
      put(w, b.r, b.c, b.dir);
    }
  }
  return { placed, letters };
}

export function generateCrossword(pool: Clue[], target: number, maxSize = 15): Layout {
  let bestLayout: Layout | null = null;
  let bestScore = -Infinity;
  for (let attempt = 0; attempt < 40; attempt++) {
    const { placed, letters } = tryBuild(shuffle(pool).slice(0, target + 10), target);
    const rs = [...letters.keys()].map((k) => Number(k.split(',')[0]));
    const cs = [...letters.keys()].map((k) => Number(k.split(',')[1]));
    const minR = Math.min(...rs), minC = Math.min(...cs);
    const rows = Math.max(...rs) - minR + 1, cols = Math.max(...cs) - minC + 1;
    if (rows > maxSize || cols > maxSize) continue;
    const score = placed.length * 100 - rows * cols * 0.5;
    if (score <= bestScore) continue;
    bestScore = score;
    const shifted = placed.map((p) => ({ ...p, r: p.r - minR, c: p.c - minC }));
    const sl = new Map<string, string>();
    letters.forEach((v, k) => {
      const [r, c] = k.split(',').map(Number);
      sl.set(key(r - minR, c - minC), v);
    });
    // number the starting cells in reading order
    const starts = [...new Set(shifted.map((p) => key(p.r, p.c)))].sort((a, b) => {
      const [ar, ac] = a.split(',').map(Number), [br, bc] = b.split(',').map(Number);
      return ar - br || ac - bc;
    });
    const entries: Entry[] = shifted.map((p) => ({ ...p, num: starts.indexOf(key(p.r, p.c)) + 1 }));
    bestLayout = { rows, cols, entries, letters: sl };
    if (placed.length >= target) break;
  }
  return bestLayout ?? generateCrossword(pool, target, maxSize + 4);
}

export const cellsOf = (e: Entry) => [...e.answer].map((_, k) => (e.dir === 'down' ? key(e.r + k, e.c) : key(e.r, e.c + k)));
export { key as cellKey };
