import {
  ROWS,
  COLS,
  CELL_SIZE,
  ORIGIN_X,
  ORIGIN_Y,
  EMPTY,
  V_STREETS,
  H_STREETS,
  DISABLED_POINTS
} from './config.js';

export function getCellX(c) {
  return ORIGIN_X + c * CELL_SIZE;
}

export function getCellY(r) {
  return ORIGIN_Y + r * CELL_SIZE;
}

export function isIntersectionValid(r, c) {
  if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return false;
  if (DISABLED_POINTS.has(`${r},${c}`)) return false;
  const v = V_STREETS[c];
  const h = H_STREETS[r];
  if (!v || !h || h.dummy) return false;
  return (r >= v.rStart && r <= v.rEnd) && (c >= h.cStart && c <= h.cEnd);
}

export function createEmptyBoard() {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(EMPTY));
}

export function createValidMask() {
  return Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => isIntersectionValid(r, c))
  );
}

export function getEmptyCells(board, validMask) {
  const list = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (validMask[r][c] && board[r][c] === EMPTY) list.push({ r, c });
    }
  }
  return list;
}

export function isBoardFull(board, validMask) {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (validMask[r][c] && board[r][c] === EMPTY) return false;
    }
  }
  return true;
}
