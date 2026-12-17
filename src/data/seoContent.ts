import { GAMES, type GameMeta } from '../games/meta.js';

export interface GameFaq {
  q: string;
  a: string;
}

export interface GameSeoContent {
  seoTitle: string;
  seoDescription: string;
  intro: string;
  howToPlay: string[];
  controls: string;
  rules: string[];
  tips: string[];
  faqs: GameFaq[];
  deepDive?: string[];
}

const bySlug: Record<string, GameSeoContent> = {
  snake: {
    seoTitle: 'Snake Game Online — Play Free in Your Browser | Logiqo',
    seoDescription:
      'Play the classic snake game online free. Guide the snake, eat food, and grow without hitting walls. No download — works on mobile and desktop.',
    intro:
      'Snake is a timeless arcade classic: steer a growing snake around a grid, collect food, and avoid crashing into walls or your own tail. This HTML5 version runs instantly in your browser with keyboard and swipe controls.',
    howToPlay: [
      'Start a run and pick a difficulty if available.',
      'Move the snake to collect food and grow longer.',
      'Survive as long as you can — longer snakes mean tighter turns.',
      'Use Pause or Restart from the game toolbar when you need a break.',
    ],
    controls: 'Arrow keys or WASD on desktop; swipe on touch screens.',
    rules: [
      'Eating food increases your score and length.',
      'Hitting a wall or yourself ends the run.',
      'You cannot reverse directly into yourself in one move.',
    ],
    tips: [
      'Plan paths early so you do not trap yourself in a corner.',
      'On higher difficulties, leave open space for U-turns.',
      'Use the edges carefully — they are both safety and danger.',
    ],
    faqs: [
      { q: 'Is this snake game free to play online?', a: 'Yes. Logiqo’s Snake runs free in the browser with no download or account.' },
      { q: 'Can I play Snake on mobile?', a: 'Yes. Swipe to change direction on phones and tablets.' },
      { q: 'Does Snake save my high score?', a: 'Scores stay in memory for your current tab only and reset when you close it.' },
    ],
  },
  'flap-glider': {
    seoTitle: 'Flappy Bird Style Game Online — Flap Glider Free | Logiqo',
    seoDescription:
      'Play Flap Glider, a free flappy bird style game online. Tap to flap through crystal pillars. No download required on phone or desktop.',
    intro:
      'Flap Glider is a precision flappy-style flyer: tap or press space to flap, glide between crystal pillars, and chase a personal best. Short sessions make it ideal for quick browser play.',
    howToPlay: [
      'Tap, click, or press Space to flap upward.',
      'Time flaps so you pass through gaps in the pillars.',
      'Survive as long as possible to raise your score.',
    ],
    controls: 'Space, click, or tap to flap.',
    rules: [
      'Colliding with a pillar or the ground ends the run.',
      'Each successful gap increases your score.',
    ],
    tips: [
      'Use short taps near gaps instead of holding the flap.',
      'Watch the next pillar early so you can adjust height.',
    ],
    faqs: [
      { q: 'Is Flap Glider like Flappy Bird?', a: 'It uses the same tap-to-flap idea with original Logiqo visuals and physics.' },
      { q: 'Does it work without installing an app?', a: 'Yes. It is a free HTML5 browser game.' },
    ],
  },
  'dino-runner': {
    seoTitle: 'Dino Runner Game Online — Free Endless Runner | Logiqo',
    seoDescription:
      'Play dino runner online free. Jump cacti, duck flying obstacles, and race through the desert. No download — mobile friendly.',
    intro:
      'Dino Runner is an endless desert dash inspired by classic offline runners. Jump and duck through hazards while the pace climbs — perfect for reflex practice on any device.',
    howToPlay: [
      'Press jump to clear ground obstacles.',
      'Duck under flying hazards when they appear.',
      'Keep running to beat your best distance.',
    ],
    controls: 'Space or ↑ to jump; ↓ to duck; tap/swipe on mobile.',
    rules: [
      'Hitting any obstacle ends the run.',
      'Speed increases the longer you survive.',
    ],
    tips: [
      'Learn obstacle patterns instead of reacting late.',
      'On mobile, keep a finger ready for quick ducks.',
    ],
    faqs: [
      { q: 'Can I play Dino Runner on my phone?', a: 'Yes. Touch controls are built in for mobile and tablet.' },
      { q: 'Is there a download?', a: 'No. Open the page and play free in your browser.' },
    ],
  },
  'brick-breaker': {
    seoTitle: 'Brick Breaker Game Online Free — Play in Browser | Logiqo',
    seoDescription:
      'Smash bricks with a paddle and ball across multiple levels. Free brick breaker online with mouse, keyboard, and touch controls.',
    intro:
      'Brick Breaker brings classic paddle-and-ball arcade action to your browser. Clear every brick, catch power-ups, and finish levels without letting the ball slip past your paddle.',
    howToPlay: [
      'Move the paddle to keep the ball in play.',
      'Break all bricks on the board to clear a level.',
      'Collect power-ups when they drop.',
    ],
    controls: 'Arrow keys, mouse move, or drag on touch devices.',
    rules: [
      'Losing the ball costs a life.',
      'Clearing all bricks advances you to the next level.',
    ],
    tips: [
      'Aim for edges to create steep bounce angles.',
      'Prioritize bricks that open safer bounce paths.',
    ],
    faqs: [
      { q: 'Does Brick Breaker support touch?', a: 'Yes. Drag the paddle with your finger on phones and tablets.' },
      { q: 'Is it free?', a: 'Yes — free online, no account required.' },
    ],
  },
  'space-shooter': {
    seoTitle: 'Free Space Shooter Game Online | Logiqo',
    seoDescription:
      'Blast enemy waves and bosses in a free space shooter online. Play the HTML5 arcade shooter on desktop or mobile.',
    intro:
      'Space Shooter is a wave-based arcade blaster: dodge fire, destroy fleets, and take on bosses across the galaxy. It is built for keyboard and touch drag controls.',
    howToPlay: [
      'Move your ship to dodge incoming fire.',
      'Shoot enemies and survive each wave.',
      'Defeat bosses to push your score higher.',
    ],
    controls: 'Arrows / WASD or drag on touch screens.',
    rules: [
      'Collisions and enemy shots reduce lives.',
      'Clearing waves advances the challenge.',
    ],
    tips: [
      'Strafe constantly — standing still is the fastest way to get hit.',
      'Save space on the sides for emergency dodges.',
    ],
    faqs: [
      { q: 'Is this a free space shooter without download?', a: 'Yes. It runs entirely in your browser.' },
      { q: 'Can I play on tablet?', a: 'Yes. Drag to move your ship on touch devices.' },
    ],
  },
  pong: {
    seoTitle: 'Pong Game Online Free — Classic Paddle Tennis | Logiqo',
    seoDescription:
      'Play classic Pong online free versus the computer or a friend. Browser paddle tennis with keyboard and touch controls.',
    intro:
      'Pong is the original paddle duel. Bounce the ball past your opponent — challenge the AI or share the keyboard with a friend for local two-player play.',
    howToPlay: [
      'Move your paddle to return the ball.',
      'Score when the opponent misses.',
      'First to the match target wins.',
    ],
    controls: 'W/S and ↑/↓ for two players; drag paddles on touch.',
    rules: [
      'A miss awards a point to the other side.',
      'Ball speed can rise as rallies continue.',
    ],
    tips: [
      'Hit with paddle edges for sharper angles.',
      'Anticipate bounces instead of chasing late.',
    ],
    faqs: [
      { q: 'Can two people play Pong on one device?', a: 'Yes. Local two-player uses shared keyboard or touch paddles.' },
      { q: 'Do I need to install anything?', a: 'No. Pong is a free browser game.' },
    ],
  },
  'whack-a-mole': {
    seoTitle: 'Whack-a-Mole Game Online Free | Logiqo',
    seoDescription:
      'Play whack-a-mole online free. Tap moles as they pop up and chase a high score. Fast reflex fun for mobile and desktop.',
    intro:
      'Whack-a-Mole is pure reaction speed: moles pop up across the board and you tap them before they vanish. Great for short, high-energy sessions.',
    howToPlay: [
      'Start a timed round.',
      'Tap or click moles as soon as they appear.',
      'Avoid empty holes — timing beats random tapping.',
    ],
    controls: 'Click or tap moles.',
    rules: [
      'Successful hits add points.',
      'Misses waste precious time in timed modes.',
    ],
    tips: [
      'Watch the whole board instead of locking onto one hole.',
      'Shorter rounds reward accuracy over spam clicking.',
    ],
    faqs: [
      { q: 'Is Whack-a-Mole good on phones?', a: 'Yes. Large tap targets make it mobile-friendly.' },
      { q: 'Is it free?', a: 'Yes — play online with no download.' },
    ],
  },
  helicopter: {
    seoTitle: 'Helicopter Game Online Free — Cave Flyer | Logiqo',
    seoDescription:
      'Hold to climb and release to fall in this free helicopter cave flyer. Play online on mobile or desktop without installing.',
    intro:
      'Helicopter is a hold-to-fly cave runner. Keep altitude under control, thread narrow gaps, and push as far as you can before the cave walls close in.',
    howToPlay: [
      'Hold to climb; release to descend.',
      'Stay inside the cave corridor.',
      'Survive longer for a higher score.',
    ],
    controls: 'Hold Space, mouse button, or touch.',
    rules: [
      'Touching the cave ends the flight.',
      'Distance traveled determines your score.',
    ],
    tips: [
      'Pulse the hold near tight sections instead of over-correcting.',
      'Look ahead at the tunnel shape, not only at the helicopter.',
    ],
    faqs: [
      { q: 'Does Helicopter work on touch screens?', a: 'Yes. Press and hold on the game area to climb.' },
      { q: 'Is there a download?', a: 'No. It is a free HTML5 browser game.' },
    ],
  },
  'endless-runner': {
    seoTitle: 'Endless Runner Game Online Free | Logiqo',
    seoDescription:
      'Jump, slide, and collect coins in a free endless runner online. Browser gameplay with swipe controls for mobile.',
    intro:
      'Endless Runner sends you through changing worlds: jump hazards, slide under barriers, and grab coins while the course speeds up.',
    howToPlay: [
      'Jump over ground obstacles.',
      'Slide under overhead barriers.',
      'Collect coins and survive as long as you can.',
    ],
    controls: '↑ jump, ↓ slide, or swipe up/down on mobile.',
    rules: [
      'Hitting obstacles ends the run.',
      'Coins and distance build your score.',
    ],
    tips: [
      'Commit early to jumps when speed increases.',
      'Watch for mixed jump-then-slide sequences.',
    ],
    faqs: [
      { q: 'Can I play this endless runner on mobile?', a: 'Yes. Swipe controls cover jump and slide.' },
      { q: 'Do I need an account?', a: 'No. Play free without signing up.' },
    ],
  },
  'fruit-slicer': {
    seoTitle: 'Fruit Slicer Game Online Free — Swipe to Slice | Logiqo',
    seoDescription:
      'Swipe to slice flying fruit and dodge bombs in this free fruit slicer game online. Touch-friendly browser play.',
    intro:
      'Fruit Slicer is a swipe-arcade favorite: cut fruit mid-air for points and never slice a bomb. Built for mouse and finger swipes.',
    howToPlay: [
      'Swipe across fruit to slice them.',
      'Avoid bombs completely.',
      'Keep a combo going for bigger scores.',
    ],
    controls: 'Mouse drag or finger swipe.',
    rules: [
      'Missing too much fruit can end the round depending on mode.',
      'Slicing a bomb ends the run.',
    ],
    tips: [
      'Use long arcs to hit several fruits in one swipe.',
      'Pause briefly when a bomb shares a cluster with fruit.',
    ],
    faqs: [
      { q: 'Is Fruit Slicer free online?', a: 'Yes. No app install is required.' },
      { q: 'Does it support tablets?', a: 'Yes. Touch swipes work on phones and tablets.' },
    ],
  },
  '2048': {
    seoTitle: 'Play 2048 Online Free — Merge Puzzle | Logiqo',
    seoDescription:
      'Play 2048 online free in your browser. Slide and merge tiles to reach 2048. Mobile swipe support, no download.',
    intro:
      '2048 is the addictive sliding number puzzle: merge matching tiles until you reach 2048 (or beyond). Clean controls and session-best tracking make it easy to practice strategy.',
    howToPlay: [
      'Swipe or press arrow keys to slide all tiles.',
      'Equal tiles merge into their sum when they collide.',
      'Create a 2048 tile to win; keep going for a higher score.',
    ],
    controls: 'Arrow keys or swipe.',
    rules: [
      'A move must change the board; otherwise nothing happens.',
      'The game ends when no merges or slides remain.',
    ],
    tips: [
      'Keep your highest tile in a corner.',
      'Build descending chains toward that corner.',
    ],
    faqs: [
      { q: 'Can I play 2048 on mobile?', a: 'Yes. Swipe in any direction to move tiles.' },
      { q: 'Is 2048 free without download?', a: 'Yes. It runs as a free HTML5 game on Logiqo.' },
    ],
  },
  sudoku: {
    seoTitle: 'Free Sudoku Game Online — Play in Browser | Logiqo',
    seoDescription:
      'Play free Sudoku online. Fill the 9×9 grid so every row, column, and box contains 1–9. Touch-friendly number pad included.',
    intro:
      'Sudoku is the classic logic grid: place digits 1–9 so each row, column, and 3×3 box contains every digit once. Logiqo’s board includes an on-screen pad for phones and tablets.',
    howToPlay: [
      'Select an empty cell.',
      'Enter a digit with the keyboard or on-screen pad.',
      'Use logic — not guessing — to complete the grid.',
    ],
    controls: 'Click/tap a cell, then use keys or the number pad.',
    rules: [
      'No digit may repeat in any row, column, or box.',
      'Given clues cannot be overwritten.',
    ],
    tips: [
      'Scan for singles before trying advanced patterns.',
      'Pencil candidates mentally when stuck on hard boards.',
    ],
    faqs: [
      { q: 'Is this Sudoku free?', a: 'Yes. Play online with no account or download.' },
      { q: 'Does it work on phones?', a: 'Yes. Use the on-screen number pad on mobile.' },
    ],
  },
  minesweeper: {
    seoTitle: 'Online Minesweeper — Free Browser Game | Logiqo',
    seoDescription:
      'Play Minesweeper online free. Reveal safe cells, flag mines, and clear the board. Works on desktop and mobile.',
    intro:
      'Minesweeper is a classic deduction puzzle: use number clues to reveal every safe cell without detonating a mine. Flag mode helps on touch devices without a right-click.',
    howToPlay: [
      'Open a cell to reveal a number or a blank flood.',
      'Numbers show how many mines touch that cell.',
      'Flag suspected mines, then clear the rest of the board.',
    ],
    controls: 'Click to open; right-click or flag mode to mark mines.',
    rules: [
      'Opening a mine loses the game.',
      'You win when every safe cell is revealed.',
    ],
    tips: [
      'Start near the center or edges to open large blank areas.',
      'When a number matches adjacent flags, open the remaining neighbors.',
    ],
    faqs: [
      { q: 'How do I flag mines on mobile?', a: 'Use flag mode, then tap cells you want to mark.' },
      { q: 'Is Minesweeper free online?', a: 'Yes — no download required.' },
    ],
  },
  jigsaw: {
    seoTitle: 'Jigsaw Puzzle Online Free | Logiqo',
    seoDescription:
      'Play a free jigsaw puzzle online. Drag pieces into place and rotate as needed. Browser-friendly on desktop and tablet.',
    intro:
      'Jigsaw Puzzle lets you rebuild a picture by dragging pieces into place. Rotate pieces when needed and enjoy a calm, focused browser puzzle session.',
    howToPlay: [
      'Drag pieces onto the board.',
      'Rotate pieces that are oriented incorrectly.',
      'Complete the image to finish.',
    ],
    controls: 'Drag pieces; tap to rotate where supported.',
    rules: [
      'Pieces snap when placed correctly.',
      'The puzzle is complete when every piece fits.',
    ],
    tips: [
      'Sort edge pieces first.',
      'Group by color regions before fine placement.',
    ],
    faqs: [
      { q: 'Can I play jigsaw puzzles on a tablet?', a: 'Yes. Touch drag works well on larger screens.' },
      { q: 'Is it free?', a: 'Yes. Play in the browser with no install.' },
    ],
  },
  'block-puzzle': {
    seoTitle: 'Block Puzzle Game Online Free | Logiqo',
    seoDescription:
      'Place blocks to clear rows and columns in this free block puzzle online. Drag-and-drop gameplay for mobile and desktop.',
    intro:
      'Block Puzzle is a spatial packing challenge: place polyomino blocks so full rows and columns clear. Keep the board open and chain clears for higher scores.',
    howToPlay: [
      'Drag a block onto the grid.',
      'Clear any full row or column.',
      'Place all offered blocks without running out of space.',
    ],
    controls: 'Drag and drop blocks.',
    rules: [
      'Blocks must fit entirely on empty cells.',
      'The run ends when no offered block can be placed.',
    ],
    tips: [
      'Avoid sealing small awkward holes.',
      'Save flatter pieces for cleanup moves.',
    ],
    faqs: [
      { q: 'Does Block Puzzle support touch?', a: 'Yes. Drag pieces with your finger.' },
      { q: 'Is there a download?', a: 'No. It is a free online HTML5 game.' },
    ],
  },
  'sliding-puzzle': {
    seoTitle: 'Sliding Puzzle Online Free — Number Tile Game | Logiqo',
    seoDescription:
      'Slide numbered tiles back into order in this free sliding puzzle online. Keyboard and tap controls included.',
    intro:
      'Sliding Puzzle challenges you to restore a shuffled number grid by sliding tiles into the empty space. Simple rules, surprisingly deep solutions.',
    howToPlay: [
      'Click or tap a tile beside the empty space to slide it.',
      'Restore ascending order with the blank in the corner.',
      'Aim for fewer moves on repeat plays.',
    ],
    controls: 'Click/tap adjacent tiles or use arrow keys.',
    rules: [
      'Only tiles neighboring the blank can move.',
      'Some shuffles are generated to be solvable.',
    ],
    tips: [
      'Solve row by row, then finish the last two rows carefully.',
      'Do not scramble solved rows unless necessary.',
    ],
    faqs: [
      { q: 'Is the sliding puzzle free?', a: 'Yes. Play online without signing in.' },
      { q: 'Does it work on phones?', a: 'Yes. Tap tiles next to the blank space.' },
    ],
  },
  'word-search': {
    seoTitle: 'Word Search Game Online Free | Logiqo',
    seoDescription:
      'Find hidden words in every direction in this free word search game online. Drag across letters on desktop or mobile.',
    intro:
      'Word Search hides a word list inside a letter grid. Trace words horizontally, vertically, and diagonally until the list is complete.',
    howToPlay: [
      'Read the word list.',
      'Drag across matching letters in the grid.',
      'Clear every word to finish the puzzle.',
    ],
    controls: 'Drag across letters with mouse or finger.',
    rules: [
      'Words may appear in multiple directions.',
      'A valid selection must match a remaining word.',
    ],
    tips: [
      'Scan for uncommon letters first.',
      'Mark edges of long words to orient the rest.',
    ],
    faqs: [
      { q: 'Can I play word search on mobile?', a: 'Yes. Drag with your finger across the letters.' },
      { q: 'Is it free online?', a: 'Yes — no download required.' },
    ],
  },
  'mahjong-solitaire': {
    seoTitle: 'Mahjong Solitaire Online Free | Logiqo',
    seoDescription:
      'Match free tile pairs and clear the layout in free Mahjong Solitaire online. Click or tap to play in your browser.',
    intro:
      'Mahjong Solitaire is a matching patience game: select pairs of identical free tiles to dismantle the layout. Plan ahead so you do not bury the last matches.',
    howToPlay: [
      'Select a free tile (not blocked on left and right).',
      'Match it with an identical free tile.',
      'Clear the board to win.',
    ],
    controls: 'Click or tap tiles.',
    rules: [
      'Only free tiles can be selected.',
      'Matching removes both tiles from the layout.',
    ],
    tips: [
      'Prefer matches that unlock stacked tiles.',
      'Avoid clearing easy edge pairs that trap the center.',
    ],
    faqs: [
      { q: 'Is Mahjong Solitaire free?', a: 'Yes. Play in the browser with no account.' },
      { q: 'Does it work on tablets?', a: 'Yes. Large tiles are easy to tap.' },
    ],
  },
  nonogram: {
    seoTitle: 'Nonogram Puzzle Online Free — Picross Style | Logiqo',
    seoDescription:
      'Solve free nonogram (picross) puzzles online. Use number clues to paint the hidden picture on desktop or mobile.',
    intro:
      'Nonogram (also known as Picross) uses row and column clues to reveal a hidden picture. Fill cells that must be blocks and mark empties as you deduce them.',
    howToPlay: [
      'Read the number clues for each row and column.',
      'Fill cells that must be part of the picture.',
      'Mark known empty cells to narrow possibilities.',
    ],
    controls: 'Click to fill; right-click or X mode to mark empties.',
    rules: [
      'Clue numbers describe contiguous filled blocks.',
      'The puzzle is solved when the painted cells match the clues.',
    ],
    tips: [
      'Start with lines whose clues nearly fill the entire width.',
      'Cross-check overlapping row and column constraints.',
    ],
    faqs: [
      { q: 'What is a nonogram?', a: 'A logic puzzle where numbers tell you how to paint a grid into a picture.' },
      { q: 'Can I play on a phone?', a: 'Yes. Use fill and X modes for touch play.' },
    ],
  },
  'match-3': {
    seoTitle: 'Match 3 Gem Game Online Free | Logiqo',
    seoDescription:
      'Swap gems to make matches of three or more in this free match-3 game online. Play in your browser on any device.',
    intro:
      'Gem Match is a colorful match-3 puzzle: swap neighboring gems to form lines of three or more, trigger cascades, and clear objectives.',
    howToPlay: [
      'Swap two adjacent gems.',
      'Form a line of three or more identical gems.',
      'Create cascades for bigger scores.',
    ],
    controls: 'Click or swipe to swap gems.',
    rules: [
      'Invalid swaps that create no match are reversed.',
      'Matched gems disappear and new ones fall in.',
    ],
    tips: [
      'Look for moves that set up chain reactions.',
      'Clear the bottom of the board to maximize cascades.',
    ],
    faqs: [
      { q: 'Is this match-3 free?', a: 'Yes. Play online without installing an app.' },
      { q: 'Does swipe work on mobile?', a: 'Yes. Swipe between neighboring gems to swap.' },
    ],
  },
  'memory-match': {
    seoTitle: 'Memory Matching Game Online Free | Logiqo',
    seoDescription:
      'Play a free memory matching game online. Flip cards and find pairs. Brain training for desktop, tablet, and phone.',
    intro:
      'Memory Match trains working memory: flip two cards at a time, remember symbols, and clear the board by finding every pair.',
    howToPlay: [
      'Flip one card, then another.',
      'If they match, they stay revealed.',
      'Clear all pairs to finish.',
    ],
    controls: 'Click or tap cards.',
    rules: [
      'Only two cards may be face-up while checking a pair.',
      'Mismatched cards flip back down.',
    ],
    tips: [
      'Remember locations of high-value or unique symbols first.',
      'Work methodically across the grid rather than random flipping.',
    ],
    faqs: [
      { q: 'Is this a free brain game online?', a: 'Yes. Memory Match is free in the browser.' },
      { q: 'Does it save progress?', a: 'Scores stay in tab memory only and reset when you close the tab.' },
    ],
  },
  chess: {
    seoTitle: 'Free Chess Game Online — Play in Browser | Logiqo',
    seoDescription:
      'Play free chess online versus the computer or a friend. Full rules in your browser — no download required.',
    intro:
      'Chess on Logiqo supports full rules for local play against a friend or the computer. Practice openings, tactics, and endgames without installing software.',
    howToPlay: [
      'Select a piece, then a legal destination square.',
      'Alternate turns until checkmate, stalemate, or draw.',
      'Use the on-screen board — no external account needed.',
    ],
    controls: 'Click or tap to move pieces.',
    rules: [
      'Standard chess movement, checks, and promotions apply.',
      'You cannot leave your king in check.',
    ],
    tips: [
      'Develop pieces toward the center early.',
      'Castle to keep your king safer in the middlegame.',
    ],
    faqs: [
      { q: 'Is this chess free online?', a: 'Yes. Play in the browser with no sign-up.' },
      { q: 'Can I play on a tablet?', a: 'Yes. Tap a piece, then tap its destination.' },
    ],
  },
  checkers: {
    seoTitle: 'Checkers Game Online Free | Logiqo',
    seoDescription:
      'Play checkers online free. Jump, capture, and crown kings in your browser on desktop or mobile.',
    intro:
      'Checkers (draughts) is a fast strategic board game: move diagonally, jump enemy pieces, and crown kings to dominate the board.',
    howToPlay: [
      'Select a piece and move it diagonally.',
      'Jump adjacent opponents to capture them.',
      'Reach the far row to crown a king.',
    ],
    controls: 'Click or tap to move.',
    rules: [
      'Forced captures may apply when a jump is available.',
      'Kings move and capture with greater freedom.',
    ],
    tips: [
      'Control the center and keep pieces connected.',
      'Do not rush kings if it weakens your back rank.',
    ],
    faqs: [
      { q: 'Is checkers free on Logiqo?', a: 'Yes. Play online without downloading an app.' },
      { q: 'Does it work on phones?', a: 'Yes. Touch selection works on mobile boards.' },
    ],
  },
  'tic-tac-toe': {
    seoTitle: 'Tic Tac Toe Online Free — Play vs AI or Friend | Logiqo',
    seoDescription:
      'Play tic tac toe online free against a friend or an unbeatable AI. Instant browser play on any device.',
    intro:
      'Tic Tac Toe is the classic three-in-a-row duel. Challenge a friend locally or face an AI that plays a perfect game — great for quick rounds.',
    howToPlay: [
      'Place X or O on an empty cell.',
      'Get three in a row horizontally, vertically, or diagonally.',
      'Block your opponent while building your own line.',
    ],
    controls: 'Click or tap empty cells.',
    rules: [
      'Players alternate turns.',
      'A full board with no three-in-a-row is a draw.',
    ],
    tips: [
      'Take the center when available.',
      'Against perfect AI, aim for draws rather than forcing wins.',
    ],
    faqs: [
      { q: 'Can I play tic tac toe vs computer?', a: 'Yes. Choose the AI opponent from the game options.' },
      { q: 'Is it free?', a: 'Yes — free browser play with no account.' },
    ],
  },
  'connect-four': {
    seoTitle: 'Connect Four Online Free | Logiqo',
    seoDescription:
      'Drop discs and connect four in a line. Free Connect Four online for desktop and mobile browsers.',
    intro:
      'Connect Four is a vertical strategy classic: drop colored discs into columns and be first to form a line of four — horizontally, vertically, or diagonally.',
    howToPlay: [
      'Choose a column to drop your disc.',
      'Build toward four in a row.',
      'Block the opponent’s threats every turn.',
    ],
    controls: 'Click/tap a column or press 1–7.',
    rules: [
      'Discs fall to the lowest empty slot in a column.',
      'First player to connect four wins.',
    ],
    tips: [
      'Watch for double threats you cannot block in one move.',
      'Control the center columns early.',
    ],
    faqs: [
      { q: 'Is Connect Four free online?', a: 'Yes. Play instantly in your browser.' },
      { q: 'Does it support touch?', a: 'Yes. Tap a column to drop a disc.' },
    ],
  },
  'code-breaker': {
    seoTitle: 'Code Breaker Game Online Free — Logic Puzzle | Logiqo',
    seoDescription:
      'Crack a secret colour code with logic feedback. Free code breaker / Mastermind-style game online.',
    intro:
      'Code Breaker is a Mastermind-style logic game: guess the hidden colour sequence and use feedback pegs to deduce the exact code in as few tries as possible.',
    howToPlay: [
      'Submit a colour sequence guess.',
      'Read the feedback for correct colours and positions.',
      'Refine guesses until you crack the code.',
    ],
    controls: 'Click or tap to set colours and submit.',
    rules: [
      'Feedback distinguishes exact and partial matches.',
      'You have a limited number of attempts.',
    ],
    tips: [
      'Change one variable at a time once you have partial information.',
      'Eliminate colours systematically on early guesses.',
    ],
    faqs: [
      { q: 'Is Code Breaker like Mastermind?', a: 'Yes — it uses the same guess-and-feedback logic style.' },
      { q: 'Can I play on mobile?', a: 'Yes. The colour picker is touch-friendly.' },
    ],
  },
  'math-challenge': {
    seoTitle: 'Math Challenge Online Free — Speed Arithmetic | Logiqo',
    seoDescription:
      'Answer timed maths questions and improve speed. Free math challenge game online for browsers and phones.',
    intro:
      'Math Challenge quizzes your arithmetic under time pressure. Pick operations and difficulty, then solve as many problems as you can.',
    howToPlay: [
      'Choose an operation and difficulty.',
      'Answer each question as quickly as you can.',
      'Build a streak for a stronger score.',
    ],
    controls: 'Type answers on a keyboard or use on-screen input.',
    rules: [
      'Incorrect answers break your streak.',
      'Timed modes end when the clock hits zero.',
    ],
    tips: [
      'Prioritize accuracy before raw speed.',
      'Learn common patterns (doubles, near-tens) to answer faster.',
    ],
    faqs: [
      { q: 'Is Math Challenge free?', a: 'Yes. Play online without signing up.' },
      { q: 'Does it work on phones?', a: 'Yes. Use the on-screen number entry on mobile.' },
    ],
  },
  'reaction-test': {
    seoTitle: 'Reaction Time Test Online Free | Logiqo',
    seoDescription:
      'Measure your reaction time in milliseconds. Free reaction time test online — tap when the screen changes.',
    intro:
      'The Reaction Test measures how quickly you respond to a visual cue. Wait for the signal, tap, and review your millisecond times across attempts.',
    howToPlay: [
      'Wait for the go signal.',
      'Click or tap as soon as it appears.',
      'Repeat to measure best and average times.',
    ],
    controls: 'Click, tap, or press Space when ready.',
    rules: [
      'Clicking too early counts as a false start.',
      'Lower times are better.',
    ],
    tips: [
      'Focus on the screen rather than your finger.',
      'Take a few warm-up attempts before comparing scores.',
    ],
    faqs: [
      { q: 'What is a good reaction time?', a: 'Many people land around a few hundred milliseconds; treat results as a personal baseline, not a medical test.' },
      { q: 'Is the reaction test free?', a: 'Yes. It runs free in your browser.' },
    ],
  },
  'simon-says': {
    seoTitle: 'Simon Says Memory Game Online Free | Logiqo',
    seoDescription:
      'Repeat growing light and sound sequences in this free Simon Says game online. Train memory on any device.',
    intro:
      'Simon Says challenges short-term memory: watch the sequence of lights, then repeat it exactly as it grows longer each round.',
    howToPlay: [
      'Watch the highlighted sequence.',
      'Repeat it by pressing the same pads in order.',
      'Survive longer sequences for a higher score.',
    ],
    controls: 'Click/tap pads or use keyboard shortcuts when shown.',
    rules: [
      'One wrong pad ends the round.',
      'Each successful round adds another step.',
    ],
    tips: [
      'Chunk sequences into small groups.',
      'Say colour names silently to reinforce memory.',
    ],
    faqs: [
      { q: 'Is Simon Says free online?', a: 'Yes. Play without installing an app.' },
      { q: 'Does it support mobile?', a: 'Yes. Large pads are easy to tap.' },
    ],
  },
  'brain-teasers': {
    seoTitle: 'Brain Games Online Free — Brain Teasers Quiz | Logiqo',
    seoDescription:
      'Solve logic, pattern, and reasoning brain teasers online free. 100+ puzzles in a browser quiz format.',
    intro:
      'Brain Teasers packs logic, pattern, and reasoning questions into a quiz-style challenge. Work through rounds, use hints when available, and sharpen problem-solving skills.',
    howToPlay: [
      'Read each puzzle carefully.',
      'Choose the best answer from the options.',
      'Use hint tools when the mode allows.',
    ],
    controls: 'Click or tap answers; number keys 1–4 when available.',
    rules: [
      'Scoring rewards correct answers; some modes include timers.',
      'Hints may reduce points depending on the round settings.',
    ],
    tips: [
      'Eliminate impossible options before guessing.',
      'Look for patterns across sequences, not just single items.',
    ],
    faqs: [
      { q: 'Are these free brain games online?', a: 'Yes. Brain Teasers is free to play in your browser.' },
      { q: 'Do I need to download anything?', a: 'No. Everything runs as HTML5 on Logiqo.' },
    ],
  },
  'word-guess': {
    seoTitle: 'Word Guessing Game Online Free — Five Letter Word | Logiqo',
    seoDescription:
      'Guess the five-letter word in six tries. Free word guessing game online with an on-screen keyboard for mobile.',
    intro:
      'Word Guess is a Wordle-style challenge: find the daily-style five-letter word using colour feedback. An on-screen keyboard keeps play smooth on phones.',
    howToPlay: [
      'Type a valid five-letter guess.',
      'Use colour feedback for letter placement.',
      'Solve within six tries.',
    ],
    controls: 'Physical keyboard or on-screen keys.',
    rules: [
      'Guesses must be accepted words.',
      'Colours indicate correct letter, wrong place, or absent.',
    ],
    tips: [
      'Start with vowels and common consonants.',
      'Avoid repeating eliminated letters.',
    ],
    faqs: [
      { q: 'Is this word guessing game free?', a: 'Yes. Play online with no account.' },
      { q: 'Can I play on mobile?', a: 'Yes. Use the on-screen keyboard.' },
    ],
  },
  hangman: {
    seoTitle: 'Hangman Game Online Free | Logiqo',
    seoDescription:
      'Guess the word one letter at a time in free Hangman online. On-screen keyboard included for phones and tablets.',
    intro:
      'Hangman is the classic letter-guessing game: reveal the hidden word before you run out of mistakes. Ideal for vocabulary warm-ups and casual play.',
    howToPlay: [
      'Guess letters that might appear in the word.',
      'Correct letters fill the blanks.',
      'Too many misses ends the round.',
    ],
    controls: 'Keyboard or on-screen letter pad.',
    rules: [
      'Repeated wrong letters still count as misses if re-entered depending on UI state — prefer unused letters.',
      'Guess the full word by revealing all letters.',
    ],
    tips: [
      'Try common vowels early.',
      'Use word length and known letters to constrain options.',
    ],
    faqs: [
      { q: 'Is Hangman free online?', a: 'Yes. No download or sign-up is required.' },
      { q: 'Does it work without a keyboard?', a: 'Yes. Tap letters on the on-screen pad.' },
    ],
  },
  anagram: {
    seoTitle: 'Word Scramble / Anagram Game Online Free | Logiqo',
    seoDescription:
      'Rearrange letter tiles to find the word in this free anagram game online. Drag, tap, or type your solution.',
    intro:
      'Anagram challenges you to unscramble letter tiles into a valid word. Use drag-and-drop or typing — whichever feels faster on your device.',
    howToPlay: [
      'Study the scrambled letters.',
      'Rearrange them into the target word.',
      'Submit before moving to the next puzzle.',
    ],
    controls: 'Drag tiles, click, or type.',
    rules: [
      'The solution uses all provided letters.',
      'Only the intended word (or accepted variants if offered) counts.',
    ],
    tips: [
      'Look for common prefixes and suffixes.',
      'Group consonants that often appear together.',
    ],
    faqs: [
      { q: 'Is the anagram game free?', a: 'Yes. Play in your browser anytime.' },
      { q: 'Can I play on a phone?', a: 'Yes. Drag tiles or tap to rearrange.' },
    ],
  },
  crossword: {
    seoTitle: 'Free Crossword Puzzle Online | Logiqo',
    seoDescription:
      'Solve across and down clues in a free crossword puzzle online. Click a cell and type — works on desktop and mobile.',
    intro:
      'Crossword presents a compact grid of across and down clues. Fill intersecting answers carefully — each correct word unlocks letters for the next.',
    howToPlay: [
      'Select a clue or a cell in the grid.',
      'Type letters to fill the word.',
      'Use crossings to verify uncertain answers.',
    ],
    controls: 'Click/tap a cell, then type.',
    rules: [
      'Answers must fit both length and intersecting letters.',
      'Complete the grid to finish.',
    ],
    tips: [
      'Solve easy fill-in-the-blank clues first.',
      'Revisit longer words after crossings appear.',
    ],
    faqs: [
      { q: 'Is this crossword free?', a: 'Yes. Play online with no subscription.' },
      { q: 'Does it work on tablets?', a: 'Yes. Tap cells and use your device keyboard.' },
    ],
  },
  'typing-test': {
    seoTitle: 'Online Typing Speed Test Free — WPM Checker | Logiqo',
    seoDescription:
      'Measure WPM, accuracy, and CPM with a free online typing speed test. Browser-based — no download.',
    intro:
      'The Typing Speed Test measures words per minute, accuracy, and characters per minute. Pick a duration, type the prompt text, and review your results instantly.',
    howToPlay: [
      'Choose a test duration.',
      'Type the displayed text as accurately as you can.',
      'Review WPM, accuracy, and CPM at the end.',
    ],
    controls: 'Physical keyboard recommended.',
    rules: [
      'Accuracy affects effective speed.',
      'The timer ends the test automatically.',
    ],
    tips: [
      'Prefer accuracy over frantic speed on the first runs.',
      'Keep wrists neutral and use all fingers when possible.',
    ],
    faqs: [
      { q: 'Is the typing speed test free?', a: 'Yes. Run it online anytime.' },
      { q: 'Do you store my results?', a: 'Results stay in tab memory only and are not uploaded.' },
    ],
  },
  trivia: {
    seoTitle: 'Trivia Quiz Online Free — Fun General Trivia | Logiqo',
    seoDescription:
      'Play a free trivia quiz online with 200+ questions across many topics. Instant browser play on phone or desktop.',
    intro:
      'Trivia Quiz mixes entertainment and knowledge across varied topics. Answer multiple-choice rounds, learn from explanations, and replay for a better score.',
    howToPlay: [
      'Start a round of multiple-choice questions.',
      'Pick an answer before time runs out when timed.',
      'Review explanations and try again.',
    ],
    controls: 'Click/tap answers or press 1–4.',
    rules: [
      'Correct answers score points; streaks may boost scores.',
      'Timeouts count as missed questions in timed modes.',
    ],
    tips: [
      'Eliminate two wrong options before guessing.',
      'Read every option — similar wording can trick you.',
    ],
    faqs: [
      { q: 'Is the trivia quiz free?', a: 'Yes. Play online without an account.' },
      { q: 'How many questions are there?', a: 'The bank includes 200+ trivia questions.' },
    ],
  },
  'general-knowledge': {
    seoTitle: 'General Knowledge Quiz Online Free | Logiqo',
    seoDescription:
      'Test science, history, geography, culture and sport in a free general knowledge quiz online.',
    intro:
      'The General Knowledge Quiz covers a broad syllabus — science, history, geography, culture, and sport — with hundreds of questions for serious quiz practice.',
    howToPlay: [
      'Answer multiple-choice GK questions.',
      'Use explanations to learn between rounds.',
      'Replay to improve accuracy.',
    ],
    controls: 'Click/tap or keys 1–4.',
    rules: [
      'One correct option per question.',
      'Scores reflect correct answers in the round.',
    ],
    tips: [
      'Watch for absolute words like “always” or “never”.',
      'Trust well-known facts over obscure guesses when unsure.',
    ],
    faqs: [
      { q: 'Is this general knowledge quiz free?', a: 'Yes. It runs free in your browser.' },
      { q: 'Is it mobile friendly?', a: 'Yes. Large answer buttons work on phones.' },
    ],
  },
  'flag-guess': {
    seoTitle: 'Flag Quiz Online Free — Guess the Country | Logiqo',
    seoDescription:
      'Name the country from its flag in this free flag guessing quiz online. Learn mode included.',
    intro:
      'Flag Guessing shows a flag and asks you to pick the country. Practice world flags in quiz mode or browse in learn mode.',
    howToPlay: [
      'Look at the flag.',
      'Choose the correct country from the options.',
      'Use learn mode to study flags with names shown or hidden.',
    ],
    controls: 'Click/tap answers or press 1–4.',
    rules: [
      'Only one country is correct per flag.',
      'Harder modes may reduce obvious hints.',
    ],
    tips: [
      'Remember regional colour patterns and emblems.',
      'Study similar flags in pairs so you can tell them apart.',
    ],
    faqs: [
      { q: 'How many flags are included?', a: 'Logiqo’s flag set includes dozens of countries for quiz rounds.' },
      { q: 'Is the flag quiz free?', a: 'Yes. Play online with no download.' },
    ],
  },
  'guess-the-number': {
    seoTitle: 'Guess the Number Game Online Free | Logiqo',
    seoDescription:
      'Find the secret number with higher/lower hints. Free number guessing game online for quick brain breaks.',
    intro:
      'Guess the Number is a binary-search style game: enter guesses and follow higher/lower feedback until you find the secret value within the attempt limit.',
    howToPlay: [
      'Enter a number within the allowed range.',
      'Read the higher/lower hint.',
      'Narrow the range until you hit the secret number.',
    ],
    controls: 'Keyboard entry or on-screen controls.',
    rules: [
      'You have a fixed number of attempts.',
      'Hints only indicate higher or lower.',
    ],
    tips: [
      'Always guess the midpoint of your remaining range.',
      'Track eliminated bounds carefully.',
    ],
    faqs: [
      { q: 'Is guess the number free?', a: 'Yes. Play instantly in the browser.' },
      { q: 'Does it work on mobile?', a: 'Yes. Use the on-screen number input.' },
    ],
  },
  'word-scramble': {
    seoTitle: 'Word Scramble Game Online Free | Logiqo',
    seoDescription:
      'Unscramble letters before time runs out. Free word scramble game online with keyboard play.',
    intro:
      'Word Scramble races the clock: rearrange scrambled letters into a valid word before time expires. Great for vocabulary and speed.',
    howToPlay: [
      'Look at the scrambled letters.',
      'Type the unscrambled word.',
      'Submit before the timer ends.',
    ],
    controls: 'Keyboard typing.',
    rules: [
      'Incorrect submissions waste time.',
      'Difficulty changes word length and timer pressure.',
    ],
    tips: [
      'Identify vowels first to skeleton the word.',
      'Say possible pronunciations out loud to spot candidates.',
    ],
    faqs: [
      { q: 'Is word scramble free online?', a: 'Yes. No install required.' },
      { q: 'Do I need a physical keyboard?', a: 'A keyboard is best; mobile browsers can use the device keyboard.' },
    ],
  },
  'science-quiz': {
    seoTitle: 'Science Quiz Online Free — Physics Chemistry Biology | Logiqo',
    seoDescription:
      'Take a free science quiz online covering physics, chemistry, biology and astronomy. Browser play on any device.',
    intro:
      'Science Quiz covers core ideas from physics, chemistry, biology, and astronomy. Use it for revision or casual learning with multiple-choice rounds.',
    howToPlay: [
      'Answer science multiple-choice questions.',
      'Read explanations after each item when shown.',
      'Replay to strengthen weak topics.',
    ],
    controls: 'Click/tap or keys 1–4.',
    rules: ['One correct answer per question.', 'Round score counts correct responses.'],
    tips: ['Recall units and definitions carefully.', 'Eliminate answers that violate basic conservation or taxonomy rules.'],
    faqs: [
      { q: 'Is the science quiz free?', a: 'Yes. Play online without an account.' },
      { q: 'What topics are included?', a: 'Physics, chemistry, biology, and astronomy questions.' },
    ],
  },
  'math-quiz': {
    seoTitle: 'Mathematics Quiz Online Free | Logiqo',
    seoDescription:
      'Practice arithmetic, algebra and geometry in a free mathematics quiz online. Instant browser play.',
    intro:
      'The Mathematics Quiz mixes arithmetic, algebra, geometry, and related topics into scored multiple-choice rounds for practice and fun.',
    howToPlay: [
      'Solve each maths question.',
      'Choose the correct option.',
      'Review missed topics between rounds.',
    ],
    controls: 'Click/tap or keys 1–4.',
    rules: ['Each question has one best answer.', 'Timers may apply depending on mode.'],
    tips: ['Estimate before calculating to catch impossible options.', 'Watch sign errors on algebra items.'],
    faqs: [
      { q: 'Is the math quiz free online?', a: 'Yes. No download needed.' },
      { q: 'Is it mobile friendly?', a: 'Yes. Answer buttons are touch-sized.' },
    ],
  },
  'history-quiz': {
    seoTitle: 'History Quiz Online Free | Logiqo',
    seoDescription:
      'Test world, ancient, medieval and modern history in a free history quiz online.',
    intro:
      'History Quiz spans world and regional history — ancient to modern — with factual multiple-choice questions designed for learning as well as scoring.',
    howToPlay: [
      'Read each historical question.',
      'Select the best answer.',
      'Use explanations to remember key events.',
    ],
    controls: 'Click/tap or keys 1–4.',
    rules: ['Questions focus on established historical facts.', 'Score reflects correct answers in the round.'],
    tips: ['Anchor answers to centuries and regions.', 'Distinguish similar empires and eras carefully.'],
    faqs: [
      { q: 'Is the history quiz free?', a: 'Yes. Play in your browser anytime.' },
      { q: 'Do you cover Indian history?', a: 'Yes. The bank includes Indian and world history topics.' },
    ],
  },
  'geography-quiz': {
    seoTitle: 'Geography Quiz Online Free — Capitals Countries | Logiqo',
    seoDescription:
      'Free geography quiz online: countries, capitals, rivers, mountains and landmarks. Play in your browser.',
    intro:
      'Geography Quiz tests countries, capitals, physical features, and landmarks. Ideal for students and travellers who want quick map knowledge drills.',
    howToPlay: [
      'Answer geography multiple-choice questions.',
      'Learn from explanations.',
      'Replay to improve map recall.',
    ],
    controls: 'Click/tap or keys 1–4.',
    rules: ['One correct option per question.', 'Topics rotate across rounds.'],
    tips: ['Link capitals to regions rather than memorising in isolation.', 'Remember famous rivers with their continents.'],
    faqs: [
      { q: 'Is the geography quiz free online?', a: 'Yes. No sign-up required.' },
      { q: 'Can I play on my phone?', a: 'Yes. The quiz UI is mobile responsive.' },
    ],
  },
  'sports-quiz': {
    seoTitle: 'Sports Quiz Online Free | Logiqo',
    seoDescription:
      'Cricket, football, tennis, Olympics and more in a free sports quiz online. Play instantly in your browser.',
    intro:
      'Sports Quiz covers cricket, football, tennis, the Olympics, and other popular sports with trivia-style multiple-choice questions.',
    howToPlay: [
      'Answer sports trivia questions.',
      'Track your round score.',
      'Replay to beat your best.',
    ],
    controls: 'Click/tap or keys 1–4.',
    rules: ['Questions use established sports facts.', 'Score counts correct answers.'],
    tips: ['Note event years carefully.', 'Distinguish similar tournament names.'],
    faqs: [
      { q: 'Is the sports quiz free?', a: 'Yes. Play online free on Logiqo.' },
      { q: 'Which sports are included?', a: 'Cricket, football, tennis, Olympics, and more.' },
    ],
  },
  'technology-quiz': {
    seoTitle: 'Technology Quiz Online Free — AI Computers Internet | Logiqo',
    seoDescription:
      'Free technology quiz online covering computers, AI, robotics, internet and electronics.',
    intro:
      'Technology Quiz explores computers, AI, robotics, networking, and consumer electronics through accessible multiple-choice questions.',
    howToPlay: [
      'Read each technology question.',
      'Choose the correct answer.',
      'Use explanations to learn new terms.',
    ],
    controls: 'Click/tap or keys 1–4.',
    rules: ['One best answer per question.', 'Round scoring rewards accuracy.'],
    tips: ['Focus on definitions of common tech acronyms.', 'Prefer foundational concepts over marketing buzzwords.'],
    faqs: [
      { q: 'Is the technology quiz free?', a: 'Yes. Browser play with no install.' },
      { q: 'Is it good for beginners?', a: 'Yes. Questions span approachable and intermediate topics.' },
    ],
  },
  'computer-quiz': {
    seoTitle: 'Computer Knowledge Quiz Online Free | Logiqo',
    seoDescription:
      'Hardware, software, networking, databases and shortcuts in a free computer knowledge quiz online.',
    intro:
      'Computer Knowledge Quiz drills hardware, software, networking, databases, and common shortcuts — useful for students and office skills practice.',
    howToPlay: [
      'Answer computer-related multiple-choice questions.',
      'Review explanations for missed items.',
      'Replay to improve.',
    ],
    controls: 'Click/tap or keys 1–4.',
    rules: ['Each question has one correct option.', 'Scores reflect round performance.'],
    tips: ['Separate similar terms like RAM vs storage.', 'Learn shortcut patterns by application family.'],
    faqs: [
      { q: 'Is the computer quiz free online?', a: 'Yes. No account needed.' },
      { q: 'Does it work on tablets?', a: 'Yes. The quiz layout adapts to tablet widths.' },
    ],
  },
  'grammar-quiz': {
    seoTitle: 'English Grammar Quiz Online Free | Logiqo',
    seoDescription:
      'Practice tenses, articles, voice and speech in a free English grammar quiz online.',
    intro:
      'English Grammar Quiz helps you practise tenses, articles, active/passive voice, direct/indirect speech, and related grammar topics.',
    howToPlay: [
      'Read the grammar question.',
      'Select the correct form or usage.',
      'Learn from explanations after each answer.',
    ],
    controls: 'Click/tap or keys 1–4.',
    rules: ['Choose the grammatically correct option.', 'Scoring counts correct answers.'],
    tips: ['Identify the tense markers in the sentence first.', 'Watch subject–verb agreement carefully.'],
    faqs: [
      { q: 'Is the English grammar quiz free?', a: 'Yes. Play online anytime.' },
      { q: 'Is it useful for students?', a: 'Yes. It targets common school and exam grammar topics.' },
    ],
  },
  'movie-quiz': {
    seoTitle: 'Movie Quiz Online Free — Film Trivia | Logiqo',
    seoDescription:
      'Films, directors, genres and world cinema in a free movie quiz online. Play in your browser.',
    intro:
      'Movie Quiz covers films, directors, genres, and world cinema trivia. Play short rounds to test how well you know the screen.',
    howToPlay: [
      'Answer film trivia questions.',
      'Use process of elimination on similar titles.',
      'Replay for a better score.',
    ],
    controls: 'Click/tap or keys 1–4.',
    rules: ['One correct option per question.', 'Topics mix classic and popular cinema.'],
    tips: ['Remember director–film pairings.', 'Pay attention to release eras.'],
    faqs: [
      { q: 'Is the movie quiz free?', a: 'Yes. Free browser play on Logiqo.' },
      { q: 'Do I need an account?', a: 'No. Just open the game and start.' },
    ],
  },
  'animal-quiz': {
    seoTitle: 'Animal Quiz Online Free — Wildlife Trivia | Logiqo',
    seoDescription:
      'Mammals, birds, reptiles, sea life and insects in a free animal quiz online. Fun for all ages.',
    intro:
      'Animal Quiz explores mammals, birds, reptiles, sea life, and insects with friendly multiple-choice trivia for curious minds of all ages.',
    howToPlay: [
      'Read each animal question.',
      'Pick the best answer.',
      'Learn facts from explanations.',
    ],
    controls: 'Click/tap or keys 1–4.',
    rules: ['One correct answer per question.', 'Round score counts correct picks.'],
    tips: ['Group animals by habitat when guessing.', 'Watch for look-alike species names.'],
    faqs: [
      { q: 'Is the animal quiz free online?', a: 'Yes. No download required.' },
      { q: 'Is it mobile friendly?', a: 'Yes. Play on phones and tablets.' },
    ],
  },
};

function fallbackFromMeta(g: GameMeta): GameSeoContent {
  return {
    seoTitle: `${g.title} — Play Free Online | Logiqo`,
    seoDescription: `${g.description} Play ${g.title} free in your browser — no download.`,
    intro: `${g.title} is a free browser game on Logiqo. ${g.description}`,
    howToPlay: ['Open the game and follow on-screen instructions.', 'Use the How to play button for controls.', 'Restart anytime from the toolbar.'],
    controls: g.controls,
    rules: ['Follow the on-screen objectives for this game.', 'Use Pause when available.'],
    tips: ['Start on an easier setting if one is offered.', 'Read the How to play panel once before competitive runs.'],
    faqs: [
      { q: `Is ${g.title} free?`, a: 'Yes. Logiqo games are free to play in your browser.' },
      { q: `Can I play ${g.title} on mobile?`, a: 'Yes. Games are built to work on phones and tablets.' },
    ],
  };
}

function fitTitle(title: string): string {
  if (title.length > 60) {
    return title.slice(0, 60).replace(/\s+\S*$/, '').replace(/\s*[|—-]\s*$/, '');
  }
  if (title.length >= 50) return title;
  const suffixes = [' | Play Free Online', ' — Play Free', ' Online', ' — Free'];
  return title + (suffixes.find((suffix) => title.length + suffix.length >= 50 && title.length + suffix.length <= 60) ?? ' Online');
}

function fitDescription(description: string, game: GameMeta): string {
  let result = description;
  const additions = [
    ` Play ${game.title} free in your browser on desktop, tablet, or mobile.`,
    ' No download or account is required to start playing.',
    ' Read the rules and start a fresh round whenever you like.',
  ];
  for (const addition of additions) {
    if (result.length >= 140) break;
    result += addition;
  }
  if (result.length > 155) {
    const sliced = result.slice(0, 155);
    const lastPeriod = sliced.lastIndexOf('.');
    if (lastPeriod >= 120) {
      result = sliced.slice(0, lastPeriod + 1);
    } else {
      result = `${sliced.slice(0, 154).replace(/\s+\S*$/, '').replace(/[.,;:!?-]+$/, '')}.`;
    }
  }
  return result;
}

const GAME_GUIDE_NOTES: Record<string, string> = {
  snake: 'A strong Snake run is planned in open space, not improvised at the last second. Keep the head moving through broad lanes and avoid building a long body across the route you may need later. Each apple adds ten points and length, so the same route becomes harder to reuse as the run continues. On Easy, Medium, and Hard, the pace changes the time available to choose a turn, but the basic risk remains the same: walls and your own tail both end the game. Use the on-screen pad or a short swipe when touch controls make a long drag awkward; on keyboard, decide the next direction before the next grid step.',
  'flap-glider': 'Flap Glider is a vertical-control problem: each press creates lift, while gravity keeps pulling the glider down. The aim is not to hold a constant height but to enter each crystal gap with enough room above and below to correct. A passed pillar is one point, and the gaps narrow while the obstacles move faster as the score rises. Look ahead to the next opening before responding to the current one; late corrections often trade one collision risk for another. Use short Space, Up, click, or tap inputs and let the fall between flaps do some of the work. Contact with a pillar or the ground ends the run, so a safe line matters more than a burst of unnecessary inputs.',
  'dino-runner': 'Dino Runner supplies the forward motion, leaving the player to choose the right moment to jump or duck. Cacti call for a jump; flying critters appear after 250 points and require a held duck input. The steady increase in speed shortens the reaction window, while the day-to-night change every 700 points is a visual milestone rather than a new control rule. Keep attention on the next obstacle and distinguish ground hazards from overhead ones before acting. Space, Up, or a tap on the upper part of the screen jumps; Down or a hold on the lower half ducks. A brief early jump is safer than waiting until the obstacle fills the view, but jumping and ducking are not interchangeable responses.',
  'brick-breaker': 'Brick Breaker rewards paddle placement before the ball reaches the bottom of the screen. The brick colors communicate durability: blue needs one hit, orange two, and red three, so a red cluster cannot be cleared with one pass. There are multiple levels and three lives; the score rises as bricks break, while falling capsules can widen the paddle, split the ball, slow it, or add a life. Follow the ball’s current angle and reposition toward its landing path rather than chasing its last position. Mouse movement, arrow keys, or dragging can steer the paddle; Space, click, or tap launches the ball. A capsule is useful only if collecting it does not pull the paddle away from the return line.',
  'space-shooter': 'Space Shooter combines free movement with continuous attention to enemy patterns. Drones, zig-zagging enemies, gunners that aim at the ship, and tougher tanks create different reasons to change position. Every third level is a boss fight, so the level indicator helps set expectations. A hit costs both a life and a weapon level; the P upgrade, eight-second shield, and extra-life pickup can offset risk, but they do not replace dodging. Use arrows or WASD and hold Space to fire on desktop. Touch players can drag to steer while firing automatically, or use the on-screen pad. Keep an escape lane open and avoid drifting toward a screen edge when an enemy pattern is about to cross it.',
  pong: 'Pong is a rally of placement and anticipation rather than a test of how quickly you can move a paddle. Where the ball meets the paddle changes its outgoing angle, and each hit increases ball speed. The selected match target is three, five, seven, or eleven points; choose it before play to set the length of the contest. Against the computer, the left blue paddle is yours; in two-player mode the other paddle is controlled locally. W/S and the arrow keys move the paddles, while touch players drag on their respective halves. Watch the ball’s path as it travels across the court and get into position early. A late chase gives little opportunity to shape the return.',
  'whack-a-mole': 'Whack-a-Mole is a timed accuracy challenge with a changing board of holes. Ordinary moles are worth ten points and rare golden moles thirty; missed pop-ups and clicks on empty holes both reduce accuracy, even though they are tracked separately. Choose a 30-, 60-, or 90-second round before starting. Moles appear more quickly, stay visible for less time, and arrive in larger groups as the clock runs down, so the pace changes during a round. Click or tap the hole containing a mole rather than sweeping across the board. Scan the whole field between hits and use the accuracy readout to judge whether a faster response is actually helping your score.',
  helicopter: 'Helicopter uses a simple hold-and-release control with continuous consequences: holding Space, the mouse button, or a finger makes the craft climb; releasing lets it descend. The tunnel contains both cave walls and floating pillars, so staying centered is not enough if the next opening is offset. The cave narrows and speeds up with distance, and distance travelled is the score. Use short holds to make small altitude corrections instead of keeping the input down through every section. Looking ahead at the tunnel shape helps you start a correction before a gap becomes tight. A collision ends the flight, so avoid alternating between maximum climb and a late drop when a measured pulse can preserve room to react.',
  'endless-runner': 'Endless Runner combines jumping, sliding, coins, and temporary power-ups on a course that changes theme every set distance and continues to accelerate. The score is distance plus five points for each coin. Gold coins can be pulled in by the magnet; the shield absorbs one hit, while the double icon doubles coins. Jump once more in mid-air is supported, and sliding while airborne drops the runner quickly, which changes how a jump can be corrected. Use Space, Up, or an upward swipe to jump; Down or a downward swipe slides. Distinguish orange crates and pillars from red overhead barriers, and reserve the shield for a collision rather than treating it as permission to ignore the route.',
  'fruit-slicer': 'Fruit Slicer has two rule sets, so check the selected mode before planning a run. In Classic, a bomb or dropped fruit costs one of three lives; in Timed, the round lasts 60 seconds and a bomb subtracts ten points. Fruit values differ: common apple, orange, and watermelon are one point; kiwi and lemon two; plum three; golden star five. Slicing at least three fruit in one quick swipe grants a combo bonus. Mouse movement slices without clicking, while touch uses a finger swipe. Make one controlled arc through a group, but do not follow a valuable fruit through a bomb. The summary distinguishes slices, misses, bombs, best combo, and score, making it possible to review accuracy as well as total points.',
  '2048': '2048 is about controlling where high-value tiles accumulate while still leaving enough moves to combine smaller ones. Every valid arrow-key or swipe move shifts the board; equal touching tiles merge into their sum, that value adds to the score, and a new 2 or 4 appears after a move. The target tile is 2048, but reaching it does not force the session to end: the player can keep going. A full board with no slides or merges ends the run. Keep the largest tile in one corner and build a descending chain toward it rather than repeatedly changing the preferred corner. Undo restores the previous board and score, and Ctrl+Z works as a shortcut, so review a risky move before allowing a poor layout to become the new position.',
  sudoku: 'Sudoku uses a 9×9 grid divided into rows, columns, and 3×3 boxes. Each unit must contain digits one through nine without repetition; the given clues are fixed and a wrong entry increments the mistake counter. Select a cell, then enter a digit with the number pad or keyboard. Arrow keys move the selection, Backspace erases, and N toggles pencil notes. H requests a hint for the selected cell or a random eligible cell, with a limited hint supply. Start by scanning a row, column, or box with few empty positions and eliminate digits already present there. Notes are candidates, not commitments: update them when another placement changes the constraints. The Easy, Medium, and Hard setting changes the puzzle, while pause hides the board until play resumes.',
  minesweeper: 'Minesweeper is solved by interpreting each revealed number as a count of mines in its eight surrounding cells. The first click is safe, and blank areas open automatically, giving the player more clues. Reveal every safe cell to win; opening a mine ends the game. The Beginner field is 9×9 with ten mines, Intermediate is 16×16 with forty, and Expert is 16×30 with ninety-nine. Mark suspected mines with right-click, Flag mode, or a long press on touch. A revealed number whose adjacent flags are all placed can open its remaining neighbors at once. Use that action only after checking the count carefully: a mistaken flag can expose a mine. Work from known constraints and revisit numbered borders as newly opened cells reveal more information.',
  jigsaw: 'Jigsaw Puzzle lets you choose a picture and a board size of 12, 24, 48, or 100 pieces. Pieces are dragged into the frame and snap into place when released close to their correct locations; snapped pieces lock. Rotation is optional. When it is enabled, a piece starts turned and a click or tap without dragging rotates it by 90 degrees; it snaps only when upright. The thumbnail and faint guide image can help identify a scene, and the guide can be hidden for a harder visual search. Sort the boundary pieces from the interior when edge shapes are useful, then compare color regions and line continuations to place neighboring pieces. Increase the piece count only when you want more local comparisons to manage. Completion is reached when every piece is placed.',
  'block-puzzle': 'Block Puzzle uses a 10×10 board and a tray of three pieces. A complete row or column clears; simultaneous clears score more, using ten times the number of lines squared, and consecutive clearing placements build a combo bonus. Each occupied cell placed is one point. After all three tray pieces are used, a new set arrives, and the game ends only when none of the remaining pieces fits. Drag pieces to the board or tap one to select it and then tap the intended top-left cell. Before placing a large shape, consider both the line it may complete and the empty pockets it could create. Preserve options for awkward pieces rather than filling every gap with an easy fit. Combo play is valuable only if the next tray can still be placed.',
  'sliding-puzzle': 'Sliding Puzzle offers 3×3, 4×4, and 5×5 boards. The goal is ascending order from the upper-left across each row, with the empty square in the lower-right corner. A tile beside the gap moves into it; choosing a tile farther along the same row or column slides the intervening line. Arrow keys move the tile adjacent to the gap in that direction. Every shuffle is produced from legal moves, so the board remains solvable, and the timer starts only after the first move. Solve a row while protecting the rows already in order, then handle the final row and column carefully because their tiles have fewer routes. The move count and elapsed time provide a simple way to compare solved attempts without requiring a perfect run.',
  'word-search': 'Word Search builds a themed letter grid and asks you to locate every word in the list. Easy uses a 10×10 grid with six words; Medium is 12×12 with eight, and Hard is 14×14 with ten. Words run horizontally, vertically, or diagonally, and Medium and Hard add backwards directions. Press or click the first letter, drag to the last, and release; the selection snaps to straight lines. Each found word is worth 100 points plus ten per letter, with a time bonus when the list is complete. Start by scanning for less common letters in longer targets, then use their direction to trace candidate paths. On higher levels, check both forward and reverse orientations before rejecting a pattern. A correct selection must match one of the remaining words.',
  'mahjong-solitaire': 'Mahjong Solitaire removes pairs of identical free tiles. A tile is free when nothing covers it and at least one of its left or right sides is open; blocked tiles can be dimmed on the board. Each removed pair scores ten points. Hint marks a valid pair but costs five points, Undo restores the last match, and a limited number of Shuffles re-deal the remaining tiles; generated deals and reshuffles are solvable. Choose a layout before starting. Look for matches that uncover covered stacks or open both sides of a congested area, rather than clearing every easy edge pair immediately. If no pair is available, check the hint or consider undoing a choice before spending a shuffle. The board-clear screen reports score and time, so route choices can be reviewed across games.',
  nonogram: 'Nonogram turns ordered run-length clues into a picture. Each row clue and column clue describes consecutive filled cells, with at least one empty square separating neighboring runs. Choose a 5×5, 10×10, or 15×15 puzzle and use fill or mark mode. Left-click fills, right-click marks an X, and touch players switch modes; dragging can paint several cells. A wrong fill or an X over a required cell increments mistakes and the game corrects that cell. Clues turn green when their line agrees with the solution, and the picture appears when all required cells are filled. Begin with lines whose total run lengths leave very little spare space, then transfer those forced cells to intersecting lines. The puzzle generator provides one logic-solvable solution, so reason from the clues rather than guessing at the image.',
  'match-3': 'Gem Match asks you to swap neighboring gems to make lines of at least three. Cleared gems score, pieces above fall, new ones arrive, and any resulting automatic matches chain into bonus points. Special patterns change the board more dramatically: a four-gem line creates a striped gem that clears a row or column; an L or T creates a bomb that clears a 3×3 area; five makes a rainbow orb that removes every gem of a color when swapped. Each level has a score target and a limited move supply; later targets rise, while the total score tracks progress across levels. Scan for both immediate matches and the spaces a fall will open. Save a special gem for a board position where its effect can clear useful pieces rather than activating it without considering the resulting layout.',
  'memory-match': 'Memory Match deals face-down symbol pairs on one of three boards: Easy 4×3, Medium 4×4, or Hard 6×5. Each turn flips two cards. A matching pair stays visible; a mismatch turns face down again after a short reveal, making its locations the key information to remember. Every pair of flips counts as one move. Score is 100 per pair plus 500, minus fifteen for each extra move and two per second, so both a compact route and steady pace matter. Start by remembering exact positions rather than only the symbol category, and use mismatches to build a mental map before revisiting them. Avoid opening a known match while losing track of newly revealed cards. The final screen shows moves, time, and score, giving different ways to assess a solve.',
  chess: 'Chess supports play against the computer or a second person sharing the device. In computer mode, select Easy, Medium, or Hard and choose whether to play White or Black. Click or tap one of your pieces to reveal legal destinations, then select a highlighted square. Castling, en passant, and pawn promotion are supported; reaching the last rank opens a piece choice. The game recognizes check, checkmate, stalemate, insufficient material, threefold repetition, and the fifty-move rule. Undo takes back the latest move and the computer reply. Before moving, check whether the destination leaves a valuable piece exposed and what legal reply follows. The board highlights the last move and the current selection, which can help reconstruct a position after a tactical exchange. A sound plan still has to respect legal moves and the king’s safety.',
  checkers: 'Checkers begins with Red at the bottom and Red moves first; in computer mode the player controls Red. Pieces move diagonally forward onto dark squares, and captures are compulsory whenever one is available. After a jump, continue with the same piece if another capture is legal. A piece reaching the far row becomes a king and may move backward. Victory comes when the opponent has no pieces or no legal move; forty moves by each side with only king moves and no captures produces a draw. Select a movable piece and then one of its highlighted landing squares, following multi-jumps one landing at a time. Before taking a capture, examine the landing square and the opponent’s reply; mandatory captures can make an apparently attractive jump risky. The undo control lets you review the preceding move sequence.',
  'tic-tac-toe': 'Tic Tac Toe uses a 3×3 grid and ends a round when a player makes a horizontal, vertical, or diagonal line of three, or when all nine squares fill and neither side wins. Choose versus Computer or two-player mode. In computer play, the user is X; Easy mostly selects randomly, Medium takes a win or block when available, and Hard is designed not to lose. In two-player mode, turns alternate locally. The starting symbol alternates each round, and the match scoreboard tracks wins and draws until New match resets it. For your first move, claim the center or a corner when available, then check every immediate line the opponent could complete. Blocking is as important as building your own two-in-a-row. Use Restart round for a clean board without erasing the match tally.',
  'connect-four': 'Connect Four is a seven-column gravity board. On each turn, a disc falls to the lowest empty space in the selected column, and four in a row horizontally, vertically, or diagonally wins. Red moves first; in computer mode the player is Red. Choose a friend or the computer and select an AI level when applicable. Click or tap a column or press 1 through 7; a full column is disabled. A full board without a line of four is a draw, and Undo removes the latest move. Before dropping a disc, check whether it supports an opponent’s winning stack or creates an immediate threat of your own. The height of the landing row matters as much as the chosen column because every disc changes which squares become reachable next.',
  'code-breaker': 'Code Breaker hides a four-slot color sequence. Fill all slots and submit with Check or Enter; black feedback pegs mean a correct color in the correct position, and white pegs mean the color exists but belongs elsewhere. Feedback peg order does not identify which slot matched. Easy uses four colors with no repeats and ten attempts; Medium allows repeats among five colors and ten attempts; Hard allows repeats among six colors and eight attempts. Number keys select palette colors, and clicking a filled slot clears it. Record what each guess proves before constructing the next row; changing too many positions at once makes the feedback harder to interpret. Restart clears guesses while preserving the secret, whereas New code chooses another sequence. Use those controls deliberately when practicing deduction.',
  'math-challenge': 'Math Challenge is a timed 60-second arithmetic session. Choose addition, subtraction, multiplication, division, or Mixed; select Easy, Medium, or Hard; and decide between four options or typing the answer. Correct answers score ten points, with streak bonuses beginning after every three consecutive correct responses and rising to a maximum of ten. A wrong answer reveals the correct result and resets the streak. Multiple choice can be answered by clicking or keys 1–4; typed mode accepts a number submitted with Enter. Division questions have whole-number answers. Choose a single operation while practicing one kind of calculation, or Mixed for varied prompts. Accuracy supports a longer correct streak, so avoid entering a rushed answer before checking the sign and operation. P pauses the session when you need to reset your pace.',
  'reaction-test': 'Reaction Test presents a red waiting panel, then switches to green after a random delay. Click, tap, or press Space to start; respond only after green appears. An early click is recorded and that round is repeated rather than counted as a valid time. The game runs a fixed set of rounds and reports the average along with the best single time and best average for the current session. Focus on the color change itself instead of anticipating when it might happen; an early guess is explicitly treated as a false start. Keep the same input method across attempts if you want a fair comparison, because mouse, touch, and keyboard have different physical paths. Use Retry to clear the times and early-click count for another set. Results are milliseconds, not a medical or professional assessment.',
  'simon-says': 'Simon Says plays a sequence on colored pads and asks you to repeat it in order. Each successful round adds one step and the playback accelerates; one incorrect press ends the run. Normal mode uses four pads, while Hard uses six and plays faster. Your score adds the length of each completed sequence, and the sound toggle lets you choose whether to use the tones as an extra cue. Watch the entire sequence before pressing, then reproduce it from its first item rather than trying to respond during playback. Grouping a long sequence into shorter chunks can help you retain position, but the actual input still has to follow the exact order. Click, tap, or use the displayed number shortcuts. Restart begins a fresh sequence and resets the score.',
  'brain-teasers': 'Brain Teasers presents a changing set of riddles, logic problems, number patterns, and visual-reasoning questions in a quiz format. Read the full prompt before choosing from the answer options; small qualifiers can change what a pattern or riddle is asking. The game supplies optional hints, and using one halves the points for that question, so first compare the answer choices and eliminate options that contradict the prompt. After an answer, review the explanation to understand the intended reasoning rather than memorizing only a result. The question bank provides varied puzzle types, so a strategy that works for a number sequence may not fit a visual analogy. Click or tap an option, and use the keyboard shortcuts when available. Treat each question as a self-contained reasoning problem rather than assuming every round follows the same rule.',
  'word-guess': 'Word Guess uses a five-letter answer and allows six attempts. A guess must be a valid word in the built-in list. Green marks a correct letter in the correct position, yellow confirms a letter belongs elsewhere in the answer, and gray marks a letter absent from it. The on-screen keyboard mirrors the feedback, and Enter submits while Backspace removes the final typed letter. Daily mode selects one word for the local date; Random mode supplies repeat attempts. Start with a word that tests several common letters, then preserve confirmed positions and move yellow letters to new slots. Gray letters are evidence to exclude, not just colors to notice. A rejected non-word or unfinished row does not consume an attempt. Nothing is saved, so use the feedback within the current session rather than expecting persistent statistics.',
  hangman: 'Hangman reveals a hidden word one letter at a time. The category is shown, and every incorrect guess adds a part to the drawing; reaching the maximum of six wrong guesses ends the round. The clue button reveals a short description for ten points, while each of the limited letter hints costs fifteen. A solved word earns ten points per distinct letter and ten per unused life, minus hint costs. Choose a category before a new word, then enter letters with the keyboard or on-screen pad. Start with common vowels or consonants that can divide the remaining candidates, and avoid spending a hint before using the category and visible blanks. Repeating an already guessed letter gives no new evidence. The score and win/loss streak respond to each word, while Restart resets the session score rather than carrying it into a fresh record.',
  anagram: 'Anagram uses several short rounds of scrambled letters. The answer must be a valid listed word using exactly the supplied letters; the game checks automatically once every answer slot is filled. Easy uses three-to-five letters, Medium six-to-seven, and Hard eight or more. Drag tiles into slots or between slots, tap to move a tile, or type the letters; Backspace removes the last typed letter. A limited hint locks one correct letter and costs ten points. Scoring combines ten points per letter, a streak bonus, and remaining seconds when the countdown is enabled. Look for common letter pairs and possible endings, then place a fixed letter to make the remaining pattern easier to inspect. Shuffling changes the displayed arrangement without changing the answer. Across the set of rounds, the results report solved words and best streak as well as score.',
  crossword: 'Crossword builds a grid from bundled clue sets at Easy, Medium, or Hard difficulty. Select a white square or a clue to choose an across or down answer; the active word is highlighted and shared letters constrain crossing entries. Click the same square again or press Space to switch direction. Arrow keys move through the word, while Tab or Enter jumps to the next clue. Check puzzle marks incorrect letters, and Reveal letter or Reveal word fills answer content for assistance. The puzzle is complete only when every square is correct. Start with short or familiar clues, then use their crossing letters to test longer answers. If an entry does not fit, inspect the intersecting words before changing it; one wrong letter can affect more than one clue. The timer and reveal count appear at completion, so a solve can be compared by both time and help used.',
  'typing-test': 'Typing Speed Test presents a passage and lets you choose 15, 30, 60, or 120 seconds. The timer begins with the first keystroke. Correct characters turn green and mistakes red; Backspace can correct the displayed text, but the error metric counts every incorrect keystroke even when fixed. WPM uses correct characters divided by five per minute, CPM counts correct characters per minute, and accuracy is the share of keystrokes that were right. On phone or tablet, tap the passage to open the keyboard. Maintain a comfortable, even pace rather than accelerating into errors; the result reports speed and accuracy separately, so a single number cannot describe the whole attempt. Short tests give quick feedback, while longer durations reveal whether the same rhythm holds. Restart selects another passage and resets the current test.',
  trivia: 'Trivia Quiz is a multiple-choice round drawn from a broad topic bank. Read each question and all four options before choosing; the option that looks familiar may not answer the exact wording. Category selection, question count, difficulty, and an optional per-question timer are configured before play. The shared engine awards points by difficulty and adds a time bonus when a timer is active; a hint or 50:50 aid reduces points. The round includes a limited number of 50:50 lifelines and ends with category accuracy and answer explanations. Use a lifeline only when it removes plausible distractors, then compare the explanation with the choice you made. Keyboard keys 1–4 select options and Enter advances after feedback. Untimed play is available when you prefer to reason through a question without a countdown.',
  'general-knowledge': 'General Knowledge Quiz draws across science, history, geography, culture, sport, and everyday knowledge. Set the number of questions, difficulty, and timer per question before starting; the configured default is 30 seconds, but the timer can be turned off or changed. Every prompt has four choices, and the end screen reports accuracy by category with explanations for review. Points depend on difficulty and remaining time, while using a hint or 50:50 halves that question’s points. The breadth of topics means a strong run is less about specializing in one fact set and more about reading the wording carefully each time. Use the category breakdown to distinguish a missed fact from a misread option. Click/tap or press 1–4 to answer, then Enter to continue after the result is revealed.',
  'flag-guess': 'Flag Guessing has two modes. Quiz mode shows a flag and asks for its country from four choices; Learn mode lets you browse flags by continent and optionally hide names until you tap to reveal them. Choose continents, difficulty, a round of 10, 20, or all flags, and an optional 10- or 20-second timer. Easy uses well-known flags; Hard includes every flag and chooses distractors from the same continent. Correct answers earn difficulty points, time bonus, and streak bonus, then reveal the country, capital, and continent. The vector flags are drawn locally, with coats of arms simplified. Compare broad color bands and layout before choosing, then use the revealed country and region to build recognition. Keys 1–4 answer and Enter proceeds after feedback.',
  'guess-the-number': 'Guess the Number hides an integer within the selected range. Enter a whole number in the input and submit it; the response says whether the secret is higher or lower and includes a hot-or-cold clue. The attempt allowance depends on the selected range and difficulty: Easy has five spare guesses beyond a perfect search, Medium two, and Hard none. An optional timer gives the configured duration from the first guess. Repeated numbers are rejected, and an out-of-range or non-integer entry does not become a valid guess. Start by choosing the midpoint of the current possibilities, then use the direction feedback to discard half of the remaining interval when possible. Restart clears guesses while keeping the same secret; New game selects a new target. This distinction makes Restart useful for practicing the same puzzle and New game useful for a fresh one.',
  'word-scramble': 'Word Scramble runs a fixed set of rounds with a countdown determined by difficulty. Unscramble the displayed letters, type the answer, and press Enter; hints can reveal the first letter or a clue, each at a ten-point cost. Skip reveals the answer and breaks the current streak. Points combine ten per letter, remaining seconds, and a streak bonus that begins at two consecutive correct words. Use the reshuffle control when the current letter order is unhelpful, but remember that the underlying word has not changed. Try to identify common endings and consonant pairs before typing a candidate, and use the clue to narrow meaning rather than entering guesses rapidly. Easy, Medium, and Hard set different countdown durations. The results screen shows solved words, streak, and final score across the rounds.',
  'science-quiz': 'Science Quiz spans physics, chemistry, biology, and astronomy, with an explanation attached to each answer. Before starting, select the categories you want, choose question count and difficulty, and set a per-question timer from off, 15, 30, or 45 seconds. Each question offers four choices. Points rise with difficulty and can receive a time bonus; a hint or 50:50 lifeline halves the points for that item. The result view breaks accuracy down by category and lets you review the explanation, which is useful when a wrong answer came from confusing related terms. Read units, qualifiers, and cause-and-effect wording before choosing. Use a lifeline after eliminating options, not as the first response to uncertainty. Click/tap or keys 1–4 answer; Enter moves forward after the answer is revealed.',
  'math-quiz': 'Mathematics Quiz covers arithmetic, algebra, geometry, and other listed math topics through multiple-choice questions. Choose question count, difficulty, categories, and whether each prompt has no timer or a 15-, 30-, or 45-second limit. Each item has four options; points depend on difficulty and time remaining, while using a hint or 50:50 reduces that item’s score. At the end, category accuracy and explanations make it possible to review which kind of question caused difficulty. Read the requested quantity and units before calculating, and check whether an answer is a value, a shape property, or an expression. A quick estimate can catch an arithmetic slip before submitting. Use keys 1–4 to select an option and Enter to advance once feedback is displayed. The score describes this question set, not a complete measure of mathematical ability.',
  'history-quiz': 'History Quiz selects questions from world, Indian, ancient, medieval, and modern history. Set the categories, number of questions, difficulty, and optional per-question timer before starting. The common quiz interface presents four choices, awards points by difficulty and remaining time, and halves an item’s points when a hint or 50:50 aid is used. Each answer has an explanation, and the result view shows accuracy by category. Read dates, locations, and names as part of the prompt: a familiar event may be close to another period or place, and the exact wording decides the answer. Use the post-answer explanation to connect the fact to its context rather than treating the quiz as a list of isolated names. Click or tap an option, or press 1–4; Enter moves to the next prompt after feedback.',
  'geography-quiz': 'Geography Quiz asks about countries, capitals, rivers, mountains, and landmarks. Choose a question count, difficulty, selected categories, and an optional timer per question, then answer from four choices. Points use the shared difficulty and time system, and a hint or 50:50 aid halves the value for that answer. Explanations and category accuracy appear at the end for review. Distinguish questions about a political boundary from those about a physical feature; similar place names can make a plausible option incorrect. When unsure, compare each option against the exact clue in the question rather than relying only on a remembered region. A no-timer setting is available for slower recall. Choose by click, tap, or keys 1–4, then use Enter to advance after the answer feedback appears.',
  'sports-quiz': 'Sports Quiz includes questions about cricket, football, tennis, the Olympics, and other sports. Configure the topic categories, round length, difficulty, and optional question timer before starting; every prompt presents four possible answers. Scoring changes with difficulty and time remaining, while a hint or 50:50 aid cuts the points awarded for that question. After the round, use the category accuracy and explanations to review a rule, event, or name that was easy to confuse. Read the sport and competition in the question carefully, since a fact can be true in one format but not another. If the timer is distracting, turn it off and focus on selecting the best-supported option. Click or tap, or press 1–4; Enter advances once the result is visible.',
  'technology-quiz': 'Technology Quiz covers computers, artificial intelligence, robotics, internet topics, and electronics. Pick the categories, difficulty, number of questions, and optional timer before starting. Four options appear for each prompt; the common quiz scoring awards more for harder questions and adds time value when timed, while using an aid halves that question’s points. Explanations and category accuracy are available at the finish. Pay attention to whether a prompt asks about a concept, a device, a protocol, or an application; nearby terms are not interchangeable just because they belong to the same field. Use the explanation to connect the answer to its underlying idea and correct a specific misunderstanding. Select an option by pointer or keys 1–4, and press Enter to continue after the response is revealed.',
  'computer-quiz': 'Computer Knowledge Quiz focuses on hardware, software, networking, databases, and keyboard shortcuts. Set the question count, categories, difficulty, and optional timer, then answer each prompt from four choices. The scoring model accounts for question difficulty and remaining time; spending a hint or 50:50 lifeline halves the points for that answer. At the end, category accuracy and explanations support a focused review. Separate a component’s role from the system it belongs to: storage, memory, networking, and software operations may appear in related scenarios but describe different things. Read every option before answering, especially when two names sound similar. Use keys 1–4 or click/tap an option; Enter proceeds after the explanation. If you want to reason without a countdown, select the timer-off option before starting.',
  'grammar-quiz': 'English Grammar Quiz covers tenses, articles, voice, reported speech, and other grammar topics through four-option questions. Select categories, difficulty, question count, and an optional per-question timer before the round. Points depend on difficulty and remaining time, while hints and 50:50 reduce an item’s value. The final view shows accuracy by category and explanations for the answers. Read the whole sentence and identify what the prompt asks you to choose: tense, agreement, article, or transformation. A choice can sound familiar yet fail to match the subject or surrounding clause, so check how the option fits the entire sentence. Review explanations to see the rule applied in context. Click, tap, or press 1–4 to answer; Enter moves on after feedback.',
  'movie-quiz': 'Movie Quiz asks about films, directors, genres, and world cinema. Choose categories, difficulty, number of questions, and an optional timer before play; each prompt has four answer choices. The shared quiz system varies points by difficulty and remaining time and reduces points by half when a hint or 50:50 is used. The result screen reports category accuracy and offers explanations. Use the wording of the prompt to distinguish a film, a filmmaker, a role, or a genre instead of selecting the most recognizable name automatically. If two titles seem plausible, compare each with the specific detail asked for. Untimed play is available for a relaxed round. Click or tap a choice, or use 1–4; Enter advances once the answer feedback is shown.',
  'animal-quiz': 'Animal Quiz covers mammals, birds, reptiles, sea life, insects, endangered species, habitats, and animal traits. Each question includes an illustration and four possible answers. Select categories, difficulty, number of questions, and an optional timer before play. Scoring follows the shared quiz rules for difficulty and remaining time; a hint or 50:50 halves points on that item. The closing review shows category accuracy and explanations. Inspect the illustration as a clue, but still read the wording: a question may ask about habitat or a trait rather than simply naming the animal shown. Compare the options against both the visual and the stated fact. Explanations can clarify a look-alike species or unfamiliar term. Click/tap or press 1–4 to respond, then Enter to move to the next question.',
};

function buildDeepDive(game: GameMeta, content: GameSeoContent): string[] {
  const categoryLens: Record<GameMeta['category'], string> = {
    Arcade: `${game.description} In ${game.title}, each decision must account for this rule: ${content.rules[0]} A sensible opening adjustment is ${content.tips[0]}`,
    Puzzle: `${game.description} The board in ${game.title} follows this constraint: ${content.rules[0]} Use it to guide the first move: ${content.tips[0]}`,
    Brain: `${game.description} The key task in ${game.title} is to apply the game's actual feedback. Begin with this approach: ${content.tips[0]} Then judge the next step from the result.`,
    Word: `${game.description} In ${game.title}, this rule defines what counts as progress: ${content.rules[0]} Start with the tactic ${content.tips[0]} and adapt to the feedback you receive.`,
    Quiz: `${game.description} In ${game.title}, read the prompt alongside this scoring or play rule: ${content.rules[0]} Before selecting an answer, try this: ${content.tips[0]}`,
  };
  const sourceGuide = [
    `The route through ${game.title} is set by its own instructions: ${content.howToPlay.join(' ')}`,
    `The rules that govern those choices are ${content.rules.join(' ')}`,
    `For practical play, use ${content.tips.join(' ')}`,
    `Inputs supported by this game are ${content.controls}`,
  ].join(' ');
  const workedExample = [
    `Worked example for ${game.title}: begin a fresh round and follow the first instruction, “${content.howToPlay[0]}” Then continue with “${content.howToPlay[1] ?? content.howToPlay[0]}” rather than trying several unrelated actions at once.`,
    `Apply the specific rule “${content.rules[0]}” to decide whether the move or answer is valid. For instance, if that condition is at risk, use this tactic: “${content.tips[0]}” This walkthrough uses the actual objective and advice for ${game.title}, so the next action follows from the board, prompt, or play state instead of a generic score target.`,
    `Use ${content.controls} to make the input. After the game responds, check what changed and whether the rule was satisfied. For a second attempt, keep the same objective and adjust one decision using “${content.tips[1] ?? content.tips[0]}” This makes the comparison useful even when the game does not save progress between visits.`,
  ].join(' ');
  const reviewGuide = `A practical review for ${game.title} is to separate the decision from its result. Identify the exact moment that changed the round, then compare it with the rule “${content.rules[1] ?? content.rules[0]}” If the result was unexpected, reread the instruction “${content.howToPlay[2] ?? content.howToPlay[0]}” and try the same situation with one controlled change. Use the on-screen feedback, score, board, or answer explanation that this game provides; do not assume every game records a personal best or uses the same scoring formula. The goal is to understand this game’s cause and effect, not to make claims about performance outside Logiqo.`;
  const note = GAME_GUIDE_NOTES[game.slug];
  return [categoryLens[game.category], sourceGuide, `${note ?? ''} ${workedExample} ${reviewGuide}`.trim()];
}

function addGameSpecificFaqs(faqs: GameFaq[], game: GameMeta, content: GameSeoContent): GameFaq[] {
  const additions: GameFaq[] = [
    {
      q: `What should I focus on first in ${game.title}?`,
      a: `${content.howToPlay[0]} ${content.howToPlay[1] ?? ''} Begin by checking the board, prompt, or play area before making the first move. Then use ${content.tips[0] ?? 'the on-screen instructions'} to connect that action to the objective.`,
    },
    {
      q: `How do the rules shape a round of ${game.title}?`,
      a: `${content.rules[0] ?? game.description} ${content.rules[1] ?? ''} These conditions define what counts as progress and what can end or complicate an attempt. Use the feedback on screen to check whether a move followed them.`,
    },
    {
      q: `Which controls should I use in ${game.title}?`,
      a: `${content.controls} ${content.howToPlay[1] ?? content.howToPlay[0] ?? ''} The available input depends on the device, so use the listed keyboard, pointer, or touch method and confirm the game responds before continuing.`,
    },
    {
      q: `What is a useful way to improve at ${game.title}?`,
      a: `${content.tips.join(' ')} Change one decision between attempts and compare the result. This makes the advice specific to ${game.title}'s rules instead of relying on speed or guesswork alone.`,
    },
  ];
  const result = faqs.filter(({ q }) => !/(free|mobile|phone|tablet|download|install|account|online)/i.test(q));
  for (const faq of additions) {
    if (result.length >= 5) break;
    if (!result.some((existing) => existing.q.toLowerCase() === faq.q.toLowerCase())) result.push(faq);
  }
  return result;
}

function wordCount(value: string): number {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function fitDeepDive(content: GameSeoContent, faqs: GameFaq[], paragraphs: string[]): string[] {
  const existingText = [
    content.intro,
    ...content.howToPlay,
    content.controls,
    ...content.rules,
    ...content.tips,
    ...faqs.flatMap(({ q, a }) => [q, a]),
  ].join(' ');
  let remaining = 760 - wordCount(existingText);
  const result: string[] = [];

  for (const paragraph of paragraphs) {
    const accepted: string[] = [];
    const sentences = paragraph.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [paragraph];
    for (const sentence of sentences) {
      const count = wordCount(sentence);
      accepted.push(sentence.trim());
      remaining -= count;
      if (remaining <= 0) break;
    }
    if (accepted.length) result.push(accepted.join(' '));
    if (remaining <= 0) break;
  }
  return result;
}

export function getGameSeo(slug: string): GameSeoContent {
  const g = GAMES.find((x) => x.slug === slug);
  if (g) {
    const content = bySlug[slug] ?? fallbackFromMeta(g);
    const faqs = addGameSpecificFaqs(content.faqs, g, content);
    const deepDive = fitDeepDive(content, faqs, buildDeepDive(g, content));
    return {
      ...content,
      seoTitle: fitTitle(content.seoTitle),
      seoDescription: fitDescription(content.seoDescription, g),
      deepDive,
      faqs,
    };
  }
  if (bySlug[slug]) return bySlug[slug];
  return {
    seoTitle: 'Play Free Online Games | Logiqo',
    seoDescription: 'Play free browser games on Logiqo.',
    intro: '',
    howToPlay: [],
    controls: '',
    rules: [],
    tips: [],
    faqs: [],
  };
}

/** Ensure every catalogue game has SEO content (explicit or fallback). */
export function allGamesHaveSeo(): boolean {
  return GAMES.every((g) => Boolean(getGameSeo(g.slug).seoTitle));
}
