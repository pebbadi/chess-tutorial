/**
 * Middlegame Strategies — Chapters 6 to 10
 * Each chapter includes Principles, Thought Process, Common Mistakes,
 * Interactive Worked Examples, and 6 Practice Exercises with move-by-move commentary.
 */

export const MIDDLEGAME_CHAPTERS_6_10 = [
  // =========================================================================
  // CHAPTER 6: Middlegame Tactics & Combinations
  // =========================================================================
  {
    id: 'middlegame-ch6',
    number: 6,
    title: 'Middlegame Tactics & Combinations',
    subtitle: 'Spot forks, pins, skewers, deflections, and discovered attacks before your opponent does.',
    difficulty: 'Intermediate',
    principles: [
      {
        title: 'Tactics Flow from Superior Positions',
        explanation:
          'Combinations rarely appear out of thin air—they grow out of loose (undefended) pieces, exposed kings, overloaded defenders, and aligned heavy pieces. Always scan for these tactical "sparks" on every single move.',
        keyTakeaway: 'Loose pieces drop off! Always scan for undefended pieces and aligned kings/queens.',
      },
      {
        title: 'Calculate Checks, Captures, and Threats First',
        explanation:
          'When looking for tactics, use a strict candidate-move filter: check all forcing moves in order—1) Checks, 2) Captures, 3) Direct threats (like attacking a Queen or threatening mate). Forcing moves restrict your opponent’s replies and make calculation easy.',
        keyTakeaway: 'Always scan Checks → Captures → Threats before settling on a quiet move.',
      },
      {
        title: 'Deflection & Removing the Defender',
        explanation:
          'When an enemy piece is doing two jobs at once (an overloaded defender), you can either capture it (removing the defender) or lure it away with a sacrifice (deflection) so the second job collapses.',
        keyTakeaway: 'Whenever a single enemy piece guards two vital things, look for a deflection or removal!',
      },
    ],
    thoughtProcess: [
      'List all undefended or poorly defended pieces on both sides of the board.',
      'Check for alignments: are the enemy king and queen on the same diagonal, rank, or file?',
      'Scan every check, capture, and direct attack (CCT) available to your pieces.',
      'Ask: "Which enemy piece is holding their whole position together?" Can I capture, pin, or deflect it?',
      'Always calculate your opponent’s best defensive resource (especially in-between checks) before playing a tactic.',
    ],
    commonMistakes: [
      'Falling in love with a flashy sacrifice without checking the opponent’s counter-check or quiet defense.',
      'Missing a simple back-rank mate or fork because you only looked at one side of the board.',
      'Playing "hope chess"—assuming the opponent will recapture your bait instead of checking their other replies.',
    ],
    examples: [
      {
        title: 'Deflection & Back-Rank Checkmate',
        summary:
          'Black’s Queen is overloaded defending both the d8-square and the e8-rook. Watch how White uses a clean rook deflection to force back-rank checkmate!',
        fen: '3qr1k1/5ppp/8/8/8/8/4QPPP/3RR1K1 w - - 0 28',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'Material is completely equal, but look at the tactical sparks: Black’s king has no luft on g8 (back-rank weakness!), and Black’s e8-rook is the ONLY piece defending e8 while also guarding d8.',
            highlights: [
              { square: 'g8', color: 'amber' },
              { square: 'd8', color: 'green' },
              { square: 'e8', color: 'amber' },
            ],
            arrows: [{ from: 'd1', to: 'd8', color: 'green' }],
          },
          {
            move: 'd1d8',
            commentary:
              '1. Rxd8! A textbook deflection sacrifice! White wins the Queen and lures Black’s e8-rook off the e-file.',
            highlights: [{ square: 'd8', color: 'green' }],
            arrows: [{ from: 'e2', to: 'e8', color: 'green' }],
          },
          {
            move: 'e8d8',
            commentary:
              '1... Rxd8. Black must recapture the rook—otherwise Black is down a full Queen. Now e8 is undefended!',
            highlights: [{ square: 'e8', color: 'amber' }],
            arrows: [{ from: 'e2', to: 'e8', color: 'green' }],
          },
          {
            move: 'e2e8',
            commentary:
              '2. Qe8+! Forcing Black’s rook to capture on e8.',
            highlights: [{ square: 'e8', color: 'green' }],
            arrows: [],
          },
          {
            move: 'd8e8',
            commentary: '2... Rxe8. The only legal move.',
            highlights: [{ square: 'e8', color: 'amber' }],
            arrows: [{ from: 'e1', to: 'e8', color: 'green' }],
          },
          {
            move: 'e1e8',
            commentary:
              '3. Rxe8#! Checkmate! Every move was 100% forcing thanks to Checks → Captures → Threats.',
            highlights: [{ square: 'e8', color: 'green' }],
            arrows: [],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'mg-ch6-ex1',
        title: 'The Royal Knight Fork',
        prompt: 'White to move. Black’s king on g8 and Queen on d7 are aligned for a devastating knight fork. Win the Queen!',
        goal: 'Win the Queen',
        fen: 'r4rk1/pp1q1p1p/2n3p1/8/4N3/8/PP3PPP/R2Q1RK1 w - - 0 18',
        orientation: 'w',
        hint: 'Find the square where your e4-knight gives check to the Black king on g8 AND attacks the Queen on d7 at the same time!',
        steps: [
          {
            accept: ['e4f6'],
            correctComment:
              '1. Nf6+! Royal fork! Checking the king on g8 while attacking the Queen on d7 wins Black’s Queen on the spot.',
            highlights: [
              { square: 'f6', color: 'green' },
              { square: 'g8', color: 'amber' },
              { square: 'd7', color: 'amber' },
            ],
            arrows: [
              { from: 'f6', to: 'g8', color: 'green' },
              { from: 'f6', to: 'd7', color: 'green' },
            ],
            defaultWrongComment:
              'Look for a checking knight fork against Black’s king on g8 and Queen on d7 (Nf6+)!',
          },
        ],
      },
      {
        id: 'mg-ch6-ex2',
        title: 'Pile Up on the Pinned Piece',
        prompt: 'White to move. Black’s c6-knight is pinned to the King on e8 by your b5-bishop. Attack the pinned piece with a pawn to win it!',
        goal: 'Win the Pinned Piece',
        fen: 'r2qk2r/1pp2ppp/2n5/pB2p3/3PP3/8/PPP2PPP/R1BQ1RK1 w kq - 0 9',
        orientation: 'w',
        hint: 'When an enemy piece is pinned and cannot move, attack it with a pawn! Push d4-d5.',
        steps: [
          {
            accept: ['d4d5'],
            correctComment:
              '1. d5! Classic "PP on the PP" (Put Pressure on the Pinned Piece). Because the c6-knight is absolutely pinned to the e8-king, Black loses the knight cleanly!',
            highlights: [
              { square: 'd5', color: 'green' },
              { square: 'c6', color: 'amber' },
            ],
            arrows: [{ from: 'd5', to: 'c6', color: 'green' }],
            wrongMoves: {
              b5c6: 'Bxc6+ trades your strong bishop instead of winning a FULL piece! Attack the pinned knight with d5.',
            },
            defaultWrongComment:
              'Attack the pinned c6-knight with your d-pawn (d5) to win a full piece!',
          },
        ],
      },
      {
        id: 'mg-ch6-ex3',
        title: 'Deflect the Overloaded Queen',
        prompt: 'White to move. Black’s Queen on e7 is overloaded defending both the d8-rook and the back rank. Find the winning deflection!',
        goal: 'Force Checkmate',
        fen: '3r2k1/pp2qppp/8/8/8/8/PP2QPPP/3RR1K1 w - - 0 26',
        orientation: 'w',
        hint: 'Capture the d8-rook with your rook! If Black’s Queen recaptures, she leaves e8 undefended.',
        steps: [
          {
            accept: ['d1d8'],
            correctComment:
              '1. Rxd8+! Deflection! Black’s Queen is forced to abandon the e7/e8 defense.',
            highlights: [{ square: 'd8', color: 'green' }],
            wrongMoves: {
              e2e7: 'Qxe7 loses to Rxd1+! Use the rook on d8 first (Rxd8+) with check!',
            },
            defaultWrongComment:
              'Start with the forcing check 1. Rxd8+ to deflect Black’s overloaded Queen!',
            reply: {
              uci: 'e7d8',
              commentary: 'Black recaptures 1... Qxd8. Now invade e8 with check!',
            },
          },
          {
            accept: ['e2e8'],
            correctComment:
              '2. Qe8+! After 2... Qxe8 3. Rxe8# it is checkmate! Textbook deflection.',
            highlights: [{ square: 'e8', color: 'green' }],
            defaultWrongComment: 'Deliver the back-rank blow with 2. Qe8+!',
          },
        ],
      },
      {
        id: 'mg-ch6-ex4',
        title: 'Discovered Attack Winning the Queen',
        prompt: 'White to move. Your e1-rook lines up with Black’s e7-queen, with only your e5-bishop in between. Move the bishop WITH CHECK to win the Queen!',
        goal: 'Win the Queen',
        fen: 'r4r1k/ppp1qppp/8/4B3/8/8/PPP2PPP/R3R1K1 w - - 0 18',
        orientation: 'w',
        hint: 'Capture on g7 with your bishop! That gives check to the h8-king while uncovering your e1-rook’s attack on Black’s e7-queen.',
        steps: [
          {
            accept: ['e5g7'],
            correctComment:
              '1. Bxg7+! Devastating discovered attack with check! Black MUST deal with the check on h8, allowing 2. Rxe7 next move to win the Queen!',
            highlights: [
              { square: 'g7', color: 'green' },
              { square: 'e7', color: 'amber' },
            ],
            arrows: [{ from: 'e1', to: 'e7', color: 'green' }],
            defaultWrongComment:
              'Unleash a discovered attack with check by playing Bxg7+!',
            reply: {
              uci: 'h8g7',
              commentary: 'Black captures 1... Kxg7. Now take the undefended Queen!',
            },
          },
          {
            accept: ['e1e7'],
            correctComment:
              '2. Rxe7! You win Black’s Queen cleanly thanks to the discovered attack.',
            highlights: [{ square: 'e7', color: 'green' }],
            defaultWrongComment: 'Capture Black’s Queen on e7 with Rxe7!',
          },
        ],
      },
      {
        id: 'mg-ch6-ex5',
        title: 'The Diagonal Skewer',
        prompt: 'White to move. Black’s king on g8 and rook on a2 sit on the same a2–g8 diagonal. Skewer them to win the rook!',
        goal: 'Win the Rook',
        fen: '6k1/6pp/8/8/4B3/8/r4PPP/6K1 w - - 0 30',
        orientation: 'w',
        hint: 'Check the Black king on the a2–g8 diagonal so the king must step aside, exposing the rook behind it!',
        steps: [
          {
            accept: ['e4d5'],
            correctComment:
              '1. Bd5+! Clean diagonal skewer! The Black king must move out of check, leaving the a2-rook completely defenseless.',
            highlights: [
              { square: 'd5', color: 'green' },
              { square: 'a2', color: 'amber' },
            ],
            arrows: [{ from: 'd5', to: 'a2', color: 'green' }],
            defaultWrongComment:
              'Skewer the king and rook along the a2–g8 diagonal with Bd5+!',
            reply: {
              uci: 'g8f8',
              commentary: 'Black steps aside with 1... Kf8. Now capture the rook!',
            },
          },
          {
            accept: ['d5a2'],
            correctComment: '2. Bxa2! You win a full rook with the skewer.',
            highlights: [{ square: 'a2', color: 'green' }],
            defaultWrongComment: 'Capture the rook on a2 with Bxa2!',
          },
        ],
      },
      {
        id: 'mg-ch6-ex6',
        title: 'Remove the Defender',
        prompt: 'White to move. Black’s f6-knight is the ONLY piece defending Black’s Queen on d5. Remove the defender to win material!',
        goal: 'Remove Defender',
        fen: 'r4rk1/pp3ppp/5n2/3q4/8/2B5/PP3PPP/3QR1K1 w - - 0 20',
        orientation: 'w',
        hint: 'Capture the f6-knight with your c3-bishop! If Black recaptures with the g-pawn, the d5-queen is free; if Black trades queens first, you emerge a full piece ahead!',
        steps: [
          {
            accept: ['c3f6'],
            correctComment:
              '1. Bxf6! Removing the defender of the d5-queen! Whether Black plays 1... gxf6 2. Qxd5 or 1... Qxd1 2. Rxd1 gxf6, White wins decisive material!',
            highlights: [
              { square: 'f6', color: 'green' },
              { square: 'd5', color: 'amber' },
            ],
            arrows: [{ from: 'd1', to: 'd5', color: 'green' }],
            wrongMoves: {
              d1d5: 'Qxd5 Nxd5 simply trades Queens! Remove the f6-knight first with Bxf6.',
            },
            defaultWrongComment:
              'Remove the sole defender of Black’s d5-queen by capturing on f6 (Bxf6)!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 7: Attacking the King
  // =========================================================================
  {
    id: 'middlegame-ch7',
    number: 7,
    title: 'Attacking the King',
    subtitle: 'Open lines, bring all attackers into the fight, and master classic mating patterns.',
    difficulty: 'Intermediate',
    principles: [
      {
        title: 'Attacks Succeed When Attackers Outnumber Defenders',
        explanation:
          'A lone Queen rarely checkmates a castled king. Successful kingside attacks require bringing 3 or 4 pieces (Queen, Bishop, Knight, and often a Rook lift) to the enemy king’s sector while the enemy defenders are stuck on the opposite wing.',
        keyTakeaway: 'Before sacrificing, count: do you have more attackers than your opponent has defenders?',
      },
      {
        title: 'Destroy the Pawn Shield & Open Files',
        explanation:
          'Pawns in front of a castled king are its fortress walls. In opposite-side castling, launch a pawn storm (g4-g5, h4-h5) to pry open the g- or h-file for your heavy pieces. Against a same-side castled king, target f7/h7 or g7.',
        keyTakeaway: 'No open lines, no checkmate—use pawn levers or sacrifices to rip open the king’s shelter.',
      },
      {
        title: 'Recognize Classic Sacrificial Patterns (The Greek Gift)',
        explanation:
          'When Black’s knight has left f6 (leaving h7 undefended), White has a bishop aiming at h7, a knight ready to jump to g5, and a Queen ready to swing to h5, the classic Bxh7+! Greek Gift sacrifice often leads to a forced checkmate.',
        keyTakeaway: 'Missing f6-knight + Bishop on d3 + Knight on f3 + Queen ready for h5 = check Bxh7+!',
      },
    ],
    thoughtProcess: [
      'Check if the enemy king’s main defender (usually the f6- or f3-knight) is missing or can be driven away.',
      'Count attackers vs. defenders in the king’s zone; bring a fresh piece (like a rook lift) if needed.',
      'Look for hooks in the enemy pawn shield (e.g., ...h6 or ...g6) that your pawns can attack to open a file.',
      'Check forcing sacrifices (Bxh7+, Bxh6, Rxf6) by calculating the king’s escape squares carefully.',
      'Never neglect your own king’s safety while attacking—watch for back-rank mates and center counterstrikes.',
    ],
    commonMistakes: [
      'Attacking with only one or two pieces while your rooks sit asleep on the back rank.',
      'Playing the Greek Gift (Bxh7+) when Black still has a defender guarding g5 or h7 (like a Queen on d8/e7 covering g5).',
      'Slowing down in an opposite-side castling race to defend tiny flank threats instead of opening lines first.',
    ],
    examples: [
      {
        title: 'The Classic Greek Gift Sacrifice (Bxh7+!)',
        summary:
          'Black’s knight left f6, leaving h7 vulnerable. Watch White unleash the most famous attacking pattern in chess: Bxh7+, Ng5+, Qh5, and checkmate!',
        fen: 'r1bq1rk1/ppp2ppp/2n1p3/3pP3/3P4/2PB1N2/PP3PPP/R1BQ1RK1 w - - 0 10',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'Check the Greek Gift checklist: 1) Black has NO knight on f6 guarding h7; 2) White’s pawn on e5 blocks Black’s pieces from returning to the kingside; 3) White’s d3-bishop aims at h7, f3-knight can jump to g5, and d1-queen can swing to h5. All systems are GO!',
            highlights: [
              { square: 'h7', color: 'amber' },
              { square: 'd3', color: 'green' },
              { square: 'f3', color: 'green' },
            ],
            arrows: [{ from: 'd3', to: 'h7', color: 'green' }],
          },
          {
            move: 'd3h7',
            commentary:
              '1. Bxh7+! The Greek Gift! White tears open Black’s kingside shelter with check.',
            highlights: [{ square: 'h7', color: 'green' }],
            arrows: [],
          },
          {
            move: 'g8h7',
            commentary: '1... Kxh7. Black accepts the bishop. Now the knight leaps in with check!',
            highlights: [{ square: 'h7', color: 'amber' }],
            arrows: [{ from: 'f3', to: 'g5', color: 'green' }],
          },
          {
            move: 'f3g5',
            commentary:
              '2. Ng5+! Driving the Black king back or forward while clearing the way for the Queen to enter h5!',
            highlights: [{ square: 'g5', color: 'green' }],
            arrows: [{ from: 'd1', to: 'h5', color: 'blue' }],
          },
          {
            move: 'h7g8',
            commentary:
              '2... Kg8. Black retreats to g8 (if 2... Kg6, White plays 3. Qd3+ or 3. h4 with a crushing attack). Now the Queen enters!',
            highlights: [{ square: 'g8', color: 'amber' }],
            arrows: [{ from: 'd1', to: 'h5', color: 'green' }],
          },
          {
            move: 'd1h5',
            commentary:
              '3. Qh5! Threatening 4. Qh7# immediately! Black has only one way to stop Qh7#—by giving the king an escape square via ...Re8.',
            highlights: [
              { square: 'h5', color: 'green' },
              { square: 'h7', color: 'amber' },
            ],
            arrows: [{ from: 'h5', to: 'h7', color: 'green' }],
          },
          {
            move: 'f8e8',
            commentary: '3... Re8. Black clears f8 for the king to flee. Now White hits f7!',
            highlights: [{ square: 'f7', color: 'amber' }],
            arrows: [{ from: 'h5', to: 'f7', color: 'green' }],
          },
          {
            move: 'h5f7',
            commentary:
              '4. Qxf7+! Sweeping f7 with check, forcing 4... Kh8, and after 5. Qh5+ Kg8 6. Qh7+ Kf8 7. Qh8+ Ke7 8. Qxg7# White delivers checkmate!',
            highlights: [{ square: 'f7', color: 'green' }],
            arrows: [{ from: 'f7', to: 'h5', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'mg-ch7-ex1',
        title: 'Unleash the Greek Gift!',
        prompt: 'White to move. Black’s f6-knight is absent and your pieces are poised for the classic Greek Gift attack. Start the winning combination!',
        goal: 'Launch Greek Gift',
        fen: 'r1bq1rk1/ppp2ppp/2n1p3/3pP3/3P4/2PB1N2/PP3PPP/R1BQ1RK1 w - - 0 10',
        orientation: 'w',
        hint: 'Tear open the h7 pawn with your bishop, then follow up with Ng5+!',
        steps: [
          {
            accept: ['d3h7'],
            correctComment:
              '1. Bxh7+! You shatter Black’s kingside fortress with the classic Greek Gift sacrifice.',
            highlights: [{ square: 'h7', color: 'green' }],
            wrongMoves: {
              f3g5: 'If 1. Ng5 right away, Black simply plays 1... h6 and kicks your knight back! Sacrifice on h7 first.',
            },
            defaultWrongComment:
              'Launch the classic Greek Gift sacrifice with Bxh7+!',
            reply: {
              uci: 'g8h7',
              commentary: 'Black accepts with 1... Kxh7. Now bring the knight into the attack with check!',
            },
          },
          {
            accept: ['f3g5'],
            correctComment:
              '2. Ng5+! Check! The knight clears the path for Qh5 and forces Black’s king into a mating net.',
            highlights: [{ square: 'g5', color: 'green' }],
            arrows: [{ from: 'd1', to: 'h5', color: 'green' }],
            defaultWrongComment:
              'Follow up the Greek Gift with 2. Ng5+ to drive the king and clear h5 for your Queen!',
          },
        ],
      },
      {
        id: 'mg-ch7-ex2',
        title: 'Opposite-Side Castling Pawn Storm',
        prompt: 'White to move. The kings are castled on opposite wings, and Black played ...h6 creating a "hook". Push the pawn that rips open the kingside!',
        goal: 'Open Attacking Files',
        fen: 'r2q1rk1/ppp1b1p1/2np1n1p/4p3/4P1P1/2NPBN2/PPP1QP1P/2KR3R w - - 0 12',
        orientation: 'w',
        hint: 'When your opponent has a pawn hook on h6, march your g-pawn to g5 to force open the g- or h-file!',
        steps: [
          {
            accept: ['g4g5'],
            correctComment:
              '1. g5! Classic opposite-side castling pawn storm. Attacking the h6 hook forces open the g- and h-files straight toward Black’s king while your h1-rook is already waiting!',
            highlights: [
              { square: 'g5', color: 'green' },
              { square: 'h6', color: 'amber' },
            ],
            arrows: [{ from: 'h1', to: 'h6', color: 'green' }],
            wrongMoves: {
              h2h4: 'h4 is okay, but g5 immediately attacks both the f6-knight and the h6-hook, ripping open the kingside right now!',
            },
            defaultWrongComment:
              'Strike at Black’s h6 hook and f6-knight immediately with g4-g5!',
          },
        ],
      },
      {
        id: 'mg-ch7-ex3',
        title: 'The Rook Lift',
        prompt: 'White to move. Your Queen and bishop are already aiming at Black’s castled king, but you need one more attacker. Execute a classic rook lift to bring your e1-rook to the kingside!',
        goal: 'Swing Rook to Attack',
        fen: 'r2q1rk1/ppp2ppp/2np4/4p1B1/4P3/2NP3Q/PPP2PPP/R3R1K1 w - - 0 13',
        orientation: 'w',
        hint: 'Lift your e1-rook to the 3rd rank (Re3) so it can swing across to g3 or h3 and join the mating attack!',
        steps: [
          {
            accept: ['e1e3'],
            correctComment:
              '1. Re3! The classic Rook Lift! Your rook glides up to the 3rd rank, preparing Rg3 or Rh3 to overwhelm Black’s kingside defenders.',
            highlights: [{ square: 'e3', color: 'green' }],
            arrows: [
              { from: 'e3', to: 'g3', color: 'green' },
              { from: 'e3', to: 'h3', color: 'blue' },
            ],
            defaultWrongComment:
              'Bring a fresh attacker into the fight with the rook lift Re1-e3!',
          },
        ],
      },
      {
        id: 'mg-ch7-ex4',
        title: 'Destroy the Castled King’s Shield',
        prompt: 'White to move. Black’s king is huddled behind g7 and h6, while your Queen on h5 and bishop on c1 aim straight at h6. Smash through the pawn shield!',
        goal: 'Shatter Pawn Shield',
        fen: 'r2q1rk1/ppp2pp1/2np3p/4p2Q/4P3/2NP4/PPP2PPP/R1B2RK1 w - - 0 13',
        orientation: 'w',
        hint: 'Your c1-bishop can sacrifice itself on h6 to rip open Black’s king! Calculate 1. Bxh6 gxh6 2. Qxh6.',
        steps: [
          {
            accept: ['c1h6'],
            correctComment:
              '1. Bxh6! Ripping away the king’s pawn shield! After 1... gxh6 2. Qxh6, Black’s king is completely naked and faces unstoppable threats like Rae1–e3–g3 and Nd5–f6+.',
            highlights: [{ square: 'h6', color: 'green' }],
            wrongMoves: {
              h5h6: 'Qxh6 loses your Queen to ...gxh6! Sacrifice the BISHOP (Bxh6) so your Queen can recapture on h6.',
            },
            defaultWrongComment:
              'Shatter Black’s kingside shield by sacrificing the bishop on h6 (Bxh6)!',
          },
        ],
      },
      {
        id: 'mg-ch7-ex5',
        title: 'Mate on the Weak Dark Squares',
        prompt: 'White to move. Black’s dark-squared bishop is gone, and your Queen and bishop already eye g7. Deliver the knockout blow!',
        goal: 'Checkmate in 2',
        fen: 'r4rk1/ppp2p1p/3p1Bp1/4p2Q/4P3/8/PPP2PPP/R4RK1 w - - 0 17',
        orientation: 'w',
        hint: 'Your bishop on f6 already seals g7 and h8! Where should your Queen step to threaten unstoppable mate on g7?',
        steps: [
          {
            accept: ['h5h6'],
            correctComment:
              '1. Qh6! Threatening 2. Qg7# on the next move—and Black has zero defense on the weakened dark squares!',
            highlights: [
              { square: 'h6', color: 'green' },
              { square: 'g7', color: 'amber' },
            ],
            arrows: [{ from: 'h6', to: 'g7', color: 'green' }],
            wrongMoves: {
              h5g5: 'Qg5 allows ...h6, kicking your Queen away! Step straight to h6 (Qh6) where Qg7# is unstoppable.',
            },
            defaultWrongComment:
              'Step your Queen into the dark-square hole on h6 (Qh6) to threaten unstoppable mate on g7!',
            reply: {
              uci: 'f8e8',
              commentary: 'Black tries 1... Rfe8, helpless against the mate threat. Deliver checkmate!',
            },
          },
          {
            accept: ['h6g7'],
            correctComment:
              '2. Qg7#! Checkmate! A textbook dark-square mating net with Queen + Bishop.',
            highlights: [{ square: 'g7', color: 'green' }],
            defaultWrongComment: 'Deliver checkmate on g7 with Qg7#!',
          },
        ],
      },
      {
        id: 'mg-ch7-ex6',
        title: 'Attack the Uncastled King Along the e-File',
        prompt: 'White to move. Black’s king is stuck on e8, pinning Black’s e7-queen to the king! Attack the pinned Queen to win it!',
        goal: 'Exploit e-File Pin',
        fen: 'r1b1k2r/ppp1qppp/2n5/8/3P4/2N2N2/PPP2PPP/R1BQR1K1 w kq - 0 10',
        orientation: 'w',
        hint: 'Black’s Queen on e7 is pinned to the uncastled king on e8 by your e1-rook! Jump a knight to attack the pinned Queen.',
        steps: [
          {
            accept: ['c3d5'],
            correctComment:
              '1. Nd5! Because Black’s Queen is pinned to the uncastled king on e8, she cannot flee the e-file (and 1... Qd6 allows 2. Bf4 or 2. Nxe7). Leaving the king in the center is fatal!',
            highlights: [
              { square: 'd5', color: 'green' },
              { square: 'e7', color: 'amber' },
              { square: 'e8', color: 'amber' },
            ],
            arrows: [{ from: 'e1', to: 'e8', color: 'green' }],
            defaultWrongComment:
              'Attack Black’s pinned Queen on e7 with your c3-knight (Nd5)!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 8: Prophylaxis & Stopping Counterplay
  // =========================================================================
  {
    id: 'middlegame-ch8',
    number: 8,
    title: 'Prophylaxis & Stopping Counterplay',
    subtitle: 'Anticipate your opponent’s best plan and shut it down before it even begins.',
    difficulty: 'Advanced',
    principles: [
      {
        title: 'Always Ask: "What Does My Opponent Want?"',
        explanation:
          'Prophylaxis—made famous by Aron Nimzowitsch, Tigran Petrosian, and Anatoly Karpov—means thinking about your opponent’s next plan before rushing ahead with your own. Stopping their only source of counterplay often wins the game effortlessly.',
        keyTakeaway: 'Before playing your own move, ask: "If it were my opponent’s turn, what would they play?"',
      },
      {
        title: 'Kill Counterplay Before Converting',
        explanation:
          'When you already have a strategic advantage (better structure, extra space, or a strong outpost), your opponent’s only hope is active counterplay—usually a pawn break or a piece invasion. Prevent that break first, and they will be left completely helpless.',
        keyTakeaway: 'Do not rush! When your opponent has no counterplay, you have all the time in the world.',
      },
      {
        title: 'Small Preventive Moves Save Games',
        explanation:
          'Quiet moves like h3 (stopping ...Bg4 and making luft), a4 (stopping ...b5), or c3 (denying ...Nd4/Bb4) may look modest, but they keep your position airtight and prevent tactical accidents.',
        keyTakeaway: 'A single well-timed prophylactic move (a4, h3, c3, Kh1) can neutralize an entire enemy plan.',
      },
    ],
    thoughtProcess: [
      'Pause and switch seats mentally: what is your opponent’s dream move or pawn break right now?',
      'Check if that enemy idea is dangerous (opens a file, pins a key defender, activates a bad piece, or frees their game).',
      'Look for a quiet prophylactic move that prevents their idea while still improving your own position.',
      'Check for back-rank mate threats—does your king need luft (h3 or g3) before your rooks leave the back rank?',
      'Once their counterplay is paralyzed, calmly execute your own winning plan.',
    ],
    commonMistakes: [
      'Tunnel vision: focusing 100% on your own attack while allowing an obvious enemy pawn break or back-rank mate.',
      'Playing unnecessary prophylactic moves (like a3 and h3) when an urgent central strike or tactic is required.',
      'Rushing to cash in an advantage while the opponent still has active pieces and counterplay.',
    ],
    examples: [
      {
        title: 'Karpov-Style Prophylaxis: Stopping ...b5 and ...Bg4',
        summary:
          'White has a strong space advantage. Instead of rushing recklessly, watch how White calmly shuts down Black’s queenside expansion (...b5) and pins (...Bg4), leaving Black completely paralyzed.',
        fen: 'r1bq1rk1/1p2bppp/p1np1n2/4p3/4P3/2NPBN2/PPP1BPPP/R2Q1RK1 w - - 0 9',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'Ask the golden prophylactic question: "What does Black want to play?" Black just played ...a6 with a crystal-clear threat: 1... b5! followed by ...Bb7, gaining queenside space and active counterplay. How can White stop ...b5 cold?',
            highlights: [
              { square: 'a6', color: 'amber' },
              { square: 'b5', color: 'amber' },
            ],
            arrows: [{ from: 'a2', to: 'a4', color: 'green' }],
          },
          {
            move: 'a2a4',
            commentary:
              '1. a4! Classic Karpov prophylaxis! By clamping down on b5, White stops ...b5 permanently and fixes Black’s queenside pawns. Now Black’s a6 pawn is a target and b6 is weakened.',
            highlights: [
              { square: 'a4', color: 'green' },
              { square: 'b5', color: 'blue' },
            ],
            arrows: [{ from: 'a4', to: 'b5', color: 'green' }],
          },
          {
            move: 'c8e6',
            commentary:
              '1... Be6. Denied ...b5, Black develops toward the center and prepares ...d5! Again ask: what does Black want? ...d5 would free Black’s entire game.',
            highlights: [{ square: 'd5', color: 'amber' }],
            arrows: [{ from: 'd6', to: 'd5', color: 'amber' }],
          },
          {
            move: 'h2h3',
            commentary:
              '2. h3! Another smart prophylactic move: it stops ...Ng4 (which would harass White’s strong e3-bishop) and creates safe luft for White’s king.',
            highlights: [
              { square: 'h3', color: 'green' },
              { square: 'g4', color: 'blue' },
            ],
            arrows: [],
          },
          {
            move: 'h7h6',
            commentary: '2... h6. Black plays a waiting move, struggling to find an active plan.',
            highlights: [{ square: 'h6', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'd1d2',
            commentary:
              '3. Qd2! With Black’s counterplay (...b5 and ...Ng4) completely neutralized, White calmly connects rooks and prepares Rad1 and Nd5. That is the art of prophylaxis!',
            highlights: [{ square: 'd2', color: 'green' }],
            arrows: [{ from: 'a1', to: 'd1', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'mg-ch8-ex1',
        title: 'Stop the Queenside Expansion (...b5)',
        prompt: 'White to move. Black just played ...a6 and is threatening ...b5 to gain space and kick your pieces. Clamp down on b5 immediately!',
        goal: 'Prevent ...b5',
        fen: 'r1bq1rk1/1p2bppp/p1np1n2/4p3/4P3/2NPBN2/PPP1BPPP/R2Q1RK1 w - - 0 9',
        orientation: 'w',
        hint: 'Which queenside pawn push stops ...b5 cold and fixes Black’s queenside?',
        steps: [
          {
            accept: ['a2a4'],
            correctComment:
              '1. a4! Textbook prophylaxis. You completely shut down Black’s ...b5 expansion and leave Black’s queenside cramped.',
            highlights: [
              { square: 'a4', color: 'green' },
              { square: 'b5', color: 'blue' },
            ],
            wrongMoves: {
              a2a3: 'a3 does NOT stop ...b5! Push a4 to clamp down on the b5 square.',
            },
            defaultWrongComment:
              'Clamp down on the b5 square with a2-a4 to prevent Black’s ...b5 counterplay!',
          },
        ],
      },
      {
        id: 'mg-ch8-ex2',
        title: 'Prevent the Annoying Pin (...Bg4)',
        prompt: 'White to move. Black wants to play ...Bg4, pinning your f3-knight and weakening your control of d4 and d5. Prevent it proactively!',
        goal: 'Prevent ...Bg4',
        fen: 'r2q1rk1/pp2bppp/2np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 8',
        orientation: 'w',
        hint: 'Take away the g4 square with a quiet kingside pawn move that also gives your king luft!',
        steps: [
          {
            accept: ['h2h3'],
            correctComment:
              '1. h3! Simple, strong prophylaxis: you prevent ...Bg4 permanently, keep your f3-knight free to guard d4/d5, and give your king breathing room.',
            highlights: [
              { square: 'h3', color: 'green' },
              { square: 'g4', color: 'blue' },
            ],
            wrongMoves: {
              c1e3: 'Be3 allows 1... Bg4 pinning your knight. Play h3 first to deny g4!',
            },
            defaultWrongComment:
              'Take away the g4 square proactively with h2-h3!',
          },
        ],
      },
      {
        id: 'mg-ch8-ex3',
        title: 'Deny the Enemy Knight Outpost',
        prompt: 'White to move. You have a monster knight on d5, but Black wants to jump ...Nd4 into your camp. Play the prophylactic pawn move that takes away d4 forever!',
        goal: 'Deny d4 Outpost',
        fen: 'r2q1rk1/pp3ppp/2np1b2/3Np3/4P3/3P1N2/PPP1BPPP/R2Q1RK1 w - - 0 12',
        orientation: 'w',
        hint: 'Which pawn move takes away both d4 and b4 from Black’s c6-knight?',
        steps: [
          {
            accept: ['c2c3'],
            correctComment:
              '1. c3! Pure domination. You deny Black’s knight both d4 and b4, while your own knight on d5 remains untouchable!',
            highlights: [
              { square: 'c3', color: 'green' },
              { square: 'd4', color: 'blue' },
            ],
            wrongMoves: {
              c2c4: 'c4 weakens the d4 square forever—Black would jump straight into ...Nd4! Play c3 instead.',
            },
            defaultWrongComment:
              'Push c2-c3 to take away the d4 square from Black’s knight!',
          },
        ],
      },
      {
        id: 'mg-ch8-ex4',
        title: 'Make Luft Before Leaving the Back Rank',
        prompt: 'White to move. You are up a clean pawn and want to activate your rook, but Black’s rook on d8 threatens a sneaky back-rank mate! Play the prophylactic safety move first.',
        goal: 'Prevent Back-Rank Mate',
        fen: '3r2k1/5ppp/p3p3/1p6/8/1P6/P4PPP/2R3K1 w - - 0 26',
        orientation: 'w',
        hint: 'Don’t rush with Rc7 yet—check your own back rank! Give your king an escape square (luft) first.',
        steps: [
          {
            accept: ['h2h3', 'g2g3', 'g1f1'],
            correctComment:
              'Smart prophylaxis! Giving your king luft (h3, g3, or Kf1) eliminates all back-rank mate tricks forever. Now your rook is free to invade and convert your extra pawn safely!',
            highlights: [{ square: 'g1', color: 'green' }],
            wrongMoves: {
              c1c7: 'BLUNDER! 1. Rc7 runs straight into 1... Rd1#! Always check back-rank safety before invading!',
            },
            defaultWrongComment:
              'Eliminate Black’s back-rank mate threat (...Rd1#) first by making luft (h3, g3, or Kf1)!',
          },
        ],
      },
      {
        id: 'mg-ch8-ex5',
        title: 'The Maroczy Bind: Stop ...d5 Forever',
        prompt: 'White to move. Black’s pieces are cramped, and their only freeing pawn break is ...d6-d5. Establish the famous Maroczy Bind to clamp down on d5!',
        goal: 'Prevent ...d5',
        fen: 'r1bq1rk1/pp2bppp/2np1n2/8/3NP3/4B3/PPP1BPPP/RN1Q1RK1 w - - 0 9',
        orientation: 'w',
        hint: 'Push your c-pawn to c4! Together with e4, it forms a vise grip over the d5 square.',
        steps: [
          {
            accept: ['c2c4'],
            correctComment:
              '1. c4! The famous Maroczy Bind! With pawns on c4 and e4, White permanently clamps down on the d5 square, suffocating Black’s counterplay.',
            highlights: [
              { square: 'c4', color: 'green' },
              { square: 'e4', color: 'green' },
              { square: 'd5', color: 'blue' },
            ],
            arrows: [
              { from: 'c4', to: 'd5', color: 'green' },
              { from: 'e4', to: 'd5', color: 'green' },
            ],
            defaultWrongComment:
              'Establish the Maroczy Bind with c2-c4 to clamp down on d5!',
          },
        ],
      },
      {
        id: 'mg-ch8-ex6',
        title: 'Shut Down the Enemy’s Only Active Piece',
        prompt: 'White to move. Black’s bishop on c5 is their only active piece, slicing toward f2. Neutralize it with a calm prophylactic move!',
        goal: 'Neutralize Active Piece',
        fen: 'r2q1rk1/ppp2ppp/2np1n2/2b1p3/4P3/2NPBN2/PPP2PPP/R2Q1RK1 w - - 0 9',
        orientation: 'w',
        hint: 'Offer a trade of your e3-bishop for Black’s active c5-bishop—or capture it right away (Bxc5)—to kill Black’s diagonal pressure!',
        steps: [
          {
            accept: ['e3c5'],
            correctComment:
              '1. Bxc5! You immediately eliminate Black’s only active piece AND damage Black’s structure after 1... dxc5, leaving a permanent hole on d5!',
            highlights: [
              { square: 'c5', color: 'green' },
              { square: 'd5', color: 'blue' },
            ],
            defaultWrongComment:
              'Eliminate Black’s active c5-bishop right away with Bxc5!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 9: Exchanges & Simplification
  // =========================================================================
  {
    id: 'middlegame-ch9',
    number: 9,
    title: 'Exchanges & Simplification',
    subtitle: 'Know when to trade pieces, when to avoid trades, and which pieces to keep.',
    difficulty: 'Advanced',
    principles: [
      {
        title: 'Ahead in Material? Trade Pieces, Not Pawns!',
        explanation:
          'When you are ahead a piece or an exchange, every pair of pieces traded brings you closer to a trivially won endgame and kills your opponent’s tactical counterplay. Avoid trading pawns, because you need pawns to promote!',
        keyTakeaway: 'Up material: trade pieces (especially Queens), keep pawns.',
      },
      {
        title: 'Attacking or Cramped? Follow Opposite Rules!',
        explanation:
          'If you are attacking the enemy king, KEEP pieces on the board—especially Queens! Conversely, if you are cramped with less space, trading off 1 or 2 pairs of pieces relieves congestion and frees your remaining army.',
        keyTakeaway: 'Attacking side avoids trades; defending/cramped side seeks trades.',
      },
      {
        title: 'Trade Your Bad Piece for Their Best Defender',
        explanation:
          'Even in equal material, a trade is hugely profitable if you swap your passive piece for your opponent’s most active piece—or if you eliminate the key defender of their castled king (like trading off the fianchettoed Dragon bishop with Bh6!).',
        keyTakeaway: 'It’s not what comes off the board that matters—it’s what stays ON the board!',
      },
    ],
    thoughtProcess: [
      'Check the material balance: if you are ahead, look for forcing piece trades (especially Queens).',
      'Assess who is attacking and who has more space—keep pieces on if you are attacking or hold a space edge.',
      'Before agreeing to any trade, ask: "Whose remaining pieces will be better after this swap?"',
      'Look for opportunities to trade off the opponent’s key king defender (e.g., Bh6 vs a g7-bishop).',
      'Avoid trades that help your opponent develop a sleeping piece or fix their broken pawn structure.',
    ],
    commonMistakes: [
      'Mindlessly trading pieces just to "simplify" when you actually have a raging kingside attack.',
      'Trading your active centralized knight or good bishop for a passive enemy piece on the edge.',
      'Allowing a complicated tactical mess when you are already up a full rook and could simply trade Queens.',
    ],
    examples: [
      {
        title: 'Trading Off the Dragon Bishop (Bh6!)',
        summary:
          'Black’s fianchettoed g7-bishop is the pillar of Black’s kingside fortress. Watch how White uses a Queen + Bishop battery to force its exchange and leave Black’s dark squares defenseless.',
        fen: 'r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPP1Q1PP/2KR1B1R w - - 0 10',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'Look at Black’s g7-bishop: it defends the entire castled king and guards f6, g7, and h6. White’s plan in the Yugoslav Attack is crystal clear: form a Qd2–Be3 battery and play Bh6 to trade off Black’s prized defender!',
            highlights: [
              { square: 'g7', color: 'amber' },
              { square: 'e3', color: 'green' },
            ],
            arrows: [{ from: 'e2', to: 'd2', color: 'green' }],
          },
          {
            move: 'e2d2',
            commentary:
              '1. Qd2! Forming the classic Queen + Bishop battery aimed directly at h6.',
            highlights: [
              { square: 'd2', color: 'green' },
              { square: 'e3', color: 'green' },
            ],
            arrows: [{ from: 'e3', to: 'h6', color: 'green' }],
          },
          {
            move: 'c8d7',
            commentary: '1... Bd7. Black finishes queenside development.',
            highlights: [{ square: 'd7', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'e3h6',
            commentary:
              '2. Bh6! Offering the trade of White’s e3-bishop for Black’s irreplaceable g7-bishop. Black cannot avoid this exchange without losing the h-pawn or the rook!',
            highlights: [
              { square: 'h6', color: 'green' },
              { square: 'g7', color: 'amber' },
            ],
            arrows: [{ from: 'h6', to: 'g7', color: 'green' }],
          },
          {
            move: 'g7h6',
            commentary: '2... Bxh6. Black captures, hoping to relieve pressure.',
            highlights: [{ square: 'h6', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'd2h6',
            commentary:
              '3. Qxh6! Mission accomplished: Black’s key dark-squared defender is gone, White’s Queen sits right next to Black’s king, and h4–h5 will rip open the h-file for checkmate!',
            highlights: [{ square: 'h6', color: 'green' }],
            arrows: [{ from: 'h2', to: 'h5', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'mg-ch9-ex1',
        title: 'Up Material? Force the Queen Trade!',
        prompt: 'White to move. You are up a full Knight, and Black’s Queen is their only hope for tricks. Force a Queen trade to shut down all counterplay!',
        goal: 'Force Queen Trade',
        fen: '4r1k1/pp3ppp/2p5/8/4q3/2N5/PP2QPPP/4R1K1 w - - 0 24',
        orientation: 'w',
        hint: 'Capture Black’s Queen on e4! After Qxe4 Rxe4 Nxe4, you emerge a clean knight up in a completely winning endgame.',
        steps: [
          {
            accept: ['e2e4', 'c3e4'],
            correctComment:
              'Excellent simplification! Capturing Black’s Queen on e4 (either with Qxe4 or Nxe4) kills 100% of Black’s counterplay and converts your material advantage effortlessly.',
            highlights: [{ square: 'e4', color: 'green' }],
            wrongMoves: {
              e2f1: 'Don’t retreat passively when you can eliminate Black’s Queen on e4 and shut down all counterplay!',
            },
            defaultWrongComment:
              'Trade off Black’s Queen immediately with Qxe4 to convert your material advantage effortlessly!',
          },
        ],
      },
      {
        id: 'mg-ch9-ex2',
        title: 'Attacking? Keep the Queens On!',
        prompt: 'White to move. You have a crushing kingside attack against Black’s exposed king, and Black just offered a Queen trade with ...Qd7–f5. Decline the trade and keep the attack raging!',
        goal: 'Avoid Queen Trade',
        fen: 'r4rk1/ppp2p1p/3p1Bp1/4pq2/4P3/5Q2/PPP2PPP/R4RK1 w - - 1 18',
        orientation: 'w',
        hint: 'Never trade Queens when you are attacking! Slide your Queen toward the dark squares (e3 or h3 -> h6) instead of trading on f5.',
        steps: [
          {
            accept: ['f3e3', 'f3h3'],
            correctComment:
              'Great decision! Declining the Queen trade (Qe3 or Qh3) keeps your mating attack alive—Black’s dark squares (h6/g7) are fatally weak as long as Queens remain on the board!',
            highlights: [{ square: 'h6', color: 'green' }],
            wrongMoves: {
              f3f5: 'Qxf5 gxf5 hands away your entire mating attack! When attacking an exposed king, keep the Queens ON the board.',
            },
            defaultWrongComment:
              'Do NOT trade Queens when you have a winning attack! Sidestep with Qe3 or Qh3 to keep targeting h6 and g7.',
          },
        ],
      },
      {
        id: 'mg-ch9-ex3',
        title: 'Eliminate the Fianchettoed Defender',
        prompt: 'White to move. Your Queen and bishop are lined up on the c1–h6 diagonal. Force the exchange of Black’s prized g7-bishop!',
        goal: 'Trade Key Defender',
        fen: 'r2q1rk1/pp1bppbp/2np1np1/8/3NP3/2N1BP2/PPPQR1PP/2KR1B2 w - - 0 11',
        orientation: 'w',
        hint: 'Step your e3-bishop to h6, supported by your d2-queen, to eliminate Black’s g7-bishop!',
        steps: [
          {
            accept: ['e3h6'],
            correctComment:
              '1. Bh6! You force the trade of Black’s vital dark-squared defender, stripping Black’s castled king of its main shield.',
            highlights: [
              { square: 'h6', color: 'green' },
              { square: 'g7', color: 'amber' },
            ],
            arrows: [{ from: 'h6', to: 'g7', color: 'green' }],
            defaultWrongComment:
              'Use your Queen + Bishop battery to play Bh6 and trade off Black’s g7-bishop!',
          },
        ],
      },
      {
        id: 'mg-ch9-ex4',
        title: 'Relieve a Cramped Position via Trades',
        prompt: 'Black to move. White has an active Italian bishop on c4 aiming at f7. Trade off your passive bishop for White’s best minor piece to free your position!',
        goal: 'Trade to Free Game',
        fen: 'r2q1rk1/ppp2ppp/2npbn2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 b - - 0 8',
        orientation: 'b',
        hint: 'Capture White’s active light-squared bishop on c4 with your e6-bishop!',
        steps: [
          {
            accept: ['e6c4'],
            correctComment:
              '1... Bxc4! When cramped, trading off the opponent’s most active attacking piece (the c4-bishop) relieves pressure and gives Black a comfortable game.',
            highlights: [{ square: 'c4', color: 'green' }],
            defaultWrongComment:
              'Trade off White’s active c4-bishop immediately with ...Bxc4!',
          },
        ],
      },
      {
        id: 'mg-ch9-ex5',
        title: 'Simplify into a Won Pawn Endgame',
        prompt: 'White to move. You have an extra passed pawn on d5 and an active king. Trade off the last pair of rooks to enter an effortlessly won King-and-Pawn endgame!',
        goal: 'Trade into Won Endgame',
        fen: '2r5/pp1k1ppp/8/3P4/8/4K3/PP3PPP/2R5 w - - 0 32',
        orientation: 'w',
        hint: 'Capture on c8 to trade off the last pair of rooks! In the resulting King-and-Pawn endgame, your extra passed d-pawn wins easily.',
        steps: [
          {
            accept: ['c1c8'],
            correctComment:
              '1. Rxc8! After 1... Kxc8 2. Kd4, your extra passed d-pawn and active king guarantee an effortless King-and-Pawn endgame win.',
            highlights: [
              { square: 'c8', color: 'green' },
              { square: 'd5', color: 'blue' },
            ],
            defaultWrongComment:
              'Trade off the last pair of rooks with Rxc8 to enter a trivially won pawn endgame!',
          },
        ],
      },
      {
        id: 'mg-ch9-ex6',
        title: 'Trade Off the Enemy’s Monster Outpost Knight',
        prompt: 'Black to move. White’s knight on d5 is paralyzing your entire position. Trade it off immediately before it decides the game!',
        goal: 'Eliminate Strong Piece',
        fen: 'r2q1rk1/pp2bppp/3p1n2/3Np3/4P3/3P1N2/PPP1BPPP/R2Q1RK1 b - - 1 11',
        orientation: 'b',
        hint: 'Don’t let White’s d5-knight live forever! Capture it immediately with your f6-knight.',
        steps: [
          {
            accept: ['f6d5'],
            correctComment:
              '1... Nxd5! Eliminating White’s dominant outpost knight is top priority—even though White recaptures exd5, Black’s pieces can finally breathe!',
            highlights: [{ square: 'd5', color: 'green' }],
            wrongMoves: {
              f8e8: 'Ignoring the monster on d5 lets White play Nxe7+ and dominate the board! Capture on d5 immediately.',
            },
            defaultWrongComment:
              'Eliminate White’s dominating d5-knight right away with ...Nxd5!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 10: Converting Advantages into Winning Endgames
  // =========================================================================
  {
    id: 'middlegame-ch10',
    number: 10,
    title: 'Converting Advantages into Endgames',
    subtitle: 'Use the Principle of Two Weaknesses and clean liquidation to close out won games.',
    difficulty: 'Advanced',
    principles: [
      {
        title: 'The Principle of Two Weaknesses',
        explanation:
          'A single weakness is often defendable if your opponent crowds all their pieces around it. To break through, tie their pieces down to the first weakness, then open a SECOND front on the opposite side of the board. Their overworked defenders will snap!',
        keyTakeaway: 'Fix one weakness, tie them down, then open a second weakness on the far wing.',
      },
      {
        title: 'Transform Dynamic Advantages into Static Ones',
        explanation:
          'Temporary advantages (like a lead in development or an attack) can evaporate if you hesitate. Great players cash in dynamic superiority for permanent static advantages—such as an extra pawn, a passed pawn, or a ruined enemy pawn structure.',
        keyTakeaway: 'Cash in temporary activity for permanent gains (material, structure, or a won endgame).',
      },
      {
        title: 'Liquidate into a Known Winning Endgame',
        explanation:
          'The cleanest way to win a middlegame advantage is often to trade down into a theoretically won endgame (like an extra passed pawn, good knight vs. bad bishop, or K+P opposition win) where your opponent has zero tactical tricks left.',
        keyTakeaway: 'When you see a clean, forced road to a winning endgame, take it without hesitation!',
      },
    ],
    thoughtProcess: [
      'Identify your exact advantage (extra pawn, better structure, outside passed pawn, or dominant minor piece).',
      'Ask: "If I trade off Queens and/or Rooks right now, is the resulting endgame trivially winning?"',
      'If the opponent is holding onto one weakness, look for a pawn break on the opposite wing to create a second weakness.',
      'Eliminate all enemy counterplay (prophylaxis) before cashing in.',
      'Play calmly and accurately—most blown wins happen when the winning side rushes or gets greedy.',
    ],
    commonMistakes: [
      'Getting greedy for checkmate when a simple liquidation wins the endgame on the spot.',
      'Pounding away at a single well-defended weakness instead of opening a second front.',
      'Relaxing once ahead a pawn or piece and allowing a tactical swindle.',
    ],
    examples: [
      {
        title: 'Liquidating into a Trivial Winning Endgame',
        summary:
          'White is up a clean pawn with a strong passed d-pawn, while Black’s only hope is Queen counterplay. Watch White trade off the Queens and cruise to an effortless rook endgame victory.',
        fen: '3r2k1/1p3ppp/8/p2P4/1q6/8/PP1Q1PPP/3R2K1 w - - 0 28',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'White is a clean pawn up with a strong passed d5-pawn. As long as Queens are on the board, Black’s Queen can cause trouble with perpetual checks or counterattacks. Look at the cleanest way to convert: trade off the Queens!',
            highlights: [
              { square: 'd5', color: 'green' },
              { square: 'b4', color: 'amber' },
            ],
            arrows: [{ from: 'd2', to: 'b4', color: 'green' }],
          },
          {
            move: 'd2b4',
            commentary:
              '1. Qxb4! Ruthless liquidation. White removes Black’s only dangerous attacking piece and leaves Black with doubled, weak b-pawns.',
            highlights: [{ square: 'b4', color: 'green' }],
            arrows: [],
          },
          {
            move: 'a5b4',
            commentary:
              '1... axb4. Black recaptures, but now Black’s b4-pawn is isolated and weak, while White’s d5-pawn is ready to march!',
            highlights: [{ square: 'b4', color: 'amber' }],
            arrows: [{ from: 'd5', to: 'd6', color: 'green' }],
          },
          {
            move: 'd5d6',
            commentary:
              '2. d6! Advancing the passed pawn immediately to tie down Black’s rook and king.',
            highlights: [{ square: 'd6', color: 'green' }],
            arrows: [{ from: 'd6', to: 'd8', color: 'green' }],
          },
          {
            move: 'g8f8',
            commentary: '2... Kf8. Black rushes the king toward the passed pawn.',
            highlights: [{ square: 'f8', color: 'amber' }],
            arrows: [{ from: 'd1', to: 'd4', color: 'green' }],
          },
          {
            move: 'd1d4',
            commentary:
              '3. Rd4! Winning the weak b4-pawn while keeping the d6-pawn completely safe. White converts the middlegame advantage into a completely winning endgame with zero risk!',
            highlights: [
              { square: 'd4', color: 'green' },
              { square: 'b4', color: 'amber' },
            ],
            arrows: [{ from: 'd4', to: 'b4', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'mg-ch10-ex1',
        title: 'Liquidate into a Won Rook Endgame',
        prompt: 'White to move. You are up a clean passed d-pawn. Trade off the Queens to kill all counterplay and enter a trivially won rook endgame!',
        goal: 'Force Winning Endgame',
        fen: '3r2k1/1p3ppp/8/p2P4/1q6/8/PP1Q1PPP/3R2K1 w - - 0 28',
        orientation: 'w',
        hint: 'Capture Black’s Queen on b4! Trading Queens kills all of Black’s counterplay and ruins Black’s queenside pawns.',
        steps: [
          {
            accept: ['d2b4'],
            correctComment:
              '1. Qxb4! Clean, ruthless conversion. After 1... axb4, Black has zero counterplay and White’s passed d-pawn + Rd4 wins effortlessly!',
            highlights: [{ square: 'b4', color: 'green' }],
            wrongMoves: {
              d2e2: 'Keeping Queens on gives Black unnecessary counterplay! Trade Queens with Qxb4 and cruise to victory.',
            },
            defaultWrongComment:
              'Liquidate into a completely won rook endgame by trading Queens (Qxb4)!',
          },
        ],
      },
      {
        id: 'mg-ch10-ex2',
        title: 'Open a Second Weakness on the Opposite Wing',
        prompt: 'White to move. Black’s pieces are completely tied down on the queenside defending their weak b6 pawn. Open a second front on the kingside!',
        goal: 'Create Second Weakness',
        fen: 'r3q1k1/5ppp/1p1p4/1PpP4/4P3/5P2/1Q4PP/R5K1 w - - 0 26',
        orientation: 'w',
        hint: 'Black’s rook and queen are stuck on the queenside. Start a kingside expansion with f3-f4 (preparing e4-e5) to stretch Black’s defense to the breaking point!',
        steps: [
          {
            accept: ['f3f4', 'g2g4'],
            correctComment:
              'Excellent! By expanding on the kingside (f4 or g4) while Black is tied down on the queenside, you apply the Principle of Two Weaknesses—Black cannot defend both wings at once!',
            highlights: [{ square: 'f4', color: 'green' }],
            defaultWrongComment:
              'Black is tied down on the queenside—open a second front on the kingside with f3-f4!',
          },
        ],
      },
      {
        id: 'mg-ch10-ex3',
        title: 'Cash In Dynamic Activity for a Clean Pawn',
        prompt: 'White to move. Your active Queen on b3 has pinned down Black’s queenside, leaving the b7 pawn undefended. Cash in your activity for concrete material!',
        goal: 'Win Concrete Material',
        fen: 'r2q1rk1/pp2bppp/2n5/3p4/3P4/1QNB1N2/PP3PPP/R3R1K1 w - - 0 13',
        orientation: 'w',
        hint: 'Capture the undefended b7 pawn with your Queen, simultaneously attacking Black’s c6-knight!',
        steps: [
          {
            accept: ['b3b7'],
            correctComment:
              '1. Qxb7! You transform your dynamic pressure into a concrete extra pawn while hitting the c6-knight—now you can convert with a clean material edge!',
            highlights: [
              { square: 'b7', color: 'green' },
              { square: 'c6', color: 'amber' },
            ],
            arrows: [{ from: 'b7', to: 'c6', color: 'green' }],
            defaultWrongComment:
              'Cash in your pressure for concrete material by capturing on b7 (Qxb7)!',
          },
        ],
      },
      {
        id: 'mg-ch10-ex4',
        title: 'Trade into Good Knight vs. Bad Bishop',
        prompt: 'White to move. Your knight on d5 dominates Black’s terrible light-squared bishop on d7. Trade off the last pair of rooks to lock in a completely won minor-piece endgame!',
        goal: 'Enter Won Minor Endgame',
        fen: '2r4k/p2b1ppp/1p2p3/3Np3/4P3/4P3/PP3PPP/2R3K1 w - - 0 24',
        orientation: 'w',
        hint: 'Trade rooks on c8! Once rooks come off, Black’s bad light-squared bishop has zero counterplay against your monster d5-knight.',
        steps: [
          {
            accept: ['c1c8'],
            correctComment:
              '1. Rxc8+! After 1... Bxc8, you enter a textbook "Good Knight vs. Bad Bishop" endgame where your centralized knight dominates the entire board!',
            highlights: [
              { square: 'c8', color: 'green' },
              { square: 'd5', color: 'blue' },
            ],
            defaultWrongComment:
              'Trade off the rooks with Rxc8+ to lock in a dream Good Knight vs. Bad Bishop endgame!',
          },
        ],
      },
      {
        id: 'mg-ch10-ex5',
        title: 'Push the Passed Pawn to Tie Down the Enemy',
        prompt: 'White to move. You have a protected passed d5-pawn and active pieces. Advance it to the 6th rank to suffocate Black’s camp and prepare the winning endgame!',
        goal: 'Advance Passed Pawn',
        fen: '3r2k1/pp3ppp/4p3/3P4/4P3/8/PP3PPP/3R2K1 w - - 0 26',
        orientation: 'w',
        hint: 'Push d5-d6! A passed pawn on the 6th rank cuts the board in half and paralyzes Black’s rook.',
        steps: [
          {
            accept: ['d5d6'],
            correctComment:
              '1. d6! A passed pawn on the 6th rank is a monster: Black’s rook is now chained to stopping d7–d8, letting your king walk right into the center to win easily!',
            highlights: [{ square: 'd6', color: 'green' }],
            arrows: [{ from: 'd6', to: 'd8', color: 'green' }],
            wrongMoves: {
              d5e6: 'dxe6 trades off your prized passed pawn and gives Black an equal rook endgame! Push d6 instead.',
            },
            defaultWrongComment:
              'Do not trade your passed pawn—push it to the 6th rank with d5-d6!',
          },
        ],
      },
      {
        id: 'mg-ch10-ex6',
        title: 'Consolidate & Shut the Door',
        prompt: 'White to move. You are up a full Bishop in the middlegame. Force a rook trade on the open c-file to extinguish Black’s last trace of counterplay!',
        goal: 'Force Rook Trade',
        fen: '2r3k1/pp3ppp/4p3/8/8/4BP2/PP4PP/2R3K1 w - - 0 27',
        orientation: 'w',
        hint: 'Trade off the last pair of rooks on c8! Up a clean Bishop, the resulting endgame is trivially winning.',
        steps: [
          {
            accept: ['c1c8'],
            correctComment:
              '1. Rxc8#! Even better—it’s checkmate on the back rank because Black forgot to make luft! Either way, trading off the last heavy piece seals the victory cleanly.',
            highlights: [{ square: 'c8', color: 'green' }],
            defaultWrongComment:
              'Capture on c8 (Rxc8) to eliminate Black’s last rook and seal the win!',
          },
        ],
      },
    ],
  },
];
