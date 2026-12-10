import { useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button } from '../../components/ui';
import { useKeyDown } from '../../lib/hooks';
import { pick } from '../../lib/random';
import { sfx } from '../../lib/sound';
import { CATEGORY_NAMES, WORD_CATEGORIES, type WordEntry } from '../../data/words';
import './hangman.css';

const MAX_WRONG = 6;
const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const HINTS_PER_WORD = 2;

function newWord(cat: string): WordEntry & { cat: string } {
  const c = cat === 'Any' ? pick(CATEGORY_NAMES) : cat;
  return { ...pick(WORD_CATEGORIES[c]), cat: c };
}

export default function Hangman() {
  const [cat, setCat] = useState('Any');
  const [entry, setEntry] = useState(() => newWord('Any'));
  const [guessed, setGuessed] = useState<Set<string>>(new Set());
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showClue, setShowClue] = useState(false);
  const [score, setScore] = useState(0);
  const [record, setRecord] = useState({ won: 0, lost: 0, streak: 0 });
  const word = entry.word;
  const wrong = [...guessed].filter((l) => !word.includes(l));
  const won = [...word].every((l) => guessed.has(l));
  const lost = wrong.length >= MAX_WRONG;
  const over = won || lost;

  const guess = (l: string) => {
    if (over || guessed.has(l)) return;
    const g = new Set(guessed).add(l);
    setGuessed(g);
    if (word.includes(l)) {
      sfx.pop();
      if ([...word].every((x) => g.has(x))) {
        const wrongCount = [...g].filter((x) => !word.includes(x)).length;
        const pts = Math.max(10, new Set(word).size * 10 + (MAX_WRONG - wrongCount) * 10 - hintsUsed * 15 - (showClue ? 10 : 0));
        setScore((s) => s + pts);
        setRecord((r) => ({ ...r, won: r.won + 1, streak: r.streak + 1 }));
        sfx.win();
      }
    } else {
      sfx.bad();
      if ([...g].filter((x) => !word.includes(x)).length >= MAX_WRONG) {
        setRecord((r) => ({ ...r, lost: r.lost + 1, streak: 0 }));
        sfx.lose();
      }
    }
  };

  const hint = () => {
    if (over || hintsUsed >= HINTS_PER_WORD) return;
    const hidden = [...new Set(word)].filter((l) => !guessed.has(l));
    if (hidden.length <= 1) return;
    setHintsUsed((h) => h + 1);
    guess(pick(hidden));
  };

  const next = (c = cat) => {
    setEntry(newWord(c));
    setGuessed(new Set());
    setHintsUsed(0);
    setShowClue(false);
  };
  const restart = () => {
    setScore(0);
    setRecord({ won: 0, lost: 0, streak: 0 });
    next();
  };

  useKeyDown((e) => {
    if (e.ctrlKey || e.metaKey) return;
    const k = e.key.toUpperCase();
    if (/^[A-Z]$/.test(k)) guess(k);
    else if (e.key === 'Enter' && over) next();
  });

  const parts = wrong.length;
  return (
    <GameShell
      title="Hangman"
      sound
      width="normal"
      stats={[
        { label: 'Score', value: score, tone: 'accent' },
        { label: 'Lives', value: `${MAX_WRONG - wrong.length}/${MAX_WRONG}`, tone: MAX_WRONG - wrong.length <= 2 ? 'bad' : undefined },
        { label: 'Won / Lost', value: `${record.won} / ${record.lost}` },
        { label: 'Streak', value: record.streak },
      ]}
      toolbar={
        <>
          <label className="segmented-wrap">
            <span className="segmented-label">Category</span>
            <select className="text-input" style={{ padding: '6px 10px', fontSize: '0.9rem' }} value={cat} onChange={(e) => { setCat(e.target.value); next(e.target.value); }}>
              <option>Any</option>
              {CATEGORY_NAMES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <div className="row" style={{ marginLeft: 'auto' }}>
            <Button onClick={() => setShowClue(true)} disabled={showClue || over}>📜 Show clue</Button>
            <Button onClick={hint} disabled={over || hintsUsed >= HINTS_PER_WORD}>💡 Reveal letter ({HINTS_PER_WORD - hintsUsed})</Button>
            <Button variant="primary" onClick={restart}>↻ Restart</Button>
          </div>
        </>
      }
      instructions={
        <ul>
          <li>Guess the hidden word one letter at a time by typing or tapping the letters.</li>
          <li>Correct letters appear in the word. Each wrong letter adds a part to the drawing — {MAX_WRONG} wrong guesses and the round is lost.</li>
          <li>The category is always shown. <b>Show clue</b> gives a short description (−10 points); <b>Reveal letter</b> fills in a letter ({HINTS_PER_WORD} per word, −15 points each).</li>
          <li>Points per solved word: 10 per distinct letter + 10 per unused life, minus hint costs. <b>Restart</b> resets your session score.</li>
        </ul>
      }
    >
      <div className="hm-layout">
        <svg viewBox="0 0 200 220" className="hm-svg" aria-label={`${parts} of ${MAX_WRONG} parts drawn`}>
          <g stroke="#a89c86" strokeWidth="6" strokeLinecap="round" fill="none">
            <line x1="20" y1="210" x2="180" y2="210" />
            <line x1="50" y1="210" x2="50" y2="20" />
            <line x1="50" y1="20" x2="140" y2="20" />
            <line x1="140" y1="20" x2="140" y2="45" />
          </g>
          <g stroke="#f4eee2" strokeWidth="5" strokeLinecap="round" fill="none">
            {parts > 0 && <circle cx="140" cy="65" r="20" className="hm-part" />}
            {parts > 1 && <line x1="140" y1="85" x2="140" y2="140" className="hm-part" />}
            {parts > 2 && <line x1="140" y1="100" x2="115" y2="122" className="hm-part" />}
            {parts > 3 && <line x1="140" y1="100" x2="165" y2="122" className="hm-part" />}
            {parts > 4 && <line x1="140" y1="140" x2="118" y2="175" className="hm-part" />}
            {parts > 5 && <line x1="140" y1="140" x2="162" y2="175" className="hm-part" />}
          </g>
          {lost && (
            <g stroke="#ef4444" strokeWidth="3">
              <line x1="131" y1="58" x2="137" y2="64" />
              <line x1="137" y1="58" x2="131" y2="64" />
              <line x1="143" y1="58" x2="149" y2="64" />
              <line x1="149" y1="58" x2="143" y2="64" />
            </g>
          )}
        </svg>
        <div className="hm-main">
          <div className="hm-cat">Category: <b>{entry.cat}</b> · {word.length} letters</div>
          {showClue && <div className="hm-clue">📜 {entry.clue}</div>}
          <div className="hm-word">
            {[...word].map((l, i) => (
              <span key={i} className={`hm-letter ${guessed.has(l) ? 'shown' : lost ? 'missed' : ''}`}>
                {guessed.has(l) || lost ? l : ''}
              </span>
            ))}
          </div>
          {over && (
            <div className={`hm-result ${won ? 'won' : 'lost'}`}>
              {won ? '🎉 You got it!' : `💀 The word was ${word}`}
              <Button variant="primary" onClick={() => next()}>Next word →</Button>
            </div>
          )}
          <div className="hm-keys">
            {ALPHA.split('').map((l) => (
              <button key={l} className={`hm-key ${guessed.has(l) ? (word.includes(l) ? 'ok' : 'no') : ''}`} onClick={() => guess(l)} disabled={guessed.has(l) || over}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </GameShell>
  );
}
