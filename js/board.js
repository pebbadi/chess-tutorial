import { FILES, RANKS, coordsToSquare, squareToCoords, pieceColor } from './chess-engine.js';
import { PIECE_SVGS } from './pieces.js';

export class ChessBoard {
  constructor(container, options = {}) {
    this.container = container;
    this.engine = null;
    this.interactive = options.interactive ?? true;
    this.orientation = options.orientation || 'w';
    this.onMoveAttempt = options.onMoveAttempt || null;

    this.selectedSquare = null;
    this.legalTargets = [];
    this.lastMove = null; // { from, to }
    this.highlights = []; // [{ square, color: 'green'|'red'|'amber'|'blue' }]
    this.arrows = []; // [{ from, to, color: 'green'|'red'|'amber'|'blue' }]
    this.pendingPromotion = null;

    this.renderShell();
  }

  renderShell() {
    this.container.innerHTML = `
      <div class="chessboard-wrap">
        <div class="chessboard-grid"></div>
        <svg class="chessboard-arrows" viewBox="0 0 800 800" preserveAspectRatio="none"></svg>
        <div class="promotion-modal hidden"></div>
      </div>
    `;
    this.wrapEl = this.container.querySelector('.chessboard-wrap');
    this.gridEl = this.container.querySelector('.chessboard-grid');
    this.arrowSvg = this.container.querySelector('.chessboard-arrows');
    this.promoModal = this.container.querySelector('.promotion-modal');
  }

  setState({ engine, interactive, orientation, lastMove, highlights, arrows }) {
    if (engine !== undefined) this.engine = engine;
    if (interactive !== undefined) this.interactive = interactive;
    if (orientation !== undefined) this.orientation = orientation;
    if (lastMove !== undefined) this.lastMove = lastMove;
    if (highlights !== undefined) this.highlights = highlights;
    if (arrows !== undefined) this.arrows = arrows;
    this.selectedSquare = null;
    this.legalTargets = [];
    this.pendingPromotion = null;
    this.promoModal.classList.add('hidden');
    this.render();
  }

  flip() {
    this.orientation = this.orientation === 'w' ? 'b' : 'w';
    this.render();
  }

  squareToSvgCenter(sq) {
    const { r, c } = squareToCoords(sq);
    const vr = this.orientation === 'w' ? r : 7 - r;
    const vc = this.orientation === 'w' ? c : 7 - c;
    return { x: vc * 100 + 50, y: vr * 100 + 50 };
  }

  render() {
    if (!this.engine) return;
    this.gridEl.innerHTML = '';

    const inCheck = this.engine.inCheck(this.engine.turn);
    const kingPos = inCheck ? this.engine.findKing(this.engine.turn) : null;
    const checkSq = kingPos ? coordsToSquare(kingPos.r, kingPos.c) : null;

    const highlightMap = new Map();
    for (const h of this.highlights || []) {
      highlightMap.set(h.square, h.color || 'green');
    }

    for (let vr = 0; vr < 8; vr++) {
      for (let vc = 0; vc < 8; vc++) {
        const r = this.orientation === 'w' ? vr : 7 - vr;
        const c = this.orientation === 'w' ? vc : 7 - vc;
        const sq = coordsToSquare(r, c);
        const isLight = (r + c) % 2 === 0;
        const piece = this.engine.board[r][c];

        const sqEl = document.createElement('div');
        sqEl.className = `square ${isLight ? 'light' : 'dark'}`;
        sqEl.dataset.square = sq;

        if (this.lastMove && (this.lastMove.from === sq || this.lastMove.to === sq)) {
          sqEl.classList.add('last-move');
        }
        if (highlightMap.has(sq)) {
          sqEl.classList.add(`hl-${highlightMap.get(sq)}`);
        }
        if (this.selectedSquare === sq) {
          sqEl.classList.add('selected');
        }
        if (checkSq === sq) {
          sqEl.classList.add('in-check');
        }

        // Coordinates on edge squares
        if (vc === 0) {
          const rankLabel = document.createElement('span');
          rankLabel.className = 'coord-rank';
          rankLabel.textContent = RANKS[r];
          sqEl.appendChild(rankLabel);
        }
        if (vr === 7) {
          const fileLabel = document.createElement('span');
          fileLabel.className = 'coord-file';
          fileLabel.textContent = FILES[c];
          sqEl.appendChild(fileLabel);
        }

        // Piece
        if (piece) {
          const pieceEl = document.createElement('div');
          pieceEl.className = 'piece';
          pieceEl.innerHTML = PIECE_SVGS[piece] || '';
          if (this.interactive && pieceColor(piece) === this.engine.turn) {
            pieceEl.draggable = true;
            pieceEl.addEventListener('dragstart', (e) => {
              this.selectSquare(sq);
              e.dataTransfer.setData('text/plain', sq);
              e.dataTransfer.effectAllowed = 'move';
            });
          }
          sqEl.appendChild(pieceEl);
        }

        // Legal move target indicator
        const isTarget = this.legalTargets.some((m) => m.to === sq);
        if (isTarget) {
          const dot = document.createElement('span');
          dot.className = piece ? 'capture-ring' : 'move-dot';
          sqEl.appendChild(dot);
        }

        if (this.interactive) {
          sqEl.addEventListener('click', () => this.handleSquareClick(sq));
          sqEl.addEventListener('dragover', (e) => e.preventDefault());
          sqEl.addEventListener('drop', (e) => {
            e.preventDefault();
            const fromSq = e.dataTransfer.getData('text/plain');
            if (fromSq && fromSq !== sq) {
              this.tryMove(fromSq, sq);
            }
          });
        }

        this.gridEl.appendChild(sqEl);
      }
    }

    this.renderArrows();
  }

  renderArrows() {
    const colorPalette = {
      green: '#22c55e',
      red: '#ef4444',
      amber: '#f59e0b',
      blue: '#38bdf8',
    };

    const defs = Object.entries(colorPalette)
      .map(
        ([name, hex]) => `
        <marker id="arrow-${name}" markerWidth="4" markerHeight="4" refX="2.5" refY="2" orient="auto">
          <path d="M0,0.4 L3.2,2 L0,3.6 Z" fill="${hex}" />
        </marker>`
      )
      .join('');

    const lines = (this.arrows || [])
      .map((arr) => {
        const p1 = this.squareToSvgCenter(arr.from);
        const p2 = this.squareToSvgCenter(arr.to);
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const len = Math.hypot(dx, dy) || 1;
        const shortenEnd = 22;
        const shortenStart = 12;
        const x1 = p1.x + (dx / len) * shortenStart;
        const y1 = p1.y + (dy / len) * shortenStart;
        const x2 = p2.x - (dx / len) * shortenEnd;
        const y2 = p2.y - (dy / len) * shortenEnd;
        const colName = colorPalette[arr.color] ? arr.color : 'green';
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${colorPalette[colName]}" stroke-width="14" stroke-linecap="round" opacity="0.82" marker-end="url(#arrow-${colName})" />`;
      })
      .join('');

    this.arrowSvg.innerHTML = `<defs>${defs}</defs>${lines}`;
  }

  selectSquare(sq) {
    const piece = this.engine.get(sq);
    if (piece && pieceColor(piece) === this.engine.turn) {
      this.selectedSquare = sq;
      this.legalTargets = this.engine.legalMoves(sq);
      this.render();
      return true;
    }
    this.selectedSquare = null;
    this.legalTargets = [];
    this.render();
    return false;
  }

  handleSquareClick(sq) {
    if (!this.interactive) return;

    if (this.selectedSquare) {
      if (this.selectedSquare === sq) {
        this.selectedSquare = null;
        this.legalTargets = [];
        this.render();
        return;
      }
      const isTarget = this.legalTargets.some((m) => m.to === sq);
      if (isTarget) {
        this.tryMove(this.selectedSquare, sq);
        return;
      }
    }

    this.selectSquare(sq);
  }

  tryMove(from, to) {
    const matching = this.engine.legalMoves(from).filter((m) => m.to === to);
    if (matching.length === 0) {
      this.selectedSquare = null;
      this.legalTargets = [];
      this.render();
      return;
    }

    // Check if promotion choice is needed
    if (matching.length > 1 && matching[0].promotion) {
      this.showPromotionPicker(from, to, this.engine.turn);
      return;
    }

    const uci = from + to + (matching[0].promotion || '');
    this.selectedSquare = null;
    this.legalTargets = [];
    if (this.onMoveAttempt) {
      this.onMoveAttempt(uci, matching[0]);
    }
  }

  showPromotionPicker(from, to, color) {
    const choices = ['q', 'r', 'b', 'n'];
    this.promoModal.innerHTML = `
      <div class="promo-card">
        <div class="promo-title">Promote pawn to:</div>
        <div class="promo-options">
          ${choices
            .map((p) => {
              const key = color === 'w' ? p.toUpperCase() : p;
              return `<button class="promo-btn" data-promo="${p}">${PIECE_SVGS[key]}</button>`;
            })
            .join('')}
        </div>
      </div>
    `;
    this.promoModal.classList.remove('hidden');
    this.promoModal.querySelectorAll('.promo-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const promo = btn.dataset.promo;
        this.promoModal.classList.add('hidden');
        this.selectedSquare = null;
        this.legalTargets = [];
        if (this.onMoveAttempt) {
          this.onMoveAttempt(from + to + promo);
        }
      });
    });
  }
}
