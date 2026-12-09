/** Mahjong solitaire layouts and solvable-deal generation. Coordinates are in half-tile units. */
export type Pos = { x: number; y: number; z: number };
export type Tile = Pos & { id: number; face: number };

function grid(xs: number[], ys: number[], z: number): Pos[] {
  return ys.flatMap((y) => xs.map((x) => ({ x, y, z })));
}
const range = (a: number, b: number, step = 2) => {
  const out: number[] = [];
  for (let v = a; v <= b; v += step) out.push(v);
  return out;
};

export const LAYOUTS: Record<string, Pos[]> = {
  Pyramid: [
    ...grid(range(0, 14), range(0, 8), 0),
    { x: -2, y: 4, z: 0 },
    { x: 16, y: 4, z: 0 },
    ...grid(range(2, 12), range(2, 6), 1),
    ...grid(range(4, 10), [3, 5], 2),
    ...grid([6, 8], [4], 3),
  ],
  Fortress: [
    ...grid(range(0, 18), range(0, 6), 0),
    ...grid([0, 2], [0, 2], 1),
    ...grid([16, 18], [0, 2], 1),
    ...grid([0, 2], [4, 6], 1),
    ...grid([16, 18], [4, 6], 1),
    ...grid(range(6, 12), [2, 4], 1),
    ...grid([8, 10], [3], 2),
  ],
  Bridge: [
    ...grid(range(0, 22), [2, 4, 6], 0),
    ...grid([0, 2, 20, 22], [0, 8], 0),
    ...grid([0, 2, 20, 22], [2, 4, 6], 1),
    ...grid(range(8, 14), [4], 1),
    ...grid([1, 21], [4], 2),
    ...grid([10, 12], [4], 2),
  ],
};

export function isFree(t: Pos, tiles: Pos[]) {
  for (const o of tiles) {
    if (o === t) continue;
    if (o.z === t.z + 1 && Math.abs(o.x - t.x) < 2 && Math.abs(o.y - t.y) < 2) return false;
  }
  let left = false, right = false;
  for (const o of tiles) {
    if (o === t || o.z !== t.z || Math.abs(o.y - t.y) >= 2) continue;
    if (o.x - t.x === -2) left = true;
    if (o.x - t.x === 2) right = true;
  }
  return !(left && right);
}

/**
 * Assign faces so the deal is guaranteed solvable: repeatedly remove two currently-free
 * positions and give them the same face. Playing those removals in order solves the deal.
 */
export function assignFaces(positions: Pos[], facePairs: number[], rng = Math.random): number[] | null {
  for (let attempt = 0; attempt < 200; attempt++) {
    const remaining = positions.slice();
    const faces = new Map<Pos, number>();
    const pairs = facePairs.slice().sort(() => rng() - 0.5);
    let ok = true;
    while (remaining.length) {
      const free = remaining.filter((p) => isFree(p, remaining));
      if (free.length < 2) {
        ok = false;
        break;
      }
      const a = free.splice(Math.floor(rng() * free.length), 1)[0];
      const b = free[Math.floor(rng() * free.length)];
      const f = pairs.pop()!;
      faces.set(a, f);
      faces.set(b, f);
      remaining.splice(remaining.indexOf(a), 1);
      remaining.splice(remaining.indexOf(b), 1);
    }
    if (ok) return positions.map((p) => faces.get(p)!);
  }
  return null;
}

export const FACE_COUNT = 35;
export function deal(layout: string, rng = Math.random): Tile[] {
  const pos = LAYOUTS[layout];
  const pairs = pos.length / 2;
  const types = Math.ceil(pairs / 2);
  const faceIds = [...Array(FACE_COUNT).keys()].sort(() => rng() - 0.5).slice(0, types);
  const facePairs = Array.from({ length: pairs }, (_, i) => faceIds[i % types]);
  const faces = assignFaces(pos, facePairs, rng)!;
  return pos.map((p, i) => ({ ...p, id: i, face: faces[i] }));
}

/** Re-deal the faces of the remaining tiles solvably (used by Shuffle). */
export function reshuffle(tiles: Tile[], rng = Math.random): Tile[] {
  const counts = new Map<number, number>();
  tiles.forEach((t) => counts.set(t.face, (counts.get(t.face) ?? 0) + 1));
  const facePairs: number[] = [];
  counts.forEach((n, f) => {
    for (let k = 0; k < n / 2; k++) facePairs.push(f);
  });
  const faces = assignFaces(tiles, facePairs, rng);
  if (!faces) return tiles;
  return tiles.map((t, i) => ({ ...t, face: faces[i] }));
}

export function findMove(tiles: Tile[]): [Tile, Tile] | null {
  const free = tiles.filter((t) => isFree(t, tiles));
  for (let i = 0; i < free.length; i++) for (let j = i + 1; j < free.length; j++) if (free[i].face === free[j].face) return [free[i], free[j]];
  return null;
}
