/**
 * Pure JavaScript Chess Engine for Chess Tutorial App
 * Supports FEN parsing/serialization, full legal move generation,
 * check, checkmate, stalemate, castling, en passant, promotion, SAN & UCI.
 */

export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
export const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

export function squareToCoords(sq) {
  const file = sq.charCodeAt(0) - 97; // 'a' = 0
  const rank = 8 - parseInt(sq[1], 10); // '8' = 0, '1' = 7
  return { r: rank, c: file };
}

export function coordsToSquare(r, c) {
  if (r < 0 || r > 7 || c < 0 || c > 7) return null;
  return FILES[c] + (8 - r);
}

export function pieceColor(p) {
  if (!p) return null;
  return p === p.toUpperCase() ? 'w' : 'b';
}

export function pieceType(p) {
  if (!p) return null;
  return p.toLowerCase();
}

export class ChessEngine {
  constructor(fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1') {
    this.load(fen);
  }

  load(fen) {
    const parts = fen.trim().split(/\s+/);
    const rows = parts[0].split('/');
    if (rows.length !== 8) throw new Error(`Invalid FEN: ${fen}`);

    this.board = Array.from({ length: 8 }, () => Array(8).fill(null));
    for (let r = 0; r < 8; r++) {
      let c = 0;
      for (const ch of rows[r]) {
        if (ch >= '1' && ch <= '8') {
          c += parseInt(ch, 10);
        } else {
          this.board[r][c] = ch;
          c++;
        }
      }
      if (c !== 8) throw new Error(`Invalid FEN row ${r}: ${fen}`);
    }

    this.turn = parts[1] || 'w';
    this.castling = parts[2] || '-';
    this.enPassant = parts[3] && parts[3] !== '-' ? parts[3] : null;
    this.halfmove = parseInt(parts[4] || '0', 10);
    this.fullmove = parseInt(parts[5] || '1', 10);
    this.history = [];
  }

  fen() {
    const rows = [];
    for (let r = 0; r < 8; r++) {
      let row = '';
      let empty = 0;
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (!p) {
          empty++;
        } else {
          if (empty > 0) {
            row += empty;
            empty = 0;
          }
          row += p;
        }
      }
      if (empty > 0) row += empty;
      rows.push(row);
    }
    return [
      rows.join('/'),
      this.turn,
      this.castling || '-',
      this.enPassant || '-',
      this.halfmove,
      this.fullmove,
    ].join(' ');
  }

  clone() {
    const copy = new ChessEngine(this.fen());
    return copy;
  }

  get(sq) {
    const { r, c } = squareToCoords(sq);
    if (r < 0 || r > 7 || c < 0 || c > 7) return null;
    return this.board[r][c];
  }

  findKing(color) {
    const target = color === 'w' ? 'K' : 'k';
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (this.board[r][c] === target) return { r, c };
      }
    }
    return null;
  }

  isSquareAttacked(r, c, byColor) {
    // Pawns
    const pawnDir = byColor === 'w' ? 1 : -1;
    const enemyPawn = byColor === 'w' ? 'P' : 'p';
    for (const dc of [-1, 1]) {
      const pr = r + pawnDir;
      const pc = c + dc;
      if (pr >= 0 && pr < 8 && pc >= 0 && pc < 8 && this.board[pr][pc] === enemyPawn) {
        return true;
      }
    }

    // Knights
    const enemyKnight = byColor === 'w' ? 'N' : 'n';
    const knightOffsets = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1],
    ];
    for (const [dr, dc] of knightOffsets) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && this.board[nr][nc] === enemyKnight) {
        return true;
      }
    }

    // King
    const enemyKing = byColor === 'w' ? 'K' : 'k';
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const kr = r + dr, kc = c + dc;
        if (kr >= 0 && kr < 8 && kc >= 0 && kc < 8 && this.board[kr][kc] === enemyKing) {
          return true;
        }
      }
    }

    // Orthogonal (Rook / Queen)
    const enemyRook = byColor === 'w' ? 'R' : 'r';
    const enemyQueen = byColor === 'w' ? 'Q' : 'q';
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      let nr = r + dr, nc = c + dc;
      while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        const p = this.board[nr][nc];
        if (p) {
          if (p === enemyRook || p === enemyQueen) return true;
          break;
        }
        nr += dr;
        nc += dc;
      }
    }

    // Diagonal (Bishop / Queen)
    const enemyBishop = byColor === 'w' ? 'B' : 'b';
    for (const [dr, dc] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
      let nr = r + dr, nc = c + dc;
      while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
        const p = this.board[nr][nc];
        if (p) {
          if (p === enemyBishop || p === enemyQueen) return true;
          break;
        }
        nr += dr;
        nc += dc;
      }
    }

    return false;
  }

  inCheck(color = this.turn) {
    const king = this.findKing(color);
    if (!king) return false;
    const opp = color === 'w' ? 'b' : 'w';
    return this.isSquareAttacked(king.r, king.c, opp);
  }

  generatePseudoMoves(color = this.turn) {
    const moves = [];
    const opp = color === 'w' ? 'b' : 'w';

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (!p || pieceColor(p) !== color) continue;
        const type = pieceType(p);
        const from = coordsToSquare(r, c);

        if (type === 'p') {
          const dir = color === 'w' ? -1 : 1;
          const startRank = color === 'w' ? 6 : 1;
          const promoRank = color === 'w' ? 0 : 7;

          const r1 = r + dir;
          if (r1 >= 0 && r1 < 8 && !this.board[r1][c]) {
            if (r1 === promoRank) {
              for (const promo of ['q', 'r', 'b', 'n']) {
                moves.push({ from, to: coordsToSquare(r1, c), piece: p, promotion: promo });
              }
            } else {
              moves.push({ from, to: coordsToSquare(r1, c), piece: p });
              const r2 = r + 2 * dir;
              if (r === startRank && !this.board[r2][c]) {
                moves.push({ from, to: coordsToSquare(r2, c), piece: p, doublePush: true });
              }
            }
          }

          for (const dc of [-1, 1]) {
            const nc = c + dc;
            if (r1 < 0 || r1 > 7 || nc < 0 || nc > 7) continue;
            const target = this.board[r1][nc];
            const toSq = coordsToSquare(r1, nc);
            if (target && pieceColor(target) === opp) {
              if (r1 === promoRank) {
                for (const promo of ['q', 'r', 'b', 'n']) {
                  moves.push({ from, to: toSq, piece: p, captured: target, promotion: promo });
                }
              } else {
                moves.push({ from, to: toSq, piece: p, captured: target });
              }
            } else if (this.enPassant && toSq === this.enPassant) {
              moves.push({
                from,
                to: toSq,
                piece: p,
                captured: color === 'w' ? 'p' : 'P',
                enPassant: true,
              });
            }
          }
        } else if (type === 'n') {
          for (const [dr, dc] of [
            [-2, -1], [-2, 1], [-1, -2], [-1, 2],
            [1, -2], [1, 2], [2, -1], [2, 1],
          ]) {
            const nr = r + dr, nc = c + dc;
            if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;
            const target = this.board[nr][nc];
            if (!target || pieceColor(target) === opp) {
              moves.push({ from, to: coordsToSquare(nr, nc), piece: p, captured: target || undefined });
            }
          }
        } else if (type === 'k') {
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              const nr = r + dr, nc = c + dc;
              if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;
              const target = this.board[nr][nc];
              if (!target || pieceColor(target) === opp) {
                moves.push({ from, to: coordsToSquare(nr, nc), piece: p, captured: target || undefined });
              }
            }
          }
          // Castling
          if (color === 'w' && r === 7 && c === 4 && !this.inCheck('w')) {
            if (
              this.castling.includes('K') &&
              !this.board[7][5] && !this.board[7][6] &&
              this.board[7][7] === 'R' &&
              !this.isSquareAttacked(7, 5, 'b') &&
              !this.isSquareAttacked(7, 6, 'b')
            ) {
              moves.push({ from: 'e1', to: 'g1', piece: p, castle: 'K' });
            }
            if (
              this.castling.includes('Q') &&
              !this.board[7][3] && !this.board[7][2] && !this.board[7][1] &&
              this.board[7][0] === 'R' &&
              !this.isSquareAttacked(7, 3, 'b') &&
              !this.isSquareAttacked(7, 2, 'b')
            ) {
              moves.push({ from: 'e1', to: 'c1', piece: p, castle: 'Q' });
            }
          } else if (color === 'b' && r === 0 && c === 4 && !this.inCheck('b')) {
            if (
              this.castling.includes('k') &&
              !this.board[0][5] && !this.board[0][6] &&
              this.board[0][7] === 'r' &&
              !this.isSquareAttacked(0, 5, 'w') &&
              !this.isSquareAttacked(0, 6, 'w')
            ) {
              moves.push({ from: 'e8', to: 'g8', piece: p, castle: 'k' });
            }
            if (
              this.castling.includes('q') &&
              !this.board[0][3] && !this.board[0][2] && !this.board[0][1] &&
              this.board[0][0] === 'r' &&
              !this.isSquareAttacked(0, 3, 'w') &&
              !this.isSquareAttacked(0, 2, 'w')
            ) {
              moves.push({ from: 'e8', to: 'c8', piece: p, castle: 'q' });
            }
          }
        } else {
          const dirs =
            type === 'r'
              ? [[-1, 0], [1, 0], [0, -1], [0, 1]]
              : type === 'b'
              ? [[-1, -1], [-1, 1], [1, -1], [1, 1]]
              : [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]];

          for (const [dr, dc] of dirs) {
            let nr = r + dr, nc = c + dc;
            while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
              const target = this.board[nr][nc];
              if (!target) {
                moves.push({ from, to: coordsToSquare(nr, nc), piece: p });
              } else {
                if (pieceColor(target) === opp) {
                  moves.push({ from, to: coordsToSquare(nr, nc), piece: p, captured: target });
                }
                break;
              }
              nr += dr;
              nc += dc;
            }
          }
        }
      }
    }
    return moves;
  }

  applyMoveRaw(move) {
    const f = squareToCoords(move.from);
    const t = squareToCoords(move.to);
    const movingPiece = this.board[f.r][f.c];
    const color = pieceColor(movingPiece);

    this.board[f.r][f.c] = null;
    if (move.enPassant) {
      const capRow = color === 'w' ? t.r + 1 : t.r - 1;
      this.board[capRow][t.c] = null;
    }

    if (move.promotion) {
      this.board[t.r][t.c] = color === 'w' ? move.promotion.toUpperCase() : move.promotion.toLowerCase();
    } else {
      this.board[t.r][t.c] = movingPiece;
    }

    if (move.castle === 'K') {
      this.board[7][7] = null;
      this.board[7][5] = 'R';
    } else if (move.castle === 'Q') {
      this.board[7][0] = null;
      this.board[7][3] = 'R';
    } else if (move.castle === 'k') {
      this.board[0][7] = null;
      this.board[0][5] = 'r';
    } else if (move.castle === 'q') {
      this.board[0][0] = null;
      this.board[0][3] = 'r';
    }

    // Update castling rights
    let castling = this.castling;
    if (movingPiece === 'K') castling = castling.replace(/[KQ]/g, '');
    if (movingPiece === 'k') castling = castling.replace(/[kq]/g, '');
    if (move.from === 'a1' || move.to === 'a1') castling = castling.replace('Q', '');
    if (move.from === 'h1' || move.to === 'h1') castling = castling.replace('K', '');
    if (move.from === 'a8' || move.to === 'a8') castling = castling.replace('q', '');
    if (move.from === 'h8' || move.to === 'h8') castling = castling.replace('k', '');
    this.castling = castling || '-';

    // En passant square
    if (move.doublePush) {
      const epRow = (f.r + t.r) / 2;
      this.enPassant = coordsToSquare(epRow, f.c);
    } else {
      this.enPassant = null;
    }

    if (pieceType(movingPiece) === 'p' || move.captured) {
      this.halfmove = 0;
    } else {
      this.halfmove++;
    }

    if (color === 'b') this.fullmove++;
    this.turn = color === 'w' ? 'b' : 'w';
  }

  legalMoves(fromSquare = null) {
    const pseudo = this.generatePseudoMoves(this.turn);
    const legal = [];
    for (const m of pseudo) {
      if (fromSquare && m.from !== fromSquare) continue;
      const copy = this.clone();
      copy.applyMoveRaw(m);
      if (!copy.inCheck(this.turn)) {
        legal.push(m);
      }
    }
    return legal;
  }

  moveToSan(move, allLegal = null) {
    if (move.castle === 'K' || move.castle === 'k') return 'O-O';
    if (move.castle === 'Q' || move.castle === 'q') return 'O-O-O';

    const type = pieceType(move.piece);
    let san = '';

    if (type === 'p') {
      if (move.captured) san += move.from[0] + 'x';
      san += move.to;
      if (move.promotion) san += '=' + move.promotion.toUpperCase();
    } else {
      san += type.toUpperCase();
      const legal = allLegal || this.legalMoves();
      const others = legal.filter(
        (m) => m.from !== move.from && m.to === move.to && m.piece === move.piece
      );
      if (others.length > 0) {
        const sameFile = others.some((m) => m.from[0] === move.from[0]);
        const sameRank = others.some((m) => m.from[1] === move.from[1]);
        if (!sameFile) san += move.from[0];
        else if (!sameRank) san += move.from[1];
        else san += move.from;
      }
      if (move.captured) san += 'x';
      san += move.to;
    }

    const after = this.clone();
    after.applyMoveRaw(move);
    if (after.inCheck(after.turn)) {
      const oppMoves = after.legalMoves();
      san += oppMoves.length === 0 ? '#' : '+';
    }
    return san;
  }

  moveUci(uci) {
    const clean = uci.trim().toLowerCase();
    const from = clean.slice(0, 2);
    const to = clean.slice(2, 4);
    const promo = clean.length > 4 ? clean[4] : undefined;

    const legal = this.legalMoves(from);
    const found = legal.find(
      (m) => m.to === to && (promo ? m.promotion === promo : !m.promotion || m.promotion === 'q')
    );
    if (!found) return null;

    const san = this.moveToSan(found, this.legalMoves());
    const prevFen = this.fen();
    this.applyMoveRaw(found);
    const record = { ...found, uci: found.from + found.to + (found.promotion || ''), san, prevFen };
    this.history.push(record);
    return record;
  }

  isCheckmate() {
    return this.inCheck(this.turn) && this.legalMoves().length === 0;
  }

  isStalemate() {
    return !this.inCheck(this.turn) && this.legalMoves().length === 0;
  }

  isInsufficientMaterial() {
    const pieces = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = this.board[r][c];
        if (p && pieceType(p) !== 'k') pieces.push({ p, r, c });
      }
    }
    if (pieces.length === 0) return true;
    if (pieces.length === 1 && ['b', 'n'].includes(pieceType(pieces[0].p))) return true;
    return false;
  }
}
