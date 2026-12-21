import { BLACK, ORIGIN_X, ORIGIN_Y, COLS, ROWS, CELL_SIZE } from './config.js';
import { GameController } from './game.js';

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

const game = new GameController({
  boardSvg,
  onGameStart: ({ metaText }) => {
    hoverCoord.textContent = '－';
    hoverInfo.textContent = '－';
    resultActions.classList.remove('visible');
    statusBar.classList.remove('game-over');
    statusMeta.textContent = metaText;
  },
  onStatusChange: ({ text, turnColor }) => {
    turnIcon.className = `stone-icon ${turnColor === BLACK ? 'black' : 'white'}`;
    statusText.textContent = text;
  },
  onGameEnd: (text) => {
    statusBar.classList.add('game-over');
    resultActions.classList.add('visible');
    statusText.textContent = text;
  },
  onHover: (r, c, vName, hName) => {
    hoverCoord.textContent = `(${r}, ${c})`;
    hoverInfo.textContent = `${vName} × ${hName}`;
  }
});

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

function syncViewBox() {
  const padRight = 48;
  const padBottom = 48;
  const width = ORIGIN_X + (COLS - 1) * CELL_SIZE + padRight;
  const height = ORIGIN_Y + (ROWS - 1) * CELL_SIZE + padBottom;
  boardSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);
}

bindSegmented('color-select', val => game.setPlayerColor(val));
bindSegmented('difficulty-select', val => game.setDifficulty(val));
syncViewBox()

document.getElementById('toggle-grid').addEventListener('change', e => {
  game.setDisplayOptions({ showGrid: e.target.checked });
});

document.getElementById('toggle-invalid').addEventListener('change', e => {
  game.setDisplayOptions({ showInvalid: e.target.checked });
});

document.getElementById('start-btn').addEventListener('click', () => {
  setupPanel.style.display = 'none';
  gameArea.style.display = 'flex';
  game.startGame();
});

document.getElementById('rematch-btn').addEventListener('click', () => {
  game.startGame();
});

document.getElementById('settings-btn').addEventListener('click', () => {
  game.stopTimers();
  gameArea.style.display = 'none';
  setupPanel.style.display = 'flex';
});
