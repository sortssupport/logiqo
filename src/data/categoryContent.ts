import type { Category } from '../games/meta';

export interface CategoryFaq {
  q: string;
  a: string;
}

export interface CategoryContent {
  overview: string[];
  skills: { title: string; text: string }[];
  choosing: { title: string; text: string }[];
  comparisons: { title: string; gameSlug: string; text: string }[];
  faqs: CategoryFaq[];
}

export const CATEGORY_CONTENT: Record<Category, CategoryContent> = {
  Arcade: {
    overview: [
      'Arcade games put the action in front of you quickly: steer, time a move, watch what happens, then try another run. This collection ranges from Snake’s careful turns to fast-moving obstacle courses, paddle play and target-focused action. Most rounds are easy to understand before you begin, so you can spend your attention on the moment rather than a long rules explanation.',
      'A score or distance lets you compare attempts, but it is not the only reason to play. Chase a personal best, learn one tricky section, or take a short break with a familiar classic. Check each game card for its keyboard, mouse or touch controls.',
    ],
    skills: [
      { title: 'Timing and coordination', text: 'Jumping, steering and tapping ask you to match an input to what is approaching. Repeated attempts let you notice whether a move was early, late or well-timed, without promising any lasting improvement outside the game.' },
      { title: 'Attention under changing conditions', text: 'Games with moving obstacles or targets invite you to scan the play area and choose what deserves attention next. The useful practice is noticing and responding in the game itself, at a pace that feels comfortable.' },
      { title: 'Planning a move ahead', text: 'Snake and paddle games reward looking beyond the next instant. Consider open space, likely paths or an upcoming bounce before choosing a move.' },
    ],
    choosing: [
      { title: 'For a quick round', text: 'Try Whack-a-Mole for direct click-or-tap action, or Flap Glider to time taps around gaps between obstacles. Both are easy to start when you have little time.' },
      { title: 'For a longer score chase', text: 'Dino Runner and Endless Runner keep the focus on an ongoing run. Pick Dino Runner for jumping and ducking around cacti and flying critters; choose Endless Runner for its jump, slide and coin-collecting route. Stop between attempts rather than treating a high score as a requirement.' },
      { title: 'For a calmer pace or another person', text: 'Pong gives you paddle rallies against the computer or a friend. Snake is a more deliberate alternative: turns and available space matter more than rapid-fire clicking. Check the game instructions first if you prefer a specific input device.' },
    ],
    comparisons: [
      { title: 'Dino Runner: obstacle timing', gameSlug: 'dino-runner', text: 'The dino runs automatically; jump cacti and duck flying critters as speed rises. Choose it when you want a straightforward run built around reading an obstacle and reacting.' },
      { title: 'Snake: space and direction', gameSlug: 'snake', text: 'Guide the growing snake toward food while avoiding the walls and its own body. It trades a stream of incoming obstacles for careful route choices in a confined space.' },
      { title: 'Pong: rallies and anticipation', gameSlug: 'pong', text: 'Return the ball with a paddle against the computer or a friend. Track its changing path instead of navigating a runner’s course.' },
    ],
    faqs: [
      { q: 'What makes a game an arcade game here?', a: 'These games emphasize direct controls, immediate action and repeatable attempts. The collection includes runners, paddle play, reflex challenges and other score-focused classics.' },
      { q: 'Which arcade game works for a very short break?', a: 'Whack-a-Mole is a simple click-or-tap choice, while Flap Glider offers quick obstacle-dodging attempts. You can also start a run in Dino Runner and stop when you are ready.' },
      { q: 'Are the arcade games all controlled with a keyboard?', a: 'No. Controls differ by game: some accept keyboard input, others use clicks or taps, and some support multiple methods. The game card and its on-screen instructions list the available controls.' },
      { q: 'How do I choose a more challenging arcade game?', a: 'Choose by the kind of challenge you want rather than assuming a universal difficulty scale. Dino Runner increases speed during a run, while Snake asks you to manage a growing body and limited space.' },
    ],
  },
  Puzzle: {
    overview: [
      'Puzzle games make the board itself the problem to understand. Some ask you to place or slide pieces; others turn number clues, matching rules or visible patterns into a sequence of decisions. The puzzle collection ranges from the familiar grid of Sudoku to visual picture clues in Nonogram, with several different ways to approach a satisfying solve.',
      'Take time with each board. Read the rules, identify what makes a move valid, then look for a constraint or clue that narrows the next choice. If stuck, inspect the information already present rather than guessing.',
    ],
    skills: [
      { title: 'Deduction from constraints', text: 'Sudoku and Minesweeper ask you to use stated rules and visible information to rule out possibilities. The practice is explaining why a move fits, not simply filling space.' },
      { title: 'Pattern recognition', text: 'Nonogram clues describe runs of filled cells, while 2048 combines matching number tiles. Both invite you to notice relationships across a board before making a move.' },
      { title: 'Spatial planning', text: 'Block Puzzle and Sliding Puzzle make position matter. Considering open space, piece shape or the location of the empty square can help you avoid choices that leave fewer options.' },
    ],
    choosing: [
      { title: 'For a compact, familiar grid', text: 'Sudoku has a clear rule: each row, column and 3×3 box contains 1–9 once. Easy, Medium and Hard settings, notes and limited hints let you choose your support level.' },
      { title: 'For visual clues', text: 'Nonogram is a good fit if you enjoy translating row and column number clues into a picture. Its selectable 5×5, 10×10 and 15×15 boards give you a direct size choice; start smaller while you learn to read the clue runs.' },
      { title: 'For a short sequence of moves', text: '2048 is about sliding and merging matching-number tiles, while Match-3 asks you to swap gems to create groups of three or more. Choose the former for planning around the whole grid, or the latter for a more immediate match-making decision.' },
    ],
    comparisons: [
      { title: 'Sudoku: rule-based deduction', gameSlug: 'sudoku', text: 'Fill the 9×9 grid while respecting each row, column and 3×3 box. Notes can hold candidate digits, and difficulty can be set to Easy, Medium or Hard.' },
      { title: 'Nonogram: clues become a picture', gameSlug: 'nonogram', text: 'Use the run lengths beside rows and columns to decide which cells are filled. Board sizes range from 5×5 to 15×15, making it a visual alternative to number placement.' },
      { title: '2048: plan tile movement', gameSlug: '2048', text: 'Slide tiles to merge equal values and work toward 2048. It is a useful comparison when you want to reason about how one move changes several parts of a grid.' },
    ],
    faqs: [
      { q: 'Which puzzle game is a good place to begin?', a: 'Start with a rule set that feels familiar. Sudoku explains its row, column and box constraints, while 2048 has one central action: slide and merge equal tiles.' },
      { q: 'Can I choose a difficulty level?', a: 'Some games offer explicit choices, including Sudoku and Nonogram. Other puzzles use a fixed board or rely on the current layout, so check that game’s controls and instructions.' },
      { q: 'What is the difference between Sudoku and Nonogram?', a: 'Sudoku places digits so each row, column and 3×3 box contains 1–9 once. Nonogram uses numbered runs along rows and columns to mark cells and reveal a picture.' },
      { q: 'Do I need to solve a puzzle quickly?', a: 'No. The category is about working through rules and choices, not a required pace. Take time to inspect the board, and use any available notes or hints if they suit your approach.' },
    ],
  },
  Brain: {
    overview: [
      'The Brain category brings together board games, memory tasks, reaction checks and small reasoning challenges. It is intentionally broad: chess and checkers are about legal moves and competing plans, while Memory Match asks you to remember where cards appeared. Rather than treating every title as the same sort of “brain training,” choose the kind of thinking you want to practice in that particular round.',
      'Make a move in Tic Tac Toe, work out a secret colour code in Code Breaker, or repeat a sequence in Simon Says. These activities involve attention, recall, reasoning and planning during play, without promising benefits beyond the game.',
    ],
    skills: [
      { title: 'Recall and sequence tracking', text: 'Memory Match rewards remembering the location of face-down pairs, and Simon Says asks you to repeat a growing sequence of lights and sounds. Both make recall part of the immediate task.' },
      { title: 'Anticipating an opponent', text: 'Chess, Checkers and Connect Four place your move beside an opponent’s possible reply. Looking for threats and useful next positions gives the turn-by-turn choices more context.' },
      { title: 'Reasoning from feedback', text: 'Code Breaker gives you a secret colour code to crack using logic. Brain Teasers and Math Challenge offer other forms of reasoning, with the exact problem depending on the game.' },
    ],
    choosing: [
      { title: 'For a fast, clear test', text: 'Reaction Test measures response time to a prompt. Simon Says instead asks you to repeat a sequence.' },
      { title: 'For a two-player board challenge', text: 'Tic Tac Toe and Connect Four are easy to explain and support play against a friend or the computer. Choose Connect Four when you want to think about lines of four; choose Tic Tac Toe for a smaller three-in-a-row board.' },
      { title: 'For a longer strategic session', text: 'Chess offers computer play at Easy, Medium or Hard settings, or two players on one device. Checkers is a compact alternative built around jumps, captures and crowning kings. Choose familiar rules if you want to get playing sooner.' },
    ],
    comparisons: [
      { title: 'Memory Match: remember locations', gameSlug: 'memory-match', text: 'Flip two cards at a time and find matching symbols. Easy, Medium and Hard change the number of pairs, offering a direct way to adjust the amount to remember.' },
      { title: 'Chess: plan across turns', gameSlug: 'chess', text: 'Use standard chess moves against the computer or another player. The computer has three selectable levels; choose it when you want a board with many possible replies.' },
      { title: 'Code Breaker: infer a hidden code', gameSlug: 'code-breaker', text: 'Crack a secret colour code using logic, a different kind of deduction from board-position planning in Chess or Connect Four.' },
    ],
    faqs: [
      { q: 'What kinds of games are in the Brain category?', a: 'It includes memory and sequence games, board strategy, reaction checks, math questions and logic challenges. Each title practices a different kind of task.' },
      { q: 'Which game should I choose for a short session?', a: 'Reaction Test is a direct, brief response check, and Simon Says asks you to repeat sequences. Memory Match is another option if you have time for a few rounds of finding pairs.' },
      { q: 'Can I play a brain game with someone else?', a: 'Chess, Checkers, Tic Tac Toe, Connect Four and Pong-style formats support a friend or computer in different ways; for this category, Chess and the board games list versus-computer or friend play in their descriptions. Check each game’s instructions for its available mode.' },
      { q: 'Do these games guarantee better memory or intelligence?', a: 'No. They provide activities that involve recall, planning, attention or reasoning while you play; they do not guarantee changes to memory, intelligence or other abilities outside the game.' },
    ],
  },
  Word: {
    overview: [
      'Word and number games turn letters, clues, typing and simple numerical hints into small challenges. Some titles ask you to work from a definition or rearrange a set of letters; others make the keyboard itself part of the activity. Guess Number sits alongside the word games as a deduction task: use higher-or-lower feedback to narrow down a hidden number.',
      'The category supports different moods and levels of certainty. You may know a clue immediately, need to test a letter, or want to practise entering text accurately. There is no penalty for taking a moment to inspect the available clue or instructions. Choose a format that matches the kind of effort you want rather than expecting every game to be a spelling test.',
    ],
    skills: [
      { title: 'Vocabulary and clue interpretation', text: 'Crossword links across and down clues through shared letters, while Hangman reveals a word one letter at a time. Both invite you to connect a clue or partial pattern to possible words.' },
      { title: 'Letter manipulation', text: 'Anagram and Word Scramble ask you to rearrange given letters. Comparing possible beginnings, endings and letter combinations is the core activity—not speed alone.' },
      { title: 'Keyboard accuracy', text: 'Typing Speed Test measures words per minute, accuracy and characters per minute. It provides a snapshot of a typing attempt; results depend on the passage and the way you type that session.' },
    ],
    choosing: [
      { title: 'For a short daily-style word puzzle', text: 'Word Guess challenges you to identify a five-letter word in six attempts. A daily mode uses the same word for everyone on a given local date, and a random mode lets you start another word.' },
      { title: 'For clue-based solving', text: 'Crossword is the choice for across and down clues that intersect. Hangman takes a simpler route: guess one letter at a time. If you like rearranging instead of defining, Anagram gives you letter tiles to reorder.' },
      { title: 'For a timed or measurable practice', text: 'Typing Speed Test reports WPM, accuracy and CPM, so it suits a focused typing attempt. Word Scramble adds a time limit while you unscramble letters. Choose based on whether you want to measure typing or solve a word under a clock.' },
    ],
    comparisons: [
      { title: 'Word Guess: narrow a five-letter answer', gameSlug: 'word-guess', text: 'Use up to six guesses to identify the word. Tile feedback shows correct-position and misplaced letters; choose daily mode for one shared word or random mode for another.' },
      { title: 'Crossword: connect clue answers', gameSlug: 'crossword', text: 'Fill a grid using across and down clues that intersect. It is a good alternative when you prefer several connected answers to one hidden word.' },
      { title: 'Anagram: rearrange the letters', gameSlug: 'anagram', text: 'Move letter tiles into the intended word. This focuses on spotting combinations in a supplied set, rather than recalling letters from a clue.' },
    ],
    faqs: [
      { q: 'Which word game is best for a quick round?', a: 'Word Guess has a clear limit of six attempts for a five-letter answer. Hangman is another compact option, asking you to reveal a word by guessing letters.' },
      { q: 'What is different about the daily Word Guess mode?', a: 'The daily mode selects the same word for everyone on the same local date. Random mode chooses a word for another round, so you can play beyond the daily challenge.' },
      { q: 'Which game uses crossword clues?', a: 'Crossword fills a grid from across and down clues. Shared letters connect answers, and the game includes Easy, Medium and Hard settings.' },
      { q: 'Does the typing test guarantee a particular typing speed?', a: 'No. Typing Speed Test measures WPM, accuracy and CPM for your attempt. It reports a result rather than promising a specific speed or improvement.' },
    ],
  },
  Quiz: {
    overview: [
      'Quizzes make curiosity the starting point: read a question, compare possible answers and decide what you know or can infer. Logiqo’s collection covers broad general knowledge alongside focused subjects such as science, history, geography, sports, technology, grammar, movies and animals. Topic-specific games let you explore one interest; a general quiz mixes subjects for a wider change of pace.',
      'A quiz round is also a way to notice which questions feel familiar and which deserve a second look. Treat each answer as a moment of practice and discovery, not as a measure of your overall knowledge. Read explanations after answering where available, and change the topic or settings if you would rather explore a different subject or pace.',
    ],
    skills: [
      { title: 'Retrieving facts', text: 'A question about geography, history or science asks you to recall relevant information. Selecting a topic first can help keep a session aligned with what you feel like exploring.' },
      { title: 'Comparing alternatives', text: 'Multiple-choice options encourage you to examine wording and distinguish a likely answer from distractors. If you are unsure, use the question’s topic and any explanation to reflect on the choice.' },
      { title: 'Building context', text: 'Subject quizzes can expose you to facts from a field you enjoy or know less about. This is a chance to engage with topic content; it is not a guarantee of lasting retention or educational outcomes.' },
    ],
    choosing: [
      { title: 'For a mixed-topic round', text: 'Trivia Quiz and General Knowledge Quiz are broad entry points. General Knowledge explicitly spans science, history, geography, culture and sport; select it when you want varied subjects instead of one specialty.' },
      { title: 'For one area of interest', text: 'Choose a subject-specific quiz such as Science, History, Geography, Sports or Technology. Mathematics, English Grammar, Computer Knowledge, Movie and Animal quizzes offer other focused directions.' },
      { title: 'For a quieter or more pressured pace', text: 'The shared quiz engine offers an optional per-question timer, with Off, 15, 30 and 45 second settings. The general knowledge quiz starts with a 30-second default, which you can change. Turn the timer off when you want time to consider each option.' },
    ],
    comparisons: [
      { title: 'General Knowledge: varied subjects', gameSlug: 'general-knowledge', text: 'Its questions cover science, history, geography, culture, sports and everyday knowledge. Use it when you would rather sample multiple areas than stay with a single topic.' },
      { title: 'Science Quiz: one broad discipline', gameSlug: 'science-quiz', text: 'Questions span physics, chemistry, biology and astronomy. It offers a focused alternative while still moving between several connected fields.' },
      { title: 'Geography Quiz: places and features', gameSlug: 'geography-quiz', text: 'The subject includes countries, capitals, rivers, mountains and landmarks. Pick it when location-based facts are more appealing than a general mix.' },
    ],
    faqs: [
      { q: 'What topics can I quiz myself on?', a: 'The collection includes general knowledge, trivia, science, mathematics, history, geography, sports, technology, computers, grammar, movies and animals, along with a flag quiz.' },
      { q: 'Can I take a quiz without a timer?', a: 'Yes. Quiz settings include an Off option as well as 15, 30 and 45 seconds per question. Some quizzes use a default timer, but it can be changed in the setup controls.' },
      { q: 'Should I choose a topic quiz or a general quiz?', a: 'Choose a topic quiz when you want questions concentrated in one subject, such as science or history. General Knowledge ranges across several areas, while Trivia offers a broad collection of questions.' },
      { q: 'Do quiz results measure everything I know?', a: 'No. A score reflects your answers in that particular round and selection of questions. Use the questions and explanations as a playful prompt to explore topics, not a complete assessment of your knowledge.' },
    ],
  },
};
