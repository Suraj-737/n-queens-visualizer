# ♛ N-Queens Visualizer

> An interactive, animated N-Queens solver built with vanilla HTML, CSS, and JavaScript — no frameworks, no dependencies.

![N-Queens](https://img.shields.io/badge/Algorithm-Backtracking-7c3aed?style=flat-square)
![Language](https://img.shields.io/badge/Language-Vanilla%20JS-f59e0b?style=flat-square)
![Course](https://img.shields.io/badge/Course-CS0555%20ML%20Lab-0d9488?style=flat-square)
![Status](https://img.shields.io/badge/Status-Complete-16a34a?style=flat-square)

---

## 📌 Overview

The **N-Queens problem** is a classic computer science puzzle: place **N chess queens** on an **N×N board** such that no two queens attack each other — no shared row, column, or diagonal.

This project **visualizes the backtracking algorithm** in real time, rendering every valid solution as an interactive chess board card as it's discovered.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎛️ Adjustable Board Size | Supports N = 1 to 10 |
| ⚡ Speed Control | Slider to control animation delay (slow → fast) |
| ♛ Queen SVG Rendering | Custom SVG queens, no image assets needed |
| 🎴 Solution Cards | Each solution displayed as a styled chess board |
| ✅ Dual Validation | Solutions verified by both `isSafe()` and `isValid()` |
| 🎨 Alternating Colors | Purple/teal theme alternates across solution cards |
| 📱 Responsive Layout | Flex-wrap grid adapts to screen width |

---

## 🗂️ Project Structure

```
n-queens/
│
├── index.html       # Markup — navbar, hero, controls, grid container
├── style.css        # Styling — layout, cards, board, animations
└── script.js        # Logic — backtracking solver, SVG renderer, UI updates
```

---

## 🧠 Algorithm — Backtracking

The solver uses **recursive backtracking** with async/await for visual pacing.

```
solve(row = 0):
  if row == N → solution found, render card
  for col in 0..N:
    if isSafe(board, row, col):
      place queen at (row, col)
      await sleep(delay)           ← visual pause
      solve(row + 1)               ← recurse
      remove queen from (row, col) ← backtrack
```

**Safety check** — a position `(row, col)` is safe if no previously placed queen shares:
- The same **column**
- The same **diagonal** (`|row_i - row| == |col_i - col|`)

**Time Complexity:** O(N!) in the worst case  
**Space Complexity:** O(N) for the board array

---

## 🔢 Known Solution Counts

| N | Solutions |
|---|---|
| 1 | 1 |
| 2 | 0 |
| 3 | 0 |
| 4 | 2 |
| 5 | 10 |
| 6 | 4 |
| 7 | 40 |
| 8 | 92 |
| 9 | 352 |
| 10 | 724 |

---

## 🚀 Getting Started

### Prerequisites
- Any modern browser (Chrome, Firefox, Edge, Safari)
- No build tools, no npm, no installation required

### Run Locally

```bash
# Clone or download the project
git clone https://github.com/your-username/n-queens-visualizer.git
cd n-queens-visualizer

# Open directly in browser
open index.html
# OR use VS Code Live Server extension
```

That's it — no `npm install`, no bundler, no config.

---

## 🎮 How to Use

1. **Enter N** — type a number between 1 and 10 in the input field
2. **Set Speed** — drag the slider (left = slow, right = fast)
3. **Click Solve** — watch the algorithm find all solutions in real time
4. **View Cards** — each valid solution appears as a labeled chess board
5. **Result Banner** — total solution count shown after completion

---

## ⚠️ Known Limitations & Suggested Improvements

### Bug Fixes Needed
- [ ] **No Stop button** — once solving starts, user cannot interrupt mid-solve
- [ ] **No error boundary** — if `solving` flag gets stuck `true`, UI locks up
- [ ] Speed percentage display formula is slightly off at edge values

### Code Quality
- [ ] Replace all `var` declarations with `let`/`const` (ES6 standard)
- [ ] Extract magic numbers into named constants (e.g. `MAX_N = 10`, `MIN_DELAY = 4`)
- [ ] Add `try/catch` around the async solve call

### UX Enhancements
- [ ] **Stop/Reset button** to cancel an in-progress solve
- [ ] **Progress indicator** showing which row is currently being explored
- [ ] **Solution counter** updating live during the solve
- [ ] **Export button** to download all solutions as an image or JSON
- [ ] Keyboard shortcut (`Enter`) to trigger solve

---

## 🧩 Code Highlights

### Custom SVG Queen (no external assets)
```js
function makeQueenSVG(sz, color) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  // crown top + side balls + body polygon + base bar
  // all drawn with pure SVG primitives
}
```

### Async Backtracking with Visual Delay
```js
async function solve(row, board, n) {
  if (row === n) { renderCard(...); return; }
  for (let col = 0; col < n; col++) {
    if (isSafe(board, row, col)) {
      board[row] = col;
      await sleep(Math.max(4, Math.floor(getDelay() / 6))); // ← pacing
      await solve(row + 1, board, n);
      board[row] = -1; // ← backtrack
    }
  }
}
```

---

## 📚 Concepts Demonstrated

- **Backtracking** — systematic constraint-based search with pruning
- **Recursion** — solving subproblems of placing one queen per row
- **Async/Await** — non-blocking UI updates during computation
- **DOM Manipulation** — dynamic SVG and element creation without frameworks
- **Constraint Satisfaction** — queen placement rules as hard constraints

---

## 👨‍💻 Author

**[Your Name]**  
M.Tech — Computer Science and Engineering  
Course: Machine Learning Lab (CS0555)  
Department of Computer Science and Engineering

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> *"Backtracking is the algorithm that tries everything until something works — just like debugging."*
