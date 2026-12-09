import { useEffect, useMemo, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { useInterval, useSessionBest } from '../../lib/hooks';
import { shuffle } from '../../lib/random';
import { sfx } from '../../lib/sound';
import './typing.css';

const PASSAGES = [
  'The quick brown fox jumps over the lazy dog while the farmer watches from the porch with a cup of warm tea.',
  'Practice does not make perfect; perfect practice makes perfect. Slow down, type accurately, and speed will follow naturally.',
  'Mountains rise above the clouds, rivers carve deep valleys, and forests whisper stories older than any written history.',
  'A good programmer writes code that humans can understand. Clear names, small functions and honest comments save hours later.',
  'The library was quiet except for the soft turning of pages and the distant hum of an old radiator in the corner.',
  'Every great journey begins with a single step, but it is the thousand steps after that which truly test our resolve.',
  'Bright lanterns floated across the lake as the festival music drifted over the water and children laughed on the shore.',
  'Science is a way of thinking much more than it is a body of knowledge. Ask questions, test ideas, and follow the evidence.',
  'The chef tasted the soup, added a pinch of salt and a squeeze of lemon, then smiled because it was finally just right.',
  'Rain drummed on the tin roof all night, and by morning the garden was bursting with fresh green shoots and bright flowers.',
  'Typing quickly is useful, but typing accurately is essential. Each mistake costs time to notice, delete and correct.',
  'Astronomers use powerful telescopes to study distant galaxies, searching for clues about how the universe began.',
  'Our team met early to plan the project, divide the tasks fairly, and agree on a realistic schedule for the next month.',
  'Cricket, football and hockey are loved across the world, uniting fans of every age in noisy stadiums and quiet living rooms.',
  'The old clock tower chimed twelve times as the town square filled with merchants, musicians and curious travellers.',
  'Healthy habits are built slowly: drink water, sleep well, move every day, and take time to rest your eyes from screens.',
  'Honeybees communicate by dancing, telling their sisters exactly where to find the sweetest flowers in the meadow.',
  'When the power went out, the family gathered around a candle, told stories, and discovered they did not miss the television.',
  'Learning a new language opens doors to new friendships, new books, new music and entirely new ways of seeing the world.',
  'The marathon runner crossed the finish line exhausted but proud, having trained through rain, heat and early dark mornings.',
];
const DURATIONS = [15, 30, 60, 120] as const;
type Status = 'ready' | 'running' | 'done';

export default function TypingTest() {
  const [duration, setDuration] = useState<number>(60);
  const [text, setText] = useState(() => shuffle(PASSAGES).join(' '));
  const [typed, setTyped] = useState('');
  const [status, setStatus] = useState<Status>('ready');
  const [left, setLeft] = useState(60);
  const [keystrokes, setKeystrokes] = useState(0);
  const [errors, setErrors] = useState(0);
  const [best, submitBest] = useSessionBest('wpm-' + duration);
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);

  const reset = (d = duration) => {
    setText(shuffle(PASSAGES).join(' '));
    setTyped('');
    setStatus('ready');
    setLeft(d);
    setKeystrokes(0);
    setErrors(0);
    setTimeout(() => inputRef.current?.focus(), 0);
  };
  useEffect(() => {
    reset(duration);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration]);

  const correctChars = useMemo(() => {
    let n = 0;
    for (let i = 0; i < typed.length; i++) if (typed[i] === text[i]) n++;
    return n;
  }, [typed, text]);
  const elapsed = duration - left;
  const minutes = Math.max(elapsed, 1) / 60;
  const wpm = Math.round(correctChars / 5 / minutes);
  const cpm = Math.round(correctChars / minutes);
  const accuracy = keystrokes ? Math.round(((keystrokes - errors) / keystrokes) * 100) : 100;

  useInterval(() => {
    if (left <= 1) {
      setLeft(0);
      setStatus('done');
      sfx.win();
    } else setLeft(left - 1);
  }, status === 'running' ? 1000 : null);
  useEffect(() => {
    if (status === 'done') submitBest(wpm);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  // keep the caret line in view
  useEffect(() => {
    const caret = caretRef.current, box = boxRef.current;
    if (caret && box) box.scrollTop = Math.max(0, caret.offsetTop - box.clientHeight / 3);
  }, [typed]);

  const onChange = (v: string) => {
    if (status === 'done') return;
    if (status === 'ready') setStatus('running');
    if (v.length > typed.length) {
      const added = v.slice(typed.length);
      let errs = 0;
      for (let i = 0; i < added.length; i++) if (added[i] !== text[typed.length + i]) errs++;
      setKeystrokes((k) => k + added.length);
      if (errs) {
        setErrors((e) => e + errs);
        sfx.hit();
      }
    }
    setTyped(v.slice(0, text.length));
    if (v.length >= text.length) {
      setStatus('done');
      sfx.win();
    }
  };

  const shownEnd = Math.min(text.length, typed.length + 400);
  return (
    <GameShell
      title="Typing Speed Test"
      sound
      width="normal"
      stats={[
        { label: 'Time left', value: `${left}s`, tone: status === 'running' && left <= 5 ? 'bad' : 'accent' },
        { label: 'WPM', value: status === 'ready' ? '—' : wpm },
        { label: 'CPM', value: status === 'ready' ? '—' : cpm },
        { label: 'Accuracy', value: `${accuracy}%` },
        { label: 'Errors', value: errors, tone: errors ? 'bad' : undefined },
        { label: 'Best WPM', value: best ?? '—' },
      ]}
      toolbar={
        <>
          <Segmented label="Test length" options={DURATIONS.map((d) => ({ value: d as number, label: `${d}s` }))} value={duration} onChange={setDuration} disabled={status === 'running'} />
          <Button variant="primary" onClick={() => reset()} style={{ marginLeft: 'auto' }}>↻ Restart</Button>
        </>
      }
      instructions={
        <ul>
          <li>Pick a test length (15, 30, 60 or 120 seconds). The timer starts with your first keystroke.</li>
          <li>Type the passage exactly. Correct characters turn green, mistakes turn red. Use <kbd>Backspace</kbd> to fix errors.</li>
          <li><b>WPM</b> = correct characters ÷ 5 per minute. <b>CPM</b> = correct characters per minute. <b>Accuracy</b> = share of keystrokes that were right. <b>Errors</b> counts every wrong keystroke, even if corrected.</li>
          <li>On phones and tablets, tap the text to open the keyboard.</li>
        </ul>
      }
    >
      <div className={`tt-box ${status}`} ref={boxRef} onClick={() => inputRef.current?.focus()}>
        {status === 'ready' && <div className="tt-hint">Start typing to begin…</div>}
        <p className="tt-text">
          {text.slice(0, shownEnd).split('').map((ch, i) => {
            const cls = i < typed.length ? (typed[i] === ch ? 'ok' : 'bad') : '';
            return (
              <span key={i} ref={i === typed.length ? caretRef : undefined} className={`${cls} ${i === typed.length ? 'caret' : ''} ${ch === ' ' && cls === 'bad' ? 'space' : ''}`}>
                {ch}
              </span>
            );
          })}
        </p>
        <input
          ref={inputRef}
          className="tt-input"
          value={typed}
          onChange={(e) => onChange(e.target.value)}
          onPaste={(e) => e.preventDefault()}
          disabled={status === 'done'}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          aria-label="Type the passage here"
        />
      </div>
      {status === 'done' && (
        <div className="panel tt-results">
          <h2>Results</h2>
          <div className="tt-grid">
            <div><b>{Math.round(correctChars / 5 / (Math.max(elapsed, 1) / 60))}</b><span>WPM</span></div>
            <div><b>{Math.round(correctChars / (Math.max(elapsed, 1) / 60))}</b><span>CPM</span></div>
            <div><b>{accuracy}%</b><span>Accuracy</span></div>
            <div><b>{errors}</b><span>Errors</span></div>
            <div><b>{correctChars}</b><span>Correct chars</span></div>
            <div><b>{elapsed}s</b><span>Time</span></div>
          </div>
          <Button variant="primary" onClick={() => reset()}>Try again</Button>
        </div>
      )}
    </GameShell>
  );
}
