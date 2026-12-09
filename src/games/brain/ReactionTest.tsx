import { useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button } from '../../components/ui';
import { useKeyDown, useSessionBest } from '../../lib/hooks';
import { sfx } from '../../lib/sound';
import './reaction.css';

type Phase = 'idle' | 'waiting' | 'go' | 'result' | 'early' | 'done';
const ROUNDS = 5;

function rating(ms: number) {
  if (ms < 200) return 'Lightning fast ⚡';
  if (ms < 250) return 'Excellent';
  if (ms < 300) return 'Good';
  if (ms < 400) return 'Average';
  return 'Keep practising';
}

export default function ReactionTest() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [times, setTimes] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const [early, setEarly] = useState(0);
  const [best, submitBest] = useSessionBest('reaction-best', true);
  const [bestAvg, submitAvg] = useSessionBest('reaction-avg', true);
  const goAt = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const arm = () => {
    setPhase('waiting');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      goAt.current = performance.now();
      setPhase('go');
      sfx.click();
    }, 1500 + Math.random() * 3500);
  };

  const press = () => {
    if (phase === 'idle' || phase === 'done') {
      setTimes([]);
      setEarly(0);
      setLast(null);
      arm();
    } else if (phase === 'waiting') {
      if (timer.current) clearTimeout(timer.current);
      setEarly((e) => e + 1);
      setPhase('early');
      sfx.bad();
    } else if (phase === 'go') {
      const ms = Math.round(performance.now() - goAt.current);
      const t = [...times, ms];
      setTimes(t);
      setLast(ms);
      submitBest(ms);
      sfx.good();
      if (t.length >= ROUNDS) {
        submitAvg(Math.round(t.reduce((a, b) => a + b, 0) / t.length));
        setPhase('done');
      } else setPhase('result');
    } else if (phase === 'result' || phase === 'early') arm();
  };
  useKeyDown((e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (!e.repeat) press();
    }
  });

  const avg = times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : null;
  const msg: Record<Phase, { title: string; sub: string }> = {
    idle: { title: 'Reaction Test', sub: `Click, tap or press Space to begin. ${ROUNDS} rounds.` },
    waiting: { title: 'Wait for green…', sub: "Don't click yet!" },
    go: { title: 'CLICK!', sub: 'Now now now!' },
    result: { title: `${last} ms`, sub: `${rating(last ?? 0)} — round ${times.length}/${ROUNDS}. Click to continue.` },
    early: { title: 'Too early!', sub: 'That round did not count. Click to try again.' },
    done: { title: `Average ${avg} ms`, sub: `${rating(avg ?? 0)}. Click to test again.` },
  };

  return (
    <GameShell
      title="Reaction Test"
      sound
      width="normal"
      stats={[
        { label: 'Round', value: `${Math.min(times.length + (phase === 'done' ? 0 : 1), ROUNDS)}/${ROUNDS}`, tone: 'accent' },
        { label: 'Average', value: avg ? `${avg} ms` : '—' },
        { label: 'Session best', value: best ? `${best} ms` : '—' },
        { label: 'Best average', value: bestAvg ? `${bestAvg} ms` : '—' },
        { label: 'Early clicks', value: early, tone: early ? 'bad' : undefined },
      ]}
      toolbar={<Button onClick={() => { if (timer.current) clearTimeout(timer.current); setPhase('idle'); setTimes([]); setEarly(0); setLast(null); }} style={{ marginLeft: 'auto' }}>↻ Retry</Button>}
      instructions={
        <ul>
          <li>Click, tap or press <kbd>Space</kbd> to start. The panel turns <b style={{ color: '#ef4444' }}>red</b> — wait.</li>
          <li>After a random delay it turns <b style={{ color: '#22c55e' }}>green</b>. Click as fast as you can! Your reaction time is measured in milliseconds.</li>
          <li>Clicking before green is an early click — that round is repeated.</li>
          <li>After {ROUNDS} rounds you get your average. Best single time and best average are kept for this session only.</li>
        </ul>
      }
    >
      <button className={`rx-panel ${phase}`} onPointerDown={(e) => { e.preventDefault(); press(); }} aria-live="polite">
        <span className="rx-title">{msg[phase].title}</span>
        <span className="rx-sub">{msg[phase].sub}</span>
      </button>
      {times.length > 0 && (
        <div className="rx-times">
          {times.map((t, i) => (
            <div key={i} className={t === Math.min(...times) ? 'best' : ''}>
              <small>#{i + 1}</small>
              <b>{t} ms</b>
            </div>
          ))}
        </div>
      )}
    </GameShell>
  );
}
