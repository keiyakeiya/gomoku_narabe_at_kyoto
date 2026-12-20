import { ROWS, COLS, ORIGIN_Y, ORIGIN_X, EMPTY, BLACK, V_STREETS, H_STREETS } from './config.js';
import { getCellX, getCellY } from './board.js';

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

export function renderBoard(svg, state, callbacks = {}) {
  const {
    board,
    validMask,
    lastMove,
    winningLine,
    gameOver,
    currentTurn,
    playerColor,
    showGrid,
    showInvalid
  } = state;

  svg.innerHTML = '';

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
    svg.appendChild(gridLayer);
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
  svg.appendChild(roadLayer);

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
  svg.appendChild(labelLayer);

  if (winningLine && winningLine.length >= 2) {
    const points = winningLine.map(p => `${getCellX(p.c)},${getCellY(p.r)}`).join(' ');
    svg.appendChild(svgEl('polyline', {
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
        callbacks.onHover?.(r, c, V_STREETS[c].name, H_STREETS[r].name);
      });

      if (val === EMPTY) {
        g.appendChild(svgEl('circle', { cx: x, cy: y, r: 3.1, class: 'intersection-dot' }));
        g.appendChild(svgEl('circle', { cx: x, cy: y, r: 15, class: 'intersection-hit' }));
        g.addEventListener('click', () => {
          if (!gameOver && currentTurn === playerColor) {
            callbacks.onSelect?.(r, c);
          }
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

  svg.appendChild(nodesLayer);
}
