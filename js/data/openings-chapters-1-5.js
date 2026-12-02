/**
 * Opening Theories — Chapters 1 to 5
 * Each chapter includes Principles, Thought Process, Common Mistakes,
 * Interactive Worked Examples, and 6 Practice Exercises with move-by-move commentary.
 */

export const OPENINGS_CHAPTERS_1_5 = [
  // =========================================================================
  // CHAPTER 1: Core Opening Principles
  // =========================================================================
  {
    id: 'openings-ch1',
    number: 1,
    title: 'Core Opening Principles',
    subtitle: 'Control the center, develop minor pieces rapidly, and get your king to safety.',
    difficulty: 'Fundamental',
    principles: [
      {
        title: 'Fight for the Center Immediately',
        explanation:
          'The four central squares—e4, d4, e5, and d5—are the crossroads of the chessboard. Pieces placed in or aimed at the center control far more squares and can switch to either wing in a single move. Claim central space early with pawns and support them with pieces.',
        keyTakeaway: 'Control e4, d4, e5, and d5 first—central space fuels every later attack.',
      },
      {
        title: 'Develop Every Piece Once Before Attacking',
        explanation:
          'Bring out your knights and bishops toward the center before moving the same piece twice or launching a premature queen raid. Knights generally come out before bishops because their ideal squares (f3/c3 or f6/c6) are immediately clear.',
        keyTakeaway: 'Develop knights and bishops swiftly—avoid moving the same piece twice in the opening.',
      },
      {
        title: 'Castle Early and Connect Your Rooks',
        explanation:
          'A king left in the center becomes a magnet for checks and pins as central files open. Castling early tucks your king behind a pawn shield and activates a rook toward the center in one tempo. Once your queen steps off the back rank, your rooks are connected and the opening is complete.',
        keyTakeaway: 'Castle within the first 7–10 moves and connect your rooks.',
      },
    ],
    thoughtProcess: [
      'Can I stake a claim in the center with a pawn (e4/d4 or e5/d5) or challenge my opponent’s center?',
      'Which minor piece (knight or bishop) is still sitting on its starting square?',
      'Does my chosen move develop a new piece toward the center without blocking other pieces?',
      'Is my king ready to castle safely, or am I leaving it exposed in the center?',
      'Before playing a quiet developing move, check if my opponent is threatening a capture or fork.',
    ],
    commonMistakes: [
      'Bringing the queen out on moves 2–4 where enemy minor pieces can chase it while developing with tempo.',
      'Pushing too many flank pawns (a3, h3, a6, h6) instead of developing knights and bishops.',
      'Moving the same developed piece multiple times while your rooks and remaining minor pieces sleep on the back rank.',
    ],
    examples: [
      {
        title: 'Model Classical Development: Center, Pieces, Castling',
        summary:
          'Watch how White follows all three golden opening rules—claiming the center, developing knights before bishops, and castling early while connecting the rooks.',
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'From the starting position, White’s goals are simple: occupy the center, develop knights and bishops toward the center, and castle early.',
            highlights: [
              { square: 'e4', color: 'green' },
              { square: 'd4', color: 'green' },
              { square: 'e5', color: 'blue' },
              { square: 'd5', color: 'blue' },
            ],
            arrows: [],
          },
          {
            move: 'e2e4',
            commentary:
              '1. e4! White immediately occupies the center, controls d5 and f5, and opens diagonals for both the queen and the f1-bishop.',
            highlights: [{ square: 'e4', color: 'green' }],
            arrows: [
              { from: 'e4', to: 'd5', color: 'green' },
              { from: 'e4', to: 'f5', color: 'green' },
            ],
          },
          {
            move: 'e7e5',
            commentary:
              '1... e5. Black mirrors White’s central claim, fighting equally for d4 and f4.',
            highlights: [{ square: 'e5', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'g1f3',
            commentary:
              '2. Nf3! Developing a knight toward the center while immediately attacking Black’s e5 pawn. Notice how this also clears the kingside for castling.',
            highlights: [{ square: 'f3', color: 'green' }],
            arrows: [{ from: 'f3', to: 'e5', color: 'green' }],
          },
          {
            move: 'b8c6',
            commentary:
              '2... Nc6. Black defends e5 while developing a new piece toward the center—never defend passively if you can defend by developing!',
            highlights: [{ square: 'c6', color: 'amber' }],
            arrows: [{ from: 'c6', to: 'e5', color: 'blue' }],
          },
          {
            move: 'f1c4',
            commentary:
              '3. Bc4! The bishop develops to an active diagonal aiming directly at f7, the weakest square in Black’s camp (defended only by the king).',
            highlights: [
              { square: 'c4', color: 'green' },
              { square: 'f7', color: 'amber' },
            ],
            arrows: [{ from: 'c4', to: 'f7', color: 'green' }],
          },
          {
            move: 'f8c5',
            commentary:
              '3... Bc5. Black develops actively as well, preparing kingside castling.',
            highlights: [{ square: 'c5', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'e1g1',
            commentary:
              '4. O-O! White castles early, tucking the king safely behind three pawns and activating the f1-rook toward the center. A textbook opening start!',
            highlights: [
              { square: 'g1', color: 'green' },
              { square: 'f1', color: 'green' },
            ],
            arrows: [],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'op-ch1-ex1',
        title: 'Claim the Full Center',
        prompt: 'White to move. Black played the passive 1...a6 instead of fighting for the center. Seize the full center immediately!',
        goal: 'Occupy the Center',
        fen: 'rnbqkbnr/1ppppppp/p7/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        orientation: 'w',
        hint: 'When your opponent lets you put two pawns side by side in the center (e4 and d4), take the gift!',
        steps: [
          {
            accept: ['d2d4'],
            correctComment:
              '2. d4! With pawns on e4 and d4, White controls c5, d5, e5, and f5 and opens diagonals for both bishops.',
            highlights: [
              { square: 'd4', color: 'green' },
              { square: 'e4', color: 'green' },
            ],
            arrows: [
              { from: 'd4', to: 'c5', color: 'green' },
              { from: 'd4', to: 'e5', color: 'green' },
            ],
            wrongMoves: {
              a2a4: 'Don’t copy flank pawn moves—take the full center with 2. d4!',
              d1h5: 'Don’t bring the queen out early; build a dominant pawn center with 2. d4 first.',
            },
            defaultWrongComment: 'Punish Black’s slow flank move by placing a second pawn in the center with d4.',
          },
        ],
      },
      {
        id: 'op-ch1-ex2',
        title: 'Defend by Developing',
        prompt: 'Black to move. White just played 2. Nf3 attacking your e5 pawn. Defend e5 with the most natural developing move.',
        goal: 'Develop & Defend',
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
        orientation: 'b',
        hint: 'Avoid blocking your bishops or moving your queen early. Which knight can defend e5 while jumping toward the center?',
        steps: [
          {
            accept: ['b8c6'],
            correctComment:
              '2... Nc6! The ideal developing move: it defends e5, controls d4, and leaves both bishops completely unobstructed.',
            highlights: [{ square: 'c6', color: 'green' }],
            arrows: [{ from: 'c6', to: 'e5', color: 'green' }],
            wrongMoves: {
              f7f6: '2... f6? weakens your king’s diagonal (e8-h5) and blocks your g8-knight from f6!',
              d8f6: '2... Qf6? brings the queen out too early and steals the f6 square from your knight.',
              f8d6: '2... Bd6? blocks your own d-pawn, trapping the c8-bishop behind it.',
            },
            defaultWrongComment: 'Develop your queenside knight to c6—it defends e5 cleanly without blocking any piece.',
          },
        ],
      },
      {
        id: 'op-ch1-ex3',
        title: 'Punish an Early Queen Raid',
        prompt: 'Black to move. White greedily played 2. Qh5? eyeing e5 and f7. Defend e5 while developing a piece!',
        goal: 'Defend with Tempo',
        fen: 'rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2',
        orientation: 'b',
        hint: 'Do NOT play ...g6?? right away—White would take on e5 with check and win your h8-rook! First defend e5 with a developing move.',
        steps: [
          {
            accept: ['b8c6'],
            correctComment:
              '2... Nc6! First defend e5 cleanly. Now if White plays 3. Bc4, you can play 3... g6 or 3... Qe7, and soon chase the queen with ...Nf6!',
            highlights: [{ square: 'c6', color: 'green' }],
            arrows: [{ from: 'c6', to: 'e5', color: 'green' }],
            wrongMoves: {
              g7g6: '2... g6?? is a famous blunder! White plays 3. Qxe5+ forking your king and your h8-rook!',
              d8e7: '2... Qe7 defends e5, but it blocks your f8-bishop. 2... Nc6 is much better development.',
            },
            defaultWrongComment: 'First protect the e5 pawn with a developing move (Nc6) before chasing the queen.',
          },
        ],
      },
      {
        id: 'op-ch1-ex4',
        title: 'Knight Before Bishop — Centralize!',
        prompt: 'White to move. Develop a kingside piece toward the center to prepare castling and pressure e5.',
        goal: 'Develop Kingside',
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 2 3',
        orientation: 'w',
        hint: 'Bring your kingside knight to its most natural central-controlling square so your king is ready to castle next move.',
        steps: [
          {
            accept: ['g1f3'],
            correctComment:
              '3. Nf3! The knight controls d4 and e5, prevents ...Qh4, and clears the back rank so White can castle on the very next move.',
            highlights: [{ square: 'f3', color: 'green' }],
            arrows: [
              { from: 'f3', to: 'e5', color: 'green' },
              { from: 'f3', to: 'd4', color: 'green' },
            ],
            wrongMoves: {
              g1h3: 'A knight on the rim is dim! Put the knight on f3 where it controls the center.',
              d1h5: 'Don’t rush with the queen—develop your knight to f3 and prepare castling.',
            },
            defaultWrongComment: 'Develop your g1-knight to its ideal central-controlling square f3.',
          },
        ],
      },
      {
        id: 'op-ch1-ex5',
        title: 'Tuck Your King to Safety',
        prompt: 'White to move. Your kingside pieces are developed and Black’s pieces are aiming at the center. Complete your king safety!',
        goal: 'Castle Kingside',
        fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq - 4 5',
        orientation: 'w',
        hint: 'Both the knight and bishop have cleared the f1 and g1 squares. Use your special move to protect the king and activate the rook!',
        steps: [
          {
            accept: ['e1g1'],
            correctComment:
              '5. O-O! Your king is safely tucked behind the f2-g2-h2 pawn shield and your rook is ready to join the e-file.',
            highlights: [
              { square: 'g1', color: 'green' },
              { square: 'f1', color: 'green' },
            ],
            arrows: [],
            wrongMoves: {
              c1g5: 'Bg5 is playable, but castling first secures your king before committing the c1-bishop.',
            },
            defaultWrongComment: 'Castle kingside (e1 → g1) to secure your king and bring the rook toward the center.',
          },
        ],
      },
      {
        id: 'op-ch1-ex6',
        title: 'Connect the Rooks & Finish Development',
        prompt: 'White to move. Only your c1-bishop and queen are still on the back rank. Develop the last minor piece to an active square.',
        goal: 'Finish Minor Piece Development',
        fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7',
        orientation: 'w',
        hint: 'Look at your c1-bishop. Developing it to e3 (challenging Black’s strong c5-bishop) or g5 (pinning the f6-knight) brings your last minor piece into play.',
        steps: [
          {
            accept: ['c1e3', 'c1g5'],
            correctComment:
              'Great! Your last minor piece enters the game with purpose, and now your rooks are just one queen move away from being connected.',
            highlights: [{ square: 'c1', color: 'blue' }],
            arrows: [
              { from: 'c1', to: 'e3', color: 'green' },
              { from: 'c1', to: 'g5', color: 'green' },
            ],
            wrongMoves: {
              h2h3: 'Avoid slow wing pawn moves when your c1-bishop is still undeveloped.',
            },
            defaultWrongComment: 'Develop your last sleeping minor piece—the c1-bishop—to e3 or g5.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 2: Open Games (1.e4 e5) — Italian & Two Knights
  // =========================================================================
  {
    id: 'openings-ch2',
    number: 2,
    title: 'Open Games: Italian & Two Knights',
    subtitle: 'Master classical 1.e4 e5 battles, targeting f7 and striking the center with c3 and d4.',
    difficulty: 'Fundamental',
    principles: [
      {
        title: 'The Italian Bishop Targets f7',
        explanation:
          'After 1.e4 e5 2.Nf3 Nc6 3.Bc4, White’s bishop slices directly toward f7—the only pawn near Black’s king defended solely by the king itself. Even if f7 isn’t captured directly, this diagonal creates constant tactical pressure and forces Black to play accurately.',
        keyTakeaway: 'Bc4 pressures f7 and prepares rapid castling.',
      },
      {
        title: 'The Classic c3 + d4 Center Build',
        explanation:
          'In the Giuoco Piano (3...Bc5), White’s thematic plan is to play c3 followed by d4, building a broad pawn center with tempo against Black’s c5-bishop. Alternatively, White can play d3 (Giuoco Pianissimo) for a slower, rock-solid buildup before breaking in the center.',
        keyTakeaway: 'Use c3 to prepare a strong d4 push in the Italian Game.',
      },
      {
        title: 'Meet Flank Threats with Central Counterplay',
        explanation:
          'In the Two Knights Defense (3...Nf6 4.Ng5), White attacks f7 immediately, but has moved the same knight twice. Black must NOT defend passively—instead Black counterstrikes in the center with 4...d5! sacrificing a pawn to gain massive piece activity.',
        keyTakeaway: 'Against premature attacks like 4.Ng5, strike back in the center with ...d5!',
      },
    ],
    thoughtProcess: [
      'After 1.e4 e5 2.Nf3 Nc6 3.Bc4, notice whether Black chooses 3...Bc5 (Italian) or 3...Nf6 (Two Knights).',
      'Always keep an eye on the vulnerable f7 (and f2) squares along the a2-g8 and a7-g1 diagonals.',
      'Before playing d4, make sure the d4 square is supported (usually by c3 and Nf3).',
      'If your opponent breaks opening principles to attack f7 early, look for a central pawn break (...d5) to open lines.',
      'Watch out for the ...Nxe4 / d5 center-fork trick whenever your bishop is on c4 and knight on f3.',
    ],
    commonMistakes: [
      'Playing 4.d4 immediately without c3 when Black can simply trade and equalize comfortably.',
      'Falling into the Fried Liver trap (1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5?? 6.Nxf7!).',
      'Forgetting to give the c4-bishop a retreat square (b3) when Black prepares ...Na5 or ...d5.',
    ],
    examples: [
      {
        title: 'The Classic Italian Center Strike (c3 + d4)',
        summary:
          'See how White prepares c3 and d4 in the Giuoco Piano to seize central space and open lines with tempo.',
        fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'We have reached the Giuoco Piano (1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5). White wants to build a powerful pawn center with d4, gaining tempo on Black’s c5-bishop.',
            highlights: [
              { square: 'c3', color: 'green' },
              { square: 'd4', color: 'blue' },
            ],
            arrows: [{ from: 'c2', to: 'c3', color: 'green' }],
          },
          {
            move: 'c2c3',
            commentary:
              '4. c3! This prepares d4 so that after ...exd4 White can recapture cxd4 with two pawns side by side in the center.',
            highlights: [{ square: 'c3', color: 'green' }],
            arrows: [{ from: 'd2', to: 'd4', color: 'blue' }],
          },
          {
            move: 'g8f6',
            commentary:
              '4... Nf6. Black develops naturally and counterattacks White’s e4 pawn.',
            highlights: [{ square: 'f6', color: 'amber' }],
            arrows: [{ from: 'f6', to: 'e4', color: 'amber' }],
          },
          {
            move: 'd2d4',
            commentary:
              '5. d4! White strikes the center right away, attacking the c5-bishop and challenging e5.',
            highlights: [{ square: 'd4', color: 'green' }],
            arrows: [
              { from: 'd4', to: 'c5', color: 'green' },
              { from: 'd4', to: 'e5', color: 'green' },
            ],
          },
          {
            move: 'e5d4',
            commentary:
              '5... exd4. Black must capture, otherwise White wins a piece or dominates the center completely.',
            highlights: [{ square: 'd4', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'c3d4',
            commentary:
              '6. cxd4! White now has a classic central pawn duo on d4 and e4, and Black’s bishop is forced to retreat with check.',
            highlights: [
              { square: 'd4', color: 'green' },
              { square: 'e4', color: 'green' },
            ],
            arrows: [{ from: 'd4', to: 'c5', color: 'green' }],
          },
          {
            move: 'c5b4',
            commentary:
              '6... Bb4+. Black checks to gain time to strike back at White’s e4 pawn.',
            highlights: [{ square: 'b4', color: 'amber' }],
            arrows: [{ from: 'b4', to: 'e1', color: 'amber' }],
          },
          {
            move: 'c1d2',
            commentary:
              '7. Bd2! Blocking the check while developing a piece. White maintains strong central presence and rapid piece activity.',
            highlights: [{ square: 'd2', color: 'green' }],
            arrows: [],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'op-ch2-ex1',
        title: 'Launch the Italian Game',
        prompt: 'White to move. After 1.e4 e5 2.Nf3 Nc6, develop your light-squared bishop to its classic Italian square targeting f7.',
        goal: 'Play the Italian Bishop',
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
        orientation: 'w',
        hint: 'Put the f1-bishop on the a2-g8 diagonal pointing straight at Black’s weakest pawn on f7.',
        steps: [
          {
            accept: ['f1c4'],
            correctComment:
              '3. Bc4! The Italian Game. The bishop eyes f7, controls d5, and prepares early castling.',
            highlights: [
              { square: 'c4', color: 'green' },
              { square: 'f7', color: 'amber' },
            ],
            arrows: [{ from: 'c4', to: 'f7', color: 'green' }],
            wrongMoves: {
              f1d3: 'Bd3 blocks your own d-pawn and traps the c1-bishop!',
            },
            defaultWrongComment: 'Develop the f1-bishop to c4 to target f7 and control the center.',
          },
        ],
      },
      {
        id: 'op-ch2-ex2',
        title: 'Prepare the d4 Pawn Break',
        prompt: 'White to move in the Giuoco Piano. Prepare to build a full pawn center with d4 on the next move.',
        goal: 'Prepare d4',
        fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
        orientation: 'w',
        hint: 'Which pawn move supports the d4 square so you can recapture with a pawn after ...exd4?',
        steps: [
          {
            accept: ['c2c3'],
            correctComment:
              '4. c3! Now White is ready to push d4 and recapture cxd4, establishing a commanding central pawn duo.',
            highlights: [{ square: 'c3', color: 'green' }],
            arrows: [{ from: 'd2', to: 'd4', color: 'blue' }],
            wrongMoves: {
              b1c3: 'Nc3 is playable, but it blocks the c-pawn so you can’t support d4 with c3.',
            },
            defaultWrongComment: 'Play c3 to support the upcoming d4 central strike.',
          },
        ],
      },
      {
        id: 'op-ch2-ex3',
        title: 'Counter the Ng5 Attack on f7',
        prompt: 'Black to move. White played 4. Ng5 attacking f7 twice. Block the bishop’s diagonal and strike the center immediately!',
        goal: 'Block & Counterstrike',
        fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4',
        orientation: 'b',
        hint: 'Only one pawn move simultaneously blocks the c4-bishop’s view of f7 AND attacks the center!',
        steps: [
          {
            accept: ['d7d5'],
            correctComment:
              '4... d5! The only strong defense. It slams the door on the c4-bishop and fights for the center immediately.',
            highlights: [{ square: 'd5', color: 'green' }],
            arrows: [{ from: 'd5', to: 'c4', color: 'green' }],
            wrongMoves: {
              d8e7: '4... Qe7 allows 5. Bxf7+ Kd8, losing castling rights and a pawn!',
            },
            defaultWrongComment: 'Push your d-pawn to d5 to block the a2-g8 diagonal and counterattack!',
          },
        ],
      },
      {
        id: 'op-ch2-ex4',
        title: 'Avoid the Fried Liver Blunder',
        prompt: 'Black to move after 4...d5 5.exd5. Do NOT recapture with the knight (5...Nxd5?? allows 6.Nxf7!). Find the sharp main-line counterattack against the c4-bishop!',
        goal: 'Counterattack with Tempo',
        fen: 'r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5',
        orientation: 'b',
        hint: 'Jump your c6-knight to the edge to attack White’s dangerous c4-bishop immediately!',
        steps: [
          {
            accept: ['c6a5'],
            correctComment:
              '5... Na5! The Polerio Defense. Black attacks the c4-bishop immediately, sidestepping the Fried Liver and seizing active piece play.',
            highlights: [{ square: 'a5', color: 'green' }],
            arrows: [{ from: 'a5', to: 'c4', color: 'green' }],
            wrongMoves: {
              f6d5: '5... Nxd5?? walks straight into 6. Nxf7! Kxf7 7. Qf3+ with a crushing Fried Liver attack!',
            },
            defaultWrongComment: 'Counterattack the c4-bishop with 5... Na5 instead of taking on d5!',
          },
        ],
      },
      {
        id: 'op-ch2-ex5',
        title: 'The Center Fork Trick',
        prompt: 'Black to move. White played carelessly without protecting e4. Win back the center with the classic ...Nxe4 and ...d5 fork!',
        goal: 'Execute the Center Fork',
        fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 5 4',
        orientation: 'b',
        hint: 'Capture the undefended e4 pawn! If White takes your knight with Nxe4, you fork the knight and bishop with ...d5.',
        steps: [
          {
            accept: ['f6e4'],
            correctComment:
              '4... Nxe4! Now if White plays 5. Nxe4, Black follows up with 5... d5! forking the e4-knight and c4-bishop.',
            highlights: [{ square: 'e4', color: 'green' }],
            arrows: [{ from: 'd7', to: 'd5', color: 'blue' }],
            reply: {
              uci: 'c3e4',
              commentary: 'White captures 5. Nxe4. Now spring the fork!',
            },
            defaultWrongComment: 'Take the undefended e4 pawn with your f6-knight to set up the ...d5 fork!',
          },
          {
            accept: ['d7d5'],
            correctComment:
              '5... d5! Forking both the e4-knight and the c4-bishop. Black recovers the piece immediately with a great center!',
            highlights: [{ square: 'd5', color: 'green' }],
            arrows: [
              { from: 'd5', to: 'c4', color: 'green' },
              { from: 'd5', to: 'e4', color: 'green' },
            ],
            defaultWrongComment: 'Push d5 to fork White’s knight on e4 and bishop on c4!',
          },
        ],
      },
      {
        id: 'op-ch2-ex6',
        title: 'Preserve the Italian Bishop',
        prompt: 'White to move. Black just played ...Na5 threatening to trade off your prized Italian bishop. Give it a safe retreat on the a2-g8 diagonal!',
        goal: 'Save the Bishop',
        fen: 'r1bq1rk1/ppp2ppp/3p1n2/n1b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 1 7',
        orientation: 'w',
        hint: 'Retreat the c4-bishop to b3 (or b5+ followed by a4) so it stays alive on its strong diagonal.',
        steps: [
          {
            accept: ['c4b3', 'c4b5'],
            correctComment:
              'Smart! Keeping your light-squared bishop alive preserves its pressure on the a2-g8 diagonal and avoids giving Black the bishop pair.',
            highlights: [{ square: 'b3', color: 'green' }],
            arrows: [{ from: 'b3', to: 'f7', color: 'green' }],
            wrongMoves: {
              b2b4: 'Wait—b4?? hangs the c4-bishop to ...Nxc4!',
            },
            defaultWrongComment: 'Retreat your c4-bishop to b3 (or check on b5) so Black cannot capture it.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 3: The Ruy Lopez (Spanish Opening)
  // =========================================================================
  {
    id: 'openings-ch3',
    number: 3,
    title: 'The Ruy Lopez (Spanish Opening)',
    subtitle: 'Apply lasting central pressure with 3.Bb5, castle early, and build the Re1 + c3 + d4 plan.',
    difficulty: 'Fundamental',
    principles: [
      {
        title: 'Indirect Pressure on the e5 Pawn',
        explanation:
          'After 1.e4 e5 2.Nf3 Nc6 3.Bb5, White attacks the defender of Black’s e5 pawn. White isn’t threatening to win e5 right away (because of ...Qd4), but the pin and long-term pressure force Black to spend moves defending the center.',
        keyTakeaway: 'Bb5 pressures e5 indirectly by attacking its defender on c6.',
      },
      {
        title: 'The Morphy Defense (...a6) and Ba4',
        explanation:
          'Black’s most popular response is 3...a6, asking the bishop a question immediately. White usually retreats 4.Ba4 (keeping the pressure alive) rather than trading on c6 too early. Later, if Black plays ...b5, the bishop tucks safely onto b3.',
        keyTakeaway: 'Retreat Ba4 to preserve tension; tuck to b3 if challenged by ...b5.',
      },
      {
        title: 'The Classic Spanish Plan: O-O, Re1, c3, d4',
        explanation:
          'White’s strategic blueprint in the Closed Ruy Lopez is remarkably clear: castle kingside, defend e4 with Re1, play c3 to prepare d4 and give the bishop an escape square on c2, and then strike the center with d4.',
        keyTakeaway: 'Remember the Spanish rhythm: O-O → Re1 → c3 → d4.',
      },
    ],
    thoughtProcess: [
      'Check if e5 is genuinely hanging—remember that 4.Bxc6 dxc6 5.Nxe5? fails to 5...Qd4!',
      'Keep the Spanish bishop alive on a4 → b3 → c2 unless trading on c6 wins a concrete structural edge.',
      'Defend e4 with Re1 (rather than Nc3) so the c-pawn stays free to play c3 and support d4.',
      'Watch out for the Noah’s Ark Trap: never let your b3-bishop get trapped by ...c5 and ...c4!',
      'Once your rook is on e1 and pawn on c3, look for the thematic d4 central break.',
    ],
    commonMistakes: [
      'Greedily playing 4.Bxc6 dxc6 5.Nxe5? and losing the e4 pawn to 5...Qd4.',
      'Blocking the c-pawn with Nc3 too early, making it harder to build the c3+d4 center.',
      'Allowing the bishop on b3 to get trapped by ...Na5 or ...c5–c4 (Noah’s Ark Trap).',
    ],
    examples: [
      {
        title: 'The Spanish Blueprint: O-O, Re1, c3, and d4',
        summary:
          'Follow the classic Ruy Lopez setup as White maintains pressure on e5 and builds a dominant central pawn duo.',
        fen: 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'After 1.e4 e5 2.Nf3 Nc6 3.Bb5, we are in the Ruy Lopez. White puts lasting pressure on the c6-knight defending e5.',
            highlights: [
              { square: 'b5', color: 'green' },
              { square: 'c6', color: 'amber' },
            ],
            arrows: [{ from: 'b5', to: 'c6', color: 'green' }],
          },
          {
            move: 'a7a6',
            commentary:
              '3... a6. The Morphy Defense—Black immediately challenges the bishop.',
            highlights: [{ square: 'a6', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'b5a4',
            commentary:
              '4. Ba4! White keeps the bishop and maintains the diagonal pressure toward c6 and e8.',
            highlights: [{ square: 'a4', color: 'green' }],
            arrows: [{ from: 'a4', to: 'c6', color: 'green' }],
          },
          {
            move: 'g8f6',
            commentary:
              '4... Nf6. Black develops and attacks e4.',
            highlights: [{ square: 'f6', color: 'amber' }],
            arrows: [{ from: 'f6', to: 'e4', color: 'amber' }],
          },
          {
            move: 'e1g1',
            commentary:
              '5. O-O! White ignores the threat to e4 because after 5...Nxe4 6.d4 or 6.Re1 White regains the pawn with huge activity.',
            highlights: [{ square: 'g1', color: 'green' }],
            arrows: [],
          },
          {
            move: 'f8e7',
            commentary:
              '5... Be7. Black plays solidly (the Closed Ruy Lopez) and prepares to castle.',
            highlights: [{ square: 'e7', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'f1e1',
            commentary:
              '6. Re1! Now e4 is rock-solid, which means White truly threatens Bxc6 followed by Nxe5!',
            highlights: [{ square: 'e1', color: 'green' }],
            arrows: [{ from: 'e1', to: 'e5', color: 'green' }],
          },
          {
            move: 'b7b5',
            commentary:
              '6... b5. Black breaks the pin on c6 so e5 is safe.',
            highlights: [{ square: 'b5', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'a4b3',
            commentary:
              '7. Bb3! The bishop lands on its dream diagonal eyeing f7, while c3 and d4 come next.',
            highlights: [{ square: 'b3', color: 'green' }],
            arrows: [{ from: 'b3', to: 'f7', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'op-ch3-ex1',
        title: 'Enter the Ruy Lopez',
        prompt: 'White to move after 1.e4 e5 2.Nf3 Nc6. Put immediate pressure on the defender of Black’s e5 pawn.',
        goal: 'Play the Spanish Bishop',
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
        orientation: 'w',
        hint: 'Develop your light-squared bishop all the way to b5 to attack the c6-knight.',
        steps: [
          {
            accept: ['f1b5'],
            correctComment:
              '3. Bb5! The Ruy Lopez—one of the richest, most respected openings in chess history.',
            highlights: [{ square: 'b5', color: 'green' }],
            arrows: [{ from: 'b5', to: 'c6', color: 'green' }],
            defaultWrongComment: 'Play 3. Bb5 to pressure the c6-knight defending Black’s e5 pawn.',
          },
        ],
      },
      {
        id: 'op-ch3-ex2',
        title: 'Punish the Greedy Pawn Grab',
        prompt: 'Black to move. White played 4.Bxc6 dxc6 5.Nxe5? thinking e5 was a free pawn. Regain the pawn immediately with a double attack!',
        goal: 'Fork Knight & e4 Pawn',
        fen: 'r1bqkbnr/1pp2ppp/p1p5/4N3/4P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 5',
        orientation: 'b',
        hint: 'Bring your queen to a central square that attacks BOTH White’s e5-knight and e4-pawn!',
        steps: [
          {
            accept: ['d8d4'],
            correctComment:
              '5... Qd4! Forking the e5-knight and e4-pawn. Black wins back the pawn on e4 with check and enjoys the bishop pair!',
            highlights: [{ square: 'd4', color: 'green' }],
            arrows: [
              { from: 'd4', to: 'e5', color: 'green' },
              { from: 'd4', to: 'e4', color: 'green' },
            ],
            defaultWrongComment: 'Play 5... Qd4 to fork the knight on e5 and the undefended pawn on e4!',
          },
        ],
      },
      {
        id: 'op-ch3-ex3',
        title: 'The Spanish Rook Move',
        prompt: 'White to move after 5...Be7. Defend your e4 pawn in the most thematic Ruy Lopez way—keeping your c-pawn free for c3!',
        goal: 'Defend e4 with Re1',
        fen: 'r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 6',
        orientation: 'w',
        hint: 'Slide your castled rook to the e-file to protect e4 and x-ray the enemy king.',
        steps: [
          {
            accept: ['f1e1'],
            correctComment:
              '6. Re1! Now e4 is solidly defended, White threatens Bxc6 + Nxe5, and the c-pawn remains free to play c3.',
            highlights: [{ square: 'e1', color: 'green' }],
            arrows: [{ from: 'e1', to: 'e5', color: 'green' }],
            wrongMoves: {
              b1c3: 'Nc3 defends e4, but it blocks the c-pawn so you lose the classic c3+d4 Spanish plan.',
            },
            defaultWrongComment: 'Slide the f1-rook to e1 to defend e4 and prepare c3 + d4.',
          },
        ],
      },
      {
        id: 'op-ch3-ex4',
        title: 'Break the Pin on c6',
        prompt: 'Black to move. White just played 6.Re1, so now 7.Bxc6 followed by 8.Nxe5 is a real threat! Kick the a4-bishop immediately.',
        goal: 'Drive Back the Bishop',
        fen: 'r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 b kq - 5 6',
        orientation: 'b',
        hint: 'Push your queenside b-pawn to force the a4-bishop off the a4-e8 diagonal.',
        steps: [
          {
            accept: ['b7b5'],
            correctComment:
              '6... b5! Now the bishop must retreat to b3, breaking the pressure on c6 and gaining queenside space.',
            highlights: [{ square: 'b5', color: 'green' }],
            arrows: [{ from: 'b5', to: 'a4', color: 'green' }],
            defaultWrongComment: 'Play 6... b5 to kick the a4-bishop and protect your e5 pawn indirectly.',
          },
        ],
      },
      {
        id: 'op-ch3-ex5',
        title: 'Prepare d4 and Give the Bishop a Shelter',
        prompt: 'White to move after 6...b5 7.Bb3 d6. Play the key Spanish pawn move that both prepares d4 AND gives your b3-bishop a safe escape square on c2!',
        goal: 'Play c3',
        fen: 'r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1 w kq - 0 8',
        orientation: 'w',
        hint: 'A single pawn move on the c-file supports d4 and opens the c2 retreat for the b3-bishop against ...Na5.',
        steps: [
          {
            accept: ['c2c3'],
            correctComment:
              '8. c3! Dual-purpose mastery: it prepares d4 and creates the c2 sanctuary for White’s Spanish bishop.',
            highlights: [
              { square: 'c3', color: 'green' },
              { square: 'c2', color: 'blue' },
            ],
            arrows: [{ from: 'd2', to: 'd4', color: 'green' }],
            defaultWrongComment: 'Play c3 to support d4 and open the c2 retreat square for your bishop.',
          },
        ],
      },
      {
        id: 'op-ch3-ex6',
        title: 'Strike the Center with d4',
        prompt: 'White to move. Your rook is on e1, your pawn is on c3, and Black has castled. Execute the thematic Spanish central break!',
        goal: 'Break with d4',
        fen: 'r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 w - - 1 9',
        orientation: 'w',
        hint: 'Your c3-pawn and f3-knight are ready to back up the central pawn push to d4.',
        steps: [
          {
            accept: ['d2d4'],
            correctComment:
              '9. d4! The climax of the Spanish opening plan—White seizes central space and opens lines for the c1-bishop and queen.',
            highlights: [{ square: 'd4', color: 'green' }],
            arrows: [{ from: 'd4', to: 'e5', color: 'green' }],
            defaultWrongComment: 'Execute the thematic central break with d4!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 4: The Sicilian Defense (1.e4 c5)
  // =========================================================================
  {
    id: 'openings-ch4',
    number: 4,
    title: 'The Sicilian Defense (1.e4 c5)',
    subtitle: 'Create an asymmetrical battle for d4, leverage the half-open c-file, and launch sharp counterplay.',
    difficulty: 'Fundamental',
    principles: [
      {
        title: 'Trade a Wing Pawn for a Central Pawn',
        explanation:
          'With 1...c5, Black fights for the d4 square asymmetrically. When White plays the Open Sicilian (2.Nf3 and 3.d4 cxd4 4.Nxd4), Black swaps a flank c-pawn for White’s central d-pawn, ending up with two central pawns (d and e) against White’s one (e).',
        keyTakeaway: 'In the Open Sicilian, Black trades the c-pawn for White’s d-pawn and gains the half-open c-file.',
      },
      {
        title: 'White’s Lead in Development vs. Black’s Structure',
        explanation:
          'White accepts the structural trade because White gains open central lines, a strong knight on d4, and a big lead in piece development. White aims to attack quickly—often on the kingside—before Black completes development and breaks with ...d5.',
        keyTakeaway: 'White plays for speed and attack; Black plays for long-term structure and queenside counterplay.',
      },
      {
        title: 'The Liberating ...d5 Break',
        explanation:
          'In almost every Sicilian variation, Black’s dream move is to safely push ...d5. If Black achieves ...d5 under good conditions, Black’s pieces spring to life and White’s attacking chances usually evaporate.',
        keyTakeaway: 'Ask yourself every move: can Black safely play ...d5, or can White stop it?',
      },
    ],
    thoughtProcess: [
      'As White after 1.e4 c5 2.Nf3, decide between the Open Sicilian (3.d4) or an Anti-Sicilian (like 3.Bb5+ or 2.c3).',
      'As Black, use the half-open c-file for your rook (Rc8) and pressure White’s c3-knight or c2-pawn.',
      'Watch the d5 square: in many Sicilians (Najdorf, Sveshnikov), Black plays ...e5 accepting a hole on d5 in exchange for dynamic activity.',
      'In opposite-side castling Sicilians, every tempo counts—push pawns against the enemy king without wasting moves.',
      'Check if ...d5 is possible to liberate Black’s position.',
    ],
    commonMistakes: [
      'Recapturing 4.Qxd4? in the Open Sicilian without a good reason, letting Black develop 4...Nc6 with tempo against the queen.',
      'Playing passively as White—if White doesn’t create active threats, Black’s extra central pawn and c-file take over.',
      'Neglecting king safety as Black by leaving the king stuck on e8 while White rips open the e- and d-files.',
    ],
    examples: [
      {
        title: 'The Open Sicilian Framework: Asymmetric Battle',
        summary:
          'See how the Open Sicilian creates an unbalanced struggle: White gets open lines and rapid development while Black gains the half-open c-file and central majority.',
        fen: 'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'After 1.e4 c5, Black immediately fights for d4 without mirroring e5. Let’s see the classic Open Sicilian setup.',
            highlights: [
              { square: 'c5', color: 'amber' },
              { square: 'd4', color: 'green' },
            ],
            arrows: [{ from: 'c5', to: 'd4', color: 'amber' }],
          },
          {
            move: 'g1f3',
            commentary:
              '2. Nf3! Developing toward the center and preparing to blast open the position with 3.d4.',
            highlights: [{ square: 'f3', color: 'green' }],
            arrows: [{ from: 'f3', to: 'd4', color: 'green' }],
          },
          {
            move: 'd7d6',
            commentary:
              '2... d6. Black stops e5, opens the c8-bishop’s diagonal, and prepares ...Nf6.',
            highlights: [{ square: 'd6', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'd2d4',
            commentary:
              '3. d4! White opens the center right away to exploit a lead in development.',
            highlights: [{ square: 'd4', color: 'green' }],
            arrows: [{ from: 'd4', to: 'c5', color: 'green' }],
          },
          {
            move: 'c5d4',
            commentary:
              '3... cxd4. Black happily trades a wing pawn for White’s central d-pawn and opens the c-file.',
            highlights: [{ square: 'd4', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'f3d4',
            commentary:
              '4. Nxd4! Recapturing with the knight avoids giving Black ...Nc6 with tempo on the queen, and plants a monster knight in the center.',
            highlights: [{ square: 'd4', color: 'green' }],
            arrows: [],
          },
          {
            move: 'g8f6',
            commentary:
              '4... Nf6. Black develops with tempo, attacking e4.',
            highlights: [{ square: 'f6', color: 'amber' }],
            arrows: [{ from: 'f6', to: 'e4', color: 'amber' }],
          },
          {
            move: 'b1c3',
            commentary:
              '5. Nc3! Defending e4 while developing. White now has two centralized knights and open diagonals for both bishops, while Black prepares the Najdorf (5...a6) or Dragon (5...g6).',
            highlights: [
              { square: 'c3', color: 'green' },
              { square: 'd4', color: 'green' },
            ],
            arrows: [],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'op-ch4-ex1',
        title: 'Launch the Open Sicilian',
        prompt: 'White to move after 1.e4 c5 2.Nf3 d6. Break open the center immediately!',
        goal: 'Open the Center',
        fen: 'rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3',
        orientation: 'w',
        hint: 'Challenge Black’s c5 pawn directly with your d-pawn.',
        steps: [
          {
            accept: ['d2d4'],
            correctComment:
              '3. d4! White opens lines for rapid development and prepares to plant a strong knight on d4.',
            highlights: [{ square: 'd4', color: 'green' }],
            arrows: [{ from: 'd4', to: 'c5', color: 'green' }],
            defaultWrongComment: 'Play 3. d4 to challenge c5 and enter the Open Sicilian!',
          },
        ],
      },
      {
        id: 'op-ch4-ex2',
        title: 'Recapture with the Right Piece',
        prompt: 'White to move after 3.d4 cxd4. Recapture without giving Black a free developing tempo against your queen!',
        goal: 'Recapture Accurately',
        fen: 'rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4',
        orientation: 'w',
        hint: 'If you recapture with the queen, Black plays 4...Nc6 gaining a free move. Use your knight instead!',
        steps: [
          {
            accept: ['f3d4'],
            correctComment:
              '4. Nxd4! Your knight dominates the center and your queen stays safely out of range of ...Nc6.',
            highlights: [{ square: 'd4', color: 'green' }],
            arrows: [],
            wrongMoves: {
              d1d4: '4. Qxd4 lets Black develop 4...Nc6 with tempo, chasing your queen right away!',
            },
            defaultWrongComment: 'Recapture on d4 with your f3-knight (Nxd4).',
          },
        ],
      },
      {
        id: 'op-ch4-ex3',
        title: 'Develop with Tempo Against e4',
        prompt: 'Black to move after 4.Nxd4. Develop your kingside knight while immediately forcing White to defend the e4 pawn!',
        goal: 'Attack e4 with Tempo',
        fen: 'rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4',
        orientation: 'b',
        hint: 'Develop your g8-knight to attack White’s e4 pawn right away.',
        steps: [
          {
            accept: ['g8f6'],
            correctComment:
              '4... Nf6! Active development—White must spend a move defending e4 (usually 5.Nc3).',
            highlights: [{ square: 'f6', color: 'green' }],
            arrows: [{ from: 'f6', to: 'e4', color: 'green' }],
            defaultWrongComment: 'Play 4... Nf6 to develop with tempo against White’s e4 pawn.',
          },
        ],
      },
      {
        id: 'op-ch4-ex4',
        title: 'Claim the Half-Open c-File',
        prompt: 'Black to move. Development is nearly complete. Place your rook on the classic Sicilian file to pressure White’s queenside!',
        goal: 'Seize the c-File',
        fen: 'r2q1rk1/1p2bppp/p1np1n2/4p3/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 2 10',
        orientation: 'b',
        hint: 'White castled queenside right onto the c-file! Put your a8-rook directly opposite White’s king and c3-knight.',
        steps: [
          {
            accept: ['a8c8'],
            correctComment:
              '10... Rc8! The quintessential Sicilian rook move—lining up directly against White’s c3-knight and c1-king.',
            highlights: [{ square: 'c8', color: 'green' }],
            arrows: [{ from: 'c8', to: 'c1', color: 'green' }],
            defaultWrongComment: 'Bring your a8-rook to the half-open c-file with Rc8!',
          },
        ],
      },
      {
        id: 'op-ch4-ex5',
        title: 'The Liberating ...d5 Break',
        prompt: 'Black to move. White played passively and left the center unguarded. Unleash the thematic Sicilian central break!',
        goal: 'Play the ...d5 Break',
        fen: 'r1bq1rk1/pp2bppp/2np1n2/8/3NP3/2N1B3/PPP1BPPP/R2Q1RK1 b - - 4 9',
        orientation: 'b',
        hint: 'Push your d-pawn to challenge e4 and free your entire army!',
        steps: [
          {
            accept: ['d6d5'],
            correctComment:
              '9... d5! The dream Sicilian break—Black equalizes immediately and opens lines for both bishops and rooks.',
            highlights: [{ square: 'd5', color: 'green' }],
            arrows: [{ from: 'd5', to: 'e4', color: 'green' }],
            defaultWrongComment: 'Push d6-d5 to challenge White’s center and liberate your position!',
          },
        ],
      },
      {
        id: 'op-ch4-ex6',
        title: 'Punish the Alapin (2.c3) in the Center',
        prompt: 'Black to move. White played 2.c3 (the Alapin Sicilian) preparing 3.d4. Strike the center immediately before White can build a full pawn center!',
        goal: 'Counter in the Center',
        fen: 'rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq - 0 2',
        orientation: 'b',
        hint: 'Attack e4 immediately with 2...Nf6 or strike the center directly with 2...d5!',
        steps: [
          {
            accept: ['d7d5', 'g8f6'],
            correctComment:
              'Spot on! Because White’s c3-pawn took away the c3 square from White’s knight, striking immediately with ...d5 or ...Nf6 stops White from comfortably building an e4+d4 center.',
            highlights: [{ square: 'd5', color: 'green' }],
            arrows: [{ from: 'd5', to: 'e4', color: 'green' }],
            defaultWrongComment: 'Challenge White’s center immediately with 2...d5 or 2...Nf6.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 5: The French & Caro-Kann Defenses
  // =========================================================================
  {
    id: 'openings-ch5',
    number: 5,
    title: 'The French & Caro-Kann Defenses',
    subtitle: 'Build rock-solid pawn structures, strike the base of the pawn chain with ...c5, and solve the light-squared bishop.',
    difficulty: 'Intermediate',
    principles: [
      {
        title: 'Prepare ...d5 with a Pawn Backup',
        explanation:
          'Both the French (1.e4 e6 2.d4 d5) and Caro-Kann (1.e4 c6 2.d4 d5) share one core idea: challenge White’s e4 pawn with ...d5 so Black can recapture on d5 with a pawn rather than bringing the queen out early.',
        keyTakeaway: 'Prepare ...d5 with e6 or c6 to fight for the center solidly.',
      },
      {
        title: 'Attack the Base of the Pawn Chain (...c5!)',
        explanation:
          'When White pushes e4–e5 to gain space, White builds a pawn chain on d4 and e5. Black’s #1 strategic weapon is to attack the base of that chain on d4 with ...c5! (often supported by ...Nc6 and ...Qb6).',
        keyTakeaway: 'Against an e5 pawn chain, undermine its base on d4 with ...c5!',
      },
      {
        title: 'The Key Difference: The c8-Bishop',
        explanation:
          'In the French (1...e6), Black’s e6-pawn blocks the c8-bishop, making it a "bad bishop" that needs careful planning—but Black can play ...c5 in one move! In the Caro-Kann (1...c6), the c8-bishop escapes freely to f5 or g4 before Black plays ...e6—at the cost of spending two tempos to play ...c6–c5.',
        keyTakeaway: 'French = fast ...c5, trapped c8-bishop. Caro-Kann = free c8-bishop, slower ...c5.',
      },
    ],
    thoughtProcess: [
      'When facing 1.e4 with the French or Caro-Kann, follow up with 2...d5 to challenge the center.',
      'If White advances 3.e5 in the Caro-Kann, bring your c8-bishop outside the pawn chain (3...Bf5) BEFORE playing ...e6!',
      'In the Advance French (3.e5), immediately attack White’s d4 base with 3...c5!',
      'As White against the French/Caro-Kann, protect your d4 base solidly (with c3) and look for kingside space.',
      'Never trap your own c8-bishop inside the pawn chain in the Caro-Kann by playing ...e6 too early.',
    ],
    commonMistakes: [
      'Playing ...e6 before ...Bf5 in the Advance Caro-Kann, turning it into a worse version of the French Defense.',
      'Forgetting to play ...c5 in the French Defense, allowing White to keep a crushing spatial bind forever.',
      'Allowing White’s e5-pawn to stand unchallenged without playing either ...c5 or ...f6.',
    ],
    examples: [
      {
        title: 'Advance French: Undermining the d4 Base with ...c5',
        summary:
          'Watch how Black immediately attacks the base of White’s d4-e5 pawn chain with ...c5, ...Nc6, and ...Qb6.',
        fen: 'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
        orientation: 'b',
        steps: [
          {
            move: null,
            commentary:
              'After 1.e4 e6 2.d4 d5 3.e5, White has gained space with a d4-e5 pawn chain. How does Black fight back? Attack the base of the chain on d4!',
            highlights: [
              { square: 'd4', color: 'amber' },
              { square: 'e5', color: 'blue' },
            ],
            arrows: [{ from: 'c7', to: 'c5', color: 'green' }],
          },
          {
            move: 'c7c5',
            commentary:
              '3... c5! Immediately attacking the d4 base. If White takes dxc5, the e5-pawn loses its support and becomes weak.',
            highlights: [{ square: 'c5', color: 'green' }],
            arrows: [{ from: 'c5', to: 'd4', color: 'green' }],
          },
          {
            move: 'c2c3',
            commentary:
              '4. c3. White reinforces the d4 base so that after ...cxd4 White can recapture cxd4.',
            highlights: [{ square: 'c3', color: 'amber' }],
            arrows: [{ from: 'c3', to: 'd4', color: 'amber' }],
          },
          {
            move: 'b8c6',
            commentary:
              '4... Nc6! Adding a second attacker to d4 while developing a piece.',
            highlights: [{ square: 'c6', color: 'green' }],
            arrows: [{ from: 'c6', to: 'd4', color: 'green' }],
          },
          {
            move: 'g1f3',
            commentary:
              '5. Nf3. White adds another defender to d4.',
            highlights: [{ square: 'f3', color: 'amber' }],
            arrows: [{ from: 'f3', to: 'd4', color: 'amber' }],
          },
          {
            move: 'd8b6',
            commentary:
              '5... Qb6! Adding a THIRD attacker to d4 while also eyeing White’s b2 pawn (which the c1-bishop used to defend). Classic French counterplay!',
            highlights: [{ square: 'b6', color: 'green' }],
            arrows: [
              { from: 'b6', to: 'd4', color: 'green' },
              { from: 'b6', to: 'b2', color: 'blue' },
            ],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'op-ch5-ex1',
        title: 'Strike the Base of the Chain',
        prompt: 'Black to move in the Advance French (1.e4 e6 2.d4 d5 3.e5). Immediately attack the base of White’s pawn chain!',
        goal: 'Attack d4 with ...c5',
        fen: 'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
        orientation: 'b',
        hint: 'White’s d4 pawn supports e5. Attack d4 right away with a flank pawn!',
        steps: [
          {
            accept: ['c7c5'],
            correctComment:
              '3... c5! The core strategic blow of the French Defense—putting immediate pressure on White’s d4 base.',
            highlights: [{ square: 'c5', color: 'green' }],
            arrows: [{ from: 'c5', to: 'd4', color: 'green' }],
            defaultWrongComment: 'Attack the base of White’s pawn chain on d4 with 3... c5!',
          },
        ],
      },
      {
        id: 'op-ch5-ex2',
        title: 'Free the Caro-Kann Bishop First!',
        prompt: 'Black to move in the Advance Caro-Kann (1.e4 c6 2.d4 d5 3.e5). Develop your light-squared bishop OUTSIDE the pawn chain before playing ...e6!',
        goal: 'Activate the c8-Bishop',
        fen: 'rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
        orientation: 'b',
        hint: 'Do NOT play 3...e6 yet! Bring the c8-bishop out to f5 first.',
        steps: [
          {
            accept: ['c8f5'],
            correctComment:
              '3... Bf5! Now Black can play ...e6 next move with a rock-solid pawn chain AND an active light-squared bishop outside it.',
            highlights: [{ square: 'f5', color: 'green' }],
            arrows: [],
            wrongMoves: {
              e7e6: '3... e6? traps your c8-bishop inside the pawn chain—bring it to f5 first!',
            },
            defaultWrongComment: 'Develop your light-squared bishop to f5 before closing the chain with ...e6.',
          },
        ],
      },
      {
        id: 'op-ch5-ex3',
        title: 'Pile Pressure onto d4',
        prompt: 'Black to move in the Advance French. You already attacked d4 with ...c5 and ...Nc6. Add a third attacker to d4 while eyeing b2!',
        goal: 'Triple-Attack d4',
        fen: 'r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 2 5',
        orientation: 'b',
        hint: 'Which piece can jump to b6 to pressure both d4 and b2?',
        steps: [
          {
            accept: ['d8b6'],
            correctComment:
              '5... Qb6! Maximum pressure on d4 and b2—White’s c1-bishop is now tied down to defending b2.',
            highlights: [{ square: 'b6', color: 'green' }],
            arrows: [
              { from: 'b6', to: 'd4', color: 'green' },
              { from: 'b6', to: 'b2', color: 'blue' },
            ],
            defaultWrongComment: 'Play 5... Qb6 to add a third attacker to d4 and pressure b2.',
          },
        ],
      },
      {
        id: 'op-ch5-ex4',
        title: 'Reinforce the d4 Base',
        prompt: 'White to move in the Advance French. Black just attacked your d4 pawn with 3...c5. Support d4 with a pawn so your center stays intact!',
        goal: 'Support d4',
        fen: 'rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4',
        orientation: 'w',
        hint: 'Don’t trade 4.dxc5—that weakens your e5 pawn. Support d4 with a pawn instead!',
        steps: [
          {
            accept: ['c2c3'],
            correctComment:
              '4. c3! Now after ...cxd4 White recaptures cxd4, keeping the d4-e5 pawn chain rock-solid.',
            highlights: [{ square: 'c3', color: 'green' }],
            arrows: [{ from: 'c3', to: 'd4', color: 'green' }],
            wrongMoves: {
              d4c5: '4. dxc5 gives up your central stronghold and leaves the e5 pawn vulnerable!',
            },
            defaultWrongComment: 'Reinforce the base of your pawn chain with 4. c3.',
          },
        ],
      },
      {
        id: 'op-ch5-ex5',
        title: 'Challenge the Center in the Caro-Kann',
        prompt: 'Black to move. Your bishop is safely out on f5 and you played ...e6. Now strike White’s d4 pawn with the thematic break!',
        goal: 'Break with ...c5',
        fen: 'rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/2P2N2/PP2BPPP/RNBQK2R b KQkq - 2 5',
        orientation: 'b',
        hint: 'Push your c6-pawn one square forward to undermine White’s d4 center.',
        steps: [
          {
            accept: ['c6c5'],
            correctComment:
              '5... c5! With the c8-bishop already active on f5, Black now attacks White’s center with great harmony.',
            highlights: [{ square: 'c5', color: 'green' }],
            arrows: [{ from: 'c5', to: 'd4', color: 'green' }],
            defaultWrongComment: 'Strike White’s d4 pawn with 5... c5!',
          },
        ],
      },
      {
        id: 'op-ch5-ex6',
        title: 'Trade Off the Bad French Bishop',
        prompt: 'Black to move. Your c8-bishop is stuck behind your own light-squared pawns. Find the positional move that prepares ...Ba6 to trade it off for White’s strong light-squared bishop!',
        goal: 'Trade the Bad Bishop',
        fen: 'r1bq1rk1/pp2bppp/2n1pn2/2ppP3/3P4/2P2N2/PPB2PPP/RNBQR1K1 b - - 2 10',
        orientation: 'b',
        hint: 'Open the a6-f1 diagonal with a queenside pawn push so your c8-bishop can jump to a6 next move.',
        steps: [
          {
            accept: ['b7b6'],
            correctComment:
              '10... b6! Preparing ...Ba6 to trade off your "bad" French light-squared bishop for White’s strong bishop or activate it along the a6-f1 diagonal.',
            highlights: [
              { square: 'b6', color: 'green' },
              { square: 'a6', color: 'blue' },
            ],
            arrows: [{ from: 'c8', to: 'a6', color: 'blue' }],
            defaultWrongComment: 'Play 10... b6 to prepare ...Ba6 and solve your trapped c8-bishop.',
          },
        ],
      },
    ],
  },
];
