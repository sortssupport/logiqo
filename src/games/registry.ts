import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

type Loader = () => Promise<{ default: ComponentType }>;

export const loaders: Record<string, Loader> = {
  snake: () => import('./arcade/Snake'),
  'flap-glider': () => import('./arcade/FlapGlider'),
  'dino-runner': () => import('./arcade/DinoRunner'),
  'brick-breaker': () => import('./arcade/BrickBreaker'),
  'space-shooter': () => import('./arcade/SpaceShooter'),
  pong: () => import('./arcade/Pong'),
  'whack-a-mole': () => import('./arcade/WhackAMole'),
  helicopter: () => import('./arcade/Helicopter'),
  'endless-runner': () => import('./arcade/EndlessRunner'),
  'fruit-slicer': () => import('./arcade/FruitSlicer'),
  '2048': () => import('./puzzle/Game2048'),
  sudoku: () => import('./puzzle/Sudoku'),
  minesweeper: () => import('./puzzle/Minesweeper'),
  jigsaw: () => import('./puzzle/Jigsaw'),
  'block-puzzle': () => import('./puzzle/BlockPuzzle'),
  'sliding-puzzle': () => import('./puzzle/SlidingPuzzle'),
  'word-search': () => import('./puzzle/WordSearch'),
  'mahjong-solitaire': () => import('./puzzle/Mahjong'),
  nonogram: () => import('./puzzle/Nonogram'),
  'match-3': () => import('./puzzle/Match3'),
  'memory-match': () => import('./brain/MemoryMatch'),
  chess: () => import('./brain/ChessGame'),
  checkers: () => import('./brain/Checkers'),
  'tic-tac-toe': () => import('./brain/TicTacToe'),
  'connect-four': () => import('./brain/ConnectFour'),
  'code-breaker': () => import('./brain/CodeBreaker'),
  'math-challenge': () => import('./brain/MathChallenge'),
  'reaction-test': () => import('./brain/ReactionTest'),
  'simon-says': () => import('./brain/SimonSays'),
  'brain-teasers': () => import('./quiz/games/BrainTeasers'),
  'word-guess': () => import('./word/WordGuess'),
  hangman: () => import('./word/Hangman'),
  anagram: () => import('./word/Anagram'),
  crossword: () => import('./word/Crossword'),
  'typing-test': () => import('./word/TypingTest'),
  trivia: () => import('./quiz/games/Trivia'),
  'general-knowledge': () => import('./quiz/games/GeneralKnowledge'),
  'flag-guess': () => import('./quiz/FlagGuess'),
  'guess-the-number': () => import('./word/GuessNumber'),
  'word-scramble': () => import('./word/WordScramble'),
  'science-quiz': () => import('./quiz/games/ScienceQuiz'),
  'math-quiz': () => import('./quiz/games/MathQuiz'),
  'history-quiz': () => import('./quiz/games/HistoryQuiz'),
  'geography-quiz': () => import('./quiz/games/GeographyQuiz'),
  'sports-quiz': () => import('./quiz/games/SportsQuiz'),
  'technology-quiz': () => import('./quiz/games/TechnologyQuiz'),
  'computer-quiz': () => import('./quiz/games/ComputerQuiz'),
  'grammar-quiz': () => import('./quiz/games/GrammarQuiz'),
  'movie-quiz': () => import('./quiz/games/MovieQuiz'),
  'animal-quiz': () => import('./quiz/games/AnimalQuiz'),
};

const cache = new Map<string, LazyExoticComponent<ComponentType>>();
export function getGameComponent(slug: string) {
  if (!loaders[slug]) return null;
  if (!cache.has(slug)) cache.set(slug, lazy(loaders[slug]));
  return cache.get(slug)!;
}
