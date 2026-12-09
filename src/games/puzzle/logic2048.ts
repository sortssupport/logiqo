export type Tile = { id: number; v: number; r: number; c: number; merged?: boolean; isNew?: boolean; dying?: boolean };
export type Dir = 'up' | 'down' | 'left' | 'right';
export const SIZE = 4;

let nextId = 1;
export const newId = () => nextId++;

export function emptyCells(tiles: Tile[]) {
  const out: [number, number][] = [];
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++) if (!tiles.some((t) => !t.dying && t.r === r && t.c === c)) out.push([r, c]);
  return out;
}

export function addRandom(tiles: Tile[], rng = Math.random): Tile[] {
  const empty = emptyCells(tiles);
  if (!empty.length) return tiles;
  const [r, c] = empty[Math.floor(rng() * empty.length)];
  return [...tiles, { id: newId(), v: rng() < 0.9 ? 2 : 4, r, c, isNew: true }];
}

/** Slide all tiles in a direction. Merged pairs leave a "dying" ghost for animation. */
export function move(tiles: Tile[], dir: Dir): { tiles: Tile[]; gained: number; moved: boolean } {
  const live = tiles.filter((t) => !t.dying).map((t) => ({ ...t, merged: false, isNew: false }));
  const out: Tile[] = [];
  let gained = 0;
  let moved = false;
  for (let line = 0; line < SIZE; line++) {
    // tiles on this line in the order they travel
    const inLine = live
      .filter((t) => (dir === 'left' || dir === 'right' ? t.r === line : t.c === line))
      .sort((a, b) => {
        const ka = dir === 'left' || dir === 'right' ? a.c : a.r;
        const kb = dir === 'left' || dir === 'right' ? b.c : b.r;
        return dir === 'left' || dir === 'up' ? ka - kb : kb - ka;
      });
    let pos = 0;
    let lastPlaced: Tile | null = null;
    for (const t of inLine) {
      if (lastPlaced && !lastPlaced.merged && lastPlaced.v === t.v) {
        lastPlaced.v *= 2;
        lastPlaced.merged = true;
        gained += lastPlaced.v;
        out.push({ ...t, r: lastPlaced.r, c: lastPlaced.c, dying: true });
        moved = true;
        continue;
      }
      const idx = dir === 'left' || dir === 'up' ? pos : SIZE - 1 - pos;
      const nr = dir === 'left' || dir === 'right' ? line : idx;
      const nc = dir === 'left' || dir === 'right' ? idx : line;
      if (nr !== t.r || nc !== t.c) moved = true;
      const placed = { ...t, r: nr, c: nc };
      out.push(placed);
      lastPlaced = placed;
      pos++;
    }
  }
  return { tiles: out, gained, moved };
}

export function canMove(tiles: Tile[]) {
  const live = tiles.filter((t) => !t.dying);
  if (live.length < SIZE * SIZE) return true;
  const at = (r: number, c: number) => live.find((t) => t.r === r && t.c === c)?.v;
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++) {
      const v = at(r, c);
      if (v === at(r, c + 1) || v === at(r + 1, c)) return true;
    }
  return false;
}
