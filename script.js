// =========================================================================
// 1. 通り定義（南北16本 × 東西14本＋間ダミー行13本＝27行）
// =========================================================================
const V_STREETS = [
  { id: 'horikawa',      name: '堀川通',   major: true,  rStart: 0, rEnd: 26 },
  { id: 'samegai',       name: '醒ヶ井通', major: false, rStart: 0, rEnd: 26 },
  { id: 'aburanokoji',   name: '油小路通', major: false, rStart: 0, rEnd: 26 },
  { id: 'ogawa',         name: '小川通',   major: false, rStart: 0, rEnd: 20 },
  { id: 'nishinotoin',   name: '西洞院通', major: false, rStart: 0, rEnd: 26 },
  { id: 'kamaza',        name: '釜座通',   major: false, rStart: 0, rEnd: 12 },
  { id: 'shinmachi',     name: '新町通',   major: false, rStart: 0, rEnd: 26 },
  { id: 'koromonotana',  name: '衣棚通',   major: false, rStart: 0, rEnd: 14 },
  { id: 'muromachi',     name: '室町通',   major: false, rStart: 0, rEnd: 26 },
  { id: 'ryogaemachi',   name: '両替町通', major: false, rStart: 0, rEnd: 14 },
  { id: 'karasuma',      name: '烏丸通',   major: true,  rStart: 0, rEnd: 26 },
  { id: 'kurumayacho',   name: '車屋町通', major: false, rStart: 0, rEnd: 18 },
  { id: 'higashinotoin', name: '東洞院通', major: false, rStart: 0, rEnd: 26 },
  { id: 'ainomachi',     name: '間之町通', major: false, rStart: 0, rEnd: 18 },
  { id: 'takakura',      name: '高倉通',   major: false, rStart: 0, rEnd: 26 },
  { id: 'sakaimachi',    name: '堺町通',   major: false, rStart: 0, rEnd: 26 }
];

const H_STREETS = [
  { id: 'marutamachi', name: '丸太町通', major: true,  cStart: 0,  cEnd: 15 },
  { id: 'gap-0',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'takeyamachi', name: '竹屋町通', major: false, cStart: 0,  cEnd: 15 },
  { id: 'gap-1',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'ebisugawa',   name: '夷川通',   major: false, cStart: 0,  cEnd: 15 },
  { id: 'gap-2',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'nijo',        name: '二条通',   major: false, cStart: 0,  cEnd: 15 },
  { id: 'gap-3',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'oshikoji',    name: '押小路通', major: false, cStart: 0,  cEnd: 15 },
  { id: 'gap-4',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'oike',        name: '御池通',   major: true,  cStart: 0,  cEnd: 15 },
  { id: 'gap-5',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'aneyakoji',   name: '姉小路通', major: false, cStart: 0,  cEnd: 15 },
  { id: 'gap-6',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'sanjo',       name: '三条通',   major: true,  cStart: 0,  cEnd: 15 },
  { id: 'gap-7',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'rokkaku',     name: '六角通',   major: false, cStart: 0,  cEnd: 15 },
  { id: 'gap-8',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'takoyakushi', name: '蛸薬師通', major: false, cStart: 0,  cEnd: 15 },
  { id: 'gap-9',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'nishikikoji', name: '錦小路通', major: false, cStart: 2,  cEnd: 15 },
  { id: 'gap-10',      name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'shijo',       name: '四条通',   major: true,  cStart: 0,  cEnd: 15 },
  { id: 'gap-11',      name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'ayanokoji',   name: '綾小路通', major: false, cStart: 0,  cEnd: 15 },
  { id: 'gap-12',      name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'bukkoji',     name: '仏光寺通', major: false, cStart: 0,  cEnd: 15 }
];

const ACTIVE_ROWS = H_STREETS
  .map((h, r) => (!h.dummy ? r : null))
  .filter(r => r !== null);

const DISABLED_POINTS = new Set([
  '20,0', '20,1', '12,5', '14,7', '14,9'
]);

const ROWS = H_STREETS.length;
const COLS = V_STREETS.length;
const CELL_SIZE = 39;
const ORIGIN_X = 116;
const ORIGIN_Y = 104;
const WIN_LENGTH = 5;
const MODES = ['h', 'v', 'd1', 'd2'];

const EMPTY = 0;
const BLACK = 1;
const WHITE = 2;
const DIFF_LABELS = { easy: '弱い', normal: '普通', hard: '強い' };

function getCellX(c) { return ORIGIN_X + c * CELL_SIZE; }
function getCellY(r) { return ORIGIN_Y + r * CELL_SIZE; }

function isIntersectionValid(r, c) {
  if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return false;
  if (DISABLED_POINTS.has(`${r},${c}`)) return false;
  const v = V_STREETS[c];
  const h = H_STREETS[r];
  if (h.dummy) return false;
  return (r >= v.rStart && r <= v.rEnd) && (c >= h.cStart && c <= h.cEnd);
}

// =========================================================================
// 2. 通り単位の探索（ダミー行スキップ＋45度斜め限定）
// =========================================================================
function isDiagonal45Step(r1, c1, r2, c2) {
  const dx = Math.abs(getCellX(c2) - getCellX(c1));
  const dy = Math.abs(getCellY(r2) - getCellY(r1));
  if (dx === 0 || dy === 0) return false;
  return Math.abs(dx - dy) <= CELL_SIZE * 0.55;
}

function stepAlongMode(curR, curC, sign, mode, targetColor = null) {
  if (mode === 'h') {
    const nr = curR;
    const nc = curC + sign;
    if (nc < 0 || nc >= COLS || !validMask[nr][nc]) return null;
    if (targetColor !== null && board[nr][nc] !== targetColor) return null;
    return { r: nr, c: nc };
  }

  const idx = ACTIVE_ROWS.indexOf(curR);
  const nIdx = idx + sign;
  if (idx === -1 || nIdx < 0 || nIdx >= ACTIVE_ROWS.length) return null;
  const nr = ACTIVE_ROWS[nIdx];

  if (mode === 'v') {
    const nc = curC;
    if (!validMask[nr][nc]) return null;
    if (targetColor !== null && board[nr][nc] !== targetColor) return null;
    return { r: nr, c: nc };
  }

  // d1: 右下45度 / d2: 左下45度
  const dirC = mode === 'd1' ? sign : -sign;
  let best = null;
  let bestDiff = Infinity;
  const dy = Math.abs(getCellY(nr) - getCellY(curR));

  for (let nc = 0; nc < COLS; nc++) {
    if ((nc - curC) * dirC <= 0) continue;
    if (!validMask[nr][nc]) continue;
    if (targetColor !== null && board[nr][nc] !== targetColor) continue;
    const dx = Math.abs(getCellX(nc) - getCellX(curC));
    const diff = Math.abs(dx - dy);
    if (isDiagonal45Step(curR, curC, nr, nc) && diff < bestDiff) {
      bestDiff = diff;
      best = { r: nr, c: nc };
    }
  }
  return best;
}

function getConnectedLine(r, c, color, mode) {
  const cells = [{ r, c }];
  for (const sign of [1, -1]) {
    let cur = { r, c };
    for (let s = 1; s < WIN_LENGTH; s++) {
      const nxt = stepAlongMode(cur.r, cur.c, sign, mode, color);
      if (!nxt) break;
      if (sign === 1) cells.push(nxt);
      else cells.unshift(nxt);
      cur = nxt;
    }
  }
  return cells;
}

function checkWin(r, c, color) {
  for (const mode of MODES) {
    const line = getConnectedLine(r, c, color, mode);
    if (line.length >= WIN_LENGTH) return line;
  }
  return null;
}

// =========================================================================
// 3. ゲーム状態・UI
// =========================================================================
let board = [];
let validMask = [];
let currentTurn = BLACK;
let playerColor = BLACK;
let cpuColor = WHITE;
let difficulty = 'normal';
let gameOver = false;
let lastMove = null;
let winningLine = null;
let cpuTimer = null;
let showGrid = true;
let showInvalid = true;

const setupPanel = document.getElementById('setup-panel');
const gameArea = document.getElementById('game-area');
const boardSvg = document.getElementById('board-svg');
const statusBar = document.getElementById('status-bar');
const statusText = document.getElementById('status-text');
const statusMeta = document.getElementById('status-meta');
const turnIcon = document.getElementById('turn-icon');
const hoverCoord = document.getElementById('hover-coord');
const hoverInfo = document.getElementById('hover-info');
const resultActions = document.getElementById('result-actions');

function bindSegmented(containerId, onChange) {
  const container = document.getElementById(containerId);
  container.querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      onChange(btn.dataset.value);
    });
  });
}

bindSegmented('color-select', val => {
  playerColor = Number(val);
  cpuColor = playerColor === BLACK ? WHITE : BLACK;
});

bindSegmented('difficulty-select', val => {
  difficulty = val;
});

document.getElementById('toggle-grid').addEventListener('change', e => {
  showGrid = e.target.checked;
  renderBoard();
});

document.getElementById('toggle-invalid').addEventListener('change', e => {
  showInvalid = e.target.checked;
  renderBoard();
});

document.getElementById('start-btn').addEventListener('click', () => {
  setupPanel.style.display = 'none';
  gameArea.style.display = 'flex';
  startGame();
});

document.getElementById('rematch-btn').addEventListener('click', startGame);

document.getElementById('settings-btn').addEventListener('click', () => {
  if (cpuTimer) clearTimeout(cpuTimer);
  gameArea.style.display = 'none';
  setupPanel.style.display = 'flex';
});

function startGame() {
  if (cpuTimer) clearTimeout(cpuTimer);
  board = Array.from({ length: ROWS }, () => Array(COLS).fill(EMPTY));
  validMask = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => isIntersectionValid(r, c))
  );
  currentTurn = BLACK;
  gameOver = false;
  lastMove = null;
  winningLine = null;
  hoverCoord.textContent = '－';
  hoverInfo.textContent = '－';
  resultActions.classList.remove('visible');
  statusBar.classList.remove('game-over');
  statusMeta.textContent = `難易度：${DIFF_LABELS[difficulty]}｜あなた：${playerColor === BLACK ? '先手（黒）' : '後手（白）'}`;

  renderBoard();
  updateStatus();

  if (currentTurn === cpuColor) scheduleCpuMove();
}

function updateStatus(override = null) {
  if (override) {
    statusText.textContent = override;
    return;
  }
  turnIcon.className = `stone-icon ${currentTurn === BLACK ? 'black' : 'white'}`;
  if (currentTurn === playerColor) {
    statusText.textContent = `${currentTurn === BLACK ? '黒' : '白'}（あなた）の番です`;
  } else {
    statusText.textContent = `${currentTurn === BLACK ? '黒' : '白'}（CPU）が考えています…`;
  }
}

function placeStone(r, c, color) {
  if (gameOver || !validMask[r][c] || board[r][c] !== EMPTY) return false;
  board[r][c] = color;
  lastMove = { r, c };

  const line = checkWin(r, c, color);
  if (line) {
    gameOver = true;
    winningLine = line;
    statusBar.classList.add('game-over');
    resultActions.classList.add('visible');
    renderBoard();
    const winner = color === playerColor ? 'あなたの勝ちです！' : 'CPUの勝ちです';
    updateStatus(`${color === BLACK ? '黒' : '白'}：${winner}`);
    return true;
  }

  if (isBoardFull()) {
    gameOver = true;
    statusBar.classList.add('game-over');
    resultActions.classList.add('visible');
    renderBoard();
    updateStatus('引き分けです');
    return true;
  }

  currentTurn = color === BLACK ? WHITE : BLACK;
  renderBoard();
  updateStatus();

  if (currentTurn === cpuColor) scheduleCpuMove();
  return true;
}

function isBoardFull() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (validMask[r][c] && board[r][c] === EMPTY) return false;
    }
  }
  return true;
}

// =========================================================================
// 4. CPU AI（45度斜め＋通り単位の評価関数）
// =========================================================================
function scheduleCpuMove() {
  cpuTimer = setTimeout(() => {
    if (gameOver) return;
    const move = pickCpuMove();
    if (move) placeStone(move.r, move.c, cpuColor);
  }, 240);
}

function getEmptyCells() {
  const list = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (validMask[r][c] && board[r][c] === EMPTY) list.push({ r, c });
    }
  }
  return list;
}

function pickCpuMove() {
  const empties = getEmptyCells();
  if (empties.length === 0) return null;

  const winMove = findImmediateWin(cpuColor, empties);
  if (winMove && (difficulty !== 'easy' || Math.random() < 0.6)) return winMove;

  const blockMove = findImmediateWin(playerColor, empties);
  if (blockMove && (difficulty !== 'easy' || Math.random() < 0.45)) return blockMove;

  if (difficulty === 'easy') {
    const near = empties.filter(p => hasNeighbor(p.r, p.c, 2));
    const pool = near.length > 0 ? near : empties;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  const candidates = empties.filter(p => hasNeighbor(p.r, p.c, 2));
  const pool = candidates.length > 0 ? candidates : empties;

  let bestScore = -Infinity;
  let bestMoves = [];

  for (const p of pool) {
    const atk = evaluatePoint(p.r, p.c, cpuColor);
    const def = evaluatePoint(p.r, p.c, playerColor);
    const centerBonus = 10 - (Math.abs(p.r - 10) * 0.4 + Math.abs(p.c - 10) * 0.5);
    const score = difficulty === 'hard'
      ? atk * 1.15 + def * 1.05 + centerBonus
      : atk * 1.0 + def * 0.9 + centerBonus + Math.random() * 15;

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [p];
    } else if (Math.abs(score - bestScore) < 1e-6) {
      bestMoves.push(p);
    }
  }

  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

function findImmediateWin(color, empties) {
  for (const p of empties) {
    board[p.r][p.c] = color;
    const win = checkWin(p.r, p.c, color);
    board[p.r][p.c] = EMPTY;
    if (win) return p;
  }
  return null;
}

function hasNeighbor(r, c, dist) {
  for (let dr = -dist; dr <= dist; dr++) {
    for (let dc = -dist; dc <= dist; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && board[nr][nc] !== EMPTY) return true;
    }
  }
  return false;
}

function evaluatePoint(r, c, color) {
  let total = 0;

  for (const mode of MODES) {
    let count = 1;
    let openEnds = 0;

    for (const sign of [1, -1]) {
      let cur = { r, c };
      for (let s = 1; s < WIN_LENGTH; s++) {
        const nxt = stepAlongMode(cur.r, cur.c, sign, mode, null);
        if (!nxt) break;
        const v = board[nxt.r][nxt.c];
        if (v === color) {
          count++;
          cur = nxt;
        } else if (v === EMPTY) {
          openEnds++;
          break;
        } else {
          break;
        }
      }
    }

    if (count >= 5) total += 100000;
    else if (count === 4 && openEnds === 2) total += 12000;
    else if (count === 4 && openEnds === 1) total += 2500;
    else if (count === 3 && openEnds === 2) total += 1800;
    else if (count === 3 && openEnds === 1) total += 220;
    else if (count === 2 && openEnds === 2) total += 120;
    else if (count === 2 && openEnds === 1) total += 20;
  }

  return total;
}

// =========================================================================
// 5. SVG描画（折れ線対応の勝利ライン）
// =========================================================================
function svgEl(tag, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function renderBoard() {
  boardSvg.innerHTML = '';

  if (showGrid) {
    const gridLayer = svgEl('g');
    for (let c = 0; c < COLS; c++) {
      const x = getCellX(c);
      gridLayer.appendChild(svgEl('line', {
        x1: x, y1: getCellY(0), x2: x, y2: getCellY(ROWS - 1),
        class: 'grid-line'
      }));
    }
    for (let r = 0; r < ROWS; r++) {
      const y = getCellY(r);
      gridLayer.appendChild(svgEl('line', {
        x1: getCellX(0), y1: y, x2: getCellX(COLS - 1), y2: y,
        class: 'grid-line'
      }));
    }
    boardSvg.appendChild(gridLayer);
  }

  const roadLayer = svgEl('g');
  V_STREETS.forEach((v, c) => {
    const x = getCellX(c);
    roadLayer.appendChild(svgEl('line', {
      x1: x, y1: getCellY(v.rStart), x2: x, y2: getCellY(v.rEnd),
      stroke: v.major ? '#9aa5b1' : '#cbd2d9',
      'stroke-width': v.major ? 5.2 : 2.2,
      'stroke-linecap': 'round'
    }));
  });
  H_STREETS.forEach((h, r) => {
    if (h.dummy) return;
    const y = getCellY(r);
    roadLayer.appendChild(svgEl('line', {
      x1: getCellX(h.cStart), y1: y, x2: getCellX(h.cEnd), y2: y,
      stroke: h.major ? '#9aa5b1' : '#cbd2d9',
      'stroke-width': h.major ? 5.2 : 2.2,
      'stroke-linecap': 'round'
    }));
  });
  boardSvg.appendChild(roadLayer);

  const labelLayer = svgEl('g');
  V_STREETS.forEach((v, c) => {
    const x = getCellX(c);
    const y = ORIGIN_Y - 18;
    const t = svgEl('text', {
      x, y,
      transform: `rotate(-35 ${x} ${y})`,
      class: `street-label ${v.major ? 'major' : ''}`
    });
    t.textContent = v.name.replace('通', '');
    labelLayer.appendChild(t);
  });
  H_STREETS.forEach((h, r) => {
    if (h.dummy) return;
    const t = svgEl('text', {
      x: ORIGIN_X - 16,
      y: getCellY(r) + 3.5,
      'text-anchor': 'end',
      class: `street-label ${h.major ? 'major' : ''}`
    });
    t.textContent = h.name.replace('通', '');
    labelLayer.appendChild(t);
  });
  boardSvg.appendChild(labelLayer);

  // 勝利ライン（45度斜めの折れ線にも対応）
  if (winningLine && winningLine.length >= 2) {
    const points = winningLine.map(p => `${getCellX(p.c)},${getCellY(p.r)}`).join(' ');
    boardSvg.appendChild(svgEl('polyline', {
      points,
      fill: 'none',
      stroke: '#e11d48',
      'stroke-width': 4.5,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      opacity: 0.78
    }));
  }

  const winSet = new Set(winningLine ? winningLine.map(p => `${p.r},${p.c}`) : []);
  const nodesLayer = svgEl('g');

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = getCellX(c);
      const y = getCellY(r);
      const valid = validMask[r][c];
      const val = board[r][c];

      if (!valid) {
        if (showInvalid) {
          const d = 3.8;
          nodesLayer.appendChild(svgEl('line', { x1: x - d, y1: y - d, x2: x + d, y2: y + d, class: 'invalid-mark' }));
          nodesLayer.appendChild(svgEl('line', { x1: x - d, y1: y + d, x2: x + d, y2: y - d, class: 'invalid-mark' }));
        }
        continue;
      }

      const isLast = lastMove && lastMove.r === r && lastMove.c === c;
      const isWin = winSet.has(`${r},${c}`);
      const disabled = gameOver || currentTurn !== playerColor || val !== EMPTY;

      const g = svgEl('g', { class: `intersection-group ${disabled ? 'disabled' : ''}` });
      g.addEventListener('mouseenter', () => {
        hoverCoord.textContent = `(${r}, ${c})`;
        hoverInfo.textContent = `${V_STREETS[c].name} × ${H_STREETS[r].name}`;
      });

      if (val === EMPTY) {
        g.appendChild(svgEl('circle', { cx: x, cy: y, r: 3.1, class: 'intersection-dot' }));
        g.appendChild(svgEl('circle', { cx: x, cy: y, r: 15, class: 'intersection-hit' }));
        g.addEventListener('click', () => {
          if (!gameOver && currentTurn === playerColor) placeStone(r, c, playerColor);
        });
      } else {
        g.appendChild(svgEl('circle', { cx: x, cy: y + 1.5, r: 13, fill: 'rgba(0,0,0,0.16)' }));
        g.appendChild(svgEl('circle', {
          cx: x, cy: y, r: 12.5,
          fill: val === BLACK ? '#1a1d20' : '#ffffff',
          stroke: isWin ? '#e11d48' : (val === BLACK ? '#111315' : '#8c959f'),
          'stroke-width': isWin ? 3 : 1.3
        }));
        if (isLast) {
          g.appendChild(svgEl('circle', { cx: x, cy: y, r: 3.6, fill: '#ef4444' }));
        }
      }
      nodesLayer.appendChild(g);
    }
  }

  boardSvg.appendChild(nodesLayer);
}

