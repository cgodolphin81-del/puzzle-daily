# PuzzleDaily 🧩

Free daily puzzle website — word search, sudoku, crossword, math puzzles, and trivia. All puzzles generate client-side with JavaScript, seeded by date so everyone gets the same puzzle each day.

## Features
- 🔤 **Word Search** — themed grids with click/drag selection
- 🔢 **Sudoku** — 3 difficulties, hints, validation
- ✏️ **Crossword** — mini daily crossword
- 🧮 **Math Puzzle** — sequences, arithmetic, logic
- 🧠 **Trivia** — 10 daily questions from 200+ bank
- 🔥 Streak tracking & localStorage scores
- 📱 Mobile-first responsive design
- 🎉 Confetti celebrations on completion

## Deploy to GitHub Pages

1. Create a new GitHub repo (e.g., `puzzledaily`)
2. Push this folder:
   ```bash
   cd websites/daily-puzzles
   git init
   git add .
   git commit -m "Initial PuzzleDaily site"
   git remote add origin https://github.com/YOUR_USERNAME/puzzledaily.git
   git push -u origin main
   ```
3. Go to repo **Settings → Pages**
4. Source: **Deploy from a branch** → `main` → `/ (root)`
5. Site will be live at `https://YOUR_USERNAME.github.io/puzzledaily/`

## Custom Domain (Optional)
1. Add a `CNAME` file with your domain: `puzzledaily.yourdomain.com`
2. Set up DNS: CNAME record pointing to `YOUR_USERNAME.github.io`
3. Enable HTTPS in GitHub Pages settings

## No Build Step
Pure HTML/CSS/JS — no dependencies, no build tools, no server needed.
