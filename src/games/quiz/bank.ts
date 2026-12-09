/**
 * Question banks are bundled as compact text:
 *   # Category
 *   difficulty|question|correct|wrong1|wrong2|wrong3|explanation|extra
 * `extra` is optional (a hint for brain teasers, an emoji illustration for the animal quiz).
 */
export type Difficulty = 1 | 2 | 3;
export type Question = {
  id: string;
  q: string;
  a: string;
  wrong: string[];
  exp: string;
  diff: Difficulty;
  cat: string;
  extra?: string;
};

export function parseBank(raw: string, prefix: string): Question[] {
  const out: Question[] = [];
  let cat = 'General';
  raw.split('\n').forEach((line) => {
    const l = line.trim();
    if (!l) return;
    if (l.startsWith('#')) {
      cat = l.slice(1).trim();
      return;
    }
    const f = l.split('|').map((s) => s.trim());
    if (f.length < 6) throw new Error(`Bad question line in ${prefix}: ${l}`);
    const [d, q, a, w1, w2, w3, exp, extra] = f;
    out.push({
      id: `${prefix}-${out.length}`,
      q,
      a,
      wrong: [w1, w2, w3],
      exp: exp || `The correct answer is ${a}.`,
      diff: Number(d) as Difficulty,
      cat,
      extra: extra || undefined,
    });
  });
  return out;
}

export const categoriesOf = (qs: Question[]) => [...new Set(qs.map((q) => q.cat))];
