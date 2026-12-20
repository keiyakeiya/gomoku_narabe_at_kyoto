import { ACTIVE_ROWS, COLS, CELL_SIZE, WIN_LENGTH, MODES } from './config.js';
import { getCellX, getCellY } from './board.js';

export function isDiagonal45Step(r1, c1, r2, c2) {
  const dx = Math.abs(getCellX(c2) - getCellX(c1));
  const dy = Math.abs(getCellY(r2) - getCellY(r1));
  if (dx === 0 || dy === 0) return false;
  return Math.abs(dx - dy) <= CELL_SIZE * 0.55;
}

export function stepAlongMode(board, validMask, curR, curC, sign, mode, targetColor = null) {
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

export function getConnectedLine(board, validMask, r, c, color, mode) {
  const cells = [{ r, c }];
  for (const sign of [1, -1]) {
    let cur = { r, c };
    for (let s = 1; s < WIN_LENGTH; s++) {
      const nxt = stepAlongMode(board, validMask, cur.r, cur.c, sign, mode, color);
      if (!nxt) break;
      if (sign === 1) cells.push(nxt);
      else cells.unshift(nxt);
      cur = nxt;
    }
  }
  return cells;
}

export function checkWin(board, validMask, r, c, color) {
  for (const mode of MODES) {
    const line = getConnectedLine(board, validMask, r, c, color, mode);
    if (line.length >= WIN_LENGTH) return line;
  }
  return null;
}
