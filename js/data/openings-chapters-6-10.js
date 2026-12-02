/**
 * Opening Theories — Chapters 6 to 10
 * Each chapter includes Principles, Thought Process, Common Mistakes,
 * Interactive Worked Examples, and 6 Practice Exercises with move-by-move commentary.
 */

export const OPENINGS_CHAPTERS_6_10 = [
  // =========================================================================
  // CHAPTER 6: Closed Games — Queen’s Gambit (1.d4 d5 2.c4)
  // =========================================================================
  {
    id: 'openings-ch6',
    number: 6,
    title: 'Closed Games: Queen’s Gambit',
    subtitle: 'Deflect Black’s central d5 pawn with 2.c4, understand QGA vs. QGD vs. Slav, and dominate the center.',
    difficulty: 'Intermediate',
    principles: [
      {
        title: 'It Is Not a True Gambit',
        explanation:
          'After 1.d4 d5 2.c4, White offers the flank c-pawn to lure Black’s central d5-pawn away from the center. If Black captures 2...dxc4, Black cannot safely hang onto the pawn—attempting to defend it with ...b5?? walks straight into a4 and Qf3 tactics.',
        keyTakeaway: '2.c4 trades a wing pawn for central control—Black can never safely cling to the c4 pawn.',
      },
      {
        title: 'QGD (2...e6) vs. Slav (2...c6)',
        explanation:
          'To keep a pawn on d5, Black has two main solid choices: 2...e6 (Queen’s Gambit Declined), which opens the f8-bishop but temporarily hems in the c8-bishop, or 2...c6 (Slav Defense), which keeps the c8-bishop’s diagonal open at the cost of taking away c6 from the b8-knight.',
        keyTakeaway: 'QGD (2...e6) prioritizes kingside castling; Slav (2...c6) keeps the c8-bishop free.',
      },
      {
        title: 'Never Block Your Own c-Pawn in 1.d4 Openings',
        explanation:
          'In 1.d4 d5 openings, your c-pawn is your primary lever to attack the enemy center. Putting a knight on c3 before playing c4 (or c6 before ...c5) blocks that vital pawn break.',
        keyTakeaway: 'Play c4 BEFORE Nc3 in Queen’s Pawn openings so your c-pawn stays active.',
      },
    ],
    thoughtProcess: [
      'After 1.d4 d5, immediately challenge the d5 stronghold with 2.c4.',
      'If Black plays 2...dxc4 (QGA), claim the center with 3.e3 (or 3.e4 / 3.Nf3) and recover c4 smoothly with Bxc4.',
      'If Black tries to cling to the c4 pawn with ...b5?, immediately undermine it with a4!',
      'In the QGD, develop knights to c3 and f3, pin with Bg5, and fight for the e4 break or the minority attack.',
      'As Black in the QGD, plan the freeing ...c5 break once your king is castled.',
    ],
    commonMistakes: [
      'Trying to hold onto the c4 pawn as Black with ...b5?? and losing a rook in the corner after a4, axb5, and Qf3!',
      'Blocking the c-pawn with 2.Nc3? instead of 2.c4.',
      'Playing passively in the QGD and never preparing the liberating ...c5 or ...e5 break.',
    ],
    examples: [
      {
        title: 'Why Black Cannot Cling to the c4 Pawn (QGA Trap)',
        summary:
          'Watch how White punishes Black for greedily trying to defend the c4 pawn with ...b5, winning material on the a8-h1 diagonal.',
        fen: 'rnbqkbnr/ppp1pppp/8/8/2pP4/4P3/PP3PPP/RNBQKBNR b KQkq - 0 3',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'After 1.d4 d5 2.c4 dxc4 3.e3, White simply threatens 4.Bxc4 with a great center. What happens if Black gets greedy and tries to keep the pawn with 3...b5?',
            highlights: [
              { square: 'c4', color: 'amber' },
              { square: 'b5', color: 'blue' },
            ],
            arrows: [{ from: 'f1', to: 'c4', color: 'green' }],
          },
          {
            move: 'b7b5',
            commentary:
              '3... b5? Greedy! Black tries to hang onto the extra pawn, neglecting development and weakening the entire queenside.',
            highlights: [{ square: 'b5', color: 'red' }],
            arrows: [],
          },
          {
            move: 'a2a4',
            commentary:
              '4. a4! Immediately undermining the b5 defender. Notice that 4...a6 fails to 5.axb5 because the a6-pawn is pinned to the a8-rook!',
            highlights: [{ square: 'a4', color: 'green' }],
            arrows: [{ from: 'a4', to: 'b5', color: 'green' }],
          },
          {
            move: 'c7c6',
            commentary:
              '4... c6. Black tries to reinforce b5 with another pawn, exposing the long a8-h1 diagonal!',
            highlights: [{ square: 'c6', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'a4b5',
            commentary:
              '5. axb5! Opening the a-file and forcing Black’s c-pawn away.',
            highlights: [{ square: 'b5', color: 'green' }],
            arrows: [],
          },
          {
            move: 'c6b5',
            commentary:
              '5... cxb5?? Now the a8-h1 diagonal is wide open!',
            highlights: [
              { square: 'a8', color: 'red' },
              { square: 'b5', color: 'amber' },
            ],
            arrows: [],
          },
          {
            move: 'd1f3',
            commentary:
              '6. Qf3! Boom! White attacks the trapped a8-rook along the open diagonal—Black loses at least a minor piece or the rook. That is why the Queen’s Gambit pawn is never truly free!',
            highlights: [
              { square: 'f3', color: 'green' },
              { square: 'a8', color: 'red' },
            ],
            arrows: [{ from: 'f3', to: 'a8', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'op-ch6-ex1',
        title: 'Offer the Queen’s Gambit',
        prompt: 'White to move after 1.d4 d5. Challenge Black’s central d5 pawn with a flank pawn—do NOT block your c-pawn!',
        goal: 'Play 2.c4',
        fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
        orientation: 'w',
        hint: 'Offer your c-pawn to lure Black’s d5 pawn away from the center.',
        steps: [
          {
            accept: ['c2c4'],
            correctComment:
              '2. c4! The Queen’s Gambit—White attacks d5 with a flank pawn while keeping the center strong.',
            highlights: [{ square: 'c4', color: 'green' }],
            arrows: [{ from: 'c4', to: 'd5', color: 'green' }],
            wrongMoves: {
              b1c3: '2. Nc3 blocks your c-pawn! Always play c4 before Nc3 in Queen’s Pawn openings.',
            },
            defaultWrongComment: 'Challenge d5 immediately with 2. c4!',
          },
        ],
      },
      {
        id: 'op-ch6-ex2',
        title: 'Undermine the Greedy ...b5 Defense',
        prompt: 'White to move in the QGA. Black greedily tried to keep the c4 pawn with 3...b5?. Strike back immediately!',
        goal: 'Undermine b5',
        fen: 'rnbqkbnr/p1p1pppp/8/1p6/2pP4/4P3/PP3PPP/RNBQKBNR w KQkq - 0 4',
        orientation: 'w',
        hint: 'Attack the b5 pawn directly with your a-pawn!',
        steps: [
          {
            accept: ['a2a4'],
            correctComment:
              '4. a4! Black’s queenside pawn chain collapses immediately—White wins back the pawn with a huge advantage.',
            highlights: [{ square: 'a4', color: 'green' }],
            arrows: [{ from: 'a4', to: 'b5', color: 'green' }],
            defaultWrongComment: 'Undermine Black’s b5 pawn right away with 4. a4!',
          },
        ],
      },
      {
        id: 'op-ch6-ex3',
        title: 'Punish the Open Diagonal',
        prompt: 'White to move after 4.a4 c6 5.axb5 cxb5??. Black’s a8-rook is completely exposed—win material right now!',
        goal: 'Attack the a8-Rook',
        fen: 'rnbqkbnr/p3pppp/8/1p6/2pP4/4P3/1P3PPP/RNBQKBNR w KQkq - 0 6',
        orientation: 'w',
        hint: 'Bring your queen to the long diagonal aimed straight at a8!',
        steps: [
          {
            accept: ['d1f3'],
            correctComment:
              '6. Qf3! Attacking the undefended a8-rook. Black must give up a piece (6...Nc6 7.Qxc6+ Bd7) to save the rook!',
            highlights: [
              { square: 'f3', color: 'green' },
              { square: 'a8', color: 'red' },
            ],
            arrows: [{ from: 'f3', to: 'a8', color: 'green' }],
            defaultWrongComment: 'Play 6. Qf3 to attack the trapped rook on a8 along the long diagonal!',
          },
        ],
      },
      {
        id: 'op-ch6-ex4',
        title: 'Develop the Slav Bishop Outside',
        prompt: 'Black to move in the Slav Defense (1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4 5.a4). You played ...c6 specifically to free your c8-bishop—bring it out now!',
        goal: 'Activate the c8-Bishop',
        fen: 'rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq - 0 5',
        orientation: 'b',
        hint: 'Develop your light-squared bishop to f5 before closing the chain with ...e6!',
        steps: [
          {
            accept: ['c8f5'],
            correctComment:
              '5... Bf5! The signature move of the Slav Defense—your bishop escapes outside the pawn chain and controls e4.',
            highlights: [{ square: 'f5', color: 'green' }],
            arrows: [{ from: 'f5', to: 'e4', color: 'green' }],
            wrongMoves: {
              e7e6: '5... e6 locks in your c8-bishop—play 5... Bf5 first!',
            },
            defaultWrongComment: 'Bring your c8-bishop outside the pawn chain to f5!',
          },
        ],
      },
      {
        id: 'op-ch6-ex5',
        title: 'Pin the f6-Knight in the QGD',
        prompt: 'White to move in the Queen’s Gambit Declined. Develop your dark-squared bishop to its most active square, indirectly increasing pressure on d5!',
        goal: 'Play Bg5',
        fen: 'rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4',
        orientation: 'w',
        hint: 'Pin Black’s f6-knight (which defends d5) against the Black queen on d8.',
        steps: [
          {
            accept: ['c1g5'],
            correctComment:
              '4. Bg5! The classic QGD pin—by pinning the f6-knight to the queen, White puts indirect pressure on Black’s d5 pawn.',
            highlights: [{ square: 'g5', color: 'green' }],
            arrows: [{ from: 'g5', to: 'd8', color: 'green' }],
            defaultWrongComment: 'Develop your c1-bishop to g5 to pin the f6-knight.',
          },
        ],
      },
      {
        id: 'op-ch6-ex6',
        title: 'The Freeing ...c5 Break in the QGD',
        prompt: 'Black to move. Your king is safely castled and pieces are developed. Break out of your cramped QGD position by striking White’s center!',
        goal: 'Free with ...c5',
        fen: 'r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP2BPPP/R2Q1RK1 b - - 4 8',
        orientation: 'b',
        hint: 'Challenge White’s d4 pawn directly with your c-pawn!',
        steps: [
          {
            accept: ['c7c5'],
            correctComment:
              '8... c5! The classic QGD liberating break—Black challenges d4, opens lines for the pieces, and achieves full equality.',
            highlights: [{ square: 'c5', color: 'green' }],
            arrows: [{ from: 'c5', to: 'd4', color: 'green' }],
            defaultWrongComment: 'Strike White’s center with the thematic freeing move 8... c5!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 7: Indian Defenses — King’s Indian & Nimzo-Indian
  // =========================================================================
  {
    id: 'openings-ch7',
    number: 7,
    title: 'Indian Defenses: King’s & Nimzo-Indian',
    subtitle: 'Control the center hypermodern-style with pieces first, then counterattack with ...e5, ...c5, or ...Bb4.',
    difficulty: 'Intermediate',
    principles: [
      {
        title: 'Hypermodern Center Control',
        explanation:
          'Instead of immediately placing a pawn on d5, Indian Defenses begin with 1.d4 Nf6! Black controls e4 and d5 with pieces first, inviting White to build a big pawn center—and then plans to attack and undermine that center with pieces and timely pawn breaks.',
        keyTakeaway: 'Control the center from afar first, then strike White’s pawn center with ...e5 or ...c5.',
      },
      {
        title: 'King’s Indian: Fianchetto & Kingside Counterattack',
        explanation:
          'In the King’s Indian Defense (1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6), Black lets White build a massive center, castles swiftly, and then strikes with ...e5! If White locks the center with d5, Black launches a fierce kingside attack with ...f5.',
        keyTakeaway: 'In the King’s Indian: ...Nf6, ...g6, ...Bg7, ...O-O, then strike with ...e5!',
      },
      {
        title: 'Nimzo-Indian: Pin c3 and Dominate e4',
        explanation:
          'In the Nimzo-Indian Defense (1.d4 Nf6 2.c4 e6 3.Nc3 Bb4!), Black pins the c3-knight to fight directly for control of e4. Black is happy to double White’s c-pawns with ...Bxc3+ and then blockade and target those weak pawns.',
        keyTakeaway: 'In the Nimzo-Indian, 3...Bb4 fights for e4 by pinning the c3-knight.',
      },
    ],
    thoughtProcess: [
      'After 1.d4 Nf6 2.c4, decide your style: dynamic fianchetto (2...g6, King’s Indian) or dark-square control (2...e6, Nimzo-Indian).',
      'In the King’s Indian, ALWAYS play ...d6 before ...e5 (and castle early) so your king is safe before opening lines.',
      'In the Nimzo-Indian, if White plays 3.Nc3, immediately pin it with 3...Bb4 to prevent an easy e4.',
      'Never leave your fianchettoed g7-bishop blocked forever—prepare ...e5 or ...c5 to unleash its diagonal.',
      'When the center locks (d5 / e5), attack on the wing where your pawn chain points: White plays c5 on the queenside, Black plays ...f5 on the kingside.',
    ],
    commonMistakes: [
      'Playing ...e5 too early in the King’s Indian without ...d6, allowing White to win a pawn or trade queens and strip castling.',
      'Letting White play e4 uncontested in the Nimzo-Indian without fighting for the e4 square.',
      'Failing to play a central pawn break (...e5 or ...c5) in the King’s Indian and getting suffocated by White’s space.',
    ],
    examples: [
      {
        title: 'The King’s Indian Blueprint: Hypermodern Setup to ...e5!',
        summary:
          'See how Black invites White’s broad pawn center, castles safely, and unleashes the thematic ...e5 strike.',
        fen: 'rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3',
        orientation: 'b',
        steps: [
          {
            move: null,
            commentary:
              'After 1.d4 Nf6 2.c4 g6 3.Nc3, Black is building the King’s Indian Defense. Watch the harmonious sequence: ...Bg7, ...d6, ...O-O, and ...e5!',
            highlights: [{ square: 'g7', color: 'green' }],
            arrows: [{ from: 'f8', to: 'g7', color: 'green' }],
          },
          {
            move: 'f8g7',
            commentary:
              '3... Bg7! The dark-squared bishop takes command of the long h8-a1 diagonal, aiming straight at White’s d4 center.',
            highlights: [{ square: 'g7', color: 'green' }],
            arrows: [{ from: 'g7', to: 'd4', color: 'green' }],
          },
          {
            move: 'e2e4',
            commentary:
              '4. e4. White accepts the invitation and builds a huge pawn center.',
            highlights: [
              { square: 'd4', color: 'amber' },
              { square: 'e4', color: 'amber' },
            ],
            arrows: [],
          },
          {
            move: 'd7d6',
            commentary:
              '4... d6! Essential preparation: it stops e5 from kicking the f6-knight and supports Black’s upcoming ...e5 break.',
            highlights: [{ square: 'd6', color: 'green' }],
            arrows: [{ from: 'd6', to: 'e5', color: 'blue' }],
          },
          {
            move: 'g1f3',
            commentary:
              '5. Nf3. White develops naturally toward the center.',
            highlights: [{ square: 'f3', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'e8g8',
            commentary:
              '5... O-O! Black’s king is safely tucked away behind the fianchetto fortress before opening the center.',
            highlights: [{ square: 'g8', color: 'green' }],
            arrows: [],
          },
          {
            move: 'f1e2',
            commentary:
              '6. Be2. White prepares to castle as well.',
            highlights: [{ square: 'e2', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'e7e5',
            commentary:
              '6... e5! Now Black strikes the center at the perfect moment. Whether White pushes 7.d5 (leading to a classic kingside ...f5 attack) or castles, Black has rich, dynamic counterplay!',
            highlights: [{ square: 'e5', color: 'green' }],
            arrows: [{ from: 'e5', to: 'd4', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'op-ch7-ex1',
        title: 'Launch the Nimzo-Indian Pin',
        prompt: 'Black to move after 1.d4 Nf6 2.c4 e6 3.Nc3. Pin White’s c3-knight to fight for control of the e4 square!',
        goal: 'Play the Nimzo-Indian',
        fen: 'rnbqkb1r/pppp1ppp/4pn2/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 2 3',
        orientation: 'b',
        hint: 'Develop your f8-bishop to pin the c3-knight to White’s king.',
        steps: [
          {
            accept: ['f8b4'],
            correctComment:
              '3... Bb4! The Nimzo-Indian Defense—Black immediately neutralizes White’s control of e4 by pinning the c3-knight.',
            highlights: [{ square: 'b4', color: 'green' }],
            arrows: [{ from: 'b4', to: 'e1', color: 'green' }],
            defaultWrongComment: 'Pin White’s c3-knight with 3... Bb4!',
          },
        ],
      },
      {
        id: 'op-ch7-ex2',
        title: 'Complete the King’s Indian Fianchetto',
        prompt: 'Black to move after 1.d4 Nf6 2.c4 g6 3.Nc3. Place your dark-squared bishop on the long diagonal!',
        goal: 'Fianchetto the Bishop',
        fen: 'rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3',
        orientation: 'b',
        hint: 'Put your f8-bishop on g7 where it protects your future castled king and x-rays d4.',
        steps: [
          {
            accept: ['f8g7'],
            correctComment:
              '3... Bg7! Your bishop becomes a laser beam along the h8-a1 diagonal and prepares kingside castling.',
            highlights: [{ square: 'g7', color: 'green' }],
            arrows: [{ from: 'g7', to: 'd4', color: 'green' }],
            defaultWrongComment: 'Fianchetto your bishop to g7 (3... Bg7).',
          },
        ],
      },
      {
        id: 'op-ch7-ex3',
        title: 'Stop e5 and Prepare ...e5',
        prompt: 'Black to move after 4.e4 in the King’s Indian. Play the essential pawn move that prevents 5.e5 and prepares your own ...e5 break!',
        goal: 'Play 4...d6',
        fen: 'rnbqk2r/ppppppbp/5np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR b KQkq - 0 4',
        orientation: 'b',
        hint: 'Push your d-pawn one square to control e5.',
        steps: [
          {
            accept: ['d7d6'],
            correctComment:
              '4... d6! Stopping White’s e5 thrust while preparing ...O-O and ...e5.',
            highlights: [{ square: 'd6', color: 'green' }],
            arrows: [{ from: 'd6', to: 'e5', color: 'green' }],
            wrongMoves: {
              e7e5: '4... e5? loses a pawn to 5. dxe5!',
            },
            defaultWrongComment: 'Play 4... d6 to stop 5.e5 and support your future ...e5 break.',
          },
        ],
      },
      {
        id: 'op-ch7-ex4',
        title: 'Strike Back in the Center (...e5!)',
        prompt: 'Black to move in the King’s Indian. Your king is castled and d6 is in place. Challenge White’s pawn center now!',
        goal: 'Strike with ...e5',
        fen: 'rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ - 3 6',
        orientation: 'b',
        hint: 'Push your e-pawn two squares to contest d4 and gain central space!',
        steps: [
          {
            accept: ['e7e5'],
            correctComment:
              '6... e5! The signature King’s Indian counterstrike—challenging White’s d4 center immediately.',
            highlights: [{ square: 'e5', color: 'green' }],
            arrows: [{ from: 'e5', to: 'd4', color: 'green' }],
            defaultWrongComment: 'Strike the center with 6... e5!',
          },
        ],
      },
      {
        id: 'op-ch7-ex5',
        title: 'Launch the King’s Indian Kingside Attack',
        prompt: 'Black to move. White locked the center with d5 and your knight stepped back to e8. Launch the thematic King’s Indian kingside pawn break!',
        goal: 'Break with ...f5',
        fen: 'r1bqnrk1/ppp2pbp/2np2p1/3Pp3/2P1P3/2N1BN2/PP2BPPP/R2Q1RK1 b - - 2 10',
        orientation: 'b',
        hint: 'Your e5-d6 pawn chain points toward the kingside, and your knight just cleared the f-file. Push your f-pawn!',
        steps: [
          {
            accept: ['f7f5'],
            correctComment:
              '10... f5! The trademark King’s Indian kingside storm—Black prepares ...f4, ...g5, and an all-out attack on White’s king!',
            highlights: [{ square: 'f5', color: 'green' }],
            arrows: [{ from: 'f5', to: 'e4', color: 'green' }],
            defaultWrongComment: 'Unleash the thematic kingside pawn break with 10... f5!',
          },
        ],
      },
      {
        id: 'op-ch7-ex6',
        title: 'Double White’s Pawns in the Nimzo-Indian',
        prompt: 'Black to move. White played 4.a3 questioning your b4-bishop. Carry out the Nimzo-Indian plan to inflict doubled c-pawns!',
        goal: 'Damage White’s Structure',
        fen: 'rnbqk2r/pppp1ppp/4pn2/8/1bPP4/P1N5/1P2PPPP/R1BQKBNR b KQkq - 0 4',
        orientation: 'b',
        hint: 'Capture the c3-knight to saddle White with permanent doubled c-pawns!',
        steps: [
          {
            accept: ['b4c3'],
            correctComment:
              '4... Bxc3+! White gets the bishop pair, but Black inflicts doubled c-pawns that Black will immediately target with ...c5, ...Nc6, and ...Ba6.',
            highlights: [{ square: 'c3', color: 'green' }],
            arrows: [{ from: 'b4', to: 'c3', color: 'green' }],
            defaultWrongComment: 'Capture the c3-knight (4... Bxc3+) to double White’s c-pawns.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 8: Flank Openings — English & Réti Systems
  // =========================================================================
  {
    id: 'openings-ch8',
    number: 8,
    title: 'Flank Openings: English & Réti',
    subtitle: 'Control the center from the wings with 1.c4 and 1.Nf3, fianchetto the bishop, and master flexible transpositions.',
    difficulty: 'Intermediate',
    principles: [
      {
        title: 'Control d5 from the Flank (1.c4)',
        explanation:
          'The English Opening (1.c4) fights for the central d5 square immediately without committing the d- or e-pawn. If Black responds 1...e5, White essentially plays a Sicilian Defense with an extra tempo!',
        keyTakeaway: '1.c4 claims d5 from the flank and keeps White’s central pawn structure super flexible.',
      },
      {
        title: 'The Power of the g2-Fianchetto',
        explanation:
          'Both the English (1.c4 ... g3, Bg2) and the Réti (1.Nf3 d5 2.c4 or 2.g3, Bg2) love placing the light-squared bishop on g2. From g2, the bishop exerts relentless pressure across the entire h1-a8 diagonal—directly aiming at d5 and Black’s queenside.',
        keyTakeaway: 'A bishop on g2 + knight on c3 + pawn on c4 gives White iron control over d5.',
      },
      {
        title: 'Flexible Transpositions',
        explanation:
          'Flank openings like 1.Nf3 (Réti) delay committing central pawns until Black reveals their setup. Depending on how Black responds, White can transpose into a Queen’s Gambit, a Catalan, a King’s Indian Attack, or a pure English.',
        keyTakeaway: 'Let your opponent commit first, then choose the central structure that best counters it.',
      },
    ],
    thoughtProcess: [
      'After 1.c4 e5, treat the position like a Reversed Sicilian: build control over d5 with Nc3, g3, and Bg2.',
      'In the Réti (1.Nf3 d5), challenge Black’s d5 pawn from the flank with 2.c4 or fianchetto with 2.g3.',
      'Always watch the long h1-a8 diagonal: keep your g2-bishop unobstructed so it radiates power onto d5 and b7.',
      'Against a symmetrical English (1.c4 c5), avoid mindlessly copying moves—look for when to break with d4 or b4.',
      'Prepare a timely central break (d4 or e3+d4) once your pieces are harmoniously developed.',
    ],
    commonMistakes: [
      'Playing passively with flank moves and letting Black build a huge, unchallenged e5+d5 center.',
      'Blocking your own g2-bishop with awkward central pawns on f3 or e4 without a clear tactical reason.',
      'Blindly copying moves in the Symmetrical English and falling into tactical traps.',
    ],
    examples: [
      {
        title: 'The English Botvinnik / Fianchetto Grip on d5',
        summary:
          'Watch how White combines c4, Nc3, g3, and Bg2 to clamp down on the central d5 square from the flank.',
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR w KQkq - 0 2',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'After 1.c4 e5, we have the Reversed Sicilian. Watch how White piles up control over the crucial d5 square without even pushing d4 yet!',
            highlights: [
              { square: 'c4', color: 'green' },
              { square: 'd5', color: 'blue' },
            ],
            arrows: [{ from: 'c4', to: 'd5', color: 'green' }],
          },
          {
            move: 'b1c3',
            commentary:
              '2. Nc3! Adding a second piece controlling d5 while developing naturally.',
            highlights: [{ square: 'c3', color: 'green' }],
            arrows: [{ from: 'c3', to: 'd5', color: 'green' }],
          },
          {
            move: 'g8f6',
            commentary:
              '2... Nf6. Black develops and prepares ...d5.',
            highlights: [{ square: 'f6', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'g2g3',
            commentary:
              '3. g3! Preparing to fianchetto the light-squared bishop onto the h1-a8 diagonal aimed straight at d5.',
            highlights: [{ square: 'g3', color: 'green' }],
            arrows: [{ from: 'f1', to: 'g2', color: 'blue' }],
          },
          {
            move: 'f8b4',
            commentary:
              '3... Bb4. Black develops actively, eyeing the c3-knight.',
            highlights: [{ square: 'b4', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'f1g2',
            commentary:
              '4. Bg2! Now White’s c4-pawn, c3-knight, and g2-bishop ALL converge on d5. Next come Nf3 and O-O, giving White a rock-solid, flexible position.',
            highlights: [
              { square: 'g2', color: 'green' },
              { square: 'd5', color: 'blue' },
            ],
            arrows: [
              { from: 'g2', to: 'd5', color: 'green' },
              { from: 'c3', to: 'd5', color: 'green' },
              { from: 'c4', to: 'd5', color: 'green' },
            ],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'op-ch8-ex1',
        title: 'Control d5 with Nc3',
        prompt: 'White to move in the English Opening (1.c4 e5). Develop a minor piece that immediately adds control over d5 and e4!',
        goal: 'Reinforce d5 Control',
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR w KQkq - 0 2',
        orientation: 'w',
        hint: 'Develop your queenside knight to c3 to team up with your c4 pawn on d5.',
        steps: [
          {
            accept: ['b1c3'],
            correctComment:
              '2. Nc3! The most natural English move—controlling d5 and e4 while keeping d2-d3/d4 and g2-g3 flexible.',
            highlights: [{ square: 'c3', color: 'green' }],
            arrows: [{ from: 'c3', to: 'd5', color: 'green' }],
            defaultWrongComment: 'Develop your b1-knight to c3 to strengthen control of d5.',
          },
        ],
      },
      {
        id: 'op-ch8-ex2',
        title: 'Challenge d5 in the Réti',
        prompt: 'White to move after 1.Nf3 d5. Strike Black’s d5 pawn from the flank in true Réti style!',
        goal: 'Play the Réti 2.c4',
        fen: 'rnbqkbnr/ppp1pppp/8/3p4/8/5N2/PPPPPPPP/RNBQKB1R w KQkq - 0 2',
        orientation: 'w',
        hint: 'Attack d5 immediately with your c-pawn!',
        steps: [
          {
            accept: ['c2c4'],
            correctComment:
              '2. c4! The signature Réti Gambit/System—White pressures Black’s center from the flank without committing d4.',
            highlights: [{ square: 'c4', color: 'green' }],
            arrows: [{ from: 'c4', to: 'd5', color: 'green' }],
            defaultWrongComment: 'Challenge Black’s d5 pawn from the flank with 2. c4!',
          },
        ],
      },
      {
        id: 'op-ch8-ex3',
        title: 'Unleash the Fianchetto Bishop',
        prompt: 'White to move. You played 1.c4 e5 2.Nc3 Nf6 3.g3 d6. Complete your fianchetto to dominate the long light-squared diagonal!',
        goal: 'Play Bg2',
        fen: 'rnbqkb1r/ppp2ppp/3p1n2/4p3/2P5/2N3P1/PP1PPP1P/R1BQKBNR w KQkq - 0 4',
        orientation: 'w',
        hint: 'Place your light-squared bishop on g2 aiming directly at d5 and b7.',
        steps: [
          {
            accept: ['f1g2'],
            correctComment:
              '4. Bg2! Your bishop now rules the h1-a8 diagonal, supporting White’s grip on d5 and preparing castling.',
            highlights: [{ square: 'g2', color: 'green' }],
            arrows: [{ from: 'g2', to: 'b7', color: 'green' }],
            defaultWrongComment: 'Place your f1-bishop on g2 to complete the fianchetto.',
          },
        ],
      },
      {
        id: 'op-ch8-ex4',
        title: 'Break Symmetry in the English',
        prompt: 'White to move in the Symmetrical English (1.c4 c5 2.Nf3 Nf6 3.Nc3 Nc6). Break the symmetry and seize central space right now!',
        goal: 'Break with d4',
        fen: 'r1bqkb1r/pp1ppppp/2n2n2/2p5/2P5/2N2N2/PP1PPPPP/R1BQKB1R w KQkq - 4 4',
        orientation: 'w',
        hint: 'Challenge Black’s c5 pawn directly with your d-pawn!',
        steps: [
          {
            accept: ['d2d4'],
            correctComment:
              '4. d4! Breaking symmetry on White’s terms—after 4...cxd4 5.Nxd4 White gets active central piece play.',
            highlights: [{ square: 'd4', color: 'green' }],
            arrows: [{ from: 'd4', to: 'c5', color: 'green' }],
            defaultWrongComment: 'Break the symmetry and fight for the center with 4. d4!',
          },
        ],
      },
      {
        id: 'op-ch8-ex5',
        title: 'Exploit the Open Long Diagonal',
        prompt: 'White to move. Black pushed ...d4 attacking your c3-knight. Jump the knight forward aggressively to unleash your monster g2-bishop along the long diagonal!',
        goal: 'Unleash the g2-Bishop',
        fen: 'r1bqkb1r/pp2pppp/2n2n2/8/2Pp4/2N2NP1/PP2PPBP/R1BQK2R w KQkq - 0 6',
        orientation: 'w',
        hint: 'Move your attacked c3-knight forward to d5 or b5, opening the h1-a8 diagonal for your g2-bishop!',
        steps: [
          {
            accept: ['c3b5', 'c3d5'],
            correctComment:
              'Great! Jumping the knight forward (Nb5 or Nd5) immediately unleashes the g2-bishop along the open h1-a8 diagonal while pressuring Black’s overextended center!',
            highlights: [{ square: 'g2', color: 'green' }],
            arrows: [{ from: 'g2', to: 'b7', color: 'green' }],
            defaultWrongComment: 'Move the attacked c3-knight forward (Nb5 or Nd5) to unleash the g2-bishop!',
          },
        ],
      },
      {
        id: 'op-ch8-ex6',
        title: 'Punish a Greedy Pawn Grab in the Réti',
        prompt: 'White to move after 1.Nf3 d5 2.c4 dxc4. Recover the c4 pawn cleanly while developing a piece or preparing a smooth recapture!',
        goal: 'Regain c4 Smoothly',
        fen: 'rnbqkbnr/ppp1pppp/8/8/2p5/5N2/PP1PPPPP/RNBQKB1R w KQkq - 0 3',
        orientation: 'w',
        hint: 'Play 3.e3 (to recapture Bxc4), 3.Qa4+ (forking king and c4), or 3.Na3 (targeting c4 directly)!',
        steps: [
          {
            accept: ['e2e3', 'd1a4', 'b1a3'],
            correctComment:
              'Textbook Réti technique! You smoothly recover the c4 pawn while keeping a flexible, active position.',
            highlights: [{ square: 'c4', color: 'amber' }],
            arrows: [{ from: 'f1', to: 'c4', color: 'green' }],
            defaultWrongComment: 'Prepare to recover c4 cleanly with 3.e3, 3.Qa4+, or 3.Na3.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 9: Gambits & Initiative in the Opening
  // =========================================================================
  {
    id: 'openings-ch9',
    number: 9,
    title: 'Gambits & Initiative in the Opening',
    subtitle: 'Understand the trade of material for time: how to press an opening initiative and how to neutralize gambits safely.',
    difficulty: 'Advanced',
    principles: [
      {
        title: 'What a Gambit Really Buys: Time & Open Lines',
        explanation:
          'A sound gambit sacrifices a pawn (usually a flank or central pawn) to gain two precious assets: a lead in piece development and open files/diagonals aimed at the enemy king. Every move after a gambit must keep the pressure on—slow moves let the defender consolidate.',
        keyTakeaway: 'When you gambit a pawn, play fast and aggressively—time is your compensation!',
      },
      {
        title: 'Defending Against Gambits: Develop, Don’t Be Greedy',
        explanation:
          'When facing a gambit (like the Evans Gambit, Scotch Gambit, or King’s Gambit), beginners lose by grabbing a second or third pawn while their pieces sleep. Strong defenders either decline solidly or accept ONE pawn and immediately prioritize rapid development and king safety.',
        keyTakeaway: 'Never grab extra pawns at the cost of falling fatally behind in development.',
      },
      {
        title: 'Give Back the Pawn to Kill the Initiative',
        explanation:
          'The grandmaster secret against gambits is to return the extra pawn at the right moment—often via a central break like ...d5! Returning the pawn trades off the attacker’s initiative, frees your pieces, and leaves you with an equal or better position.',
        keyTakeaway: 'Returning a gambit pawn to complete development and neutralize the attack is winning strategy.',
      },
    ],
    thoughtProcess: [
      'When offering a gambit, verify that it gains tempo or opens lines for at least two pieces.',
      'As the gambiteer, avoid trading queens or playing slow flank moves—keep attacking while ahead in development!',
      'As the defender, ask: "If I take this pawn, how many developing tempos does my opponent gain?"',
      'Look for the counter-strike ...d5 (or d4) to give the pawn back and open lines for your own bishops.',
      'Get your king castled BEFORE trying to win material on the other side of the board.',
    ],
    commonMistakes: [
      'Accepting multiple gambit pawns (e.g., Danish Gambit 1.e4 e5 2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2?) while leaving every piece on the back rank.',
      'Playing passively after sacrificing a pawn—if the opponent castles and develops, you are just down a pawn for nothing.',
      'Refusing to return a gambit pawn when giving it back would immediately free your entire position.',
    ],
    examples: [
      {
        title: 'The Evans Gambit: Trading a Flank Pawn for a Massive Center',
        summary:
          'See how 4.b4! deflects Black’s c5-bishop so White builds c3 + d4 with crushing speed and open lines.',
        fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'From the Giuoco Piano, White can play the famous Evans Gambit: 4.b4! Let’s see why sacrificing the b-pawn creates such a fierce initiative.',
            highlights: [{ square: 'b4', color: 'green' }],
            arrows: [{ from: 'b2', to: 'b4', color: 'green' }],
          },
          {
            move: 'b2b4',
            commentary:
              '4. b4! Attacking the c5-bishop immediately. If Black takes it, White gains a free tempo to play c3 and d4!',
            highlights: [{ square: 'b4', color: 'green' }],
            arrows: [{ from: 'b4', to: 'c5', color: 'green' }],
          },
          {
            move: 'c5b4',
            commentary:
              '4... Bxb4. Black accepts the gambit pawn.',
            highlights: [{ square: 'b4', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'c2c3',
            commentary:
              '5. c3! Gaining an immediate tempo on the b4-bishop while preparing d4.',
            highlights: [{ square: 'c3', color: 'green' }],
            arrows: [{ from: 'c3', to: 'b4', color: 'green' }],
          },
          {
            move: 'b4a5',
            commentary:
              '5... Ba5. Black retreats the bishop to keep pressure on c3.',
            highlights: [{ square: 'a5', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'd2d4',
            commentary:
              '6. d4! White rips open the center while Black’s king is still stuck on e8 and Black’s kingside pieces haven’t moved. That is the essence of a strong gambit!',
            highlights: [
              { square: 'd4', color: 'green' },
              { square: 'e8', color: 'red' },
            ],
            arrows: [{ from: 'd4', to: 'e5', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'op-ch9-ex1',
        title: 'Launch the Evans Gambit',
        prompt: 'White to move in the Italian Game. Offer a flank pawn to deflect Black’s c5-bishop and build c3+d4 with huge tempo!',
        goal: 'Play the Evans Gambit',
        fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
        orientation: 'w',
        hint: 'Sacrifice your b-pawn by pushing it two squares to attack Black’s bishop!',
        steps: [
          {
            accept: ['b2b4'],
            correctComment:
              '4. b4! The Evans Gambit—sacrificing a wing pawn to seize the center and a massive lead in development.',
            highlights: [{ square: 'b4', color: 'green' }],
            arrows: [{ from: 'b4', to: 'c5', color: 'green' }],
            defaultWrongComment: 'Offer the b-pawn with 4. b4 to deflect Black’s c5-bishop!',
          },
        ],
      },
      {
        id: 'op-ch9-ex2',
        title: 'Gain Tempo After the Gambit',
        prompt: 'White to move after 4.b4 Bxb4. Immediately kick the bishop while preparing your central d4 thrust!',
        goal: 'Play 5.c3 with Tempo',
        fen: 'r1bqk1nr/pppp1ppp/2n5/4p3/1bB1P3/5N2/P1PP1PPP/RNBQK2R w KQkq - 0 5',
        orientation: 'w',
        hint: 'Attack the b4-bishop with a pawn that also supports d4!',
        steps: [
          {
            accept: ['c2c3'],
            correctComment:
              '5. c3! You gain a free tempo on Black’s bishop and prepare 6.d4 right away.',
            highlights: [{ square: 'c3', color: 'green' }],
            arrows: [{ from: 'c3', to: 'b4', color: 'green' }],
            defaultWrongComment: 'Play 5. c3 to attack the b4-bishop and support d4!',
          },
        ],
      },
      {
        id: 'op-ch9-ex3',
        title: 'Return the Pawn to Kill the Danish Gambit',
        prompt: 'Black to move against the Danish Gambit (1.e4 e5 2.d4 exd4 3.c3). Do NOT greedily grab 3...dxc3! Strike back in the center and free your pieces!',
        goal: 'Neutralize with ...d5',
        fen: 'rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq - 0 3',
        orientation: 'b',
        hint: 'Push your d-pawn two squares to immediately return the extra pawn and seize easy development!',
        steps: [
          {
            accept: ['d7d5'],
            correctComment:
              '3... d5! The classic gambit-killer—Black gives the pawn back on Black’s terms, shuts down White’s attack, and develops effortlessly.',
            highlights: [{ square: 'd5', color: 'green' }],
            arrows: [{ from: 'd5', to: 'e4', color: 'green' }],
            wrongMoves: {
              d4c3: '3... dxc3 allows 4.Bc4 cxb2 5.Bxb2, giving White two monster bishops aimed at your king!',
            },
            defaultWrongComment: 'Neutralize the Danish Gambit immediately by striking the center with 3... d5!',
          },
        ],
      },
      {
        id: 'op-ch9-ex4',
        title: 'Counter the King’s Gambit in the Center',
        prompt: 'Black to move against the King’s Gambit (1.e4 e5 2.f4). Instead of getting dragged into wild tactics with 2...exf4, play the Falkbeer Countergambit—striking White’s weakened center!',
        goal: 'Strike with 2...d5',
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq - 0 2',
        orientation: 'b',
        hint: 'White just weakened the e1-h4 diagonal and left d5 lightly guarded. Strike the center with your d-pawn!',
        steps: [
          {
            accept: ['d7d5'],
            correctComment:
              '2... d5! The Falkbeer Countergambit—meeting a flank gambit with a direct central counterattack!',
            highlights: [{ square: 'd5', color: 'green' }],
            arrows: [{ from: 'd5', to: 'e4', color: 'green' }],
            defaultWrongComment: 'Meet White’s flank gambit with a central counterstrike: 2... d5!',
          },
        ],
      },
      {
        id: 'op-ch9-ex5',
        title: 'Castle Fast and Keep the Initiative',
        prompt: 'White to move in the Scotch Gambit (1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Bc4 Nf6). Don’t waste time defending e4 passively—castle kingside to activate the f1-rook onto the open e-file!',
        goal: 'Castle & Activate Re1',
        fen: 'r1bqkb1r/pppp1ppp/2n2n2/8/2BpP3/5N2/PPP2PPP/RNBQK2R w KQkq - 2 5',
        orientation: 'w',
        hint: 'Castle kingside! If Black grabs 5...Nxe4, White blasts open the e-file with 6.Re1 against Black’s uncastled king!',
        steps: [
          {
            accept: ['e1g1'],
            correctComment:
              '5. O-O! Classic gambit play—White sacrifices the e4 pawn too if Black dares take it, because 6.Re1 pins the knight to Black’s uncastled king!',
            highlights: [
              { square: 'g1', color: 'green' },
              { square: 'e8', color: 'red' },
            ],
            arrows: [{ from: 'f1', to: 'e1', color: 'blue' }],
            defaultWrongComment: 'Castle kingside (5. O-O) to prepare Re1 against Black’s uncastled king!',
          },
        ],
      },
      {
        id: 'op-ch9-ex6',
        title: 'Punish Greedy Pawn Hunting',
        prompt: 'White to move. Black greedily grabbed a pawn on e4 while leaving the king on e8. Pin the knight to the uncastled king immediately!',
        goal: 'Pin on the e-File',
        fen: 'r1bqkb1r/pppp1ppp/2n5/8/2Bpn3/5N2/PPP2PPP/RNBQ1RK1 w kq - 0 6',
        orientation: 'w',
        hint: 'Bring your castled rook straight to the open e-file!',
        steps: [
          {
            accept: ['f1e1'],
            correctComment:
              '6. Re1! The knight on e4 is pinned directly to the uncastled Black king—White seizes a crushing initiative!',
            highlights: [
              { square: 'e1', color: 'green' },
              { square: 'e4', color: 'amber' },
              { square: 'e8', color: 'red' },
            ],
            arrows: [{ from: 'e1', to: 'e8', color: 'green' }],
            defaultWrongComment: 'Slide your f1-rook to e1 to pin the e4-knight against Black’s king!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 10: Punishing Opening Mistakes & Classic Traps
  // =========================================================================
  {
    id: 'openings-ch10',
    number: 10,
    title: 'Punishing Opening Mistakes & Traps',
    subtitle: 'Defend cleanly against cheap early attacks like Scholar’s Mate and punish greedy or reckless opening errors.',
    difficulty: 'Advanced',
    principles: [
      {
        title: 'Spot Threats Before Developing on Autopilot',
        explanation:
          'Even if you know opening principles, never play on autopilot. Before every move, ask: "What did my opponent’s last move threaten?" Early traps like Scholar’s Mate (Qh5 + Bc4 targeting f7) or Fool’s Mate succeed only when a player misses a one-move threat.',
        keyTakeaway: 'Always check your opponent’s immediate threat on f7/f2 or e5/e4 first.',
      },
      {
        title: 'Punish Early Queen Raids by Developing with Tempo',
        explanation:
          'Once you calmly neutralize an early queen attack (like 1.e4 e5 2.Qh5 Nc6 3.Bc4 g6 4.Qf3 Nf6), your opponent’s queen becomes a giant target. Develop your minor pieces WITH attacks on the queen to build a huge lead in development.',
        keyTakeaway: 'Defend calmly first, then chase the premature queen while developing your army.',
      },
      {
        title: 'Punish Neglected Castling & Greedy Pawn Grabs',
        explanation:
          'If your opponent wastes moves grabbing a flank pawn (like ...Qxb2) or pushing too many pawns while leaving their king on e8, rip open the center immediately! Open files against an uncastled king lead to decisive tactics.',
        keyTakeaway: 'When ahead in development against an uncastled king, open the center at once!',
      },
    ],
    thoughtProcess: [
      'Check if f7 (or f2) is attacked twice—never allow Scholar’s Mate!',
      'Check if an opponent’s queen or bishop is vulnerable to being attacked with a developing move.',
      'Before grabbing a "free" pawn on b2/b7 or e5, check whether your queen gets trapped or your king gets exposed.',
      'Watch for Legal’s Mate patterns whenever your opponent pins your f3-knight with ...Bg4 before castling.',
      'If your opponent leaves their king in the center, trade pawns to open the e- and d-files.',
    ],
    commonMistakes: [
      'Panicking against Scholar’s Mate and playing 2...g6?? before defending e5 (losing the h8-rook to 3.Qxe5+).',
      'Falling for Legal’s Mate by greedily taking a "free" queen with ...Bxd1?? when f7 is undefended.',
      'Grabbing a poisoned b2 pawn with ...Qxb2? and getting the queen trapped or mated in the center.',
    ],
    examples: [
      {
        title: 'Refuting Scholar’s Mate & Turning the Tables',
        summary:
          'Watch how Black calmly neutralizes White’s Scholar’s Mate attempt and emerges with a huge lead in development.',
        fen: 'rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2',
        orientation: 'b',
        steps: [
          {
            move: null,
            commentary:
              'White tries Scholar’s Mate with 1.e4 e5 2.Qh5?. Remember: do NOT play 2...g6?? right away because e5 is hanging with check! Defend e5 first.',
            highlights: [
              { square: 'h5', color: 'amber' },
              { square: 'e5', color: 'red' },
            ],
            arrows: [{ from: 'h5', to: 'e5', color: 'red' }],
          },
          {
            move: 'b8c6',
            commentary:
              '2... Nc6! Calmly defending e5 while developing a knight.',
            highlights: [{ square: 'c6', color: 'green' }],
            arrows: [{ from: 'c6', to: 'e5', color: 'green' }],
          },
          {
            move: 'f1c4',
            commentary:
              '3. Bc4. Now White threatens 4.Qxf7#! Notice how e5 is already defended, so NOW ...g6 is completely safe.',
            highlights: [{ square: 'f7', color: 'red' }],
            arrows: [
              { from: 'c4', to: 'f7', color: 'red' },
              { from: 'h5', to: 'f7', color: 'red' },
            ],
          },
          {
            move: 'g7g6',
            commentary:
              '3... g6! Blocking the queen’s view of f7 AND kicking the queen with tempo!',
            highlights: [{ square: 'g6', color: 'green' }],
            arrows: [{ from: 'g6', to: 'h5', color: 'green' }],
          },
          {
            move: 'h5f3',
            commentary:
              '4. Qf3. White stubbornly renews the 5.Qxf7# threat along the f-file!',
            highlights: [{ square: 'f3', color: 'amber' }],
            arrows: [{ from: 'f3', to: 'f7', color: 'red' }],
          },
          {
            move: 'g8f6',
            commentary:
              '4... Nf6! Blocking the f-file while developing a second knight! Scholar’s Mate is completely refuted, White’s queen blocks the g1-knight, and Black will soon play ...Nd4 with a big advantage!',
            highlights: [{ square: 'f6', color: 'green' }],
            arrows: [{ from: 'c6', to: 'd4', color: 'blue' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'op-ch10-ex1',
        title: 'Stop Scholar’s Mate & Kick the Queen',
        prompt: 'Black to move after 1.e4 e5 2.Qh5 Nc6 3.Bc4. White threatens 4.Qxf7#! Block the mate while attacking the queen!',
        goal: 'Defend f7 with Tempo',
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
        orientation: 'b',
        hint: 'Since e5 is already defended by Nc6, you can now safely push a kingside pawn to block f7 and attack the queen!',
        steps: [
          {
            accept: ['g7g6'],
            correctComment:
              '3... g6! Stops Qxf7# and forces White’s queen to retreat, winning valuable development time.',
            highlights: [{ square: 'g6', color: 'green' }],
            arrows: [{ from: 'g6', to: 'h5', color: 'green' }],
            wrongMoves: {
              g8f6: '3... Nf6?? allows 4. Qxf7# checkmate!',
            },
            defaultWrongComment: 'Push 3... g6 to block the h5-f7 threat and attack White’s queen!',
          },
        ],
      },
      {
        id: 'op-ch10-ex2',
        title: 'Block the Renewed Mate Threat',
        prompt: 'Black to move after 3...g6 4.Qf3. White threatens 5.Qxf7# along the f-file. Block it cleanly with a developing move!',
        goal: 'Develop & Block f7',
        fen: 'r1bqkbnr/pppp1p1p/2n3p1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 1 4',
        orientation: 'b',
        hint: 'Develop your kingside knight straight onto the f-file to block the queen!',
        steps: [
          {
            accept: ['g8f6'],
            correctComment:
              '4... Nf6! Blocks the f-file, develops a piece, and leaves White’s queen awkwardly blocking White’s own knight.',
            highlights: [{ square: 'f6', color: 'green' }],
            arrows: [],
            defaultWrongComment: 'Play 4... Nf6 to block the f-file and develop your kingside knight!',
          },
        ],
      },
      {
        id: 'op-ch10-ex3',
        title: 'Spring Legal’s Mate!',
        prompt: 'White to move. Black greedily pinned your f3-knight with ...Bg4 before castling, leaving f7 weak. Sacrifice your queen with Nxe5!! to set up a famous checkmate!',
        goal: 'Execute Legal’s Mate',
        fen: 'rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
        orientation: 'w',
        hint: 'Ignore the pin on your queen and capture the e5 pawn with your f3-knight! If Black takes your queen with 5...Bxd1, you have 6.Bxf7+ Ke7 7.Nd5#!',
        steps: [
          {
            accept: ['f3e5'],
            correctComment:
              '5. Nxe5!! The legendary Legal’s Mate sacrifice! If Black takes the queen, White delivers a stunning forced checkmate.',
            highlights: [{ square: 'e5', color: 'green' }],
            arrows: [{ from: 'c4', to: 'f7', color: 'blue' }],
            reply: {
              uci: 'g4d1',
              commentary: 'Black falls for it with 5... Bxd1??! Now deliver the forcing check!',
            },
            defaultWrongComment: 'Play 5. Nxe5!! ignoring the pin on your queen!',
          },
          {
            accept: ['c4f7'],
            correctComment:
              '6. Bxf7+! The Black king has only one legal square: e7.',
            highlights: [{ square: 'f7', color: 'green' }],
            arrows: [{ from: 'c4', to: 'f7', color: 'green' }],
            reply: {
              uci: 'e8e7',
              commentary: 'Black is forced to play 6... Ke7. Finish with checkmate!',
            },
            defaultWrongComment: 'Play 6. Bxf7+ to force Black’s king to e7!',
          },
          {
            accept: ['c3d5'],
            correctComment:
              '7. Nd5#! Legal’s Mate! Every escape square is covered by White’s three minor pieces—pure opening perfection!',
            highlights: [{ square: 'd5', color: 'green' }],
            arrows: [{ from: 'd5', to: 'e7', color: 'green' }],
            defaultWrongComment: 'Deliver checkmate with your c3-knight on d5 (7. Nd5#)!',
          },
        ],
      },
      {
        id: 'op-ch10-ex4',
        title: 'Punish the Weakened f7 Diagonal (Damiano Trap)',
        prompt: 'White to move. After 1.e4 e5 2.Nf3, Black played the terrible 2...f6?? exposing the king. Punish it immediately with a brilliant knight sacrifice!',
        goal: 'Punish 2...f6??',
        fen: 'rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3',
        orientation: 'w',
        hint: 'Capture on e5! If Black recaptures 3...fxe5, then 4.Qh5+ wins huge material!',
        steps: [
          {
            accept: ['f3e5'],
            correctComment:
              '3. Nxe5! Classic opening punishment—if 3...fxe5, then 4.Qh5+ g6 5.Qxe5+ forks the king and h8-rook!',
            highlights: [{ square: 'e5', color: 'green' }],
            arrows: [{ from: 'd1', to: 'h5', color: 'blue' }],
            reply: {
              uci: 'f6e5',
              commentary: 'Black takes 3... fxe5??. Now unleash the queen check on the weakened diagonal!',
            },
            defaultWrongComment: 'Sacrifice the knight with 3. Nxe5! to expose Black’s weakened e8-h5 diagonal.',
          },
          {
            accept: ['d1h5'],
            correctComment:
              '4. Qh5+! After 4...g6 5.Qxe5+ Black loses the h8-rook, and after 4...Ke7 5.Qxe5+ Kf7 6.Bc4+ Black’s king gets hunted across the board!',
            highlights: [{ square: 'h5', color: 'green' }],
            arrows: [{ from: 'h5', to: 'e8', color: 'green' }],
            defaultWrongComment: 'Check on h5 with your queen (4. Qh5+)!',
          },
        ],
      },
      {
        id: 'op-ch10-ex5',
        title: 'Trap the Noah’s Ark Bishop!',
        prompt: 'Black to move. White got careless in the Ruy Lopez and allowed Black’s queenside pawns to roll forward. Trap White’s b3-bishop completely!',
        goal: 'Trap the Bishop',
        fen: 'r1bqk2r/4bppp/p1n2n2/1pp5/3pP3/1B3N2/PPP2PPP/RNBQR1K1 b kq - 0 9',
        orientation: 'b',
        hint: 'Push your c-pawn one square to slam the door shut on White’s b3-bishop!',
        steps: [
          {
            accept: ['c5c4'],
            correctComment:
              '9... c4! The famous Noah’s Ark Trap—White’s bishop on b3 has zero escape squares and is completely trapped!',
            highlights: [
              { square: 'c4', color: 'green' },
              { square: 'b3', color: 'red' },
            ],
            arrows: [{ from: 'c4', to: 'b3', color: 'green' }],
            defaultWrongComment: 'Push 9... c4 to trap White’s b3-bishop!',
          },
        ],
      },
      {
        id: 'op-ch10-ex6',
        title: 'Punish Fool’s Mate Setup Immediately',
        prompt: 'Black to move. White played the reckless 1.f3? e5 2.g4?? leaving the e1-h4 diagonal completely wide open. Deliver checkmate in ONE move!',
        goal: 'Mate in 1',
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2',
        orientation: 'b',
        hint: 'Never push your f- and g-pawns in the opening! Slide your queen down the open diagonal to deliver Fool’s Mate!',
        steps: [
          {
            accept: ['d8h4'],
            correctComment:
              '2... Qh4#! Fool’s Mate—the fastest possible checkmate in chess, and the ultimate reminder never to weaken your kingside pawns before developing!',
            highlights: [
              { square: 'h4', color: 'green' },
              { square: 'e1', color: 'red' },
            ],
            arrows: [{ from: 'h4', to: 'e1', color: 'green' }],
            defaultWrongComment: 'Deliver checkmate in one move with your queen on h4 (2... Qh4#)!',
          },
        ],
      },
    ],
  },
];
