import { useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { useInterval, useSessionBest } from '../../lib/hooks';
import { pick, shuffle } from '../../lib/random';
import { sfx } from '../../lib/sound';
import { ALL_WORDS, CATEGORY_NAMES, WORD_CATEGORIES, type WordEntry } from '../../data/words';
import './wordscramble.css';

type Diff = 'Easy' | 'Medium' | 'Hard';
const LEN: Record<Diff, [number, number]> = { Easy: [3, 5], Medium: [6, 7], Hard: [8, 12] };
const TIME: Record<Diff, number> = { Easy: 30, Medium: 40, Hard: 50 };
const ROUNDS = 10;
type Phase = 'setup' | 'play' | 'reveal' | 'done';

function scramble(w: string) {
  let s = w;
  for (let i = 0; i < 20 && s === w; i++) s = shuffle([...w]).join('');
  return s;
}

export default function WordScramble() {
  const [cat, setCat] = useState('Any');
  const [diff, setDiff] = useState<Diff>('Easy');
  const [phase, setPhase] = useState<Phase>('setup');
  const [round, setRound] = useState(0);
  const [entry, setEntry] = useState<WordEntry & { cat: string }>({ word: '', clue: '', cat: '' });
  const [scrambled, setScrambled] = useState('');
  const [input, setInput] = useState('');
  const [time, setTime] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [hints, setHints] = useState<{ first: boolean; clue: boolean }>({ first: false, clue: false });
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [log, setLog] = useState<{ word: string; ok: boolean; skipped?: boolean }[]>([]);
  const [shake, setShake] = useState(false);
  const [best, submitBest] = useSessionBest('scramble-' + diff);
  const used = useRef(new Set<string>());
  const inputRef = useRef<HTMLInputElement>(null);

  const pool = () => {
    const src = cat === 'Any' ? CATEGORY_NAMES.flatMap((c) => WORD_CATEGORIES[c].map((w) => ({ ...w, cat: c }))) : WORD_CATEGORIES[cat].map((w) => ({ ...w, cat }));
    const [lo, hi] = LEN[diff];
    const f = src.filter((w) => w.word.length >= lo && w.word.length <= hi && !used.current.has(w.word));
    return f.length ? f : src;
  };
  const load = () => {
    const e = pick(pool());
    used.current.add(e.word);
    setEntry(e);
    setScrambled(scramble(e.word));
    setInput('');
    setTime(TIME[diff]);
    setHints({ first: false, clue: false });
    setResult(null);
    setPhase('play');
  };
  useEffect(() => {
    if (phase === 'play') inputRef.current?.focus();
  }, [phase, entry]);

  const start = () => {
    used.current = new Set();
    setRound(1);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setLog([]);
    load();
  };
  const finishRound = (ok: boolean, text: string, skipped = false) => {
    setResult({ ok, text });
    setLog((l) => [...l, { word: entry.word, ok, skipped }]);
    setPhase('reveal');
  };
  const next = () => {
    if (round >= ROUNDS) {
      setPhase('done');
      submitBest(score);
      sfx.win();
    } else {
      setRound((r) => r + 1);
      load();
    }
  };

  useInterval(() => {
    if (time <= 1) {
      setTime(0);
      setStreak(0);
      sfx.bad();
      finishRound(false, `Time's up! The word was ${entry.word}.`);
    } else setTime(time - 1);
  }, phase === 'play' ? 1000 : null);

  const submit = () => {
    if (phase !== 'play') return;
    const guess = input.trim().toUpperCase();
    if (!guess) return;
    if (guess === entry.word || (guess.length === entry.word.length && [...guess].sort().join('') === [...entry.word].sort().join('') && ALL_WORDS.some((w) => w.word === guess))) {
      const ns = streak + 1;
      const base = entry.word.length * 10;
      const bonus = (ns >= 2 ? ns * 5 : 0) + time;
      const penalty = (hints.first ? 10 : 0) + (hints.clue ? 10 : 0);
      const pts = Math.max(5, base + bonus - penalty);
      setScore((s) => s + pts);
      setStreak(ns);
      setBestStreak((b) => Math.max(b, ns));
      sfx.good();
      finishRound(true, `Correct! +${pts}${ns >= 2 ? ` (streak ×${ns})` : ''}`);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      sfx.bad();
    }
  };

  const locked = phase === 'play' || phase === 'reveal';
  return (
    <GameShell
      title="Word Scramble"
      sound
      width="narrow"
      stats={[
        { label: 'Round', value: phase === 'setup' ? '—' : `${round}/${ROUNDS}`, tone: 'accent' },
        { label: 'Score', value: score },
        { label: 'Streak', value: streak },
        { label: 'Time', value: phase === 'play' ? `${time}s` : '—', tone: phase === 'play' && time <= 5 ? 'bad' : undefined },
        { label: 'Best', value: best ?? '—' },
      ]}
      toolbar={
        <>
          <label className="segmented-wrap">
            <span className="segmented-label">Category</span>
            <select className="text-input" style={{ padding: '6px 10px', fontSize: '0.9rem' }} value={cat} onChange={(e) => setCat(e.target.value)} disabled={locked}>
              <option>Any</option>
              {CATEGORY_NAMES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <Segmented label="Level" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} disabled={locked} />
          <Button variant="primary" onClick={start} style={{ marginLeft: 'auto' }}>{phase === 'setup' ? '▶ Start' : '↻ Restart'}</Button>
        </>
      }
      instructions={
        <ul>
          <li>Unscramble the letters and type the hidden word, then press <kbd>Enter</kbd>. {ROUNDS} rounds per game.</li>
          <li>Each word has a countdown: {TIME.Easy}s on Easy, {TIME.Medium}s on Medium, {TIME.Hard}s on Hard.</li>
          <li>Hints: reveal the <b>first letter</b> or a <b>clue</b> (−10 points each). <b>Skip</b> moves on and shows the answer, but breaks your streak.</li>
          <li>Points: 10 per letter + seconds left + a streak bonus (5 × streak from 2 in a row).</li>
        </ul>
      }
    >
      <div className="panel ws2-card">
        {phase === 'setup' && (
          <div className="stack center">
            <div className="big-title">🌀 Word Scramble</div>
            <p className="muted">{ROUNDS} rounds · {cat} · {diff}</p>
            <div><Button variant="primary" size="lg" onClick={start}>Start</Button></div>
          </div>
        )}
        {(phase === 'play' || phase === 'reveal') && (
          <div className="stack center">
            <div className="muted">Category: <b>{entry.cat}</b></div>
            <div className="ws2-letters">
              {scrambled.split('').map((ch, i) => (
                <span key={i}>{ch}</span>
              ))}
            </div>
            {phase === 'play' && (
              <>
                <div className="ws2-timer"><div style={{ width: `${(time / TIME[diff]) * 100}%` }} /></div>
                {(hints.first || hints.clue) && (
                  <div className="ws2-hints">
                    {hints.first && <span>Starts with <b>{entry.word[0]}</b></span>}
                    {hints.clue && <span>“{entry.clue}”</span>}
                  </div>
                )}
                <form className={`row row-center ${shake ? 'flash-bad' : ''}`} onSubmit={(e) => { e.preventDefault(); submit(); }}>
                  <input ref={inputRef} className="text-input ws2-input" value={input} onChange={(e) => setInput(e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase())} maxLength={entry.word.length} autoCapitalize="characters" autoComplete="off" autoCorrect="off" spellCheck={false} aria-label="Your answer" />
                  <Button variant="primary" type="submit">Submit</Button>
                </form>
                <div className="row row-center">
                  <Button size="sm" onClick={() => setHints((h) => ({ ...h, first: true }))} disabled={hints.first}>First letter</Button>
                  <Button size="sm" onClick={() => setHints((h) => ({ ...h, clue: true }))} disabled={hints.clue}>Clue</Button>
                  <Button size="sm" onClick={() => setScrambled(scramble(entry.word))}>🔀 Reshuffle</Button>
                  <Button size="sm" variant="ghost" onClick={() => { setStreak(0); finishRound(false, `Skipped. The word was ${entry.word}.`, true); }}>Skip ⏭</Button>
                </div>
              </>
            )}
            {phase === 'reveal' && result && (
              <div className={`ws2-result ${result.ok ? 'ok' : 'bad'}`}>
                <div>{result.text}</div>
                <div className="ws2-answer">{entry.word}</div>
                <div className="muted">{entry.clue}</div>
                <Button variant="primary" onClick={next}>{round >= ROUNDS ? 'See results' : 'Next word →'}</Button>
              </div>
            )}
          </div>
        )}
        {phase === 'done' && (
          <div className="stack center">
            <div className="big-title">Final score: {score}</div>
            <p>{log.filter((l) => l.ok).length}/{ROUNDS} correct · {log.filter((l) => l.skipped).length} skipped · best streak {bestStreak}</p>
            <div className="row row-center">
              {log.map((l, i) => (
                <span key={i} className={`ag-chip ${l.ok ? 'ok' : 'bad'}`}>{l.word}</span>
              ))}
            </div>
            <div><Button variant="primary" onClick={start}>Play again</Button></div>
          </div>
        )}
      </div>
    </GameShell>
  );
}
