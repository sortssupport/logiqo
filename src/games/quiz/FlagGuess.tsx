import { useId, useMemo, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { useAutoPause, useInterval, useKeyDown, useSessionBest } from '../../lib/hooks';
import { shuffle } from '../../lib/random';
import { sfx } from '../../lib/sound';
import { CONTINENTS, FLAGS, FlagImage, type Continent, type FlagDef } from './flags';
import './quiz.css';
import './flags.css';

type Diff = 'Easy' | 'Medium' | 'Hard';
type Mode = 'quiz' | 'learn';
type Round = { flag: FlagDef; options: FlagDef[] }[];
type Answer = { flag: FlagDef; picked: FlagDef | null; correct: boolean; points: number };

/** Flags allowed for a difficulty: Easy = well-known flags, Medium adds tier 2, Hard = all. */
export const poolFor = (conts: Continent[], diff: Diff) =>
  FLAGS.filter((f) => conts.includes(f.continent) && f.tier <= (diff === 'Easy' ? 1 : diff === 'Medium' ? 2 : 3));

/** Build a round. On Hard, distractors come from the same continent (harder to tell apart). */
export function buildFlagRound(conts: Continent[], diff: Diff, count: number, rng = Math.random): Round {
  let pool = poolFor(conts, diff);
  if (pool.length < 4) pool = FLAGS.filter((f) => conts.includes(f.continent));
  return shuffle(pool, rng)
    .slice(0, count)
    .map((flag) => {
      const same = FLAGS.filter((f) => f !== flag && f.continent === flag.continent);
      const other = FLAGS.filter((f) => f !== flag && f.continent !== flag.continent);
      const src = diff === 'Hard' && same.length >= 3 ? same : diff === 'Easy' ? other.filter((f) => f.tier <= 2) : [...same, ...other];
      const wrong = shuffle(src.length >= 3 ? src : [...same, ...other], rng).slice(0, 3);
      return { flag, options: shuffle([flag, ...wrong], rng) };
    });
}

const BASE: Record<Diff, number> = { Easy: 100, Medium: 150, Hard: 200 };

export default function FlagGuess() {
  const uid = useId().replace(/:/g, '');
  const [mode, setMode] = useState<Mode>('quiz');
  const [conts, setConts] = useState<Continent[]>(CONTINENTS);
  const [diff, setDiff] = useState<Diff>('Medium');
  const [count, setCount] = useState(10);
  const [timer, setTimer] = useState(0);
  const [phase, setPhase] = useState<'setup' | 'play' | 'done'>('setup');
  const [round, setRound] = useState<Round>([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<FlagDef | null | 'timeout'>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [left, setLeft] = useState(0);
  const [paused, setPaused] = useState(false);
  const [streak, setStreak] = useState(0);
  const [best, submitBest] = useSessionBest('flag-guess');
  const [newBest, setNewBest] = useState(false);
  // learning mode
  const [hideNames, setHideNames] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  const available = poolFor(conts, diff).length;
  const live = round[idx];
  const done = picked !== null;
  const score = answers.reduce((s, a) => s + a.points, 0);

  const start = () => {
    if (!conts.length) return;
    const r = buildFlagRound(conts, diff, count);
    setRound(r);
    setIdx(0);
    setPicked(null);
    setAnswers([]);
    setLeft(timer);
    setPaused(false);
    setStreak(0);
    setNewBest(false);
    setPhase('play');
    sfx.click();
  };

  const answer = (f: FlagDef | null) => {
    if (!live || done || paused) return;
    const correct = f === live.flag;
    const nextStreak = correct ? streak + 1 : 0;
    const pts = correct ? BASE[diff] + (timer ? left * 10 : 0) + Math.min(nextStreak - 1, 5) * 20 : 0;
    setPicked(f ?? 'timeout');
    setAnswers((a) => [...a, { flag: live.flag, picked: f, correct, points: pts }]);
    setStreak(nextStreak);
    if (correct) sfx.good();
    else sfx.bad();
  };

  const next = () => {
    if (!done) return;
    if (idx + 1 >= round.length) {
      setPhase('done');
      const total = answers.reduce((s, a) => s + a.points, 0);
      setNewBest(submitBest(total) && total > 0);
      sfx.win();
      return;
    }
    setIdx(idx + 1);
    setPicked(null);
    setLeft(timer);
  };

  useInterval(() => {
    if (left <= 1) {
      setLeft(0);
      answer(null);
    } else setLeft(left - 1);
  }, mode === 'quiz' && phase === 'play' && timer > 0 && !done && !paused ? 1000 : null);

  useAutoPause(() => {
    if (phase === 'play' && timer) setPaused(true);
  });

  useKeyDown((e) => {
    if (mode !== 'quiz') return;
    if (phase === 'setup' && e.key === 'Enter') return start();
    if (phase !== 'play') return;
    if ((e.key === 'p' || e.key === 'P') && timer && !done) return setPaused((p) => !p);
    if (paused) return;
    const n = Number(e.key);
    if (n >= 1 && n <= 4 && live && !done) answer(live.options[n - 1]);
    else if ((e.key === 'Enter' || e.key === ' ') && done) {
      e.preventDefault();
      next();
    }
  });

  const toggleCont = (c: Continent) => setConts((cs) => (cs.includes(c) ? cs.filter((x) => x !== c) : [...cs, c]));
  const learnFlags = useMemo(() => FLAGS.filter((f) => conts.includes(f.continent)).sort((a, b) => a.name.localeCompare(b.name)), [conts]);

  const correctCount = answers.filter((a) => a.correct).length;
  const stats =
    mode === 'learn'
      ? [{ label: 'Flags shown', value: learnFlags.length, tone: 'accent' as const }, { label: 'Total flags', value: FLAGS.length }]
      : phase === 'play'
        ? [
            { label: 'Flag', value: `${idx + 1}/${round.length}`, tone: 'accent' as const },
            { label: 'Score', value: score },
            { label: 'Correct', value: `${correctCount}/${answers.length}` },
            ...(timer ? [{ label: 'Time', value: `${left}s`, tone: (left <= 3 ? 'bad' : undefined) as 'bad' | undefined }] : []),
            { label: 'Streak', value: streak },
          ]
        : [
            { label: 'Flags', value: FLAGS.length, tone: 'accent' as const },
            { label: 'Best (this visit)', value: best ?? '—' },
          ];

  const continentPicker = (
    <div className="quiz-field">
      <span className="segmented-label">Continents</span>
      <div className="quiz-cats">
        <button type="button" className={`chip ${conts.length === CONTINENTS.length ? 'on' : ''}`} onClick={() => setConts(conts.length === CONTINENTS.length ? [] : CONTINENTS)}>
          All
        </button>
        {CONTINENTS.map((c) => (
          <button key={c} type="button" className={`chip ${conts.includes(c) ? 'on' : ''}`} aria-pressed={conts.includes(c)} onClick={() => toggleCont(c)}>
            {c} <span className="muted">({FLAGS.filter((f) => f.continent === c).length})</span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <GameShell
      title="Flag Guessing"
      sound
      width="narrow"
      stats={stats}
      toolbar={
        <>
          <Segmented
            label="Mode"
            options={[{ value: 'quiz', label: '🎯 Quiz' }, { value: 'learn', label: '📖 Learn' }]}
            value={mode}
            onChange={(m: Mode) => {
              setMode(m);
              setPhase('setup');
              setRevealed(new Set());
            }}
          />
          {mode === 'quiz' && phase === 'play' && (
            <div className="row" style={{ marginLeft: 'auto' }}>
              {timer > 0 && <Button onClick={() => setPaused((p) => !p)} disabled={done}>{paused ? '▶ Resume' : '⏸ Pause'}</Button>}
              <Button onClick={start}>↻ Restart</Button>
              <Button variant="ghost" onClick={() => setPhase('setup')}>⚙ Setup</Button>
            </div>
          )}
        </>
      }
      instructions={
        <ul>
          <li><b>Quiz mode:</b> a flag is shown — choose the matching country from four options (click/tap or keys <kbd>1</kbd>–<kbd>4</kbd>, <kbd>Enter</kbd> for next).</li>
          <li>Choose continents, difficulty and an optional timer. Easy uses well-known flags; Hard includes every flag and picks wrong answers from the same continent.</li>
          <li>Points: Easy 100, Medium 150, Hard 200 per flag, +10 per second left, plus a streak bonus.</li>
          <li>After each answer the country, its capital and continent are revealed.</li>
          <li><b>Learn mode:</b> browse every flag by continent. Turn on "Hide names" and tap a flag to test yourself.</li>
          <li>All {FLAGS.length} flags are drawn locally as vector graphics; national coats of arms are simplified away.</li>
        </ul>
      }
    >
      {mode === 'learn' && (
        <div className="panel stack">
          {continentPicker}
          <div className="row">
            <Button size="sm" variant={hideNames ? 'primary' : 'secondary'} onClick={() => { setHideNames(!hideNames); setRevealed(new Set()); }}>
              {hideNames ? '🙈 Names hidden — tap to reveal' : '👁 Hide names'}
            </Button>
          </div>
          <div className="flag-grid">
            {learnFlags.map((f) => {
              const show = !hideNames || revealed.has(f.code);
              return (
                <button
                  key={f.code}
                  type="button"
                  className="flag-card"
                  onClick={() => hideNames && setRevealed((r) => new Set(r).add(f.code))}
                  aria-label={show ? `${f.name} flag` : 'Hidden flag name, tap to reveal'}
                >
                  <FlagImage flag={f} uid={`${uid}-l`} className="flag-img" />
                  <span className="flag-name">{show ? f.name : '?'}</span>
                  {show && <span className="flag-sub">{f.capital} · {f.continent}</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {mode === 'quiz' && phase === 'setup' && (
        <div className="panel quiz-setup">
          <h2 className="quiz-h">Flag quiz</h2>
          {continentPicker}
          <Segmented label="Difficulty" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} />
          <Segmented label="Flags" options={[{ value: 10, label: '10' }, { value: 20, label: '20' }, { value: 999, label: 'All' }]} value={count} onChange={setCount} />
          <Segmented label="Timer per flag" options={[{ value: 0, label: 'Off' }, { value: 10, label: '10s' }, { value: 20, label: '20s' }]} value={timer} onChange={setTimer} />
          <p className="muted small">{conts.length ? `${Math.max(available, 4)} flags in this selection.` : 'Select at least one continent.'}</p>
          <Button variant="primary" size="lg" onClick={start} disabled={!conts.length}>Start</Button>
        </div>
      )}

      {mode === 'quiz' && phase === 'play' && live && (
        <div className="panel quiz-card">
          <div className="quiz-progress" aria-hidden><div style={{ width: `${((idx + (done ? 1 : 0)) / round.length) * 100}%` }} /></div>
          {timer > 0 && !done && (
            <div className="quiz-timer" aria-hidden><div className={left <= 3 ? 'low' : ''} style={{ width: `${(left / timer) * 100}%` }} /></div>
          )}
          {paused ? (
            <div className="quiz-paused">
              <h2>Paused</h2>
              <Button variant="primary" onClick={() => setPaused(false)}>▶ Resume</Button>
            </div>
          ) : (
            <>
              <div className="flag-stage">
                <FlagImage flag={live.flag} uid={`${uid}-q${idx}`} className="flag-big" />
              </div>
              <h2 className="quiz-q center">Which country's flag is this?</h2>
              <div className="quiz-options">
                {live.options.map((o, i) => {
                  let cls = 'quiz-opt';
                  if (done) cls += o === live.flag ? ' correct' : o === picked ? ' wrong' : ' dim';
                  return (
                    <button key={o.code} type="button" className={cls} disabled={done} onClick={() => answer(o)}>
                      <span className="quiz-key">{i + 1}</span>
                      <span>{o.name}</span>
                    </button>
                  );
                })}
              </div>
              {done && (
                <div className={`quiz-feedback ${picked === live.flag ? 'good' : 'bad'}`}>
                  <b>
                    {picked === live.flag ? `✓ Correct! +${answers[answers.length - 1]?.points ?? 0}` : picked === 'timeout' ? "⏱ Time's up!" : '✗ Not quite.'}
                  </b>
                  <p>
                    This is the flag of <b>{live.flag.name}</b> — capital {live.flag.capital}, in {live.flag.continent}.
                  </p>
                  <Button variant="primary" onClick={next} autoFocus>{idx + 1 >= round.length ? 'See results' : 'Next flag →'}</Button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {mode === 'quiz' && phase === 'done' && (
        <div className="panel quiz-results">
          <h2 className="quiz-h">{correctCount === answers.length ? '🏆 Perfect!' : correctCount / answers.length >= 0.7 ? '🌟 Great job!' : '🌍 Keep exploring!'}</h2>
          <div className="quiz-summary">
            <div><span className="big">{score}</span><span className="muted">points</span></div>
            <div><span className="big">{correctCount}/{answers.length}</span><span className="muted">correct</span></div>
            <div><span className="big">{answers.length ? Math.round((correctCount / answers.length) * 100) : 0}%</span><span className="muted">accuracy</span></div>
          </div>
          {newBest ? <p className="center good-text">New best score for this visit!</p> : best !== null && <p className="center muted">Best this visit: {best}</p>}
          <div className="row row-center">
            <Button variant="primary" onClick={start}>Play again</Button>
            <Button onClick={() => setPhase('setup')}>Change settings</Button>
          </div>
          {answers.some((a) => !a.correct) && <h3>Flags to review</h3>}
          <div className="flag-grid">
            {answers.filter((a) => !a.correct).map((a, i) => (
              <div key={a.flag.code + i} className="flag-card static">
                <FlagImage flag={a.flag} uid={`${uid}-r${i}`} className="flag-img" />
                <span className="flag-name">{a.flag.name}</span>
                <span className="flag-sub">You said: {a.picked ? a.picked.name : 'no answer'}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </GameShell>
  );
}
