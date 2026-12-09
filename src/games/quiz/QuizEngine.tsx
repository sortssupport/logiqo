import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { useAutoPause, useInterval, useKeyDown, useSessionBest } from '../../lib/hooks';
import { shuffle } from '../../lib/random';
import { sfx } from '../../lib/sound';
import { categoriesOf, type Difficulty, type Question } from './bank';
import './quiz.css';

export type QuizConfig = {
  id: string;
  title: string;
  bank: Question[];
  intro?: ReactNode;
  /** 'hint': the extra field is a hint the player may reveal. 'art': the extra field is an illustration (emoji). */
  extraAs?: 'hint' | 'art';
  /** Per-category illustration shown above the question. */
  catIcon?: Record<string, string>;
  defaultTimer?: 0 | 15 | 30 | 45;
  counts?: number[];
};

type DiffSel = 'Mixed' | 'Easy' | 'Medium' | 'Hard';
type Phase = 'setup' | 'play' | 'done';
type Live = { q: Question; options: string[] };
type Answer = { q: Question; picked: string | null; correct: boolean; points: number; secs: number };

const DIFF_NAME: Record<Difficulty, string> = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
const LIFELINES = 3;

/** Points for an answer: difficulty base + time bonus, halved when an aid was used. */
export function pointsFor(diff: Difficulty, timeLeft: number, aided: boolean) {
  const p = diff * 100 + Math.max(0, timeLeft) * 5;
  return aided ? Math.round(p / 2) : p;
}

/** Choose `count` questions matching the filters, in random order, with shuffled options. */
export function buildRound(bank: Question[], cats: string[], diff: DiffSel, count: number, rng = Math.random): Live[] {
  let pool = bank.filter((q) => cats.includes(q.cat));
  if (diff !== 'Mixed') {
    const d = diff === 'Easy' ? 1 : diff === 'Medium' ? 2 : 3;
    const exact = pool.filter((q) => q.diff === d);
    // fall back to the whole pool if a narrow filter leaves too few questions
    pool = exact.length >= Math.min(count, 5) ? exact : pool;
  }
  return shuffle(pool, rng)
    .slice(0, count)
    .map((q) => ({ q, options: shuffle([q.a, ...q.wrong], rng) }));
}

export function QuizEngine({ id, title, bank, intro, extraAs, catIcon, defaultTimer = 0, counts = [10, 20, 30] }: QuizConfig) {
  const allCats = useMemo(() => categoriesOf(bank), [bank]);
  const [cats, setCats] = useState<string[]>(allCats);
  const [diff, setDiff] = useState<DiffSel>('Mixed');
  const [count, setCount] = useState(counts[0]);
  const [timer, setTimer] = useState<number>(defaultTimer);
  const [phase, setPhase] = useState<Phase>('setup');
  const [round, setRound] = useState<Live[]>([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [left, setLeft] = useState(0);
  const [spent, setSpent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hintShown, setHintShown] = useState(false);
  const [removed, setRemoved] = useState<string[]>([]);
  const [lifelines, setLifelines] = useState(LIFELINES);
  const [streak, setStreak] = useState(0);
  const [best, submitBest] = useSessionBest(`quiz-${id}`);
  const [newBest, setNewBest] = useState(false);

  const live = round[idx];
  const revealed = picked !== null;
  const score = answers.reduce((s, a) => s + a.points, 0);
  const correctCount = answers.filter((a) => a.correct).length;
  const available = bank.filter((q) => cats.includes(q.cat)).length;

  const start = () => {
    if (!cats.length) return;
    const r = buildRound(bank, cats, diff, count);
    setRound(r);
    setIdx(0);
    setPicked(null);
    setAnswers([]);
    setLeft(timer);
    setSpent(0);
    setPaused(false);
    setHintShown(false);
    setRemoved([]);
    setLifelines(LIFELINES);
    setStreak(0);
    setNewBest(false);
    setPhase('play');
    sfx.click();
  };

  const answer = (opt: string | null) => {
    if (!live || revealed || paused) return;
    const correct = opt === live.q.a;
    const aided = hintShown || removed.length > 0;
    const pts = correct ? pointsFor(live.q.diff, timer ? left : 0, aided) : 0;
    setPicked(opt ?? '__timeout__');
    setAnswers((a) => [...a, { q: live.q, picked: opt, correct, points: pts, secs: spent }]);
    setStreak(correct ? streak + 1 : 0);
    if (correct) sfx.good();
    else sfx.bad();
  };

  const next = () => {
    if (!revealed) return;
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
    setSpent(0);
    setHintShown(false);
    setRemoved([]);
  };

  const fiftyFifty = () => {
    if (!live || revealed || lifelines <= 0 || removed.length) return;
    const wrong = shuffle(live.q.wrong).slice(0, 2);
    setRemoved(wrong);
    setLifelines(lifelines - 1);
    sfx.pop();
  };

  useInterval(() => {
    setSpent((s) => s + 1);
    if (!timer) return;
    if (left <= 1) {
      setLeft(0);
      answer(null);
    } else setLeft(left - 1);
  }, phase === 'play' && !revealed && !paused ? 1000 : null);

  useAutoPause(() => {
    if (phase === 'play' && timer) setPaused(true);
  });

  useKeyDown((e) => {
    if (phase !== 'play') {
      if (e.key === 'Enter' && phase === 'setup') start();
      return;
    }
    if (e.key === 'p' || e.key === 'P') {
      if (timer && !revealed) setPaused((p) => !p);
      return;
    }
    if (paused) return;
    const n = Number(e.key);
    if (n >= 1 && n <= 4 && live && !revealed) {
      const opt = live.options[n - 1];
      if (!removed.includes(opt)) answer(opt);
    } else if ((e.key === 'Enter' || e.key === ' ') && revealed) {
      e.preventDefault();
      next();
    } else if ((e.key === 'h' || e.key === 'H') && extraAs === 'hint' && live?.q.extra && !revealed) setHintShown(true);
  });

  const toggleCat = (c: string) => setCats((cs) => (cs.includes(c) ? cs.filter((x) => x !== c) : [...cs, c]));

  const instructions = (
    <ul>
      {intro && <li>{intro}</li>}
      <li>Pick categories, difficulty, number of questions and an optional per-question timer, then press <b>Start</b>.</li>
      <li>Each question has four options. Click/tap an answer or press <kbd>1</kbd>–<kbd>4</kbd>. Press <kbd>Enter</kbd> for the next question.</li>
      <li>Points: Easy 100, Medium 200, Hard 300, plus 5 per second left on the timer. Using a hint or 50:50 halves the points.</li>
      <li>You get {LIFELINES} × 50:50 lifelines per round{extraAs === 'hint' ? <>, and a hint for every puzzle (<kbd>H</kbd>)</> : null}.</li>
      {timer > 0 && <li>Press <kbd>P</kbd> or the Pause button to pause; the question is hidden while paused.</li>}
      <li>At the end you'll see accuracy by category and can review every answer with its explanation.</li>
    </ul>
  );

  const stats = phase === 'play'
    ? [
        { label: 'Question', value: `${idx + 1}/${round.length}`, tone: 'accent' as const },
        { label: 'Score', value: score },
        { label: 'Correct', value: `${correctCount}/${answers.length}` },
        ...(timer ? [{ label: 'Time', value: `${left}s`, tone: (left <= 5 ? 'bad' : undefined) as 'bad' | undefined }] : []),
        { label: 'Streak', value: streak },
      ]
    : [
        { label: 'Questions', value: bank.length, tone: 'accent' as const },
        { label: 'Best (this visit)', value: best ?? '—' },
      ];

  return (
    <GameShell
      title={title}
      sound
      width="narrow"
      instructions={instructions}
      stats={stats}
      toolbar={
        phase === 'play' ? (
          <div className="row" style={{ marginLeft: 'auto' }}>
            {timer > 0 && (
              <Button onClick={() => setPaused((p) => !p)} disabled={revealed}>
                {paused ? '▶ Resume' : '⏸ Pause'}
              </Button>
            )}
            <Button onClick={start}>↻ Restart</Button>
            <Button variant="ghost" onClick={() => setPhase('setup')}>⚙ Setup</Button>
          </div>
        ) : undefined
      }
    >
      {phase === 'setup' && (
        <div className="panel quiz-setup">
          <h2 className="quiz-h">Choose your quiz</h2>
          <div className="quiz-field">
            <span className="segmented-label">Categories</span>
            <div className="quiz-cats">
              <button type="button" className={`chip ${cats.length === allCats.length ? 'on' : ''}`} onClick={() => setCats(cats.length === allCats.length ? [] : allCats)}>
                All
              </button>
              {allCats.map((c) => (
                <button key={c} type="button" className={`chip ${cats.includes(c) ? 'on' : ''}`} aria-pressed={cats.includes(c)} onClick={() => toggleCat(c)}>
                  {catIcon?.[c] ? `${catIcon[c]} ` : ''}
                  {c} <span className="muted">({bank.filter((q) => q.cat === c).length})</span>
                </button>
              ))}
            </div>
          </div>
          <Segmented label="Difficulty" options={['Mixed', 'Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} />
          <Segmented label="Questions" options={counts.map((c) => ({ value: c, label: String(c) }))} value={count} onChange={setCount} />
          <Segmented label="Timer per question" options={[{ value: 0, label: 'Off' }, { value: 15, label: '15s' }, { value: 30, label: '30s' }, { value: 45, label: '45s' }]} value={timer} onChange={setTimer} />
          <p className="muted small">{cats.length ? `${available} questions available in the selected categories. Questions and answer order are shuffled every round.` : 'Select at least one category.'}</p>
          <Button variant="primary" size="lg" onClick={start} disabled={!cats.length}>
            Start quiz
          </Button>
        </div>
      )}

      {phase === 'play' && live && (
        <div className="panel quiz-card">
          <div className="quiz-progress" aria-hidden>
            <div style={{ width: `${((idx + (revealed ? 1 : 0)) / round.length) * 100}%` }} />
          </div>
          {timer > 0 && !revealed && (
            <div className="quiz-timer" aria-hidden>
              <div className={left <= 5 ? 'low' : ''} style={{ width: `${(left / timer) * 100}%` }} />
            </div>
          )}
          {paused ? (
            <div className="quiz-paused">
              <h2>Paused</h2>
              <p className="muted">The question is hidden while the quiz is paused.</p>
              <Button variant="primary" onClick={() => setPaused(false)}>▶ Resume</Button>
            </div>
          ) : (
            <>
              <div className="quiz-meta">
                <span className="tag">{live.q.cat}</span>
                <span className={`tag diff-${live.q.diff}`}>{DIFF_NAME[live.q.diff]}</span>
              </div>
              {(extraAs === 'art' && live.q.extra) || catIcon?.[live.q.cat] ? (
                <div className="quiz-art" aria-hidden>
                  {extraAs === 'art' && live.q.extra ? live.q.extra : catIcon?.[live.q.cat]}
                </div>
              ) : null}
              <h2 className="quiz-q">{live.q.q}</h2>
              <div className="quiz-options">
                {live.options.map((o, i) => {
                  const gone = removed.includes(o);
                  let cls = 'quiz-opt';
                  if (revealed) {
                    if (o === live.q.a) cls += ' correct';
                    else if (o === picked) cls += ' wrong';
                    else cls += ' dim';
                  }
                  if (gone && !revealed) cls += ' gone';
                  return (
                    <button key={o} type="button" className={cls} disabled={revealed || gone} onClick={() => answer(o)}>
                      <span className="quiz-key">{i + 1}</span>
                      <span>{o}</span>
                    </button>
                  );
                })}
              </div>
              {!revealed && (
                <div className="row row-center quiz-aids">
                  <Button size="sm" variant="ghost" onClick={fiftyFifty} disabled={lifelines <= 0 || removed.length > 0}>
                    50:50 ({lifelines})
                  </Button>
                  {extraAs === 'hint' && live.q.extra && (
                    <Button size="sm" variant="ghost" onClick={() => setHintShown(true)} disabled={hintShown}>
                      💡 Hint
                    </Button>
                  )}
                </div>
              )}
              {hintShown && !revealed && live.q.extra && <div className="quiz-hint">💡 {live.q.extra}</div>}
              {revealed && (
                <div className={`quiz-feedback ${picked === live.q.a ? 'good' : 'bad'}`}>
                  <b>
                    {picked === live.q.a
                      ? `✓ Correct! +${answers[answers.length - 1]?.points ?? 0}`
                      : picked === '__timeout__'
                        ? `⏱ Time's up — the answer is ${live.q.a}.`
                        : `✗ Not quite — the answer is ${live.q.a}.`}
                  </b>
                  <p>{live.q.exp}</p>
                  <Button variant="primary" onClick={next} autoFocus>
                    {idx + 1 >= round.length ? 'See results' : 'Next question →'}
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {phase === 'done' && (
        <Results
          answers={answers}
          best={best}
          newBest={newBest}
          onAgain={start}
          onSetup={() => setPhase('setup')}
        />
      )}
    </GameShell>
  );
}

function Results({ answers, best, newBest, onAgain, onSetup }: { answers: Answer[]; best: number | null; newBest: boolean; onAgain: () => void; onSetup: () => void }) {
  const [showAll, setShowAll] = useState(false);
  const score = answers.reduce((s, a) => s + a.points, 0);
  const correct = answers.filter((a) => a.correct).length;
  const acc = answers.length ? Math.round((correct / answers.length) * 100) : 0;
  const byCat = new Map<string, { n: number; c: number }>();
  answers.forEach((a) => {
    const e = byCat.get(a.q.cat) ?? { n: 0, c: 0 };
    e.n++;
    if (a.correct) e.c++;
    byCat.set(a.q.cat, e);
  });
  const grade = acc >= 90 ? '🏆 Outstanding!' : acc >= 70 ? '🌟 Great job!' : acc >= 50 ? '👍 Good effort!' : '📚 Keep practising!';
  const list = showAll ? answers : answers.filter((a) => !a.correct);
  return (
    <div className="panel quiz-results">
      <div className="quiz-ring" style={{ '--p': acc } as CSSProperties} role="img" aria-label={`${acc}% accuracy`}>
        <div>
          <strong>{acc}%</strong>
          <span>accuracy</span>
        </div>
      </div>
      <h2 className="quiz-h">{grade}</h2>
      <div className="quiz-summary">
        <div><span className="big">{score}</span><span className="muted">points</span></div>
        <div><span className="big">{correct}/{answers.length}</span><span className="muted">correct</span></div>
        <div><span className="big">{acc}%</span><span className="muted">accuracy</span></div>
      </div>
      {newBest ? <p className="center good-text">New best score for this visit!</p> : best !== null && <p className="center muted">Best this visit: {best}</p>}
      <div className="quiz-bycat">
        {[...byCat].map(([c, e]) => (
          <div key={c} className="quiz-catrow">
            <span>{c}</span>
            <div className="quiz-catbar"><div style={{ width: `${(e.c / e.n) * 100}%` }} /></div>
            <span className="muted">{e.c}/{e.n}</span>
          </div>
        ))}
      </div>
      <div className="row row-center">
        <Button variant="primary" onClick={onAgain}>Play again</Button>
        <Button onClick={onSetup}>Change settings</Button>
      </div>
      <div className="quiz-review">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h3>{showAll ? 'All answers' : list.length ? 'Review mistakes' : 'No mistakes — perfect round!'}</h3>
          <Button size="sm" variant="ghost" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show mistakes only' : 'Show all'}</Button>
        </div>
        {list.map((a, i) => (
          <div key={a.q.id + i} className={`quiz-rev ${a.correct ? 'good' : 'bad'}`}>
            <div className="quiz-rev-q">{a.correct ? '✓' : '✗'} {a.q.q}</div>
            {!a.correct && <div className="small">Your answer: <b>{a.picked ?? 'no answer (time ran out)'}</b></div>}
            <div className="small">Correct answer: <b>{a.q.a}</b></div>
            <div className="small muted">{a.q.exp}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
