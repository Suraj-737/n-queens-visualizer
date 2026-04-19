# n-queens-visualizer

An interactive N-Queens solver built in vanilla JavaScript.

Visualizes the backtracking process and renders **all valid solutions** as clean board layouts with custom SVG queens and smooth UI.

---

## Why I Built This

The N-Queens problem is a classic backtracking problem, but most implementations are just console outputs.

I wanted to:

* actually *see* how solutions are formed
* understand how backtracking behaves step-by-step
* build something visual and interactive instead of just printing arrays

So I built a browser-based visualizer that shows every valid configuration in real time.

---

## How It Works

### Core Idea

The algorithm places queens **row by row**:

```
Row 0 → try all columns
Row 1 → try safe columns only
...
Backtrack when conflict occurs
```

For each position, it checks:

* same column conflict
* diagonal conflicts

If a placement is invalid → it backtracks and tries the next column.

---

### Solution Generation

Each valid configuration is stored as:

```
board[row] = column_position
```

Example for N = 4:

```
[1, 3, 0, 2]
```

This means:

* row 0 → col 1
* row 1 → col 3
* row 2 → col 0
* row 3 → col 2

---

### Visualization

Instead of printing solutions:

* Each solution is rendered as a **mini chessboard**
* Boards are displayed as **cards**
* Queens are drawn using **custom SVG (not emojis)**
* Animation speed is controlled via a slider

---

## Project Structure

```
.
├── index.html      # UI layout (input, controls, container)
├── style.css       # styling (cards, board, layout)
├── script.js       # logic (backtracking + rendering)
```

---

## Run

No setup required.

```bash
open index.html
```

or just double-click the file.

---

## Features

* Backtracking-based solver
* Real-time solution rendering
* Displays all valid solutions
* Adjustable animation speed
* Card-based UI layout
* Custom SVG queen rendering
* Input support (N up to 10)

---

## Complexity

| Part         | Complexity                          |
| ------------ | ----------------------------------- |
| Backtracking | O(N!)                               |
| Rendering    | O(k × N²) (k = number of solutions) |

---

## Limitations

* Large values (N > 10) are slow due to exponential complexity
* No pause/step control yet
* Solutions are generated sequentially (not parallel)

---

## Possible Improvements

* [ ] Add step-by-step visualization mode
* [ ] Add pause / resume solving
* [ ] Highlight conflicts visually during solving
* [ ] Deploy live demo (GitHub Pages)
* [ ] Add mobile responsiveness

---

## Author

Suraj Kumar Chaudhary
