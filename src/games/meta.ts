export type Category = 'Arcade' | 'Puzzle' | 'Brain' | 'Word' | 'Quiz';

export interface GameMeta {
  id: number;
  slug: string;
  title: string;
  category: Category;
  icon: string;
  description: string;
  controls: string;
}

export const CATEGORIES: { id: Category; label: string; blurb: string; slug: string }[] = [
  { id: 'Arcade', label: 'Arcade', blurb: 'Fast reflexes and high scores', slug: 'arcade' },
  { id: 'Puzzle', label: 'Puzzle', blurb: 'Logic, patterns and tiles', slug: 'puzzle' },
  { id: 'Brain', label: 'Brain & Strategy', blurb: 'Board games and mind training', slug: 'brain' },
  { id: 'Word', label: 'Word & Number', blurb: 'Letters, typing and guessing', slug: 'word' },
  { id: 'Quiz', label: 'Quizzes', blurb: 'Test what you know', slug: 'quiz' },
];

export const categoryToSlug = (id: Category) => CATEGORIES.find((c) => c.id === id)?.slug ?? id.toLowerCase();

export const slugToCategory = (slug: string): Category | undefined =>
  CATEGORIES.find((c) => c.slug === slug.toLowerCase())?.id;

export const categoryPath = (id: Category) => `/category/${categoryToSlug(id)}/`;

export const GAMES: GameMeta[] = [
  // Arcade
  { id: 1, slug: 'snake', title: 'Snake', category: 'Arcade', icon: '🐍', description: 'Guide the snake, eat food and grow without hitting walls or yourself.', controls: 'Arrows / WASD / swipe' },
  { id: 2, slug: 'flap-glider', title: 'Flap Glider', category: 'Arcade', icon: '🐦', description: 'Tap to flap through an endless series of crystal pillars.', controls: 'Space / click / tap' },
  { id: 3, slug: 'dino-runner', title: 'Dino Runner', category: 'Arcade', icon: '🦖', description: 'An endless desert dash — jump cacti and duck flying critters.', controls: 'Space / ↑ / tap' },
  { id: 4, slug: 'brick-breaker', title: 'Brick Breaker', category: 'Arcade', icon: '🧱', description: 'Smash every brick across multiple levels with power-ups.', controls: 'Arrows / mouse / drag' },
  { id: 5, slug: 'space-shooter', title: 'Space Shooter', category: 'Arcade', icon: '🚀', description: 'Blast enemy waves and bosses across the galaxy.', controls: 'Arrows / WASD / drag' },
  { id: 6, slug: 'pong', title: 'Pong', category: 'Arcade', icon: '🏓', description: 'Classic paddle tennis versus the computer or a friend.', controls: 'W/S, ↑/↓ / drag' },
  { id: 7, slug: 'whack-a-mole', title: 'Whack-a-Mole', category: 'Arcade', icon: '🔨', description: 'Bop the moles as fast as they pop up.', controls: 'Click / tap' },
  { id: 8, slug: 'helicopter', title: 'Helicopter', category: 'Arcade', icon: '🚁', description: 'Hold to climb, release to fall — fly through the cave.', controls: 'Hold space / mouse / touch' },
  { id: 9, slug: 'endless-runner', title: 'Endless Runner', category: 'Arcade', icon: '🏃', description: 'Jump, slide and collect coins through changing worlds.', controls: '↑ / ↓ / swipe' },
  { id: 10, slug: 'fruit-slicer', title: 'Fruit Slicer', category: 'Arcade', icon: '🍉', description: 'Swipe to slice flying fruit and dodge the bombs.', controls: 'Mouse / swipe' },
  // Puzzle
  { id: 11, slug: '2048', title: '2048', category: 'Puzzle', icon: '🔢', description: 'Slide and merge tiles to reach 2048.', controls: 'Arrows / swipe' },
  { id: 12, slug: 'sudoku', title: 'Sudoku', category: 'Puzzle', icon: '9️⃣', description: 'Fill the 9×9 grid so every row, column and box has 1–9.', controls: 'Click + number pad / keys' },
  { id: 13, slug: 'minesweeper', title: 'Minesweeper', category: 'Puzzle', icon: '💣', description: 'Reveal every safe cell without detonating a mine.', controls: 'Click / right-click / flag mode' },
  { id: 14, slug: 'jigsaw', title: 'Jigsaw Puzzle', category: 'Puzzle', icon: '🧩', description: 'Drag pieces into place to rebuild the picture.', controls: 'Drag / tap to rotate' },
  { id: 15, slug: 'block-puzzle', title: 'Block Puzzle', category: 'Puzzle', icon: '🟦', description: 'Place blocks to clear full rows and columns.', controls: 'Drag & drop' },
  { id: 16, slug: 'sliding-puzzle', title: 'Sliding Puzzle', category: 'Puzzle', icon: '🔲', description: 'Slide the numbered tiles back into order.', controls: 'Click / arrows' },
  { id: 17, slug: 'word-search', title: 'Word Search', category: 'Puzzle', icon: '🔎', description: 'Find hidden words in every direction.', controls: 'Drag across letters' },
  { id: 18, slug: 'mahjong-solitaire', title: 'Mahjong Solitaire', category: 'Puzzle', icon: '🀄', description: 'Match pairs of free tiles to clear the layout.', controls: 'Click / tap' },
  { id: 19, slug: 'nonogram', title: 'Nonogram', category: 'Puzzle', icon: '▦', description: 'Use number clues to paint the hidden picture.', controls: 'Click / right-click / X mode' },
  { id: 20, slug: 'match-3', title: 'Gem Match', category: 'Puzzle', icon: '💎', description: 'Swap gems to make matches of three or more.', controls: 'Click / swipe' },
  // Brain
  { id: 21, slug: 'memory-match', title: 'Memory Match', category: 'Brain', icon: '🃏', description: 'Flip cards and find all the matching pairs.', controls: 'Click / tap' },
  { id: 22, slug: 'chess', title: 'Chess', category: 'Brain', icon: '♞', description: 'Full chess rules versus the computer or a friend.', controls: 'Click / tap' },
  { id: 23, slug: 'checkers', title: 'Checkers', category: 'Brain', icon: '⛀', description: 'Jump and capture — crown your kings to win.', controls: 'Click / tap' },
  { id: 24, slug: 'tic-tac-toe', title: 'Tic Tac Toe', category: 'Brain', icon: '❌', description: 'Three in a row against a friend or an unbeatable AI.', controls: 'Click / tap' },
  { id: 25, slug: 'connect-four', title: 'Connect Four', category: 'Brain', icon: '🔴', description: 'Drop discs and connect four in a line.', controls: 'Click / tap / 1–7' },
  { id: 26, slug: 'code-breaker', title: 'Code Breaker', category: 'Brain', icon: '🎯', description: 'Crack the secret colour code using logic.', controls: 'Click / tap' },
  { id: 27, slug: 'math-challenge', title: 'Math Challenge', category: 'Brain', icon: '➗', description: 'Answer as many maths questions as you can.', controls: 'Keyboard / tap' },
  { id: 28, slug: 'reaction-test', title: 'Reaction Test', category: 'Brain', icon: '⚡', description: 'How fast can you react? Measure it in milliseconds.', controls: 'Click / tap / space' },
  { id: 29, slug: 'simon-says', title: 'Simon Says', category: 'Brain', icon: '🔆', description: 'Repeat the growing sequence of lights and sounds.', controls: 'Click / tap / keys' },
  { id: 30, slug: 'brain-teasers', title: 'Brain Teasers', category: 'Brain', icon: '🧠', description: '100+ logic, pattern and reasoning puzzles.', controls: 'Click / tap' },
  // Word
  { id: 31, slug: 'word-guess', title: 'Word Guess', category: 'Word', icon: '🟩', description: 'Guess the five-letter word in six tries.', controls: 'Keyboard / on-screen keys' },
  { id: 32, slug: 'hangman', title: 'Hangman', category: 'Word', icon: '🪢', description: 'Guess the word one letter at a time.', controls: 'Keyboard / on-screen keys' },
  { id: 33, slug: 'anagram', title: 'Anagram', category: 'Word', icon: '🔤', description: 'Rearrange the letter tiles to find the word.', controls: 'Drag / click / type' },
  { id: 34, slug: 'crossword', title: 'Crossword', category: 'Word', icon: '📰', description: 'Solve across and down clues to fill the grid.', controls: 'Click + type' },
  { id: 35, slug: 'typing-test', title: 'Typing Speed Test', category: 'Word', icon: '⌨️', description: 'Measure your WPM, accuracy and CPM.', controls: 'Keyboard' },
  { id: 36, slug: 'trivia', title: 'Trivia Quiz', category: 'Quiz', icon: '❓', description: '200+ fun trivia questions across many topics.', controls: 'Click / 1–4' },
  { id: 37, slug: 'general-knowledge', title: 'General Knowledge Quiz', category: 'Quiz', icon: '🌐', description: '300+ questions on science, history, geography, culture and sport.', controls: 'Click / 1–4' },
  { id: 38, slug: 'flag-guess', title: 'Flag Guessing', category: 'Quiz', icon: '🏳️', description: 'Name the country from its flag.', controls: 'Click / 1–4' },
  { id: 39, slug: 'guess-the-number', title: 'Guess the Number', category: 'Word', icon: '🔮', description: 'Find the secret number with higher/lower hints.', controls: 'Keyboard / tap' },
  { id: 40, slug: 'word-scramble', title: 'Word Scramble', category: 'Word', icon: '🌀', description: 'Unscramble the letters before time runs out.', controls: 'Keyboard' },
  // Quizzes
  { id: 41, slug: 'science-quiz', title: 'Science Quiz', category: 'Quiz', icon: '🔬', description: 'Physics, chemistry, biology and astronomy.', controls: 'Click / 1–4' },
  { id: 42, slug: 'math-quiz', title: 'Mathematics Quiz', category: 'Quiz', icon: '📐', description: 'Arithmetic, algebra, geometry and more.', controls: 'Click / 1–4' },
  { id: 43, slug: 'history-quiz', title: 'History Quiz', category: 'Quiz', icon: '🏛️', description: 'World, Indian, ancient, medieval and modern history.', controls: 'Click / 1–4' },
  { id: 44, slug: 'geography-quiz', title: 'Geography Quiz', category: 'Quiz', icon: '🗺️', description: 'Countries, capitals, rivers, mountains and landmarks.', controls: 'Click / 1–4' },
  { id: 45, slug: 'sports-quiz', title: 'Sports Quiz', category: 'Quiz', icon: '🏅', description: 'Cricket, football, tennis, the Olympics and more.', controls: 'Click / 1–4' },
  { id: 46, slug: 'technology-quiz', title: 'Technology Quiz', category: 'Quiz', icon: '🤖', description: 'Computers, AI, robotics, internet and electronics.', controls: 'Click / 1–4' },
  { id: 47, slug: 'computer-quiz', title: 'Computer Knowledge Quiz', category: 'Quiz', icon: '💻', description: 'Hardware, software, networking, databases and shortcuts.', controls: 'Click / 1–4' },
  { id: 48, slug: 'grammar-quiz', title: 'English Grammar Quiz', category: 'Quiz', icon: '📝', description: 'Tenses, articles, voice, speech and more.', controls: 'Click / 1–4' },
  { id: 49, slug: 'movie-quiz', title: 'Movie Quiz', category: 'Quiz', icon: '🎬', description: 'Films, directors, genres and world cinema.', controls: 'Click / 1–4' },
  { id: 50, slug: 'animal-quiz', title: 'Animal Quiz', category: 'Quiz', icon: '🦁', description: 'Mammals, birds, reptiles, sea life and insects.', controls: 'Click / 1–4' },
];

export const gameBySlug = (slug: string) => GAMES.find((g) => g.slug === slug);
