import { describe, expect, it } from 'vitest';
import type { Question } from '../src/games/quiz/bank';
import { buildRound, pointsFor } from '../src/games/quiz/QuizEngine';
import { BRAIN_TEASERS } from '../src/games/quiz/data/brainTeasers';
import { TRIVIA } from '../src/games/quiz/data/trivia';
import { GENERAL_KNOWLEDGE } from '../src/games/quiz/data/generalKnowledge';
import { SCIENCE } from '../src/games/quiz/data/science';
import { MATH } from '../src/games/quiz/data/math';
import { HISTORY } from '../src/games/quiz/data/history';
import { GEOGRAPHY } from '../src/games/quiz/data/geography';
import { SPORTS } from '../src/games/quiz/data/sports';
import { TECHNOLOGY } from '../src/games/quiz/data/technology';
import { COMPUTER } from '../src/games/quiz/data/computer';
import { GRAMMAR } from '../src/games/quiz/data/grammar';
import { MOVIES } from '../src/games/quiz/data/movies';
import { ANIMALS } from '../src/games/quiz/data/animals';

const banks: [string, Question[], number, string[]][] = [
  ['Brain Teasers', BRAIN_TEASERS, 100, ['Logic', 'Patterns', 'Numbers', 'Visual Thinking', 'Reasoning']],
  ['Trivia', TRIVIA, 200, []],
  ['General Knowledge', GENERAL_KNOWLEDGE, 300, ['Science', 'History', 'Geography', 'Culture', 'Sports', 'General Knowledge']],
  ['Science', SCIENCE, 100, ['Physics', 'Chemistry', 'Biology', 'Astronomy']],
  ['Math', MATH, 100, ['Arithmetic', 'Algebra', 'Geometry', 'Trigonometry', 'Fractions & Percentages', 'Number Systems']],
  ['History', HISTORY, 100, ['Ancient History', 'Medieval History', 'Modern History', 'World History', 'Indian History', 'Personalities']],
  ['Geography', GEOGRAPHY, 100, ['Capitals', 'Countries', 'Continents', 'Oceans & Seas', 'Rivers & Lakes', 'Mountains', 'Deserts', 'Landmarks']],
  ['Sports', SPORTS, 100, ['Cricket', 'Football', 'Basketball', 'Tennis', 'Badminton', 'Olympics', 'Athletics', 'Sports History']],
  ['Technology', TECHNOLOGY, 100, ['Computers', 'Artificial Intelligence', 'Robotics', 'Internet', 'Programming', 'Cybersecurity', 'Electronics', 'Tech History']],
  ['Computer', COMPUTER, 100, ['Hardware', 'Software', 'Operating Systems', 'Networking', 'Databases', 'Programming Fundamentals', 'Computer Architecture', 'Keyboard Shortcuts']],
  ['Grammar', GRAMMAR, 150, ['Tenses', 'Articles', 'Prepositions', 'Pronouns', 'Adjectives', 'Adverbs', 'Active & Passive Voice', 'Direct & Indirect Speech', 'Sentence Correction']],
  ['Movies', MOVIES, 100, ['Genres', 'Famous Films', 'Directors', 'Actors', 'Film History', 'International Cinema', 'Indian Cinema']],
  ['Animals', ANIMALS, 100, ['Mammals', 'Birds', 'Reptiles & Amphibians', 'Aquatic Life', 'Insects', 'Endangered Species', 'Habitats', 'Characteristics']],
];

describe.each(banks)('%s bank', (_name, bank, min, cats) => {
  it(`has at least ${min} questions`, () => {
    expect(bank.length).toBeGreaterThanOrEqual(min);
  });
  it('covers the required categories', () => {
    const have = new Set(bank.map((q) => q.cat));
    for (const c of cats) expect(have.has(c), c).toBe(true);
  });
  it('has well-formed questions with 4 distinct options, difficulty and explanation', () => {
    for (const q of bank) {
      expect(q.q.length, q.id).toBeGreaterThan(5);
      expect([1, 2, 3], q.q).toContain(q.diff);
      const opts = [q.a, ...q.wrong];
      expect(opts.every((o) => o.length > 0), q.q).toBe(true);
      expect(new Set(opts.map((o) => o.toLowerCase())).size, q.q).toBe(4);
      expect(q.exp.length, q.q).toBeGreaterThan(3);
    }
  });
  it('has no duplicate questions', () => {
    const seen = new Set<string>();
    for (const q of bank) {
      const key = `${q.q}::${q.a}`;
      expect(seen.has(key), key).toBe(false);
      seen.add(key);
    }
  });
});

describe('brain teasers', () => {
  it('every puzzle has a hint', () => {
    expect(BRAIN_TEASERS.every((q) => !!q.extra)).toBe(true);
  });
});
describe('animal quiz', () => {
  it('every question has an illustration', () => {
    expect(ANIMALS.every((q) => !!q.extra)).toBe(true);
  });
});

describe('quiz engine helpers', () => {
  it('builds a round of unique questions with shuffled options containing the answer', () => {
    const cats = [...new Set(GENERAL_KNOWLEDGE.map((q) => q.cat))];
    const round = buildRound(GENERAL_KNOWLEDGE, cats, 'Mixed', 30);
    expect(round).toHaveLength(30);
    expect(new Set(round.map((r) => r.q.id)).size).toBe(30);
    for (const r of round) {
      expect(r.options).toHaveLength(4);
      expect(r.options).toContain(r.q.a);
    }
  });
  it('filters by category and difficulty', () => {
    const round = buildRound(SCIENCE, ['Physics'], 'Easy', 5);
    expect(round.every((r) => r.q.cat === 'Physics' && r.q.diff === 1)).toBe(true);
  });
  it('scores by difficulty, time and aids', () => {
    expect(pointsFor(1, 0, false)).toBe(100);
    expect(pointsFor(3, 10, false)).toBe(350);
    expect(pointsFor(2, 0, true)).toBe(100);
  });
});
