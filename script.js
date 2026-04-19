/* ── globals ── */
var solving  = false;
var solCount = 0;

/* ── speed slider ── */
function onSpeed() {
  var v   = parseInt(document.getElementById('speedSlider').value);
  var pct = Math.round(((v - 50) / (800 - 50)) * 100);
  document.getElementById('speedPct').textContent = 'Speed: ' + pct + '%';
}

function getDelay() {
  return parseInt(document.getElementById('speedSlider').value);
}

/* ── sleep helper ── */
function sleep(ms) {
  return new Promise(function(resolve) {
    setTimeout(resolve, ms);
  });
}

/* ── check if placing queen at (row,col) is safe ── */
function isSafe(board, row, col) {
  for (var i = 0; i < row; i++) {
    if (board[i] === col) return false;
    if (Math.abs(board[i] - col) === Math.abs(i - row)) return false;
  }
  return true;
}

/* ── validate a complete solution (double-check) ── */
function isValid(sol) {
  var n    = sol.length;
  var seen = {};
  for (var i = 0; i < n; i++) {
    if (seen[sol[i]]) return false;
    seen[sol[i]] = true;
  }
  for (var a = 0; a < n; a++) {
    for (var b = a + 1; b < n; b++) {
      if (Math.abs(sol[a] - sol[b]) === Math.abs(a - b)) return false;
    }
  }
  return true;
}

/* ── cell pixel size based on N ── */
function cellSz(n) {
  if (n <= 5) return 38;
  if (n <= 6) return 34;
  if (n <= 7) return 30;
  if (n <= 8) return 26;
  if (n <= 9) return 22;
  return 19;
}

/* ── build SVG queen using DOM (works in all browsers) ── */
function makeQueenSVG(sz, color) {
  var ns  = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', sz);
  svg.setAttribute('height', sz);
  svg.setAttribute('viewBox', '0 0 32 32');

  function el(tag, attrs) {
    var e = document.createElementNS(ns, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  svg.appendChild(el('circle',  { cx:'16', cy:'6',  r:'3.2', fill: color }));
  svg.appendChild(el('circle',  { cx:'4',  cy:'13', r:'2.6', fill: color }));
  svg.appendChild(el('circle',  { cx:'28', cy:'13', r:'2.6', fill: color }));
  svg.appendChild(el('polygon', { points:'4,13 8,26 16,20 24,26 28,13 16,9', fill: color }));
  svg.appendChild(el('rect',    { x:'7', y:'26', width:'18', height:'3.5', rx:'1.75', fill: color }));

  return svg;
}

/* ── render one solution card ── */
function renderCard(sol, idx, n) {
  var sz    = cellSz(n);
  var valid = isValid(sol);
  var color = (idx % 2 === 0) ? '#7c3aed' : '#0d9488'; /* purple / teal */

  /* card */
  var card = document.createElement('div');
  card.className = 'sol-card';

  /* header */
  var head = document.createElement('div');
  head.className = 'sol-head';

  var title = document.createElement('div');
  title.className   = 'sol-title';
  title.textContent = '✨ Solution ' + (idx + 1);

  var badge = document.createElement('div');
  badge.className   = 'valid-badge';
  badge.textContent = '✓ ' + (valid ? 'Valid' : 'Invalid');

  head.appendChild(title);
  head.appendChild(badge);
  card.appendChild(head);

  /* board */
  var boardEl = document.createElement('div');
  boardEl.className = 'board-grid';
  boardEl.style.gridTemplateColumns = 'repeat(' + n + ', ' + sz + 'px)';

  for (var r = 0; r < n; r++) {
    for (var c = 0; c < n; c++) {
      var cell = document.createElement('div');
      cell.className = 'cell ' + ((r + c) % 2 === 0 ? 'cell-light' : 'cell-dark');
      cell.style.width  = sz + 'px';
      cell.style.height = sz + 'px';

      if (sol[r] === c) {
        var wrap = document.createElement('div');
        wrap.className = 'queen-wrap';
        wrap.appendChild(makeQueenSVG(Math.round(sz * 0.76), color));
        cell.appendChild(wrap);
      }

      boardEl.appendChild(cell);
    }
  }

  card.appendChild(boardEl);
  document.getElementById('solutionsGrid').appendChild(card);
}

/* ── recursive backtracking ── */
async function solve(row, board, n) {
  if (row === n) {
    var sol = board.slice(0);          /* copy */
    if (isValid(sol)) {
      solCount++;
      renderCard(sol, solCount - 1, n);

      /* update result banner */
      var bar = document.getElementById('resultBar');
      bar.style.display = 'block';
      bar.innerHTML =
        '🎉 Found <b>' + solCount + '</b> solution' +
        (solCount > 1 ? 's' : '') +
        ' for <b>' + n + '×' + n + '</b> board';

      await sleep(Math.round(getDelay() * 0.3));
    }
    return;
  }

  for (var col = 0; col < n; col++) {
    if (isSafe(board, row, col)) {
      board[row] = col;
      await sleep(Math.max(4, Math.floor(getDelay() / 6)));
      await solve(row + 1, board, n);
      board[row] = -1;
    }
  }
}

/* ── entry point (called by button) ── */
async function startSolve() {
  if (solving) return;

  var n = parseInt(document.getElementById('nInput').value) || 5;
  if (n < 1)  { n = 1;  }
  if (n > 10) { n = 10; document.getElementById('nInput').value = 10; }

  solving  = true;
  solCount = 0;

  document.getElementById('solutionsGrid').innerHTML = '';
  document.getElementById('resultBar').style.display = 'none';
  document.getElementById('statusMsg').textContent   = 'Solving...';
  document.getElementById('solveBtn').disabled       = true;

  var board = [];
  for (var i = 0; i < n; i++) board.push(-1);

  await solve(0, board, n);

  solving = false;
  document.getElementById('solveBtn').disabled     = false;
  document.getElementById('statusMsg').textContent =
    (solCount === 0) ? 'No solutions exist for ' + n + '×' + n + ' board.' : '';
}