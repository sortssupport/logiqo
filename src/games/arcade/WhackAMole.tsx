import { useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Overlay, Segmented } from '../../components/ui';
import { useAutoPause, useInterval, useSessionBest } from '../../lib/hooks';
import { sfx } from '../../lib/sound';
import './whack.css';

type Status = 'ready' | 'playing' | 'paused' | 'over';
type Hole = { up: boolean; until: number; hit: boolean; golden: boolean; id: number };
const HOLES = 9;
const TICK = 50;

export default function WhackAMole() {
  const [duration, setDuration] = useState(60);
  const [status, setStatus] = useState<Status>('ready');
  const fresh = () => Array.from({ length: HOLES }, (_, i) => ({ up: false, until: 0, hit: false, golden: false, id: i }));
  const [holes, setHolesState] = useState<Hole[]>(fresh);
  const holesRef = useRef<Hole[]>(holes);
  const setHoles = (h: Hole[]) => {
    holesRef.current = h;
    setHolesState(h);
  };
  const [time, setTime] = useState(0); // ms elapsed
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const [missed, setMissed] = useState(0);
  const [whiffs, setWhiffs] = useState(0);
  const [best, submitBest] = useSessionBest('whack-' + duration);
  const nextSpawn = useRef(0);
  const seq = useRef(100);

  const attempts = hits + missed + whiffs;
  const accuracy = attempts ? Math.round((hits / attempts) * 100) : 100;
  const remaining = Math.max(0, duration * 1000 - time);
  const progress = time / (duration * 1000);

  const start = () => {
    setHoles(fresh());
    setTime(0);
    setScore(0);
    setHits(0);
    setMissed(0);
    setWhiffs(0);
    nextSpawn.current = 400;
    setStatus('playing');
  };

  useInterval(
    () => {
      const t = time + TICK;
      setTime(t);
      if (t >= duration * 1000) {
        setHoles(holesRef.current.map((h) => ({ ...h, up: false })));
        setStatus('over');
        submitBest(score);
        sfx.win();
        return;
      }
      // difficulty ramps up over time
      const p = t / (duration * 1000);
      const stay = 1100 - p * 600; // how long a mole stays up
      const gap = 750 - p * 450; // time between spawns
      const maxUp = p < 0.33 ? 1 : p < 0.66 ? 2 : 3;
      let newMisses = 0;
      let next = holesRef.current.map((h) => {
        if (h.up && t >= h.until) {
          if (!h.hit) newMisses++;
          return { ...h, up: false, hit: false };
        }
        return h;
      });
      if (t >= nextSpawn.current && next.filter((h) => h.up).length < maxUp) {
        const free = next.filter((h) => !h.up);
        if (free.length) {
          const h = free[Math.floor(Math.random() * free.length)];
          next = next.map((x) => (x.id === h.id ? { ...x, up: true, hit: false, until: t + stay * (0.8 + Math.random() * 0.4), golden: Math.random() < 0.1, id: x.id } : x));
          nextSpawn.current = t + gap * (0.7 + Math.random() * 0.6);
        }
      }
      if (newMisses) setMissed((m) => m + newMisses);
      setHoles(next);
    },
    status === 'playing' ? TICK : null,
  );

  const whack = (i: number) => {
    if (status !== 'playing') return;
    const h = holesRef.current[i];
    if (h.up && !h.hit) {
      const pts = h.golden ? 30 : 10;
      setScore((s) => s + pts);
      setHits((x) => x + 1);
      sfx.pop();
      seq.current++;
      setHoles(holesRef.current.map((x, k) => (k === i ? { ...x, hit: true, until: time + 180 } : x)));
    } else if (!h.up) {
      setWhiffs((w) => w + 1);
      sfx.hit();
    }
  };

  const togglePause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  useAutoPause(() => setStatus((s) => (s === 'playing' ? 'paused' : s)));

  return (
    <GameShell
      title="Whack-a-Mole"
      sound
      width="narrow"
      stats={[
        { label: 'Time', value: `${Math.ceil(remaining / 1000)}s`, tone: remaining < 5000 && status === 'playing' ? 'bad' : undefined },
        { label: 'Score', value: score, tone: 'accent' },
        { label: 'Hits', value: hits },
        { label: 'Accuracy', value: `${accuracy}%` },
        { label: 'Best', value: best ?? '—' },
      ]}
      toolbar={
        <>
          <Segmented label="Mode" options={[{ value: 30, label: '30s' }, { value: 60, label: '60s' }, { value: 90, label: '90s' }]} value={duration} onChange={setDuration} disabled={status === 'playing' || status === 'paused'} />
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={togglePause} disabled={status !== 'playing' && status !== 'paused'}>
              {status === 'paused' ? '▶ Resume' : '⏸ Pause'}
            </Button>
            <Button onClick={start}>↻ Restart</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>Click or tap moles as they pop out of their holes. Each mole is worth 10 points; rare golden moles are worth 30.</li>
          <li>A mole that hides before you hit it counts as a miss, and clicking an empty hole counts as a whiff. Both lower your accuracy.</li>
          <li>Moles appear faster, stay up for less time and show up in bigger groups as the clock runs down.</li>
          <li>Choose a 30, 60 or 90-second round.</li>
        </ul>
      }
    >
      <div className="whack-wrap">
        <div className="whack-progress"><div style={{ width: `${Math.min(100, progress * 100)}%` }} /></div>
        <div className="whack-grid">
          {holes.map((h, i) => (
            <button key={i} className={`whack-hole ${h.up ? 'up' : ''} ${h.hit ? 'hit' : ''} ${h.golden ? 'golden' : ''}`} onPointerDown={(e) => { e.preventDefault(); whack(i); }} aria-label={h.up ? 'Mole!' : 'Empty hole'}>
              <span className="mole">
                <span className="mole-face">{h.hit ? '😵' : ''}</span>
              </span>
              <span className="dirt" />
            </button>
          ))}
        </div>
        {status === 'ready' && (
          <Overlay title="🔨 Whack-a-Mole" subtitle={`${duration}-second round. Hit as many moles as you can!`}>
            <Button variant="primary" size="lg" onClick={start}>Start</Button>
          </Overlay>
        )}
        {status === 'paused' && (
          <Overlay title="Paused">
            <Button variant="primary" onClick={togglePause}>Resume</Button>
            <Button onClick={start}>Restart</Button>
          </Overlay>
        )}
        {status === 'over' && (
          <Overlay title="Time's up!" subtitle={<>Score <b>{score}</b> · {hits} hits · {missed} missed · {whiffs} whiffs · {accuracy}% accuracy</>}>
            <Button variant="primary" onClick={start}>Play again</Button>
          </Overlay>
        )}
      </div>
    </GameShell>
  );
}
