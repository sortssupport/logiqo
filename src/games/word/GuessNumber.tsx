import { useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { useInterval } from '../../lib/hooks';
import { randInt } from '../../lib/random';
import { sfx } from '../../lib/sound';
import './guessnumber.css';

type Diff = 'Easy' | 'Medium' | 'Hard';
const RANGES = [50, 100, 500, 1000] as const;
/** Attempts allowed = perfect binary-search count + slack. */
export const attemptsFor = (max: number, diff: Diff) => Math.ceil(Math.log2(max)) + (diff === 'Easy' ? 5 : diff === 'Medium' ? 2 : 0);
const TIMER = 60;

export default function GuessNumber() {
  const [max, setMax] = useState<number>(100);
  const [diff, setDiff] = useState<Diff>('Medium');
  const [timed, setTimed] = useState(false);
  const [secret, setSecret] = useState(() => randInt(1, 100));
  const [guesses, setGuesses] = useState<{ n: number; hint: 'low' | 'high' | 'win' }[]>([]);
  const [input, setInput] = useState('');
  const [msg, setMsg] = useState('');
  const [time, setTime] = useState(TIMER);
  const [timeUp, setTimeUp] = useState(false);
  const [record, setRecord] = useState({ won: 0, lost: 0 });
  const inputRef = useRef<HTMLInputElement>(null);
  const allowed = attemptsFor(max, diff);
  const won = guesses.some((g) => g.hint === 'win');
  const lost = !won && (guesses.length >= allowed || timeUp);
  const over = won || lost;
  const lo = Math.max(1, ...guesses.filter((g) => g.hint === 'low').map((g) => g.n + 1));
  const hi = Math.min(max, ...guesses.filter((g) => g.hint === 'high').map((g) => g.n - 1));

  const newGame = (m = max) => {
    setSecret(randInt(1, m));
    setGuesses([]);
    setInput('');
    setMsg('');
    setTime(TIMER);
    setTimeUp(false);
    setTimeout(() => inputRef.current?.focus(), 0);
  };
  useEffect(() => {
    newGame(max);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [max, diff, timed]);

  useInterval(() => {
    if (time <= 1) {
      setTime(0);
      setTimeUp(true);
      setRecord((r) => ({ ...r, lost: r.lost + 1 }));
      sfx.lose();
    } else setTime(time - 1);
  }, timed && !over && guesses.length > 0 ? 1000 : null);

  const submit = () => {
    if (over) return;
    const n = Number(input);
    if (!Number.isInteger(n) || n < 1 || n > max) return setMsg(`Enter a whole number from 1 to ${max}.`);
    if (guesses.some((g) => g.n === n)) return setMsg(`You already guessed ${n}.`);
    const hint = n === secret ? 'win' : n < secret ? 'low' : 'high';
    const g = [...guesses, { n, hint } as const];
    setGuesses(g);
    setInput('');
    setMsg('');
    if (hint === 'win') {
      setRecord((r) => ({ ...r, won: r.won + 1 }));
      sfx.win();
    } else if (g.length >= allowed) {
      setRecord((r) => ({ ...r, lost: r.lost + 1 }));
      sfx.lose();
    } else sfx.click();
  };

  const last = guesses[guesses.length - 1];
  const distance = last && last.hint !== 'win' ? Math.abs(last.n - secret) / max : null;
  const warmth = distance === null ? '' : distance < 0.02 ? '🔥 Burning hot!' : distance < 0.05 ? '♨️ Hot' : distance < 0.12 ? '🌤 Warm' : distance < 0.25 ? '🌥 Cool' : '🧊 Cold';

  return (
    <GameShell
      title="Guess the Number"
      sound
      width="narrow"
      stats={[
        { label: 'Attempts', value: `${guesses.length}/${allowed}`, tone: 'accent' },
        { label: 'Range', value: `1–${max}` },
        ...(timed ? [{ label: 'Time', value: `${time}s`, tone: (time <= 10 ? 'bad' : undefined) as 'bad' | undefined }] : []),
        { label: 'Won / Lost', value: `${record.won} / ${record.lost}` },
      ]}
      toolbar={
        <>
          <Segmented label="Range" options={RANGES.map((r) => ({ value: r as number, label: `1–${r}` }))} value={max} onChange={setMax} />
          <Segmented label="Difficulty" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} />
          <Segmented label="Timer" options={[{ value: 0, label: 'Off' }, { value: 1, label: `${TIMER}s` }]} value={timed ? 1 : 0} onChange={(v) => setTimed(!!v)} />
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={() => { setGuesses([]); setTime(TIMER); setTimeUp(false); setMsg(''); }}>↻ Restart</Button>
            <Button variant="primary" onClick={() => newGame()}>New game</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>The computer picks a secret whole number in the chosen range. Find it!</li>
          <li>After each guess you're told whether the secret is <b>higher</b> or <b>lower</b>, plus a hot/cold hint.</li>
          <li>Attempts allowed depend on the range and difficulty: Easy gives 5 spare guesses beyond a perfect search, Medium 2, Hard none.</li>
          <li>With the timer on you have {TIMER} seconds from your first guess.</li>
          <li><b>Restart</b> keeps the same secret number; <b>New game</b> picks a new one.</li>
        </ul>
      }
    >
      <div className="panel gn-card">
        <div className="gn-range">
          <div className="gn-bar">
            <div className="gn-window" style={{ left: `${((lo - 1) / max) * 100}%`, width: `${(Math.max(0, hi - lo + 1) / max) * 100}%` }} />
            {guesses.map((g, i) => (
              <span key={i} className={`gn-mark ${g.hint}`} style={{ left: `${((g.n - 0.5) / max) * 100}%` }} title={String(g.n)} />
            ))}
          </div>
          <div className="gn-labels"><span>1</span><span>The number is between <b>{lo}</b> and <b>{hi}</b></span><span>{max}</span></div>
        </div>
        {!over ? (
          <form className="row row-center" onSubmit={(e) => { e.preventDefault(); submit(); }}>
            <input ref={inputRef} className="text-input gn-input" inputMode="numeric" value={input} onChange={(e) => setInput(e.target.value.replace(/\D/g, ''))} placeholder={`1–${max}`} aria-label="Your guess" />
            <Button variant="primary" size="lg" type="submit">Guess</Button>
          </form>
        ) : (
          <div className={`gn-result ${won ? 'won' : 'lost'}`}>
            {won ? `🎉 Correct! It was ${secret} — found in ${guesses.length} ${guesses.length === 1 ? 'guess' : 'guesses'}.` : `${timeUp ? "⏱ Time's up!" : '😢 Out of attempts!'} The number was ${secret}.`}
            <Button variant="primary" onClick={() => newGame()}>Play again</Button>
          </div>
        )}
        {msg && <p className="center" style={{ color: 'var(--warn)' }}>{msg}</p>}
        {last && !over && (
          <div className="gn-hint">
            <b>{last.n}</b> is too {last.hint === 'low' ? 'low — go higher ⬆' : 'high — go lower ⬇'} <span className="muted">{warmth}</span>
          </div>
        )}
        <div className="gn-history">
          {guesses.map((g, i) => (
            <span key={i} className={`gn-chip ${g.hint}`}>
              {g.n} {g.hint === 'low' ? '↑' : g.hint === 'high' ? '↓' : '✓'}
            </span>
          ))}
        </div>
      </div>
    </GameShell>
  );
}
