import { useEffect, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { useKeyDown, useSessionBest } from '../../lib/hooks';
import { sfx, tone } from '../../lib/sound';
import './simon.css';

const PADS = [
  { color: '#22c55e', lit: '#86efac', freq: 392, key: '1' },
  { color: '#ef4444', lit: '#fca5a5', freq: 330, key: '2' },
  { color: '#eab308', lit: '#fef08a', freq: 262, key: '3' },
  { color: '#3b82f6', lit: '#93c5fd', freq: 196, key: '4' },
  { color: '#a855f7', lit: '#d8b4fe', freq: 440, key: '5' },
  { color: '#f97316', lit: '#fdba74', freq: 494, key: '6' },
];
type Status = 'idle' | 'showing' | 'input' | 'over';
type Diff = 'Normal' | 'Hard';
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function SimonSays() {
  const [diff, setDiff] = useState<Diff>('Normal');
  const pads = diff === 'Hard' ? 6 : 4;
  const [seq, setSeq] = useState<number[]>([]);
  const [pos, setPos] = useState(0);
  const [lit, setLit] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [score, setScore] = useState(0);
  const [best, submitBest] = useSessionBest('simon-' + diff);
  const run = useRef(0);

  useEffect(() => () => void run.current++, []);

  const flash = async (i: number, ms: number) => {
    setLit(i);
    tone(PADS[i].freq, ms / 1000, 'triangle', 0.2);
    await wait(ms);
    setLit(null);
  };

  const playSeq = async (s: number[]) => {
    const id = ++run.current;
    setStatus('showing');
    await wait(600);
    const speed = Math.max(220, 520 - s.length * 20) * (diff === 'Hard' ? 0.8 : 1);
    for (const i of s) {
      if (run.current !== id) return;
      await flash(i, speed);
      await wait(speed * 0.35);
    }
    if (run.current !== id) return;
    setPos(0);
    setStatus('input');
  };

  const start = () => {
    const s = [Math.floor(Math.random() * pads)];
    setSeq(s);
    setScore(0);
    void playSeq(s);
  };

  const press = async (i: number) => {
    if (status !== 'input' || i >= pads) return;
    void flash(i, 180);
    if (seq[pos] !== i) {
      run.current++;
      setStatus('over');
      submitBest(score);
      sfx.lose();
      return;
    }
    if (pos + 1 === seq.length) {
      const ns = score + seq.length;
      setScore(ns);
      const next = [...seq, Math.floor(Math.random() * pads)];
      setSeq(next);
      setStatus('showing');
      await wait(400);
      void playSeq(next);
    } else setPos(pos + 1);
  };

  useKeyDown((e) => {
    const k = PADS.findIndex((p) => p.key === e.key);
    if (k >= 0) void press(k);
    else if ((e.key === ' ' || e.key === 'Enter') && (status === 'idle' || status === 'over')) {
      e.preventDefault();
      start();
    }
  });

  const level = seq.length;
  return (
    <GameShell
      title="Simon Says"
      sound
      width="narrow"
      stats={[
        { label: 'Level', value: level || '—', tone: 'accent' },
        { label: 'Score', value: score },
        { label: 'Best', value: best ?? '—' },
      ]}
      toolbar={
        <>
          <Segmented label="Mode" options={[{ value: 'Normal' as Diff, label: 'Normal (4)' }, { value: 'Hard' as Diff, label: 'Hard (6, faster)' }]} value={diff} onChange={(d) => { run.current++; setDiff(d); setStatus('idle'); setSeq([]); setScore(0); }} disabled={status === 'showing' || status === 'input'} />
          <Button variant="primary" onClick={() => { run.current++; start(); }} style={{ marginLeft: 'auto' }}>{status === 'idle' ? '▶ Start' : '↻ Restart'}</Button>
        </>
      }
      instructions={
        <ul>
          <li>Watch the pads light up and listen to the tones.</li>
          <li>Repeat the sequence by clicking/tapping the pads (or pressing <kbd>1</kbd>–<kbd>{pads}</kbd>) in the same order.</li>
          <li>Each round adds one more step and the playback gets faster.</li>
          <li>One wrong press ends the game. Your score adds up the length of every sequence you complete.</li>
          <li>Use the 🔊 button at the top to turn sound on or off.</li>
        </ul>
      }
    >
      <div className={`simon simon-${pads}`}>
        {PADS.slice(0, pads).map((p, i) => (
          <button
            key={i}
            className={`simon-pad ${lit === i ? 'lit' : ''}`}
            style={{ background: lit === i ? p.lit : p.color, boxShadow: lit === i ? `0 0 40px ${p.lit}` : undefined }}
            onPointerDown={(e) => { e.preventDefault(); void press(i); }}
            disabled={status !== 'input'}
            aria-label={`Pad ${i + 1}`}
          >
            <span>{p.key}</span>
          </button>
        ))}
        <div className="simon-center">
          {status === 'idle' && <Button variant="primary" onClick={start}>Start</Button>}
          {status === 'showing' && <span>Watch…</span>}
          {status === 'input' && <span>Your turn<br /><small>{pos}/{seq.length}</small></span>}
          {status === 'over' && (
            <span>
              Game over!<br />
              <small>Level {level} · score {score}</small>
              <br />
              <Button size="sm" variant="primary" onClick={start}>Again</Button>
            </span>
          )}
        </div>
      </div>
    </GameShell>
  );
}
