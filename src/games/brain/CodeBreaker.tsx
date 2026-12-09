import { useEffect, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { useKeyDown } from '../../lib/hooks';
import { sfx } from '../../lib/sound';
import './codebreaker.css';

type Diff = 'Easy' | 'Medium' | 'Hard';
const CFG: Record<Diff, { colors: number; attempts: number; dupes: boolean }> = {
  Easy: { colors: 4, attempts: 10, dupes: false },
  Medium: { colors: 5, attempts: 10, dupes: true },
  Hard: { colors: 6, attempts: 8, dupes: true },
};
const PALETTE = [
  { name: 'Red', hex: '#ef4444' },
  { name: 'Blue', hex: '#3b82f6' },
  { name: 'Green', hex: '#22c55e' },
  { name: 'Yellow', hex: '#facc15' },
  { name: 'Purple', hex: '#a855f7' },
  { name: 'Orange', hex: '#f97316' },
];
const LEN = 4;

export function feedback(secret: number[], guess: number[]) {
  let exact = 0;
  const s: number[] = [], g: number[] = [];
  secret.forEach((v, i) => (v === guess[i] ? exact++ : (s.push(v), g.push(guess[i]))));
  let partial = 0;
  for (const v of g) {
    const k = s.indexOf(v);
    if (k >= 0) {
      partial++;
      s.splice(k, 1);
    }
  }
  return { exact, partial };
}
function makeSecret(colors: number, dupes: boolean) {
  if (dupes) return Array.from({ length: LEN }, () => Math.floor(Math.random() * colors));
  const pool = [...Array(colors).keys()];
  return Array.from({ length: LEN }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
}

export default function CodeBreaker() {
  const [diff, setDiff] = useState<Diff>('Easy');
  const cfg = CFG[diff];
  const [secret, setSecret] = useState(() => makeSecret(cfg.colors, cfg.dupes));
  const [guesses, setGuesses] = useState<{ g: number[]; exact: number; partial: number }[]>([]);
  const [cur, setCur] = useState<(number | null)[]>(Array(LEN).fill(null));
  const [msg, setMsg] = useState('');
  const won = guesses.some((x) => x.exact === LEN);
  const lost = !won && guesses.length >= cfg.attempts;
  const over = won || lost;

  const reset = (d = diff) => {
    setSecret(makeSecret(CFG[d].colors, CFG[d].dupes));
    setGuesses([]);
    setCur(Array(LEN).fill(null));
    setMsg('');
  };
  useEffect(() => {
    reset(diff);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diff]);

  const add = (c: number) => {
    if (over) return;
    const i = cur.indexOf(null);
    if (i < 0) return;
    const n = cur.slice();
    n[i] = c;
    setCur(n);
    setMsg('');
    sfx.click();
  };
  const removeAt = (i: number) => {
    if (over) return;
    const n = cur.slice();
    n[i] = null;
    setCur(n);
  };
  const backspace = () => {
    const filled = cur.map((v, i) => (v !== null ? i : -1)).filter((i) => i >= 0);
    if (filled.length) removeAt(filled[filled.length - 1]);
  };
  const submit = () => {
    if (over) return;
    if (cur.some((v) => v === null)) return setMsg('Fill all 4 slots first.');
    const g = cur as number[];
    if (!cfg.dupes && new Set(g).size < LEN) return setMsg('No repeated colours on Easy.');
    const fb = feedback(secret, g);
    const ng = [...guesses, { g, ...fb }];
    setGuesses(ng);
    setCur(Array(LEN).fill(null));
    if (fb.exact === LEN) sfx.win();
    else if (ng.length >= cfg.attempts) sfx.lose();
    else sfx.pop();
  };
  useKeyDown((e) => {
    const n = Number(e.key);
    if (n >= 1 && n <= cfg.colors) add(n - 1);
    else if (e.key === 'Backspace') backspace();
    else if (e.key === 'Enter') submit();
  });

  const peg = (c: number | null, key?: string | number, onClick?: () => void) => (
    <button key={key} className={`cb-peg ${c === null ? 'empty' : ''}`} style={c !== null ? { background: PALETTE[c].hex } : undefined} onClick={onClick} disabled={!onClick} aria-label={c !== null ? PALETTE[c].name : 'empty'} />
  );

  return (
    <GameShell
      title="Code Breaker"
      sound
      width="narrow"
      stats={[
        { label: 'Attempt', value: `${Math.min(guesses.length + (over ? 0 : 1), cfg.attempts)}/${cfg.attempts}`, tone: 'accent' },
        { label: 'Colours', value: cfg.colors },
        { label: 'Repeats', value: cfg.dupes ? 'Allowed' : 'No' },
      ]}
      toolbar={
        <>
          <Segmented label="Difficulty" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} />
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={() => { setGuesses([]); setCur(Array(LEN).fill(null)); setMsg(''); }}>↻ Restart</Button>
            <Button variant="primary" onClick={() => reset()}>New code</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>The computer hides a secret code of <b>4 colours</b>. Crack it within the allowed attempts.</li>
          <li>Pick colours from the palette (or press <kbd>1</kbd>–<kbd>{cfg.colors}</kbd>) to fill the 4 slots, then press <b>Check</b> (<kbd>Enter</kbd>). Click a slot to clear it.</li>
          <li>After each guess you get clues: a <b>⚫ black peg</b> for each colour in the right position, and a <b>⚪ white peg</b> for each right colour in the wrong position. Peg order doesn't match slot order.</li>
          <li>Easy: 4 colours, no repeats, 10 tries. Medium: 5 colours, repeats allowed, 10 tries. Hard: 6 colours, repeats, 8 tries.</li>
          <li><b>Restart</b> clears your guesses for the same code; <b>New code</b> picks a new secret.</li>
        </ul>
      }
    >
      <div className="cb-board panel">
        <div className="cb-row secret">
          <div className="cb-pegs">{(over ? secret : Array(LEN).fill(null)).map((c, i) => (over ? peg(c, i) : <span key={i} className="cb-peg hidden">?</span>))}</div>
          <span className="cb-label">{won ? 'Cracked! 🎉' : lost ? 'The code was' : 'Secret code'}</span>
        </div>
        {guesses.map((x, gi) => (
          <div key={gi} className="cb-row">
            <span className="cb-num">{gi + 1}</span>
            <div className="cb-pegs">{x.g.map((c, i) => peg(c, i))}</div>
            <div className="cb-fb" aria-label={`${x.exact} exact, ${x.partial} colour only`}>
              {Array.from({ length: LEN }, (_, i) => (
                <span key={i} className={i < x.exact ? 'b' : i < x.exact + x.partial ? 'w' : ''} />
              ))}
            </div>
          </div>
        ))}
        {!over && (
          <div className="cb-row current">
            <span className="cb-num">{guesses.length + 1}</span>
            <div className="cb-pegs">{cur.map((c, i) => peg(c, i, c !== null ? () => removeAt(i) : undefined))}</div>
            <Button size="sm" variant="primary" onClick={submit}>Check</Button>
          </div>
        )}
        {msg && <p className="muted center">{msg}</p>}
      </div>
      {!over ? (
        <div className="cb-palette">
          {PALETTE.slice(0, cfg.colors).map((p, i) => (
            <button key={p.name} className="cb-pick" style={{ background: p.hex }} onClick={() => add(i)} aria-label={p.name}>
              {i + 1}
            </button>
          ))}
          <Button onClick={backspace}>⌫</Button>
        </div>
      ) : (
        <div className="row row-center" style={{ marginTop: 14 }}>
          <b>{won ? `Solved in ${guesses.length} ${guesses.length === 1 ? 'try' : 'tries'}!` : 'Out of attempts.'}</b>
          <Button variant="primary" onClick={() => reset()}>Play again</Button>
        </div>
      )}
    </GameShell>
  );
}
