import { useEffect, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { useKeyDown } from '../../lib/hooks';
import { seeded, shuffle } from '../../lib/random';
import { sfx } from '../../lib/sound';
import { ANSWERS, VALID } from '../../data/fiveLetter';
import './wordguess.css';

type Mark = 'correct' | 'present' | 'absent';
const ROWS = 6;
const KEYS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

export function score(guess: string, answer: string): Mark[] {
  const res: Mark[] = Array(5).fill('absent');
  const remaining: Record<string, number> = {};
  for (let i = 0; i < 5; i++) {
    if (guess[i] === answer[i]) res[i] = 'correct';
    else remaining[answer[i]] = (remaining[answer[i]] ?? 0) + 1;
  }
  for (let i = 0; i < 5; i++) {
    if (res[i] === 'correct') continue;
    if (remaining[guess[i]]) {
      res[i] = 'present';
      remaining[guess[i]]--;
    }
  }
  return res;
}

/** Same word for everyone on a given local date; nothing is saved. */
export function dailyWord(date = new Date()) {
  const day = Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(2024, 0, 1)) / 86400000);
  const order = shuffle(ANSWERS, seeded(20240101));
  return order[((day % order.length) + order.length) % order.length];
}

type Mode = 'daily' | 'random';

export default function WordGuess() {
  const [mode, setMode] = useState<Mode>('daily');
  const [answer, setAnswer] = useState(() => dailyWord());
  const [guesses, setGuesses] = useState<string[]>([]);
  const [cur, setCur] = useState('');
  const [shake, setShake] = useState(false);
  const [toast, setToast] = useState('');
  const [stats, setStats] = useState({ played: 0, won: 0 });
  const won = guesses.includes(answer);
  const lost = !won && guesses.length >= ROWS;
  const over = won || lost;

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const newGame = (m: Mode = mode) => {
    setAnswer(m === 'daily' ? dailyWord() : ANSWERS[Math.floor(Math.random() * ANSWERS.length)]);
    setGuesses([]);
    setCur('');
  };

  const submit = () => {
    if (over) return;
    if (cur.length < 5) {
      setShake(true);
      setToast('Not enough letters');
      setTimeout(() => setShake(false), 400);
      return;
    }
    if (!VALID.has(cur)) {
      setShake(true);
      setToast('Not in word list');
      sfx.bad();
      setTimeout(() => setShake(false), 400);
      return;
    }
    const g = [...guesses, cur];
    setGuesses(g);
    setCur('');
    if (cur === answer) {
      setStats((s) => ({ played: s.played + 1, won: s.won + 1 }));
      setTimeout(() => {
        setToast(['Genius!', 'Magnificent!', 'Impressive!', 'Splendid!', 'Great!', 'Phew!'][g.length - 1]);
        sfx.win();
      }, 1500);
    } else if (g.length >= ROWS) {
      setStats((s) => ({ ...s, played: s.played + 1 }));
      setTimeout(() => sfx.lose(), 1500);
    } else sfx.click();
  };
  const type = (k: string) => {
    if (over) return;
    if (k === 'ENTER') return submit();
    if (k === 'BACK') return setCur((c) => c.slice(0, -1));
    if (/^[A-Z]$/.test(k) && cur.length < 5) setCur((c) => c + k.toLowerCase());
  };
  useKeyDown((e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Enter') type('ENTER');
    else if (e.key === 'Backspace') type('BACK');
    else if (/^[a-zA-Z]$/.test(e.key)) type(e.key.toUpperCase());
  });

  const keyState: Record<string, Mark> = {};
  guesses.forEach((g) =>
    score(g, answer).forEach((m, i) => {
      const L = g[i];
      const prev = keyState[L];
      if (prev === 'correct' || (prev === 'present' && m === 'absent')) return;
      keyState[L] = m;
    }),
  );

  return (
    <GameShell
      title="Word Guess"
      sound
      width="narrow"
      stats={[
        { label: 'Mode', value: mode === 'daily' ? `Daily · ${new Date().toLocaleDateString()}` : 'Random', tone: 'accent' },
        { label: 'Played', value: stats.played },
        { label: 'Won', value: stats.won },
      ]}
      toolbar={
        <>
          <Segmented label="Mode" options={[{ value: 'daily' as Mode, label: 'Daily challenge' }, { value: 'random' as Mode, label: 'Random word' }]} value={mode} onChange={(m) => { setMode(m); newGame(m); }} />
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={() => { setGuesses([]); setCur(''); }}>↻ Restart</Button>
            <Button variant="primary" onClick={() => { if (mode === 'daily') setMode('random'); newGame('random'); }}>New word</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>Guess the secret <b>five-letter word</b> in six tries. Each guess must be a real word from the built-in list.</li>
          <li>Type on your keyboard or tap the on-screen keys, then press <kbd>Enter</kbd>.</li>
          <li>After each guess the tiles change colour: <b style={{ color: '#22c55e' }}>green</b> = right letter, right spot; <b style={{ color: '#eab308' }}>yellow</b> = in the word but in another spot; <b style={{ color: '#94a3b8' }}>grey</b> = not in the word.</li>
          <li>The <b>Daily challenge</b> gives everyone the same word for today's date. <b>Random word</b> lets you play as many as you like. Nothing is saved.</li>
        </ul>
      }
    >
      <div className="wg-wrap">
        {toast && <div className="wg-toast">{toast}</div>}
        <div className="wg-grid">
          {Array.from({ length: ROWS }, (_, r) => {
            const g = guesses[r];
            const isCur = r === guesses.length && !over;
            const letters = g ?? (isCur ? cur : '');
            const marks = g ? score(g, answer) : null;
            return (
              <div key={r} className={`wg-row ${isCur && shake ? 'flash-bad' : ''}`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <div key={i} className={`wg-tile ${marks ? 'rev ' + marks[i] : letters[i] ? 'filled' : ''}`} style={marks ? { animationDelay: `${i * 0.25}s` } : undefined}>
                    {letters[i]?.toUpperCase() ?? ''}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
        {over && (
          <div className="wg-result">
            {won ? <b>🎉 Solved in {guesses.length}/{ROWS}!</b> : <b>The word was <span className="wg-answer">{answer.toUpperCase()}</span></b>}
            <Button variant="primary" onClick={() => { if (mode === 'daily') setMode('random'); newGame('random'); }}>Play a random word</Button>
          </div>
        )}
        <div className="wg-kb">
          {KEYS.map((row, ri) => (
            <div key={ri} className="wg-kb-row">
              {ri === 2 && <button className="wg-key wide" onClick={() => type('ENTER')}>Enter</button>}
              {row.split('').map((k) => (
                <button key={k} className={`wg-key ${keyState[k.toLowerCase()] ?? ''}`} onClick={() => type(k)}>
                  {k}
                </button>
              ))}
              {ri === 2 && <button className="wg-key wide" onClick={() => type('BACK')} aria-label="Backspace">⌫</button>}
            </div>
          ))}
        </div>
      </div>
    </GameShell>
  );
}
