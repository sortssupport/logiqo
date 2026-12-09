import { useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { useAutoPause, useInterval, useKeyDown, useSessionBest } from '../../lib/hooks';
import { randInt, shuffle } from '../../lib/random';
import { sfx } from '../../lib/sound';
import './mathchallenge.css';

type Op = '+' | '−' | '×' | '÷' | 'mix';
type Diff = 'Easy' | 'Medium' | 'Hard';
type AnswerMode = 'choice' | 'typed';
type Q = { text: string; answer: number; options: number[] };
type Status = 'setup' | 'playing' | 'paused' | 'done';
const DURATION = 60;
const RANGE: Record<Diff, [number, number, number]> = { Easy: [1, 10, 10], Medium: [5, 50, 12], Hard: [10, 200, 20] }; // add/sub min,max; mult table max

export function makeQuestion(op: Op, diff: Diff): Q {
  const real: Exclude<Op, 'mix'> = op === 'mix' ? (['+', '−', '×', '÷'] as const)[randInt(0, 3)] : op;
  const [lo, hi, mt] = RANGE[diff];
  let a = 0, b = 0, answer = 0;
  if (real === '+') { a = randInt(lo, hi); b = randInt(lo, hi); answer = a + b; }
  else if (real === '−') { a = randInt(lo, hi); b = randInt(lo, hi); if (b > a) [a, b] = [b, a]; answer = a - b; }
  else if (real === '×') { a = randInt(2, mt); b = randInt(2, diff === 'Hard' ? 15 : mt); answer = a * b; }
  else { b = randInt(2, mt); answer = randInt(2, diff === 'Hard' ? 15 : mt); a = b * answer; }
  const opts = new Set<number>([answer]);
  const spread = Math.max(3, Math.round(Math.abs(answer) * 0.15));
  while (opts.size < 4) {
    const d = randInt(-spread, spread) || 1;
    const v = answer + d;
    if (v >= 0) opts.add(v);
  }
  return { text: `${a} ${real} ${b}`, answer, options: shuffle([...opts]) };
}

export default function MathChallenge() {
  const [op, setOp] = useState<Op>('mix');
  const [diff, setDiff] = useState<Diff>('Easy');
  const [mode, setMode] = useState<AnswerMode>('choice');
  const [status, setStatus] = useState<Status>('setup');
  const [q, setQ] = useState<Q>(() => makeQuestion('mix', 'Easy'));
  const [time, setTime] = useState(DURATION);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [log, setLog] = useState<{ q: string; given: number | null; answer: number; ok: boolean }[]>([]);
  const [typed, setTyped] = useState('');
  const [fb, setFb] = useState<{ ok: boolean; text: string } | null>(null);
  const [best, submitBest] = useSessionBest(`math-${op}-${diff}`);
  const inputRef = useRef<HTMLInputElement>(null);

  const start = () => {
    setQ(makeQuestion(op, diff));
    setTime(DURATION);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setLog([]);
    setTyped('');
    setFb(null);
    setStatus('playing');
  };
  useEffect(() => {
    if (status === 'playing' && mode === 'typed') inputRef.current?.focus();
  }, [status, mode, q]);

  useInterval(() => {
    if (time <= 1) {
      setTime(0);
      setStatus('done');
      sfx.win();
    } else setTime(time - 1);
  }, status === 'playing' ? 1000 : null);
  useEffect(() => {
    if (status === 'done') submitBest(score);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);
  useAutoPause(() => setStatus((s) => (s === 'playing' ? 'paused' : s)));

  const answer = (v: number | null) => {
    if (status !== 'playing') return;
    const ok = v === q.answer;
    setLog((l) => [...l, { q: q.text, given: v, answer: q.answer, ok }]);
    if (ok) {
      const ns = streak + 1;
      const bonus = Math.min(10, Math.floor(ns / 3) * 2); // +2 every 3 in a row, capped
      setScore((s) => s + 10 + bonus);
      setStreak(ns);
      setBestStreak((b) => Math.max(b, ns));
      setFb({ ok: true, text: bonus ? `Correct! +${10 + bonus} (streak ×${ns})` : 'Correct! +10' });
      sfx.good();
    } else {
      setStreak(0);
      setFb({ ok: false, text: `${q.text} = ${q.answer}` });
      sfx.bad();
    }
    setTyped('');
    setQ(makeQuestion(op, diff));
  };

  useKeyDown((e) => {
    if (status === 'playing' && mode === 'choice' && ['1', '2', '3', '4'].includes(e.key)) answer(q.options[Number(e.key) - 1]);
    if ((e.key === 'p' || e.key === 'P' || e.key === 'Escape') && (status === 'playing' || status === 'paused')) setStatus((s) => (s === 'playing' ? 'paused' : 'playing'));
  });

  const correct = log.filter((l) => l.ok).length;
  const accuracy = log.length ? Math.round((correct / log.length) * 100) : 0;
  const locked = status === 'playing' || status === 'paused';

  return (
    <GameShell
      title="Math Challenge"
      sound
      width="narrow"
      stats={[
        { label: 'Time', value: `${time}s`, tone: time <= 10 && status === 'playing' ? 'bad' : 'accent' },
        { label: 'Score', value: score },
        { label: 'Streak', value: streak },
        { label: 'Best', value: best ?? '—' },
      ]}
      toolbar={
        <>
          <Segmented label="Operation" options={[{ value: '+' as Op, label: '+' }, { value: '−' as Op, label: '−' }, { value: '×' as Op, label: '×' }, { value: '÷' as Op, label: '÷' }, { value: 'mix' as Op, label: 'Mixed' }]} value={op} onChange={setOp} disabled={locked} />
          <Segmented label="Level" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} disabled={locked} />
          <Segmented label="Answer" options={[{ value: 'choice' as AnswerMode, label: 'Multiple choice' }, { value: 'typed' as AnswerMode, label: 'Type it' }]} value={mode} onChange={setMode} disabled={locked} />
        </>
      }
      instructions={
        <ul>
          <li>Answer as many questions as you can in {DURATION} seconds.</li>
          <li>Choose an operation (+, −, ×, ÷ or Mixed), a difficulty, and whether to pick from 4 choices or type the answer.</li>
          <li>Each correct answer is worth 10 points. Every 3 in a row adds a streak bonus (+2, +4 … up to +10). A wrong answer resets your streak.</li>
          <li>Multiple choice: click or press <kbd>1</kbd>–<kbd>4</kbd>. Typed: enter the number and press <kbd>Enter</kbd>. Division answers are always whole numbers.</li>
          <li><kbd>P</kbd> pauses.</li>
        </ul>
      }
    >
      <div className="panel mc-card">
        {status === 'setup' && (
          <div className="stack center">
            <div className="big-title">➗ Math Challenge</div>
            <p className="muted">{DURATION} seconds · {op === 'mix' ? 'mixed operations' : op} · {diff} · {mode === 'choice' ? 'multiple choice' : 'typed answers'}</p>
            <div><Button variant="primary" size="lg" onClick={start}>Start</Button></div>
          </div>
        )}
        {status === 'paused' && (
          <div className="stack center">
            <div className="big-title">Paused</div>
            <div className="row row-center"><Button variant="primary" onClick={() => setStatus('playing')}>Resume</Button><Button onClick={start}>Restart</Button></div>
          </div>
        )}
        {status === 'playing' && (
          <div className="stack center">
            <div className="mc-timer"><div style={{ width: `${(time / DURATION) * 100}%` }} /></div>
            <div className="mc-question">{q.text} = ?</div>
            {mode === 'choice' ? (
              <div className="mc-options">
                {q.options.map((o, i) => (
                  <Button key={`${q.text}-${o}`} size="lg" onClick={() => answer(o)}>
                    <small className="muted">{i + 1}</small> {o}
                  </Button>
                ))}
              </div>
            ) : (
              <form
                className="row row-center"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (typed.trim() !== '') answer(Number(typed));
                }}
              >
                <input ref={inputRef} className="text-input mc-input" inputMode="numeric" pattern="-?[0-9]*" value={typed} onChange={(e) => setTyped(e.target.value.replace(/[^0-9-]/g, ''))} aria-label="Your answer" />
                <Button variant="primary" size="lg" type="submit">Enter</Button>
              </form>
            )}
            <div className={`mc-fb ${fb ? (fb.ok ? 'ok' : 'bad') : ''}`}>{fb ? (fb.ok ? '✓ ' : '✗ ') + fb.text : ' '}</div>
            <div className="row row-center"><Button size="sm" variant="ghost" onClick={() => setStatus('paused')}>⏸ Pause</Button><Button size="sm" variant="ghost" onClick={start}>↻ Restart</Button></div>
          </div>
        )}
        {status === 'done' && (
          <div className="stack">
            <div className="big-title center">⏱ Time's up!</div>
            <div className="row row-center">
              <b>Score {score}</b>· {correct} correct · {log.length - correct} wrong · {accuracy}% accuracy · best streak {bestStreak}
            </div>
            <div className="mc-log">
              {log.map((l, i) => (
                <div key={i} className={l.ok ? 'ok' : 'bad'}>
                  {l.ok ? '✓' : '✗'} {l.q} = {l.answer} {!l.ok && <span className="muted">(you: {l.given ?? '—'})</span>}
                </div>
              ))}
            </div>
            <div className="row row-center"><Button variant="primary" onClick={start}>Play again</Button><Button onClick={() => setStatus('setup')}>Change settings</Button></div>
          </div>
        )}
      </div>
    </GameShell>
  );
}
