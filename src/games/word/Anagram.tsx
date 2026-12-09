import { useEffect, useMemo, useRef, useState } from 'react';
import { GameShell } from '../../components/GameShell';
import { Button, Segmented } from '../../components/ui';
import { useInterval, useKeyDown } from '../../lib/hooks';
import { pick, shuffle } from '../../lib/random';
import { sfx } from '../../lib/sound';
import { ALL_WORDS, CATEGORY_NAMES, WORD_CATEGORIES, type WordEntry } from '../../data/words';
import './anagram.css';

type Diff = 'Easy' | 'Medium' | 'Hard';
const LEN: Record<Diff, [number, number]> = { Easy: [3, 5], Medium: [6, 7], Hard: [8, 12] };
const TIME: Record<Diff, number> = { Easy: 40, Medium: 50, Hard: 60 };
const ROUNDS = 10;
const HINTS = 2;
type Tile = { id: number; ch: string };
type Phase = 'setup' | 'play' | 'feedback' | 'done';
const sortKey = (w: string) => [...w].sort().join('');
const DICT = new Set(ALL_WORDS.map((w) => w.word));

function poolFor(cat: string, diff: Diff) {
  const src = cat === 'Any' ? ALL_WORDS : WORD_CATEGORIES[cat];
  const [lo, hi] = LEN[diff];
  const list = src.filter((w) => w.word.length >= lo && w.word.length <= hi);
  return list.length >= 3 ? list : src;
}
function scramble(word: string): Tile[] {
  let s: string[];
  let tries = 0;
  do s = shuffle([...word]);
  while (s.join('') === word && tries++ < 20);
  return s.map((ch, id) => ({ id, ch }));
}

export default function Anagram() {
  const [cat, setCat] = useState('Any');
  const [diff, setDiff] = useState<Diff>('Easy');
  const [countdown, setCountdown] = useState(true);
  const [phase, setPhase] = useState<Phase>('setup');
  const [round, setRound] = useState(0);
  const [entry, setEntry] = useState<WordEntry>({ word: '', clue: '' });
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [slots, setSlots] = useState<(number | null)[]>([]);
  const [locked, setLocked] = useState<Set<number>>(new Set());
  const [hints, setHints] = useState(0);
  const [time, setTime] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [results, setResults] = useState<{ word: string; ok: boolean }[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [shake, setShake] = useState(false);
  const [drag, setDrag] = useState<null | { tile: number; from: number | 'pool'; x: number; y: number; sx: number; sy: number; moved: boolean }>(null);
  const used = useRef<Set<string>>(new Set());

  const pool = useMemo(() => tiles.filter((t) => !slots.includes(t.id)), [tiles, slots]);

  const loadWord = () => {
    const list = poolFor(cat, diff).filter((w) => !used.current.has(w.word));
    const e = list.length ? pick(list) : pick(poolFor(cat, diff));
    used.current.add(e.word);
    setEntry(e);
    setTiles(scramble(e.word));
    setSlots(Array(e.word.length).fill(null));
    setLocked(new Set());
    setHints(0);
    setTime(TIME[diff]);
    setFeedback(null);
    setPhase('play');
  };
  const start = () => {
    used.current = new Set();
    setRound(1);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setResults([]);
    loadWord();
  };
  const endRound = (ok: boolean, text: string) => {
    setResults((r) => [...r, { word: entry.word, ok }]);
    setFeedback({ ok, text });
    setPhase('feedback');
  };
  const next = () => {
    if (round >= ROUNDS) {
      setPhase('done');
      sfx.win();
      return;
    }
    setRound((r) => r + 1);
    loadWord();
  };

  useInterval(() => {
    if (time <= 1) {
      setTime(0);
      setStreak(0);
      sfx.bad();
      endRound(false, `Time's up! The word was ${entry.word}.`);
    } else setTime(time - 1);
  }, phase === 'play' && countdown ? 1000 : null);

  const check = (s: (number | null)[]) => {
    if (s.some((x) => x === null)) return;
    const w = s.map((id) => tiles.find((t) => t.id === id)!.ch).join('');
    if (w === entry.word || (DICT.has(w) && sortKey(w) === sortKey(entry.word))) {
      const ns = streak + 1;
      const pts = Math.max(5, entry.word.length * 10 - hints * 10 + (countdown ? time : 0) + (ns > 1 ? ns * 5 : 0));
      setScore((x) => x + pts);
      setStreak(ns);
      setBestStreak((b) => Math.max(b, ns));
      sfx.good();
      endRound(true, `Correct! ${w}${w !== entry.word ? ` (also accepted; we were thinking of ${entry.word})` : ''} · +${pts}`);
    } else {
      setShake(true);
      sfx.bad();
      setTimeout(() => setShake(false), 400);
    }
  };
  const setAndCheck = (s: (number | null)[]) => {
    setSlots(s);
    check(s);
  };

  const placeFromPool = (tileId: number, slotIdx?: number) => {
    const s = slots.slice();
    const idx = slotIdx ?? s.indexOf(null);
    if (idx < 0 || locked.has(idx)) return;
    if (s[idx] !== null && slotIdx === undefined) return;
    s[idx] = tileId; // a displaced tile simply returns to the pool
    sfx.click();
    setAndCheck(s);
  };
  const returnToPool = (slotIdx: number) => {
    if (locked.has(slotIdx)) return;
    const s = slots.slice();
    s[slotIdx] = null;
    setSlots(s);
  };
  const moveSlot = (from: number, to: number) => {
    if (locked.has(from) || locked.has(to) || from === to) return;
    const s = slots.slice();
    [s[from], s[to]] = [s[to], s[from]];
    sfx.click();
    setAndCheck(s);
  };

  const hint = () => {
    if (hints >= HINTS || phase !== 'play') return;
    const idx = [...entry.word].findIndex((ch, i) => !locked.has(i) && (slots[i] === null || tiles.find((t) => t.id === slots[i])!.ch !== ch));
    if (idx < 0) return;
    const ch = entry.word[idx];
    const s = slots.slice();
    // take a matching tile from the pool, or from another unlocked slot
    let tile = pool.find((t) => t.ch === ch);
    if (!tile) {
      const k = s.findIndex((id, i) => id !== null && !locked.has(i) && i !== idx && tiles.find((t) => t.id === id)!.ch === ch);
      tile = tiles.find((t) => t.id === s[k]);
      s[k] = null;
    }
    if (!tile) return;
    s[idx] = tile.id;
    setLocked(new Set(locked).add(idx));
    setHints((h) => h + 1);
    sfx.pop();
    setAndCheck(s);
  };

  useKeyDown((e) => {
    if (phase === 'feedback' && e.key === 'Enter') return next();
    if (phase !== 'play') return;
    const k = e.key.toUpperCase();
    if (/^[A-Z]$/.test(k)) {
      const t = pool.find((x) => x.ch === k);
      if (t) placeFromPool(t.id);
    } else if (e.key === 'Backspace') {
      for (let i = slots.length - 1; i >= 0; i--)
        if (slots[i] !== null && !locked.has(i)) {
          returnToPool(i);
          break;
        }
    } else if (e.key === 'Enter') check(slots);
  });

  // pointer drag & drop
  const onTileDown = (e: React.PointerEvent, tile: number, from: number | 'pool') => {
    if (phase !== 'play' || (from !== 'pool' && locked.has(from))) return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
    setDrag({ tile, from, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false });
  };
  useEffect(() => {
    if (!drag) return;
    const move = (e: PointerEvent) => setDrag((d) => (d ? { ...d, x: e.clientX, y: e.clientY, moved: d.moved || Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 6 } : d));
    const up = (e: PointerEvent) => {
      const d = drag;
      setDrag(null);
      const moved = d.moved || Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 6;
      if (!moved) {
        // tap
        if (d.from === 'pool') placeFromPool(d.tile);
        else returnToPool(d.from);
        return;
      }
      const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-slot],[data-pool]') as HTMLElement | null;
      if (!el) return;
      if (el.dataset.pool !== undefined) {
        if (d.from !== 'pool') returnToPool(d.from);
        return;
      }
      const to = Number(el.dataset.slot);
      if (d.from === 'pool') placeFromPool(d.tile, to);
      else moveSlot(d.from, to);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up, { once: true });
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drag?.tile, drag?.from]);

  const tileCh = (id: number | null) => (id === null ? '' : tiles.find((t) => t.id === id)!.ch);
  const locking = phase === 'play' || phase === 'feedback';

  return (
    <GameShell
      title="Anagram"
      sound
      width="normal"
      stats={[
        { label: 'Round', value: phase === 'setup' ? '—' : `${round}/${ROUNDS}`, tone: 'accent' },
        { label: 'Score', value: score },
        { label: 'Streak', value: streak },
        ...(countdown ? [{ label: 'Time', value: phase === 'play' ? `${time}s` : '—', tone: (time <= 10 && phase === 'play' ? 'bad' : undefined) as 'bad' | undefined }] : []),
      ]}
      toolbar={
        <>
          <label className="segmented-wrap">
            <span className="segmented-label">Category</span>
            <select className="text-input" style={{ padding: '6px 10px', fontSize: '0.9rem' }} value={cat} onChange={(e) => setCat(e.target.value)} disabled={locking}>
              <option>Any</option>
              {CATEGORY_NAMES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <Segmented label="Level" options={['Easy', 'Medium', 'Hard'] as const} value={diff} onChange={setDiff} disabled={locking} />
          <Segmented label="Countdown" options={[{ value: 1, label: 'On' }, { value: 0, label: 'Off' }]} value={countdown ? 1 : 0} onChange={(v) => setCountdown(!!v)} disabled={locking} />
          <Button variant="primary" onClick={start} style={{ marginLeft: 'auto' }}>{phase === 'setup' ? '▶ Start' : '↻ Restart'}</Button>
        </>
      }
      instructions={
        <ul>
          <li>Rearrange the scrambled letter tiles to spell a real word. {ROUNDS} rounds per game.</li>
          <li><b>Drag</b> tiles into the answer slots (or between slots to swap them), <b>tap</b> a tile to move it in or out, or just <b>type</b> the letters. <kbd>Backspace</kbd> removes the last letter.</li>
          <li>The answer is checked as soon as every slot is filled. Any real word from our list using exactly the same letters counts.</li>
          <li><b>Hint</b> locks one correct letter in place ({HINTS} per word, −10 points each).</li>
          <li>Score: 10 per letter + streak bonus (+5 × streak) + seconds left when Countdown is on. Easy: 3–5 letters, Medium: 6–7, Hard: 8+.</li>
        </ul>
      }
    >
      <div className="panel ag-card">
        {phase === 'setup' && (
          <div className="stack center">
            <div className="big-title">🔤 Anagram</div>
            <p className="muted">{ROUNDS} rounds · {cat} · {diff}{countdown ? ` · ${TIME[diff]}s per word` : ''}</p>
            <div><Button variant="primary" size="lg" onClick={start}>Start</Button></div>
          </div>
        )}
        {(phase === 'play' || phase === 'feedback') && (
          <div className="stack center">
            <div className="muted">Category: <b>{WORD_CATEGORIES_OF(entry.word)}</b> · {entry.word.length} letters</div>
            <div className={`ag-slots ${shake ? 'flash-bad' : ''}`}>
              {slots.map((id, i) => (
                <div key={i} data-slot={i} className={`ag-slot ${locked.has(i) ? 'locked' : ''}`}>
                  {id !== null && !(drag?.tile === id && drag.moved) && (
                    <span className="ag-tile in" onPointerDown={(e) => onTileDown(e, id, i)}>
                      {tileCh(id)}
                    </span>
                  )}
                </div>
              ))}
            </div>
            <div className="ag-pool" data-pool="">
              {pool.map((t) =>
                drag?.tile === t.id && drag.moved ? (
                  <span key={t.id} className="ag-tile ghost-src" />
                ) : (
                  <span key={t.id} className="ag-tile" onPointerDown={(e) => onTileDown(e, t.id, 'pool')}>
                    {t.ch}
                  </span>
                ),
              )}
            </div>
            {phase === 'play' ? (
              <div className="row row-center">
                <Button onClick={hint} disabled={hints >= HINTS}>💡 Hint ({HINTS - hints})</Button>
                <Button onClick={() => setTiles(shuffle(tiles))}>🔀 Shuffle</Button>
                <Button onClick={() => setSlots((s) => s.map((x, i) => (locked.has(i) ? x : null)))}>Clear</Button>
                <Button variant="ghost" onClick={() => { setStreak(0); endRound(false, `Skipped. The word was ${entry.word}.`); }}>Give up</Button>
              </div>
            ) : (
              feedback && (
                <div className={`ag-fb ${feedback.ok ? 'ok' : 'bad'}`}>
                  <div>{feedback.text}</div>
                  <div className="muted">“{entry.clue}”</div>
                  <Button variant="primary" onClick={next}>{round >= ROUNDS ? 'See results' : 'Next word →'}</Button>
                </div>
              )
            )}
          </div>
        )}
        {phase === 'done' && (
          <div className="stack center">
            <div className="big-title">Game complete!</div>
            <p>Score <b>{score}</b> · {results.filter((r) => r.ok).length}/{ROUNDS} solved · best streak {bestStreak}</p>
            <div className="row row-center">
              {results.map((r, i) => (
                <span key={i} className={`ag-chip ${r.ok ? 'ok' : 'bad'}`}>{r.word}</span>
              ))}
            </div>
            <div><Button variant="primary" onClick={start}>Play again</Button></div>
          </div>
        )}
      </div>
      {drag?.moved && (
        <span className="ag-tile ag-drag" style={{ left: drag.x, top: drag.y }}>
          {tileCh(drag.tile)}
        </span>
      )}
    </GameShell>
  );
}

function WORD_CATEGORIES_OF(word: string) {
  return CATEGORY_NAMES.find((c) => WORD_CATEGORIES[c].some((w) => w.word === word)) ?? '—';
}
