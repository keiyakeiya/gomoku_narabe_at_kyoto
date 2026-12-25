import { BLACK, WHITE, EMPTY, DIFF_LABELS } from './config.js';
import { createEmptyBoard, createValidMask, isBoardFull } from './board.js';
import { checkWin } from './rules.js';
import { pickCpuMove } from './ai.js';
import { renderBoard } from './renderer.js';

export class GameController {
  constructor(ui) {
    this.ui = ui;
    this.board = [];
    this.validMask = [];
    this.currentTurn = BLACK;
    this.playerColor = BLACK;
    this.cpuColor = WHITE;
    this.difficulty = 'normal';
    this.gameOver = false;
    this.lastMove = null;
    this.winningLine = null;
    this.cpuTimer = null;
    this.showGrid = false;
    this.showInvalid = false;
  }

  setPlayerColor(color) {
    this.playerColor = Number(color);
    this.cpuColor = this.playerColor === BLACK ? WHITE : BLACK;
  }

  setDifficulty(difficulty) {
    this.difficulty = difficulty;
  }

  setDisplayOptions({ showGrid, showInvalid }) {
    if (typeof showGrid === 'boolean') this.showGrid = showGrid;
    if (typeof showInvalid === 'boolean') this.showInvalid = showInvalid;
    this.render();
  }

  stopTimers() {
    if (this.cpuTimer) {
      clearTimeout(this.cpuTimer);
      this.cpuTimer = null;
    }
  }

  startGame() {
    this.stopTimers();
    this.board = createEmptyBoard();
    this.validMask = createValidMask();
    this.currentTurn = BLACK;
    this.gameOver = false;
    this.lastMove = null;
    this.winningLine = null;

    this.ui.onGameStart({
      metaText: `難易度：${DIFF_LABELS[this.difficulty]}｜あなた：${this.playerColor === BLACK ? '先手（黒）' : '後手（白）'}`
    });

    this.render();
    this.updateStatus();

    if (this.currentTurn === this.cpuColor) {
      this.scheduleCpuMove();
    }
  }

  placeStone(r, c, color) {
    if (this.gameOver || !this.validMask[r][c] || this.board[r][c] !== EMPTY) return false;
    this.board[r][c] = color;
    this.lastMove = { r, c };

    const line = checkWin(this.board, this.validMask, r, c, color);
    if (line) {
      this.gameOver = true;
      this.winningLine = line;
      this.render();
      const winner = color === this.playerColor ? 'あなたの勝ちです！' : 'CPUの勝ちです';
      this.ui.onGameEnd(`${color === BLACK ? '黒' : '白'}：${winner}`);
      return true;
    }

    if (isBoardFull(this.board, this.validMask)) {
      this.gameOver = true;
      this.render();
      this.ui.onGameEnd('引き分けです');
      return true;
    }

    this.currentTurn = color === BLACK ? WHITE : BLACK;
    this.render();
    this.updateStatus();

    if (this.currentTurn === this.cpuColor) {
      this.scheduleCpuMove();
    }
    return true;
  }

  scheduleCpuMove() {
    this.stopTimers();
    this.cpuTimer = setTimeout(() => {
      if (this.gameOver) return;
      const move = pickCpuMove({
        board: this.board,
        validMask: this.validMask,
        cpuColor: this.cpuColor,
        playerColor: this.playerColor,
        difficulty: this.difficulty
      });
      if (move) this.placeStone(move.r, move.c, this.cpuColor);
    }, 240);
  }

  updateStatus(override = null) {
    if (override) {
      this.ui.onStatusChange({ text: override, turnColor: this.currentTurn });
      return;
    }
    const label = this.currentTurn === BLACK ? '黒' : '白';
    const text = this.currentTurn === this.playerColor
      ? `${label}（あなた）の番です`
      : `${label}（CPU）が考えています…`;
    this.ui.onStatusChange({ text, turnColor: this.currentTurn });
  }

  render() {
    renderBoard(
      this.ui.boardSvg,
      {
        board: this.board,
        validMask: this.validMask,
        lastMove: this.lastMove,
        winningLine: this.winningLine,
        gameOver: this.gameOver,
        currentTurn: this.currentTurn,
        playerColor: this.playerColor,
        showGrid: this.showGrid,
        showInvalid: this.showInvalid
      },
      {
        onHover: (r, c, vName, hName) => this.ui.onHover(r, c, vName, hName),
        onSelect: (r, c) => this.placeStone(r, c, this.playerColor)
      }
    );
  }
}
