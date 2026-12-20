import { ROWS, COLS, EMPTY, WIN_LENGTH, MODES } from './config.js';
import { getEmptyCells } from './board.js';
import { checkWin, stepAlongMode } from './rules.js';

export function pickCpuMove({ board, validMask, cpuColor, playerColor, difficulty }) {
  const empties = getEmptyCells(board, validMask);
  if (empties.length === 0) return null;

  const winMove = findImmediateWin(board, validMask, cpuColor, empties);
  if (winMove && (difficulty !== 'easy' || Math.random() < 0.6)) return winMove;

  const blockMove = findImmediateWin(board, validMask, playerColor, empties);
  if (blockMove && (difficulty !== 'easy' || Math.random() < 0.45)) return blockMove;

  if (difficulty === 'easy') {
    const near = empties.filter(p => hasNeighbor(board, p.r, p.c, 2));
    const pool = near.length > 0 ? near : empties;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  const candidates = empties.filter(p => hasNeighbor(board, p.r, p.c, 2));
  const pool = candidates.length > 0 ? candidates : empties;

  let bestScore = -Infinity;
  let bestMoves = [];

  for (const p of pool) {
    const atk = evaluatePoint(board, validMask, p.r, p.c, cpuColor);
    const def = evaluatePoint(board, validMask, p.r, p.c, playerColor);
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

function findImmediateWin(board, validMask, color, empties) {
  for (const p of empties) {
    board[p.r][p.c] = color;
    const win = checkWin(board, validMask, p.r, p.c, color);
    board[p.r][p.c] = EMPTY;
    if (win) return p;
  }
  return null;
}

function hasNeighbor(board, r, c, dist) {
  for (let dr = -dist; dr <= dist; dr++) {
    for (let dc = -dist; dc <= dist; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && board[nr][nc] !== EMPTY) {
        return true;
      }
    }
  }
  return false;
}

export function evaluatePoint(board, validMask, r, c, color) {
  let total = 0;

  for (const mode of MODES) {
    let count = 1;
    let openEnds = 0;

    for (const sign of [1, -1]) {
      let cur = { r, c };
      for (let s = 1; s < WIN_LENGTH; s++) {
        const nxt = stepAlongMode(board, validMask, cur.r, cur.c, sign, mode, null);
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
