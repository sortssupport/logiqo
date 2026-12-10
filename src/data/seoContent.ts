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
  if (result.length > 160) {
    result = result.slice(0, 160).replace(/\s+\S*$/, '');
  }
  return result;
}

function addHelpfulFaqs(faqs: GameFaq[], game: GameMeta): GameFaq[] {
  const result = [...faqs];
  const existingQuestions = result.map((faq) => faq.q.toLowerCase()).join(' ');
  const additions: GameFaq[] = [
    {
      q: `What is the goal of ${game.title}?`,
      a: `${game.description} Follow the on-screen objective and use the restart control to begin a new round.`,
    },
    {
      q: `Which controls does ${game.title} use?`,
      a: `${game.controls}. The How to play panel also explains the controls before you start.`,
    },
    {
      q: `Can I play ${game.title} on a phone or tablet?`,
      a: 'Yes. Logiqo games run in a mobile browser and provide touch controls where the game uses them.',
    },
    {
      q: `Are my ${game.title} scores saved?`,
      a: 'Scores stay in memory for the current browser tab. They are not written to local storage or a server, and reset when you close the tab.',
    },
  ];
  for (const faq of additions) {
    if (result.length >= 6) break;
    if (faq.q.includes('phone or tablet') && /mobile|phone|tablet/.test(existingQuestions)) continue;
    if (faq.q.includes('scores saved') && /score|save|progress/.test(existingQuestions)) continue;
    if (!result.some((existing) => existing.q.toLowerCase() === faq.q.toLowerCase())) result.push(faq);
  }
  return result;
}

export function getGameSeo(slug: string): GameSeoContent {
  const g = GAMES.find((x) => x.slug === slug);
  if (g) {
    const content = bySlug[slug] ?? fallbackFromMeta(g);
    return {
      ...content,
      seoTitle: fitTitle(content.seoTitle),
      seoDescription: fitDescription(content.seoDescription, g),
      faqs: addHelpfulFaqs(content.faqs, g),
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
