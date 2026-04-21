/* ── globals ── */
var solving  = false;
var solCount = 0;
let stopFlag = false;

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
/* ── build SVG queen matching crown style ── */
function makeQueenSVG(sz, color) {
  var ns  = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width',   sz);
  svg.setAttribute('height',  sz);
  svg.setAttribute('viewBox', '0 0 100 100');

  function el(tag, attrs) {
    var e = document.createElementNS(ns, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  var s = color;  /* stroke color */
  var sw = '6';   /* stroke width */
  var lj = 'round';
  var lc = 'round';
  var f  = 'none';

  /* ── 5 top balls ── */
  svg.appendChild(el('circle', { cx:'15', cy:'28', r:'5', fill:s }));
  svg.appendChild(el('circle', { cx:'32', cy:'16', r:'5', fill:s }));
  svg.appendChild(el('circle', { cx:'50', cy:'12', r:'5', fill:s }));
  svg.appendChild(el('circle', { cx:'68', cy:'16', r:'5', fill:s }));
  svg.appendChild(el('circle', { cx:'85', cy:'28', r:'5', fill:s }));

  /* ── crown body outline ── */
  svg.appendChild(el('path', {
    d: 'M15 28 L25 65 L75 65 L85 28 L68 45 L50 20 L32 45 Z',
    fill: f,
    stroke: s,
    'stroke-width': sw,
    'stroke-linejoin': lj,
    'stroke-linecap': lc
  }));

  /* ── crown body fill (solid inside) ── */
  svg.appendChild(el('path', {
    d: 'M15 28 L25 65 L75 65 L85 28 L68 45 L50 20 L32 45 Z',
    fill: s,
    opacity: '1',
    stroke: 'none'
  }));

  /* ── base rectangle ── */
  svg.appendChild(el('rect', {
    x: '22', y: '65', width: '56', height: '10', rx: '3',
    fill: s
  }));

  /* ── base bottom bar ── */
  svg.appendChild(el('rect', {
    x: '22', y: '77', width: '56', height: '7', rx: '3',
    fill: s
  }));

  /* ── horizontal lines on crown body (decorative stripes) ── */
  svg.appendChild(el('line', {
    x1:'26', y1:'52', x2:'74', y2:'52',
    stroke:'white', 'stroke-width':'3', 'stroke-linecap': lc, opacity:'0.5'
  }));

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
   if (stopFlag) return;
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
    if (stopFlag) return;

    updateLiveCell(row, col, 'placing', n);
    await sleep(Math.max(4, Math.floor(getDelay() / 6)));

    if (isSafe(board, row, col)) {
      board[row] = col;

      updateLiveCell(row, col, 'queen', n);
      await sleep(Math.max(4, Math.floor(getDelay() / 6)));

      await solve(row + 1, board, n);

      updateLiveCell(row, col, 'empty', n);
      board[row] = -1;

    } else {
      updateLiveCell(row, col, 'empty', n);
    }
  }
}
/* ── build the live board once ── */
function buildLiveBoard(n) {
  var wrap = document.getElementById('liveBoard');
  wrap.innerHTML = '';

  var sz   = cellSz(n);
  var grid = document.createElement('div');
  grid.style.display             = 'grid';
  grid.style.gridTemplateColumns = 'repeat(' + n + ', ' + sz + 'px)';
  grid.style.border              = '2px solid #bfcfe8';
  grid.style.borderRadius        = '7px';
  grid.style.overflow            = 'hidden';

  for (var r = 0; r < n; r++) {
    for (var c = 0; c < n; c++) {
      var cell      = document.createElement('div');
      cell.id        = 'lc-' + r + '-' + c;
      cell.className = 'cell ' + ((r + c) % 2 === 0 ? 'cell-light' : 'cell-dark');
      cell.style.width      = sz + 'px';
      cell.style.height     = sz + 'px';
      cell.style.transition = 'background 0.15s';
      grid.appendChild(cell);
    }
  }

  wrap.appendChild(grid);
  document.getElementById('liveBoardWrap').style.display = 'block';
}
/* ── update one cell on the live board ── */
function updateLiveCell(row, col, state, n) {
  var cell = document.getElementById('lc-' + row + '-' + col);
  if (!cell) return;

  var sz    = cellSz(n);
  cell.innerHTML = '';

  if (state === 'placing') {
    cell.style.background = '#fde68a';

  } else if (state === 'queen') {
    cell.style.background = '';
    var wrap  = document.createElement('div');
    wrap.className = 'queen-wrap';
    wrap.appendChild(makeQueenSVG(Math.round(sz * 0.76), '#7c3aed'));
    cell.appendChild(wrap);

  } else {
    cell.style.background = '';
  }
}
/* ── stop solving ── */
function stopSolve() {
  stopFlag = true;
  solving  = false;
  document.getElementById('solveBtn').disabled      = false;
  document.getElementById('stopBtn').disabled       = true;
  document.getElementById('liveBoardWrap').style.display = 'none';
  document.getElementById('statusMsg').textContent  =
    'Stopped. ' + solCount + ' solution(s) found so far.';
}

/* ── entry point (called by button) ── */
/* ── entry point ── */
async function startSolve() {
  if (solving) return;

  var n = parseInt(document.getElementById('nInput').value) || 5;
  if (n < 1)  { n = 1; }
  if (n > 10) { n = 10; document.getElementById('nInput').value = 10; }

  if (n === 2 || n === 3) {
    document.getElementById('statusMsg').textContent =
      n + '×' + n + ' has no solutions — try N=4 or above.';
    return;
  }

  solving  = true;
  stopFlag = false;
  solCount = 0;

  document.getElementById('solutionsGrid').innerHTML  = '';
  document.getElementById('resultBar').style.display  = 'none';
  document.getElementById('statusMsg').textContent    = 'Solving...';
  document.getElementById('solveBtn').disabled        = true;
  document.getElementById('stopBtn').disabled         = false;

  buildLiveBoard(n);

  var board = [];
  for (var i = 0; i < n; i++) board.push(-1);

  try {
    await solve(0, board, n);
  } catch(e) {
    console.error(e);
  } finally {
    solving  = false;
    stopFlag = false;
    document.getElementById('solveBtn').disabled        = false;
    document.getElementById('stopBtn').disabled         = true;
    document.getElementById('liveBoardWrap').style.display = 'none';
    document.getElementById('statusMsg').textContent    =
      solCount === 0 ? 'No solutions exist for ' + n + '×' + n + ' board.' : '';
  }
}