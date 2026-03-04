# PuzzleDaily Maintenance Guide

## Adding Trivia Questions

Edit `puzzles/trivia.html`. Find the `QUESTIONS` array. Add entries:

```js
{q:"Your question?",a:["Correct Answer","Wrong 1","Wrong 2","Wrong 3"],c:0},
```

**Important:** The correct answer must always be at index 0 in the array. The code shuffles options automatically.

## Adding Word Search Themes

Edit `puzzles/word-search.html`. Find the `THEMES` object:

```js
const THEMES = {
  animals: ['TIGER','EAGLE',...],
  // Add new theme:
  music: ['PIANO','GUITAR','DRUMS','VIOLIN','FLUTE','BANJO','HARP','CELLO','BASS','ORGAN','VOCAL','TEMPO','CHOIR','LYRIC','RHYTHM'],
};
```

Words should be 4-7 letters, ALL CAPS. Aim for 15 per theme.

## Adding Math Puzzle Types

Edit `puzzles/math-puzzle.html`. Add a new generator function:

```js
function genMyPuzzle(rng) {
  // Use rng() for random numbers (0-1, seeded)
  return {
    question: "What is ...?",
    answer: 42,
    hint: "Think about..."
  };
}
```

Then add it to the puzzles array.

## Changing Sudoku Difficulty

Edit `puzzles/sudoku.html`. The `removals` object controls how many cells are blanked:

```js
const removals = {easy:36, medium:46, hard:54};
```

Higher = harder. Max ~58 for extreme difficulty.

## Expanding the Crossword

Edit `puzzles/crossword.html`. Add words to `WORD_BANK`:

```js
{word:'OCEAN',clue:'Large body of salt water'},
```

All words must be exactly 5 letters (current grid size). For larger crosswords, increase `SIZE`.

## Styling Changes

Edit `style.css`. Key variables at the top:

```css
:root {
  --primary: #6C63FF;    /* Main purple */
  --secondary: #FF6B6B;  /* Red/pink */
  --accent: #4ECDC4;     /* Teal */
  --bg: #F7F7FF;         /* Background */
}
```

## Adding a New Puzzle Type

1. Create `puzzles/your-puzzle.html`
2. Include `<link rel="stylesheet" href="../style.css">` and `<script src="../script.js">`
3. Use `PD.dateSeed('your-puzzle')` for deterministic randomness
4. Use `PD.recordPlay('yourpuzzle', score)` when completed
5. Use `PD.celebrate()` for confetti
6. Add a card link in `index.html`
7. Add the game name to the `games` array in `script.js` → `getAllStreaks()`

## How Date Seeding Works

`PD.dateSeed('salt')` creates a seeded random number generator based on today's date + a salt string. This means:
- Everyone gets the same puzzle on the same day
- Different puzzle types get different seeds
- Puzzles change at midnight UTC
- Call `rng()` to get the next random number (0-1)
