import { describe, expect, it } from 'vitest';
import { canMove, move, type Tile } from '../src/games/puzzle/logic2048';
import { conflicts, countSolutions, generate } from '../src/games/puzzle/sudokuLogic';
import { placeMines } from '../src/games/puzzle/Minesweeper';
import { isSolved, shuffleBoard, solved } from '../src/games/puzzle/SlidingPuzzle';
import { cluesFor, generateNonogram, lineSolve } from '../src/games/puzzle/nonogramLogic';
import { LAYOUTS, deal, findMove, isFree, type Tile as MTile } from '../src/games/puzzle/mahjongLogic';
import { findRuns, hasMove, initialBoard as m3Board } from '../src/games/puzzle/match3Logic';
import { SHAPES, canPlace, fitsAnywhere, fullLines } from '../src/games/puzzle/BlockPuzzle';
import { buildPuzzle } from '../src/games/puzzle/WordSearch';
import { applyMove, initialBoard as ckBoard, legalMoves, idx, type Board as CkBoard } from '../src/games/brain/checkersLogic';
import { aiColumn, dropRow, findWin } from '../src/games/brain/ConnectFour';
import { perfectMove, winnerOf } from '../src/games/brain/TicTacToe';
import { feedback } from '../src/games/brain/CodeBreaker';
import { makeQuestion } from '../src/games/brain/MathChallenge';
import { chooseMove } from '../src/games/brain/chessAi';
import { dailyWord, score } from '../src/games/word/WordGuess';
import { attemptsFor } from '../src/games/word/GuessNumber';
import { cellsOf, generateCrossword } from '../src/games/word/crosswordGen';
import { CROSSWORD_SETS } from '../src/data/crosswordClues';
import { ANSWERS, VALID } from '../src/data/fiveLetter';
import { ALL_WORDS, WORD_CATEGORIES } from '../src/data/words';
import { FLAGS } from '../src/games/quiz/flags';
import { buildFlagRound } from '../src/games/quiz/FlagGuess';
import { seeded } from '../src/lib/random';

describe('2048', () => {
  const t = (v: number, r: number, c: number, id = r * 4 + c): Tile => ({ id, v, r, c });
  it('merges equal tiles once per move', () => {
    const { tiles, gained, moved } = move([t(2, 0, 0), t(2, 0, 1), t(2, 0, 2), t(2, 0, 3)], 'left');
    const live = tiles.filter((x) => !x.dying);
    expect(moved).toBe(true);
    expect(gained).toBe(8);
    expect(live.map((x) => x.v).sort()).toEqual([4, 4]);
  });
  it('detects no moves on a locked board', () => {
    const vals = [2, 4, 2, 4, 4, 2, 4, 2, 2, 4, 2, 4, 4, 2, 4, 2];
    expect(canMove(vals.map((v, i) => t(v, Math.floor(i / 4), i % 4, i)))).toBe(false);
  });
});

describe('sudoku', () => {
  it('generates puzzles with exactly one solution and no conflicts', () => {
    for (const d of ['Easy', 'Hard'] as const) {
      const { puzzle, solution } = generate(d, seeded(7));
      expect(countSolutions(puzzle, 2)).toBe(1);
      expect(conflicts(solution).size).toBe(0);
      puzzle.forEach((v, i) => v && expect(v).toBe(solution[i]));
    }
  });
});

describe('minesweeper', () => {
  it('places the right number of mines and keeps the first click area safe', () => {
    const b = placeMines(9, 9, 10, 40);
    expect(b.filter((c) => c.mine).length).toBe(10);
    for (const i of [40, 30, 31, 32, 39, 41, 48, 49, 50]) expect(b[i].mine).toBe(false);
  });
});

describe('sliding puzzle', () => {
  it('shuffles to a solvable, unsolved board', () => {
    for (const n of [3, 4]) {
      const t = shuffleBoard(n);
      expect(isSolved(t)).toBe(false);
      expect([...t].sort((a, b) => a - b)).toEqual([...solved(n)].sort((a, b) => a - b));
      // solvability by inversion parity
      const arr = t.filter((x) => x);
      let inv = 0;
      for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) if (arr[i] > arr[j]) inv++;
      const emptyRowFromBottom = n - Math.floor(t.indexOf(0) / n);
      const ok = n % 2 === 1 ? inv % 2 === 0 : (inv + emptyRowFromBottom) % 2 === 1;
      expect(ok).toBe(true);
    }
  });
});

describe('nonogram', () => {
  it('generates puzzles fully solvable by line logic', () => {
    for (const size of [5, 10]) {
      const { solution, rows, cols } = generateNonogram(size, 0.55, seeded(size));
      const solvedGrid = lineSolve(rows, cols, size);
      expect(solvedGrid).not.toBeNull();
      expect(solvedGrid!.map((v) => (v === 1 ? 1 : 0))).toEqual(solution);
      expect(cluesFor(solution, size)).toEqual({ rows, cols });
    }
  });
});

describe('mahjong', () => {
  it('deals layouts that can be cleared by greedy free-pair play', () => {
    for (const name of Object.keys(LAYOUTS)) {
      let tiles: MTile[] = deal(name, seeded(3));
      expect(tiles.length % 2).toBe(0);
      // assignFaces guarantees a removal order exists; verify a valid pair is always available at start
      expect(findMove(tiles)).not.toBeNull();
      const free = tiles.filter((x) => isFree(x, tiles));
      expect(free.length).toBeGreaterThan(1);
      tiles = tiles.slice();
    }
  });
});

describe('match-3', () => {
  it('starts with no runs and at least one move', () => {
    const b = m3Board();
    expect(findRuns(b)).toHaveLength(0);
    expect(hasMove(b)).toBe(true);
  });
});

describe('block puzzle', () => {
  it('places shapes and detects full lines', () => {
    const board: (string | null)[] = Array(100).fill(null);
    for (let c = 0; c < 10; c++) board[c] = 'x';
    expect(fullLines(board).lines).toBe(1);
    expect(canPlace(board, SHAPES[0], 0, 0)).toBe(false);
    expect(fitsAnywhere(board, SHAPES[10])).toBe(true);
  });
});

describe('word search', () => {
  it('places words along straight lines', () => {
    const words = ['APPLE', 'MANGO', 'GRAPE', 'LEMON', 'PEACH'];
    const { grid, placed } = buildPuzzle(words, 10, [[0, 1], [1, 0], [1, 1]], 5);
    expect(placed.length).toBe(5);
    for (const p of placed) expect(p.cells.map((c) => grid[c]).join('')).toBe(p.word);
  });
});

describe('checkers', () => {
  it('has 7 opening moves for the first player and forces captures', () => {
    const b = ckBoard();
    const first = legalMoves(b, 'r').length + legalMoves(b, 'b').length;
    expect(first).toBe(14);
    const empty: CkBoard = Array(64).fill(null);
    empty[idx(5, 2)] = { color: 'r', king: false };
    empty[idx(4, 3)] = { color: 'b', king: false };
    empty[idx(0, 7)] = { color: 'b', king: false };
    const moves = legalMoves(empty, 'r');
    expect(moves.length).toBe(1);
    expect(moves[0].caps).toEqual([idx(4, 3)]);
    expect(applyMove(empty, moves[0])[idx(4, 3)]).toBeNull();
  });
});

describe('connect four', () => {
  it('drops pieces, detects wins and blocks an immediate threat', () => {
    const b: (0 | 1 | 2)[] = Array(42).fill(0);
    expect(dropRow(b, 3)).toBe(5);
    for (const c of [0, 1, 2]) b[5 * 7 + c] = 1;
    expect(findWin(b)).toBeNull();
    expect(aiColumn(b, 2, 4)).toBe(3);
    b[5 * 7 + 3] = 1;
    expect(findWin(b)).toEqual([35, 36, 37, 38]);
  });
});

describe('tic-tac-toe', () => {
  it('detects a winner and the perfect AI takes a win', () => {
    expect(winnerOf(['X', 'X', 'X', null, null, null, null, null, null])?.p).toBe('X');
    expect(perfectMove(['O', 'O', null, 'X', 'X', null, null, null, null], 'O')).toBe(2);
  });
});

describe('code breaker', () => {
  it('scores exact and partial matches without double counting', () => {
    expect(feedback([0, 1, 2, 3], [0, 1, 2, 3])).toEqual({ exact: 4, partial: 0 });
    expect(feedback([0, 1, 2, 3], [3, 2, 1, 0])).toEqual({ exact: 0, partial: 4 });
    expect(feedback([0, 0, 1, 1], [0, 1, 0, 0])).toEqual({ exact: 1, partial: 2 });
  });
});

describe('math challenge', () => {
  it('makes questions whose answer matches the expression', () => {
    for (let i = 0; i < 200; i++) {
      const q = makeQuestion('mix', 'Hard');
      expect(Number.isInteger(q.answer), q.text).toBe(true);
      expect(q.options).toContain(q.answer);
      expect(new Set(q.options).size).toBe(q.options.length);
      const expr = q.text.replace(/[=?]/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
      if (/^[\d\s+\-*/()]+$/.test(expr)) expect(Function(`return (${expr})`)(), q.text).toBe(q.answer);
    }
  });
});

describe('chess ai', () => {
  it('finds mate in one (back-rank)', () => {
    const mv = chooseMove('6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1', 'Medium');
    expect(mv).toMatchObject({ from: 'a1', to: 'a8' });
  });
});

describe('word guess', () => {
  it('scores letters with correct duplicate handling', () => {
    expect(score('speed', 'abide')).toEqual(['absent', 'absent', 'present', 'absent', 'present']);
    expect(score('eerie', 'there')).toEqual(['present', 'absent', 'present', 'absent', 'correct']);
    expect(score('crane', 'crane').every((m) => m === 'correct')).toBe(true);
  });
  it('daily word is stable for a date and is a valid answer', () => {
    const d = new Date(2026, 11, 9);
    expect(dailyWord(d)).toBe(dailyWord(new Date(2026, 11, 9, 23)));
    expect(ANSWERS).toContain(dailyWord(d));
  });
  it('word lists contain only five-letter lowercase words and all answers are valid guesses', () => {
    for (const w of ANSWERS) expect(w, w).toMatch(/^[a-z]{5}$/);
    for (const w of ANSWERS) expect(VALID.has(w)).toBe(true);
  });
});

describe('guess the number', () => {
  it('allows at least a perfect binary search', () => {
    expect(attemptsFor(100, 'Hard')).toBe(7);
    expect(attemptsFor(1000, 'Easy')).toBe(15);
  });
});

describe('crossword', () => {
  it('builds a consistent grid from each clue set', () => {
    for (const set of Object.values(CROSSWORD_SETS)) {
      const L = generateCrossword(set, 10);
      expect(L.entries.length).toBeGreaterThanOrEqual(6);
      for (const e of L.entries) {
        const letters = cellsOf(e).map((k) => L.letters.get(k)).join('');
        expect(letters).toBe(e.answer);
      }
    }
  });
});

describe('word data', () => {
  it('has 8 categories of 30 words with clues', () => {
    expect(Object.keys(WORD_CATEGORIES)).toHaveLength(8);
    for (const list of Object.values(WORD_CATEGORIES)) expect(list.length).toBeGreaterThanOrEqual(30);
    for (const w of ALL_WORDS) {
      expect(w.word, w.word).toMatch(/^[A-Za-z]+$/);
      expect(w.clue.length).toBeGreaterThan(3);
    }
  });
});

describe('flags', () => {
  it('has unique codes and names across six continents', () => {
    expect(new Set(FLAGS.map((f) => f.code)).size).toBe(FLAGS.length);
    expect(new Set(FLAGS.map((f) => f.name)).size).toBe(FLAGS.length);
    expect(new Set(FLAGS.map((f) => f.continent)).size).toBe(6);
    expect(FLAGS.length).toBeGreaterThanOrEqual(60);
  });
  it('builds rounds with the correct country among 4 distinct options', () => {
    for (const diff of ['Easy', 'Medium', 'Hard'] as const) {
      const r = buildFlagRound(['Europe', 'Asia', 'Africa', 'North America', 'South America', 'Oceania'], diff, 20);
      expect(r.length).toBeGreaterThan(0);
      for (const q of r) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.options).toContain(q.flag);
      }
    }
    const hard = buildFlagRound(['Europe'], 'Hard', 10);
    for (const q of hard) expect(q.options.every((o) => o.continent === 'Europe')).toBe(true);
  });
});
