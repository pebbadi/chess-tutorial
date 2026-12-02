/**
 * Middlegame Strategies — Chapters 1 to 5
 * Each chapter includes Principles, Thought Process, Common Mistakes,
 * Interactive Worked Examples, and 6 Practice Exercises with move-by-move commentary.
 */

export const MIDDLEGAME_CHAPTERS_1_5 = [
  // =========================================================================
  // CHAPTER 1: Forming a Middlegame Plan (Imbalances & Evaluation)
  // =========================================================================
  {
    id: 'middlegame-ch1',
    number: 1,
    title: 'Forming a Middlegame Plan',
    subtitle: 'Read the position’s imbalances, find targets, and improve your worst-placed piece.',
    difficulty: 'Fundamental',
    principles: [
      {
        title: 'Evaluate Before You Calculate',
        explanation:
          'When opening development ends, beginners often look for random tactics or push flank pawns without purpose. Strong players first scan the position’s imbalances: king safety, pawn structure, open files, space, and piece activity. Your plan must grow directly out of those features.',
        keyTakeaway: 'A bad plan is better than no plan, but the best plan always targets a real imbalance.',
      },
      {
        title: 'Improve Your Worst-Placed Piece',
        explanation:
          'If there is no immediate tactic or pawn break, look at your army and ask: "Which of my pieces is doing the least?" Moving a sleeping rook to a central file or rerouting a sidelined knight toward the center almost always strengthens your position and creates future tactics.',
        keyTakeaway: 'Ask "What is my worst piece, and where does it dream of going?"',
      },
      {
        title: 'Attack Where You Are Stronger',
        explanation:
          'Play on the wing where your pawn chain points or where you hold more space and pieces. Conversely, when your opponent launches a premature flank attack while their center is loose, strike back in the center to rip open lines against their king.',
        keyTakeaway: 'A wing attack is best met by a counterattack in the center.',
      },
    ],
    thoughtProcess: [
      'Check king safety for both sides: is either king still uncastled or missing pawn cover?',
      'Scan the pawn structure for targets: backward pawns, isolated pawns, or weak squares.',
      'Spot the open and half-open files where your rooks belong.',
      'Identify your worst-placed piece and look for a route to a more active square.',
      'Before playing a quiet positional move, double-check your opponent’s immediate tactical threats.',
    ],
    commonMistakes: [
      'Making aimless pawn pushes in front of your own castled king just because you are unsure what to do.',
      'Starting a flank attack before your rooks are connected and your pieces are centralized.',
      'Ignoring a passive rook on a1/h1 or a knight stuck on the rim while trying to force a premature attack.',
    ],
    examples: [
      {
        title: 'From Aimless Position to Winning Plan: Improving the Worst Piece',
        summary:
          'Watch how White spots Black’s backward d6 pawn, brings the sleeping a1-rook into the game, and reroutes a passive knight to dominate the center.',
        fen: 'r1bq1rk1/pp2bppp/2np1n2/4p3/4P3/2NPBN2/PPP1BPPP/R2Q1RK1 w - - 0 10',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'Development is nearly complete. Let’s evaluate: Black has a backward pawn on d6 on a half-open d-file, and a hole on d5. Meanwhile, White’s a1-rook is sitting passively on its starting square. White’s plan is clear: pressure the d-file and prepare to control d5.',
            highlights: [
              { square: 'd6', color: 'amber' },
              { square: 'd5', color: 'green' },
              { square: 'a1', color: 'blue' },
            ],
            arrows: [{ from: 'a1', to: 'd1', color: 'green' }],
          },
          {
            move: 'd1d2',
            commentary:
              '1. Qd2! White connects the rooks, vacates d1 for a rook, and keeps an eye on both wings. Notice how every move serves the plan.',
            highlights: [{ square: 'd2', color: 'green' }],
            arrows: [{ from: 'a1', to: 'd1', color: 'blue' }],
          },
          {
            move: 'a7a6',
            commentary:
              '1... a6. Black prepares ...b5 for queenside space, leaving the d6 pawn and d5 square vulnerable.',
            highlights: [{ square: 'a6', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'a1d1',
            commentary:
              '2. Rad1! White improves the worst-placed piece—the a1-rook—by placing it directly on the half-open d-file aimed at Black’s backward d6 pawn.',
            highlights: [
              { square: 'd1', color: 'green' },
              { square: 'd6', color: 'amber' },
            ],
            arrows: [{ from: 'd1', to: 'd6', color: 'green' }],
          },
          {
            move: 'b7b5',
            commentary: '2... b5. Black expands on the queenside, but this weakens the c6 knight’s pawn support.',
            highlights: [{ square: 'b5', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'a2a3',
            commentary:
              '3. a3! A smart prophylactic move preventing ...b4 from kicking the c3-knight away from its control of d5.',
            highlights: [{ square: 'a3', color: 'blue' }],
            arrows: [{ from: 'c3', to: 'd5', color: 'green' }],
          },
          {
            move: 'c8b7',
            commentary: '3... Bb7. Black finishes development, but White’s pieces are already harmoniously aimed at the center.',
            highlights: [{ square: 'b7', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'f1e1',
            commentary:
              '4. Rfe1! Now White’s other rook joins the center, overprotecting e4 so the c3-knight is completely free to jump into d5 when the time is right. Every White piece has a clear job!',
            highlights: [
              { square: 'e1', color: 'green' },
              { square: 'd1', color: 'green' },
            ],
            arrows: [{ from: 'c3', to: 'd5', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'mg-ch1-ex1',
        title: 'Improve Your Worst-Placed Piece',
        prompt: 'White to move. All your pieces are developed except one sleeping rook. Put it on the most active central file.',
        goal: 'Activate the Rook',
        fen: 'r1bq1rk1/pp2bppp/2np1n2/4p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 8',
        orientation: 'w',
        hint: 'Look at your f1-rook and a1-rook. The f1-rook can slide straight to the central e1 square to support e4 and x-ray the e-file!',
        steps: [
          {
            accept: ['f1e1'],
            correctComment:
              '1. Re1! You improved your passive rook to a central file, overprotecting e4 and preparing future central play (like c3 and d4).',
            highlights: [{ square: 'e1', color: 'green' }],
            arrows: [{ from: 'e1', to: 'e5', color: 'green' }],
            wrongMoves: {
              a2a3: 'a3 is playable, but you have a passive rook on f1 that can immediately claim the central e-file!',
              h2h3: 'h3 is a slow flank pawn move—prioritize centralizing your pieces first.',
            },
            defaultWrongComment:
              'Look for your least active major piece: slide the f1-rook to the central e-file (Re1)!',
          },
        ],
      },
      {
        id: 'mg-ch1-ex2',
        title: 'Target the Backward Pawn',
        prompt: 'White to move. Black has a glaring backward pawn on d6 on a half-open file. Place your rook to pressure it.',
        goal: 'Pressure the Weakness',
        fen: 'r2q1rk1/pp2bppp/2np1n2/4p3/4P3/2N1BN2/PPPQBPPP/R4RK1 w - - 0 10',
        orientation: 'w',
        hint: 'The d-file is half-open for White, and Black’s d6 pawn is backward. Which rook should claim the d-file?',
        steps: [
          {
            accept: ['a1d1', 'f1d1'],
            correctComment:
              'Excellent! Putting a rook on d1 immediately targets Black’s backward d6 pawn along the half-open d-file, tying Black’s pieces down to defense.',
            highlights: [{ square: 'd6', color: 'amber' }],
            arrows: [{ from: 'd1', to: 'd6', color: 'green' }],
            wrongMoves: {
              a2a3: 'a3 is too slow—seize the half-open d-file with a rook on d1 immediately to pressure d6!',
            },
            defaultWrongComment:
              'Target Black’s structural weakness on d6 by placing a rook on the half-open d-file (d1).',
          },
        ],
      },
      {
        id: 'mg-ch1-ex3',
        title: 'Punish an Uncastled King',
        prompt: 'White to move. Black neglected castling and left the king on e8. Open the center immediately!',
        goal: 'Open the Center',
        fen: 'r1bqk2r/ppp2ppp/2n2n2/3pp3/1bB1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w kq - 0 6',
        orientation: 'w',
        hint: 'When your king is safely castled and the opponent’s king is stuck in the center, trade pawns to blast open central files!',
        steps: [
          {
            accept: ['e4d5'],
            correctComment:
              '1. exd5! Opening the e-file while Black’s king is still on e8 is textbook middlegame strategy. Now Re1+ will hit the uncastled king.',
            highlights: [{ square: 'e8', color: 'amber' }],
            arrows: [{ from: 'f1', to: 'e1', color: 'green' }],
            wrongMoves: {
              c4b3: 'Retreating the bishop gives Black a free tempo to castle! Strike in the center while the Black king is stuck on e8.',
              c1d2: 'Too slow—after Bd2 Black simply castles and is safe. Open the center now with exd5!',
            },
            defaultWrongComment:
              'Black’s king is stuck in the center! Capture on d5 (exd5) to open the e-file against the uncastled king.',
            reply: {
              uci: 'f6d5',
              commentary: 'Black recaptures with the knight (Nxd5). Now bring your rook to the newly opened e-file!',
            },
          },
          {
            accept: ['f1e1'],
            correctComment:
              '2. Re1! You seize the open e-file, pinning the e5 pawn to Black’s uncastled king and seizing a huge initiative.',
            arrows: [{ from: 'e1', to: 'e8', color: 'green' }],
            defaultWrongComment:
              'Use the newly opened e-file! Bring your f1-rook to e1 to pressure e5 and the uncastled Black king.',
          },
        ],
      },
      {
        id: 'mg-ch1-ex4',
        title: 'Rescue the Sidelined Knight',
        prompt: 'White to move. Your knight on h3 is doing nothing on the edge of the board. Reroute it toward the center!',
        goal: 'Activate the Worst Piece',
        fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N1N/PP3PPP/R1BQ1RK1 w - - 0 8',
        orientation: 'w',
        hint: 'A knight on the rim is dim! Which square brings the h3-knight back toward central squares like d5 and e6?',
        steps: [
          {
            accept: ['h3g5', 'h3f4'],
            correctComment:
              'Great reroute! Moving the sidelined h3-knight back toward the center (Nf4 eyeing d5, or Ng5 pressuring f7) transforms your worst piece into an active attacker.',
            highlights: [{ square: 'd5', color: 'green' }],
            wrongMoves: {
              a2a3: 'a3 ignores your worst-placed piece! Rescue the sidelined knight on h3 and bring it toward the center (Nf4 or Ng5).',
            },
            defaultWrongComment:
              'Your worst-placed piece is the knight on h3. Bring it back into active central play (Nf4 or Ng5).',
          },
        ],
      },
      {
        id: 'mg-ch1-ex5',
        title: 'Counter a Wing Attack in the Center',
        prompt: 'White to move. Black just lunged with ...g5 on the kingside while their king is still in the center. How do you punish a premature flank attack?',
        goal: 'Counter in the Center',
        fen: 'r1bqk2r/ppp2p1p/2np1n2/4p1p1/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w kq - 0 7',
        orientation: 'w',
        hint: 'Remember the golden rule: meet a flank attack with a strike in the center! Push d3-d4 to rip open the board.',
        steps: [
          {
            accept: ['d3d4'],
            correctComment:
              '1. d4! Classic counterattack in the center. Black weakened their kingside with ...g5 while leaving their king on e8—opening central lines punishes this immediately.',
            highlights: [
              { square: 'd4', color: 'green' },
              { square: 'e8', color: 'amber' },
            ],
            arrows: [{ from: 'd4', to: 'e5', color: 'green' }],
            wrongMoves: {
              h2h3: 'Playing defensively on the wing lets Black keep attacking. Strike in the center with d4!',
              f3g5: 'Nxg5 wins a pawn, wait—actually d4 is the strategic central counterstrike, though Nxg5 is tempting, Black’s center stays intact if you only grab a flank pawn. Strike the center with d4!',
            },
            defaultWrongComment:
              'Meet a premature flank attack (...g5) with a central counterstrike: push d3-d4!',
          },
        ],
      },
      {
        id: 'mg-ch1-ex6',
        title: 'Connect the Rooks & Complete Your Setup',
        prompt: 'White to move. Your minor pieces are active, but your rooks are not connected yet. Develop your Queen to connect them and eye the kingside/center.',
        goal: 'Connect Rooks',
        fen: 'r2q1rk1/pppb1ppp/2np1n2/4p3/2B1P3/2NPBN2/PPP2PPP/R2Q1RK1 w - - 0 9',
        orientation: 'w',
        hint: 'Move the Queen off the back rank to a safe, flexible square (d2 or e2) so your rooks can talk to each other.',
        steps: [
          {
            accept: ['d1d2', 'd1e2'],
            correctComment:
              'Well played! Developing the Queen to d2 or e2 connects your rooks so they can swing to d1 and e1, completing your transition into a harmonious middlegame.',
            highlights: [
              { square: 'a1', color: 'blue' },
              { square: 'f1', color: 'blue' },
            ],
            wrongMoves: {
              d1e1: 'Qe1 keeps the rooks disconnected on the first rank! Put the Queen on the second rank (Qd2 or Qe2).',
            },
            defaultWrongComment:
              'Connect your rooks by stepping the Queen up to the second rank (Qd2 or Qe2).',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 2: Pawn Structures & Pawn Breaks
  // =========================================================================
  {
    id: 'middlegame-ch2',
    number: 2,
    title: 'Pawn Structures & Pawn Breaks',
    subtitle: 'Use pawn breaks to open lines, shatter enemy chains, and create weak targets.',
    difficulty: 'Fundamental',
    principles: [
      {
        title: 'Attack the Base of a Pawn Chain',
        explanation:
          'When pawns are locked in a diagonal chain (like White’s d4–e5 chain), the tip of the chain is strongly defended, but the base (d4) is only defended by pieces. Challenging the base with a pawn break (like ...c5) undermines the entire chain.',
        keyTakeaway: 'To topple a pawn chain, strike at its base—not its head.',
      },
      {
        title: 'Pawn Breaks Unlock Your Pieces',
        explanation:
          'Pawns are the soul of chess: they define which files and diagonals are open. Without timely pawn breaks, even well-placed pieces get stuck behind closed walls. Always prepare a pawn break with your pieces before pushing.',
        keyTakeaway: 'Before pushing a pawn break, make sure your pieces are ready for the lines that will open.',
      },
      {
        title: 'Blockade Isolated Pawns & Undermine Hanging Pawns',
        explanation:
          'An Isolated Queen’s Pawn (IQP) gives active piece play, so the defender should blockade the square directly in front of it with a minor piece (ideally a knight). Against hanging pawns (e.g., c5 + d5), force one of them to advance so the squares left behind become permanent holes.',
        keyTakeaway: 'Blockade an isolated pawn in front of it; attack hanging pawns to make one of them push.',
      },
    ],
    thoughtProcess: [
      'Look at the pawn skeleton first—ignore the pieces for 5 seconds and read the structure.',
      'Spot any locked pawn chains: where is your opponent’s base, and which pawn break hits it?',
      'Identify structural targets: isolated pawns, backward pawns, doubled pawns, or pawn majorities.',
      'Check if your pieces are ready to benefit from opening the position before playing a pawn break.',
      'After the break, look for newly opened files, weak squares, or passed pawns.',
    ],
    commonMistakes: [
      'Pushing a pawn break when your own pieces are undeveloped, helping the opponent’s better-placed pieces.',
      'Allowing an opponent’s isolated pawn to advance (d4-d5) and liquidate its weakness.',
      'Playing passively against a locked center instead of preparing the thematic pawn break (...c5, ...f6, b4-b5, etc.).',
    ],
    examples: [
      {
        title: 'The Carlsbad Minority Attack (b4–b5)',
        summary:
          'In the classic Queen’s Gambit Carlsbad structure, White pushes two queenside pawns against Black’s three to shatter Black’s structure and leave a permanent backward pawn on c6.',
        fen: 'r2q1rk1/pp3ppp/2pbpn2/3p4/3P4/2NB1N2/PP3PPP/R2QR1K1 w - - 0 12',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'Look at the pawn structure: White has the a2 and b2 pawns against Black’s a7, b7, and c6 pawns. This is the famous Carlsbad structure. White’s thematic plan is the Minority Attack: march b2-b4-b5 to trade off the b-pawn for Black’s c6 pawn, leaving Black with a weak c6 or d5 pawn!',
            highlights: [
              { square: 'b2', color: 'green' },
              { square: 'c6', color: 'amber' },
              { square: 'd5', color: 'amber' },
            ],
            arrows: [
              { from: 'b2', to: 'b4', color: 'green' },
              { from: 'b4', to: 'b5', color: 'green' },
            ],
          },
          {
            move: 'a1b1',
            commentary:
              '1. Rb1! Preparing the b2-b4-b5 advance with rook support. Always back up a pawn break with your pieces first.',
            highlights: [{ square: 'b1', color: 'green' }],
            arrows: [{ from: 'b2', to: 'b4', color: 'blue' }],
          },
          {
            move: 'f8e8',
            commentary: '1... Re8. Black centralizes a rook, preparing kingside/central play.',
            highlights: [{ square: 'e8', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'b2b4',
            commentary:
              '2. b4! The minority attack rolls forward. White threatens b4-b5 to crack open Black’s queenside.',
            highlights: [{ square: 'b4', color: 'green' }],
            arrows: [{ from: 'b4', to: 'b5', color: 'green' }],
          },
          {
            move: 'a7a6',
            commentary:
              '2... a6. Black tries to slow down b5, but White has enough support to push anyway after preparing a4, or can even push b5 once supported.',
            highlights: [{ square: 'a6', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'a2a4',
            commentary:
              '3. a4! Reinforcing the b5 break so that if Black captures ...axb5, White recaptures axb5 and opens the a-file too.',
            highlights: [{ square: 'a4', color: 'green' }],
            arrows: [{ from: 'b4', to: 'b5', color: 'green' }],
          },
          {
            move: 'd8e7',
            commentary: '3... Qe7. Black attacks b4, trying to stop the break.',
            highlights: [{ square: 'e7', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'b4b5',
            commentary:
              '4. b5! The thematic pawn break lands! Now after 4... axb5 5. axb5 cxb5 6. Nxb5, Black’s d5 pawn is isolated; or if Black leaves c6 alone, White plays bxc6 bxc6 leaving a permanent backward c6-pawn target on the half-open c-file!',
            highlights: [
              { square: 'b5', color: 'green' },
              { square: 'c6', color: 'amber' },
            ],
            arrows: [{ from: 'b5', to: 'c6', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'mg-ch2-ex1',
        title: 'Attack the Base of the Pawn Chain',
        prompt: 'Black to move. White has built a strong d4–e5 pawn chain (French structure). Strike at its base immediately!',
        goal: 'Thematic Pawn Break',
        fen: 'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
        orientation: 'b',
        hint: 'White’s chain is d4–e5, so d4 is the base. Which pawn break attacks d4?',
        steps: [
          {
            accept: ['c7c5'],
            correctComment:
              '1... c5! The signature break of the French Defense. By attacking the base (d4) of White’s pawn chain, Black immediately challenges White’s center and frees the queenside pieces.',
            highlights: [{ square: 'd4', color: 'amber' }],
            arrows: [{ from: 'c5', to: 'd4', color: 'green' }],
            wrongMoves: {
              f7f6: 'f6 attacks the head of the chain (e5) too early and weakens Black’s kingside. Strike the base (d4) first with c5!',
              b8c6: 'Nc6 blocks your c-pawn! In French structures, push c7-c5 BEFORE playing Nc6.',
            },
            defaultWrongComment:
              'Strike at the base (d4) of White’s d4–e5 pawn chain with the thematic pawn break ...c5!',
          },
        ],
      },
      {
        id: 'mg-ch2-ex2',
        title: 'Blockade the Isolated Queen’s Pawn',
        prompt: 'Black to move. White has an Isolated Queen’s Pawn (IQP) on d4. Plant a piece directly in front of it to freeze it in place!',
        goal: 'Blockade the IQP',
        fen: 'r2q1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQR1K1 b - - 0 11',
        orientation: 'b',
        hint: 'The square directly in front of White’s isolated d4 pawn is d5. Which piece is the ideal blockader?',
        steps: [
          {
            accept: ['f6d5'],
            correctComment:
              '1... Nd5! A knight is the ultimate blockader of an isolated pawn: it stops d4-d5 forever, cannot be chased by enemy pawns, and radiates power in every direction.',
            highlights: [
              { square: 'd5', color: 'green' },
              { square: 'd4', color: 'amber' },
            ],
            wrongMoves: {
              c6d4: 'Careful! Nxd4 loses the knight to Nxd4 (and if Qxd4 Bxh7+!). Blockade d5 instead of grabbing a defended pawn.',
            },
            defaultWrongComment:
              'Place your f6-knight directly in front of White’s isolated d4 pawn on d5 (Nd5) to blockade it!',
          },
        ],
      },
      {
        id: 'mg-ch2-ex3',
        title: 'Launch the Minority Attack',
        prompt: 'White to move. Your queenside pieces are lined up behind your b-pawn. Play the thematic Carlsbad pawn break to shatter Black’s queenside!',
        goal: 'Minority Attack Break',
        fen: 'r2q1rk1/pp3ppp/2pbpn2/3p4/1P1P4/2NB1N2/P4PPP/1R1QR1K1 w - - 0 14',
        orientation: 'w',
        hint: 'Push the b-pawn to attack Black’s c6 pawn and create a permanent structural weakness!',
        steps: [
          {
            accept: ['b4b5'],
            correctComment:
              '1. b5! The minority attack hits home. Whether Black trades on b5 or allows bxc6, Black’s queenside pawn structure is permanently damaged.',
            highlights: [{ square: 'c6', color: 'amber' }],
            arrows: [{ from: 'b5', to: 'c6', color: 'green' }],
            wrongMoves: {
              a2a3: 'No need to wait—b5 is already well-supported by the b1-rook and c3-knight! Strike now.',
            },
            defaultWrongComment:
              'Push b4-b5 to attack Black’s c6 pawn and execute the Carlsbad minority attack!',
          },
        ],
      },
      {
        id: 'mg-ch2-ex4',
        title: 'The Central Pawn Break',
        prompt: 'White to move. Your pieces are well-developed behind e4 and d4, while Black’s pieces are cramped. Play the central break that opens lines and gains space!',
        goal: 'Central Breakthrough',
        fen: 'r1bq1rk1/pp2bppp/2np1n2/2p1p3/2BPP3/2N2N2/PPP2PPP/R1BQR1K1 w - - 0 8',
        orientation: 'w',
        hint: 'Look at the tension between d4 and e5/c5. Capturing on e5 or pushing d4-d5? Wait: pushing d4-d5 kicks the c6 knight and gains huge central space, OR dxe5 opens the d-file! Check which wins space cleanly.',
        steps: [
          {
            accept: ['d4d5', 'd4e5'],
            correctComment:
              'Strong central break! Either pushing d5 (gaining massive space and kicking the c6-knight) or dxe5 (opening the d-file for your pieces) seizes the initiative in the center.',
            highlights: [{ square: 'd5', color: 'green' }],
            wrongMoves: {
              c4b3: 'Too passive! You have a lead in central control—act in the center with d5 or dxe5.',
            },
            defaultWrongComment:
              'Act in the center with your d4-pawn (d5 to gain space and kick the knight, or dxe5 to open the d-file).',
          },
        ],
      },
      {
        id: 'mg-ch2-ex5',
        title: 'Undermine the Hanging Pawns',
        prompt: 'White to move. Black has "hanging pawns" on c5 and d5. Attack them with a pawn break to force one to advance or collapse!',
        goal: 'Attack Hanging Pawns',
        fen: 'r2q1rk1/pp3ppp/2n1pn2/2pp4/8/2NP1NP1/PPP1PPBP/R1BQ1RK1 w - - 0 9',
        orientation: 'w',
        hint: 'Attack Black’s d5 pawn with a central pawn push so Black cannot keep both pawns side-by-side comfortably.',
        steps: [
          {
            accept: ['e2e4'],
            correctComment:
              '1. e4! Textbook play against hanging pawns. By attacking d5, you force Black to either release tension (...dxe4) or push (...d4), which hands you the gorgeous c4 square and weakens the dark squares!',
            highlights: [
              { square: 'c5', color: 'amber' },
              { square: 'd5', color: 'amber' },
            ],
            arrows: [{ from: 'e4', to: 'd5', color: 'green' }],
            wrongMoves: {
              c1f4: 'Developing is fine, but e4 immediately puts maximum pressure on Black’s hanging pawns before Black can consolidate.',
            },
            defaultWrongComment:
              'Challenge Black’s hanging pawns (c5 & d5) directly in the center with e2-e4!',
          },
        ],
      },
      {
        id: 'mg-ch2-ex6',
        title: 'Create a Passed Pawn with a Majority',
        prompt: 'White to move. You have a 3-vs-2 queenside pawn majority (a4, b4, c4 vs a6, b6). Advance the candidate pawn to create a passed pawn!',
        goal: 'Advance Pawn Majority',
        fen: '3r2k1/5ppp/pp2p3/8/PPP5/4P3/5PPP/3R2K1 w - - 0 25',
        orientation: 'w',
        hint: 'Always push the "candidate" pawn—the pawn with no opposing pawn directly in front of it! Which pawn is your candidate?',
        steps: [
          {
            accept: ['c4c5'],
            correctComment:
              '1. c5! Always advance the candidate pawn first (the c-pawn has no Black c-pawn blocking it). After 1... bxc5 2. Rxd8# is even mate—and if Black moves the rook, White plays c6 and creates a winning passed pawn!',
            highlights: [{ square: 'c5', color: 'green' }],
            arrows: [{ from: 'c5', to: 'c8', color: 'green' }],
            wrongMoves: {
              b4b5: 'Pushing b5 allows ...a5, locking your majority so you can never create a passed pawn! Always push the candidate pawn (c4-c5) first.',
              a4a5: 'a5 lets Black play ...b5, freezing your pawns. Push the unopposed candidate pawn (c4-c5)!',
            },
            defaultWrongComment:
              'Lead with the candidate pawn (the one with no enemy pawn directly in front of it): play c4-c5!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 3: Outposts & Weak Squares
  // =========================================================================
  {
    id: 'middlegame-ch3',
    number: 3,
    title: 'Outposts & Weak Squares',
    subtitle: 'Identify permanent holes in enemy territory and anchor dominating pieces inside them.',
    difficulty: 'Fundamental',
    principles: [
      {
        title: 'What Makes a True Outpost',
        explanation:
          'A square in enemy territory (usually on the 5th or 6th rank) is a true outpost when no enemy pawn can ever attack it, and your own pawn supports it. Once a piece lands there, your opponent can only get rid of it by trading off one of their own pieces.',
        keyTakeaway: 'An outpost is a forward square no enemy pawn can ever chase you away from.',
      },
      {
        title: 'Knights Are the Kings of Outposts',
        explanation:
          'A knight anchored on a central outpost (like d5, e5, or d6) cannot be pushed back by pawns and controls up to 8 key squares deep inside the enemy camp. A knight on the 6th rank supported by a pawn is often worth as much as a rook!',
        keyTakeaway: 'A secure knight on the 5th or 6th rank can paralyze an entire army.',
      },
      {
        title: 'Eliminate the Defenders of the Outpost',
        explanation:
          'Even if no enemy pawn guards an outpost, an enemy knight or bishop might still control it. A classic middlegame technique is to trade off the piece defending the outpost so your knight can occupy it unchallenged.',
        keyTakeaway: 'If a defender guards your dream outpost, trade that defender off first!',
      },
    ],
    thoughtProcess: [
      'Scan the enemy’s 4th, 5th, and 6th ranks for "holes"—squares that enemy pawns have moved past and can no longer guard.',
      'Check whether you can support that square with a pawn of your own.',
      'Identify which enemy pieces currently control that outpost; can you trade them off?',
      'Find a route for your knight (often a 2- or 3-move maneuver) to land on the outpost.',
      'Beware of creating permanent holes in your own camp when pushing pawns!',
    ],
    commonMistakes: [
      'Pushing pawns recklessly (e.g., ...e5 leaving a permanent hole on d5, or ...g6 without a dark-squared bishop).',
      'Trading away your strong outpost knight for a passive enemy piece.',
      'Jumping into a square that looks like an outpost, forgetting that an enemy pawn can still kick you out (e.g., ...c7-c6).',
    ],
    examples: [
      {
        title: 'Conquering the d5 Outpost (Removing the Defender)',
        summary:
          'Black’s ...e5 left a permanent hole on d5. Watch how White trades off the only Black piece guarding d5 (the f6-knight) and anchors an untouchable monster knight on d5.',
        fen: 'r2q1rk1/pp2bppp/2np1n2/4p1B1/4P3/2NP1N2/PPP1BPPP/R2Q1RK1 w - - 0 10',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'Look at the d5 square: Black’s e-pawn is on e5, and Black’s c-pawn is gone (or traded/blocked—here Black has no c-pawn at all!). That means NO Black pawn can ever guard d5. The only pieces contesting d5 are Black’s f6-knight and e7-bishop.',
            highlights: [
              { square: 'd5', color: 'green' },
              { square: 'f6', color: 'amber' },
            ],
            arrows: [{ from: 'g5', to: 'f6', color: 'green' }],
          },
          {
            move: 'g5f6',
            commentary:
              '1. Bxf6! White willingly trades a bishop for a knight because the f6-knight was the key defender of the d5 outpost. Positional chess is about WHICH pieces remain, not raw point counts!',
            highlights: [{ square: 'f6', color: 'green' }],
            arrows: [{ from: 'c3', to: 'd5', color: 'blue' }],
          },
          {
            move: 'e7f6',
            commentary:
              '1... Bxf6. Black recaptures with the bishop, which no longer guards d5 at all!',
            highlights: [{ square: 'f6', color: 'amber' }],
            arrows: [{ from: 'c3', to: 'd5', color: 'green' }],
          },
          {
            move: 'c3d5',
            commentary:
              '2. Nd5! The knight lands on the eternal d5 outpost. Notice that no Black pawn can attack it, and Black’s remaining dark-squared bishop on f6 cannot challenge a light square!',
            highlights: [
              { square: 'd5', color: 'green' },
              { square: 'f6', color: 'amber' },
            ],
            arrows: [
              { from: 'd5', to: 'c7', color: 'green' },
              { from: 'd5', to: 'e7', color: 'green' },
              { from: 'd5', to: 'f6', color: 'green' },
            ],
          },
          {
            move: 'a8c8',
            commentary: '2... Rc8. Black tries to find counterplay on the c-file.',
            highlights: [{ square: 'c8', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'c2c3',
            commentary:
              '3. c3! White denies Black’s knight the d4 square (prophylaxis) while White’s d5-knight dominates the board. White has a dream middlegame position.',
            highlights: [
              { square: 'c3', color: 'blue' },
              { square: 'd5', color: 'green' },
            ],
            arrows: [],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'mg-ch3-ex1',
        title: 'Seize the Eternal d5 Outpost',
        prompt: 'White to move. Black’s pawns on e5 and d6 leave a gaping hole on d5 with no c-pawn to guard it. Occupy the outpost!',
        goal: 'Occupy the Outpost',
        fen: 'r2q1rk1/pp3ppp/2np1b2/4p3/4P3/2NP1N2/PPP1BPPP/R2Q1RK1 w - - 0 11',
        orientation: 'w',
        hint: 'Which piece can immediately leap into the unprotected d5 square where no Black pawn or bishop can challenge it?',
        steps: [
          {
            accept: ['c3d5'],
            correctComment:
              '1. Nd5! Your knight is now anchored on an untouchable central outpost—attacking f6, eyeing c7/e7, and paralyzing Black’s entire position.',
            highlights: [{ square: 'd5', color: 'green' }],
            wrongMoves: {
              f3d2: 'Don’t retreat when you can seize the monster d5 outpost right away with Nd5!',
            },
            defaultWrongComment:
              'Leap into the permanent d5 hole with your c3-knight (Nd5)!',
          },
        ],
      },
      {
        id: 'mg-ch3-ex2',
        title: 'Eliminate the Outpost’s Defender',
        prompt: 'White to move. You want to plant your c3-knight on d5, but Black’s f6-knight guards it. Remove the defender first, then seize d5!',
        goal: 'Win the Outpost',
        fen: 'r2q1rk1/pp2bppp/3p1n2/4p1B1/4P3/2NP1N2/PPP1BPPP/R2Q1RK1 w - - 0 11',
        orientation: 'w',
        hint: 'Trade off Black’s f6-knight with your g5-bishop so nothing is left to challenge d5!',
        steps: [
          {
            accept: ['g5f6'],
            correctComment:
              '1. Bxf6! You eliminate the only defender of the d5 outpost.',
            highlights: [{ square: 'd5', color: 'green' }],
            wrongMoves: {
              c3d5: 'If 1. Nd5 right away, Black plays 1... Nxd5 and trades off your dream knight! Remove the f6-knight first.',
            },
            defaultWrongComment:
              'Trade off Black’s f6-knight first (Bxf6) so your knight can occupy d5 unchallenged.',
            reply: {
              uci: 'e7f6',
              commentary: 'Black recaptures with 1... Bxf6. Now d5 is completely unguarded!',
            },
          },
          {
            accept: ['c3d5'],
            correctComment:
              '2. Nd5! Your knight rules the board from d5, and Black’s dark-squared bishop can never touch it.',
            highlights: [{ square: 'd5', color: 'green' }],
            defaultWrongComment:
              'Now that the f6-knight is gone, leap into d5 with Nd5!',
          },
        ],
      },
      {
        id: 'mg-ch3-ex3',
        title: 'The Two-Step Outpost Maneuver',
        prompt: 'White to move. Black’s c- and e-pawns leave a permanent hole on d6. Reroute your knight from d2 to d6 in two moves!',
        goal: 'Maneuver to d6',
        fen: 'r2q1rk1/pp2bppp/4pn2/2p5/4P3/4PN2/PPPNBPPP/R2Q1RK1 w - - 0 11',
        orientation: 'w',
        hint: 'First leap to c4 so your knight eyes the d6 outpost directly!',
        steps: [
          {
            accept: ['d2c4'],
            correctComment:
              '1. Nc4! Step 1 of the maneuver: the knight eyes the gaping d6 outpost (no Black c- or e-pawn can ever guard d6).',
            highlights: [{ square: 'd6', color: 'green' }],
            arrows: [{ from: 'c4', to: 'd6', color: 'green' }],
            wrongMoves: {
              d2b3: 'Nb3 moves away from the d6 outpost. Head to c4 to aim straight at d6!',
            },
            defaultWrongComment:
              'Start the maneuver by jumping your d2-knight to c4 (Nc4), aiming directly at d6!',
            reply: {
              uci: 'b7b6',
              commentary: 'Black plays 1... b6 to develop the queenside, leaving d6 wide open. Now land on the outpost!',
            },
          },
          {
            accept: ['c4d6'],
            correctComment:
              '2. Nd6! Your knight plants itself deep in enemy territory on the 6th rank, splitting Black’s board in half and attacking the e7-bishop.',
            highlights: [{ square: 'd6', color: 'green' }],
            defaultWrongComment:
              'Complete the maneuver by planting your knight on the d6 outpost (Nd6)!',
          },
        ],
      },
      {
        id: 'mg-ch3-ex4',
        title: 'Exploit Weak Dark Squares Around the King',
        prompt: 'White to move. Black pushed ...g6 and traded off their dark-squared bishop, leaving terrible dark-square holes on f6 and h6. Infiltrate with your Queen!',
        goal: 'Exploit Color Complex',
        fen: 'r2q1rk1/ppp2p1p/3p2p1/4p3/4P3/2NPB2Q/PPP2PPP/R4RK1 w - - 0 14',
        orientation: 'w',
        hint: 'Your dark-squared bishop on e3 and Queen on h3 can team up on the weakened dark squares around Black’s king (h6/f6)!',
        steps: [
          {
            accept: ['h3h6'],
            correctComment:
              '1. Qh6! Your Queen dives directly into the dark-square hole on h6. Without a dark-squared bishop, Black has no easy way to drive you out, and Bg5–Bf6 threats loom!',
            highlights: [
              { square: 'h6', color: 'green' },
              { square: 'f6', color: 'amber' },
            ],
            arrows: [{ from: 'e3', to: 'g5', color: 'blue' }],
            wrongMoves: {
              e3h6: 'Bh6 attacks the f8-rook, which is also very strong, but Qh6 keeps the rook pinned down and prepares Bg5–Bf6 with a mating net!',
            },
            defaultWrongComment:
              'Invade the weak dark squares around Black’s king with Qh6!',
          },
        ],
      },
      {
        id: 'mg-ch3-ex5',
        title: 'Anchor the Stonewall e5 Outpost',
        prompt: 'White to move. Your pawns on d4 and f4 form a classic Stonewall clamp over the e5 square. Plant your knight on e5!',
        goal: 'Occupy e5 Outpost',
        fen: 'r1bq1rk1/ppp1bppp/2n1pn2/3p4/3P1P2/2NBPN2/PPP3PP/R1BQ1RK1 w - - 0 8',
        orientation: 'w',
        hint: 'Your d4 and f4 pawns build a fortress around e5. Which knight leaps right into e5?',
        steps: [
          {
            accept: ['f3e5'],
            correctComment:
              '1. Ne5! The heart of the Stonewall structure. Supported by both d4 and f4, this knight splits the board in two and launches a kingside attack.',
            highlights: [
              { square: 'e5', color: 'green' },
              { square: 'd4', color: 'blue' },
              { square: 'f4', color: 'blue' },
            ],
            wrongMoves: {
              c3b5: 'Nb5 wanders off to the side—plant your f3-knight on the dominant central e5 outpost (Ne5)!',
            },
            defaultWrongComment:
              'Plant your f3-knight on the rock-solid e5 outpost (Ne5)!',
          },
        ],
      },
      {
        id: 'mg-ch3-ex6',
        title: 'Create an Outpost by Fixing a Pawn',
        prompt: 'White to move. Black wants to play ...c6 to cover d5. Push a pawn to clamp down on Black’s structure and carve out a permanent outpost on d6!',
        goal: 'Carve Out an Outpost',
        fen: 'r2q1rk1/pp1nbppp/3p1n2/2p1p3/2P1P3/2NP1N2/PP2BPPP/R1BQ1RK1 w - - 0 10',
        orientation: 'w',
        hint: 'Actually, look at d5 here: Black’s pawns are on c5 and e5, so NO Black pawn can ever guard d5! Which move immediately takes control of d5 or jumps into it?',
        steps: [
          {
            accept: ['c3d5'],
            correctComment:
              '1. Nd5! Because Black already pushed both ...c5 and ...e5, d5 is a permanent hole. Even if Black trades ...Nxd5, White recaptures cxd5 with a huge space advantage and a protected passed d-pawn!',
            highlights: [{ square: 'd5', color: 'green' }],
            defaultWrongComment:
              'Black’s pawns on c5 and e5 left d5 permanently undefended by pawns—occupy it with Nd5!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 4: Open Files, Half-Open Files & the 7th Rank
  // =========================================================================
  {
    id: 'middlegame-ch4',
    number: 4,
    title: 'Open Files & the 7th Rank',
    subtitle: 'Seize open files, double your rooks, and invade the enemy’s 7th rank.',
    difficulty: 'Fundamental',
    principles: [
      {
        title: 'Rooks Belong on Open Files',
        explanation:
          'An open file (no pawns of either color) is a highway into enemy territory. The player who controls the only open file can double rooks—or form an Alekhine’s Gun (Queen + two Rooks)—and penetrate into the opponent’s camp.',
        keyTakeaway: 'When an open file appears, fight for it immediately with your rooks.',
      },
      {
        title: 'The 7th Rank Is a Rook’s Paradise',
        explanation:
          'A rook on the 7th rank (or 2nd rank for Black) is devastating because it attacks unmoved enemy pawns sideways and traps the enemy king on the back rank. Two rooks on the 7th ("Pigs on the 7th") almost always decide the game.',
        keyTakeaway: 'The main reason to win an open file is to reach an entry square on the 7th or 8th rank.',
      },
      {
        title: 'Contest Open Files Before Letting the Enemy Invade',
        explanation:
          'If your opponent puts a rook on the only open file, do not ignore it! Challenge the file with your own rook (or cover the entry squares like c7/c8) before they double and invade.',
        keyTakeaway: 'Never surrender the only open file without a fight.',
      },
    ],
    thoughtProcess: [
      'Scan the board for completely open files (zero pawns) and half-open files (only an enemy pawn).',
      'Identify the entry squares on the 7th and 8th ranks along that file (e.g., c7, d7, e8).',
      'Claim the file with one rook, then double rooks (or triple with the Queen) to overpower the defender.',
      'Once on the 7th rank, look for pawn targets (a7, b7, f7) and back-rank mating nets.',
      'On defense, contest the file with your own rook or seal the entry square with a minor piece.',
    ],
    commonMistakes: [
      'Leaving rooks on closed files while the opponent seizes the only open file.',
      'Control of an open file with no entry squares—make sure you can actually penetrate or win a target.',
      'Forgetting back-rank mate threats when your own rooks leave the 1st rank to invade.',
    ],
    examples: [
      {
        title: 'Seizing the c-File, Doubling, and Invading the 7th Rank',
        summary:
          'Watch how White claims the only open c-file, doubles rooks, and storms into c7 to harvest Black’s queenside pawns.',
        fen: 'r4rk1/pp2qppp/3bpn2/3p4/3P4/3BPN2/PP2QPPP/R4RK1 w - - 0 14',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'The c-file is the ONLY open file on the board! Both sides have symmetrical pawns, so whoever controls the c-file and invades c7 will dominate the middlegame.',
            highlights: [
              { square: 'c1', color: 'green' },
              { square: 'c7', color: 'amber' },
            ],
            arrows: [{ from: 'f1', to: 'c1', color: 'green' }],
          },
          {
            move: 'f1c1',
            commentary:
              '1. Rfc1! White claims the open c-file first, leaving the a1-rook ready to step up and double.',
            highlights: [{ square: 'c1', color: 'green' }],
            arrows: [{ from: 'c1', to: 'c7', color: 'green' }],
          },
          {
            move: 'f8d8',
            commentary:
              '1... Rfd8? Black neglects the open c-file! That gives White a free hand to double rooks and invade.',
            highlights: [{ square: 'd8', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'c1c2',
            commentary:
              '2. Rc2! Making room for the a1-rook to come to c1 and double heavy firepower on the c-file.',
            highlights: [{ square: 'c2', color: 'green' }],
            arrows: [{ from: 'a1', to: 'c1', color: 'blue' }],
          },
          {
            move: 'h7h6',
            commentary: '2... h6. Black makes luft for the king, still failing to contest the c-file.',
            highlights: [{ square: 'h6', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'a1c1',
            commentary:
              '3. Rac1! Doubled rooks on the only open file. Now White completely owns the highway into Black’s camp.',
            highlights: [
              { square: 'c1', color: 'green' },
              { square: 'c2', color: 'green' },
            ],
            arrows: [{ from: 'c2', to: 'c7', color: 'green' }],
          },
          {
            move: 'a7a6',
            commentary: '3... a6. Black plays passively on the flank, leaving the c7 entry square undefended by rooks.',
            highlights: [{ square: 'a6', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'c2c7',
            commentary:
              '4. Rc7! White crashes into the 7th rank, attacking both the b7 pawn and the e7-queen! If Black captures 4... Bxc7 5. Rxc7, White’s rook still dominates the 7th rank, hits b7 and e7, and wins material!',
            highlights: [
              { square: 'c7', color: 'green' },
              { square: 'b7', color: 'amber' },
              { square: 'e7', color: 'amber' },
            ],
            arrows: [
              { from: 'c7', to: 'b7', color: 'green' },
              { from: 'c7', to: 'e7', color: 'green' },
            ],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'mg-ch4-ex1',
        title: 'Claim the Only Open File',
        prompt: 'White to move. The c-file is the only open file on the board. Seize it immediately with a rook!',
        goal: 'Seize Open File',
        fen: 'r4rk1/pp2qppp/3bpn2/3p4/3P4/3BPN2/PP2QPPP/R4RK1 w - - 0 14',
        orientation: 'w',
        hint: 'Put a rook on c1 right away to claim the open c-file before Black does.',
        steps: [
          {
            accept: ['f1c1', 'a1c1'],
            correctComment:
              '1. Rc1! You immediately stake your claim on the only open file on the board, preparing to double rooks and look for entry squares.',
            highlights: [{ square: 'c1', color: 'green' }],
            arrows: [{ from: 'c1', to: 'c8', color: 'green' }],
            wrongMoves: {
              f1d1: 'The d-file is blocked by your own d4 pawn! Put your rook on the OPEN c-file (Rc1).',
            },
            defaultWrongComment:
              'Claim the only open file on the board by moving a rook to c1!',
          },
        ],
      },
      {
        id: 'mg-ch4-ex2',
        title: 'Double Rooks on the Open File',
        prompt: 'White to move. Your rook on d2 already eyes the open d-file. Bring your a1-rook over to double rooks and seize total control!',
        goal: 'Double Rooks',
        fen: '3r2k1/pp3ppp/2n1p3/8/8/2N1P3/PP1R1PPP/R5K1 w - - 0 19',
        orientation: 'w',
        hint: 'Bring your sleeping a1-rook to d1 so both rooks form a battery on the open d-file!',
        steps: [
          {
            accept: ['a1d1'],
            correctComment:
              '1. Rad1! Doubled rooks on the only open file. Now White completely dominates the d-file and threatens to win the file or invade d7/d8.',
            highlights: [
              { square: 'd1', color: 'green' },
              { square: 'd2', color: 'green' },
            ],
            arrows: [{ from: 'd1', to: 'd8', color: 'green' }],
            wrongMoves: {
              d2d8: 'Trading immediately with Rxd8+ Nxd8 hands the open file away instead of doubling to dominate it! Play Rad1.',
            },
            defaultWrongComment:
              'Double your rooks on the open d-file by moving your a1-rook to d1 (Rad1)!',
          },
        ],
      },
      {
        id: 'mg-ch4-ex3',
        title: 'Invade the 7th Rank!',
        prompt: 'White to move. You own the open c-file and Black left c7 unguarded. Storm into the 7th rank!',
        goal: 'Invade the 7th Rank',
        fen: '3r2k1/pp3ppp/4p3/3p4/3P4/4P3/PP3PPP/2R3K1 w - - 0 22',
        orientation: 'w',
        hint: 'A rook on the 7th rank attacks Black’s pawns from behind and traps the king on the 8th rank!',
        steps: [
          {
            accept: ['c1c7'],
            correctComment:
              '1. Rc7! Textbook invasion of the 7th rank. Your rook immediately attacks b7 and cuts off the Black king on the back rank, forcing Black into total passivity.',
            highlights: [
              { square: 'c7', color: 'green' },
              { square: 'b7', color: 'amber' },
            ],
            arrows: [{ from: 'c7', to: 'b7', color: 'green' }],
            wrongMoves: {
              c1c8: 'Rc8+ just trades off your active rook for Black’s passive rook! Invade the 7th rank (Rc7) instead.',
            },
            defaultWrongComment:
              'Invade the 7th rank with Rc7 to attack b7 and paralyze Black’s position!',
          },
        ],
      },
      {
        id: 'mg-ch4-ex4',
        title: 'Pigs on the 7th Rank!',
        prompt: 'White to move. One rook is already on the 7th rank (c7). Clear c7 by capturing on b7, then bring your second rook to the 7th rank!',
        goal: 'Double on the 7th',
        fen: 'r5k1/ppR2ppp/4p3/3p4/3P4/4P3/PP3PPP/2R3K1 w - - 0 23',
        orientation: 'w',
        hint: 'First harvest the b7 pawn with Rxb7, clearing c7 for your c1-rook!',
        steps: [
          {
            accept: ['c7b7'],
            correctComment:
              '1. Rxb7! You win a pawn and vacate the c7 entry square for your second rook.',
            highlights: [{ square: 'b7', color: 'green' }],
            arrows: [{ from: 'c1', to: 'c7', color: 'green' }],
            defaultWrongComment:
              'Capture on b7 (Rxb7) to win a pawn and clear c7 for your second rook!',
            reply: {
              uci: 'g7g6',
              commentary: 'Black plays 1... g6 to make luft for the king. Now bring your second rook to the 7th rank!',
            },
          },
          {
            accept: ['c1c7'],
            correctComment:
              '2. Rcc7! "Pigs on the 7th rank!" Both rooks now gang up on f7 and completely paralyze Black.',
            highlights: [
              { square: 'b7', color: 'green' },
              { square: 'c7', color: 'green' },
              { square: 'f7', color: 'amber' },
            ],
            arrows: [{ from: 'c7', to: 'f7', color: 'green' }],
            defaultWrongComment:
              'Bring your second rook to the 7th rank with Rcc7!',
          },
        ],
      },
      {
        id: 'mg-ch4-ex5',
        title: 'Pressure a Backward Pawn on a Half-Open File',
        prompt: 'White to move. The e-file is half-open for White, and Black’s e6 pawn is backward. Double your rooks on the e-file to pile on pressure!',
        goal: 'Pile Up on Half-Open File',
        fen: 'r2q1rk1/pp3ppp/2n1p3/3p4/3P4/2PB1N2/PP3PPP/R2QR1K1 w - - 0 14',
        orientation: 'w',
        hint: 'Connect your rooks and add a second heavy piece to the half-open e-file with your Queen!',
        steps: [
          {
            accept: ['d1e2'],
            correctComment:
              '1. Qe2! You connect your rooks and double heavy pieces on the half-open e-file aimed straight at Black’s backward e6 pawn.',
            highlights: [
              { square: 'e2', color: 'green' },
              { square: 'e6', color: 'amber' },
            ],
            arrows: [{ from: 'e2', to: 'e6', color: 'green' }],
            wrongMoves: {
              d1d2: 'Qd2 connects rooks, but Qe2 directly doubles pressure along the half-open e-file against e6!',
            },
            defaultWrongComment:
              'Double heavy pieces on the half-open e-file by placing your Queen on e2 (Qe2)!',
          },
        ],
      },
      {
        id: 'mg-ch4-ex6',
        title: 'Contest the Open File Immediately',
        prompt: 'Black to move. White just placed a rook on c1, seizing the only open file and threatening to double and invade c7. Fight back for the file!',
        goal: 'Contest Open File',
        fen: 'r4rk1/pp2qppp/3bpn2/3p4/3P4/3BPN2/PP2QPPP/2R2RK1 b - - 1 14',
        orientation: 'b',
        hint: 'Never surrender the only open file! Place your rook on c8 to contest the c-file and block White’s invasion.',
        steps: [
          {
            accept: ['f8c8', 'a8c8'],
            correctComment:
              '1... Rc8! Exactly right. By contesting the open c-file immediately, you neutralize White’s pressure and keep c7 completely safe.',
            highlights: [{ square: 'c8', color: 'green' }],
            arrows: [{ from: 'c8', to: 'c1', color: 'green' }],
            wrongMoves: {
              f8d8: 'Ignoring the c-file lets White double rooks with Rc2 and Rac1 and take over the board! Contest the c-file with Rc8.',
            },
            defaultWrongComment:
              'Fight for the only open file immediately by placing a rook on c8 (Rfc8 or Rac8)!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 5: Good vs. Bad Pieces & Piece Maneuvering
  // =========================================================================
  {
    id: 'middlegame-ch5',
    number: 5,
    title: 'Good vs. Bad Pieces & Maneuvering',
    subtitle: 'Fix enemy bishops behind their own pawns, trade off bad pieces, and reroute knights.',
    difficulty: 'Intermediate',
    principles: [
      {
        title: 'Good Bishop vs. Bad Bishop',
        explanation:
          'A bishop is "bad" when its own central pawns sit on squares of the same color, turning it into a tall pawn. Conversely, a "good" bishop glides freely between pawns placed on the opposite color. Always aim to trade your bad bishop and keep your opponent’s bad bishop on the board!',
        keyTakeaway: 'Place your pawns on the opposite color of your remaining bishop, and fix enemy pawns on the same color as theirs.',
      },
      {
        title: 'The Power of Multi-Move Knight Maneuvers',
        explanation:
          'Because knights are short-range pieces, they often need 2 or 3 quiet moves to reach their ideal square (like the famous Ruy Lopez Nb1–d2–f1–g3/e3 tour). Taking time to reroute a passive knight can completely transform your position.',
        keyTakeaway: 'Trace a path from your knight’s current square to its dream square—even if it takes 3 moves.',
      },
      {
        title: 'The Bishop Pair Loves Open Positions',
        explanation:
          'Two bishops working together cover every square color and become terrifying as soon as the center opens. If you have the bishop pair against knight + bishop or two knights, look for pawn breaks to open diagonals!',
        keyTakeaway: 'With the bishop pair, open the position; against the bishop pair, keep it closed and seek knight outposts.',
      },
    ],
    thoughtProcess: [
      'Compare every minor piece on the board: which bishops are hemmed in by their own pawns?',
      'If you have a bad bishop, look for ways to trade it off (like ...Ba6 in the French) or get it outside the pawn chain.',
      'If your opponent has a bad bishop, fix their central pawns on its color and avoid trading it.',
      'Look for passive knights that can be rerouted toward central outposts or kingside attacking squares.',
      'When you hold the bishop pair, look for a clean central pawn break to unleash both diagonals.',
    ],
    commonMistakes: [
      'Trading your active good bishop or dominant knight for your opponent’s trapped bad bishop.',
      'Locking your own bishop inside your pawn chain without a plan to free or trade it.',
      'Keeping the position closed when you hold the bishop pair.',
    ],
    examples: [
      {
        title: 'The Classic Ruy Lopez Knight Maneuver (Nb1–d2–f1–g3)',
        summary:
          'Watch how White’s passive queenside knight travels across the entire board to land on the kingside, eyeing f5 and h5.',
        fen: 'r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1B1P1N1P/PPP2PP1/RNBQR1K1 w - - 0 10',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'In this classic Ruy Lopez middlegame, White’s knight on b1 has no great square on c3 (because White wants c2-c3 and d2-d4). Instead, White launches one of the most famous maneuvers in chess: Nb1–d2–f1–g3 (or e3), heading straight for the f5 outpost!',
            highlights: [
              { square: 'b1', color: 'amber' },
              { square: 'f5', color: 'green' },
            ],
            arrows: [
              { from: 'b1', to: 'd2', color: 'blue' },
              { from: 'd2', to: 'f1', color: 'blue' },
              { from: 'f1', to: 'g3', color: 'blue' },
            ],
          },
          {
            move: 'c2c3',
            commentary:
              '1. c3! First White secures a retreat for the b3-bishop and prepares d2-d4.',
            highlights: [{ square: 'c3', color: 'blue' }],
            arrows: [],
          },
          {
            move: 'c8b7',
            commentary: '1... Bb7. Black develops the light-squared bishop.',
            highlights: [{ square: 'b7', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'b1d2',
            commentary:
              '2. Nbd2! Step 1 of the maneuver: the knight leaves b1, heading for f1.',
            highlights: [{ square: 'd2', color: 'green' }],
            arrows: [{ from: 'd2', to: 'f1', color: 'green' }],
          },
          {
            move: 'f8e8',
            commentary: '2... Re8. Black prepares ...Bf8 to fortify the kingside.',
            highlights: [{ square: 'e8', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'd2f1',
            commentary:
              '3. Nf1! Step 2: the knight tucks onto f1, clearing the c1-bishop and preparing to spring to g3 or e3.',
            highlights: [{ square: 'f1', color: 'green' }],
            arrows: [
              { from: 'f1', to: 'g3', color: 'green' },
              { from: 'f1', to: 'e3', color: 'blue' },
            ],
          },
          {
            move: 'e7f8',
            commentary: '3... Bf8. Black completes their defensive regrouping.',
            highlights: [{ square: 'f8', color: 'amber' }],
            arrows: [],
          },
          {
            move: 'f1g3',
            commentary:
              '4. Ng3! Maneuver complete! From g3, the knight eyes the dream f5 square and supports a kingside attack, while White’s c1-bishop is now completely free.',
            highlights: [
              { square: 'g3', color: 'green' },
              { square: 'f5', color: 'green' },
            ],
            arrows: [{ from: 'g3', to: 'f5', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'mg-ch5-ex1',
        title: 'Trade Off Your Bad Bishop',
        prompt: 'Black to move. Your c8-bishop is hemmed in by your own light-squared pawns (d5, e6, f7). Find the classic positional move to trade off your bad bishop for White’s good bishop!',
        goal: 'Trade Bad Bishop',
        fen: 'r1bq1rk1/p4ppp/1p2pn2/2pp4/3P4/2PBPN2/PP3PPP/R1BQ1RK1 b - - 0 11',
        orientation: 'b',
        hint: 'Your bishop on c8 is trapped on light squares behind d5 and e6, while White’s d3-bishop is strong. Offer a bishop trade on the a6–f1 diagonal!',
        steps: [
          {
            accept: ['c8a6'],
            correctComment:
              '1... Ba6! Brilliant positional play! Offering the trade of your bad light-squared bishop for White’s active d3-bishop solves your biggest strategic problem.',
            highlights: [{ square: 'd3', color: 'amber' }],
            wrongMoves: {
              c8d7: 'Bd7 keeps your bad bishop passively stuck behind your own pawns. Trade it off for White’s good bishop with Ba6!',
            },
            defaultWrongComment:
              'Use the a6–f1 diagonal (Ba6) to trade your bad light-squared bishop for White’s good d3-bishop!',
          },
        ],
      },
      {
        id: 'mg-ch5-ex2',
        title: 'Turn Enemy Bishop into a Tall Pawn',
        prompt: 'White to move. Black’s bishop on c8 is a light-squared bishop. Push a pawn to lock Black’s queenside pawns on light squares and bury that bishop forever!',
        goal: 'Bury Bad Bishop',
        fen: 'r1bq1rk1/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 9',
        orientation: 'w',
        hint: 'Push c4-c5! That fixes Black’s c6, d5, and e6 pawns on light squares, turning Black’s c8-bishop into a passive spectator.',
        steps: [
          {
            accept: ['c4c5'],
            correctComment:
              '1. c5! By locking the queenside, Black’s pawns on c6, d5, and e6 are fixed on light squares—burying Black’s light-squared c8-bishop behind its own pawn wall!',
            highlights: [
              { square: 'c5', color: 'green' },
              { square: 'c8', color: 'amber' },
            ],
            wrongMoves: {
              c4d5: 'cxd5 opens the position and frees Black’s c8-bishop! Keep it locked inside with c5.',
            },
            defaultWrongComment:
              'Lock Black’s pawns on light squares by pushing c4-c5!',
          },
        ],
      },
      {
        id: 'mg-ch5-ex3',
        title: 'Rescue the Rim Knight',
        prompt: 'White to move. "A knight on the rim is dim." Your knight on a4 is stranded on the edge—jump it directly to the powerful c5 outpost!',
        goal: 'Reroute Rim Knight',
        fen: 'r2q1rk1/1p1pbppp/p4n2/4p3/N3P3/3P1N2/PPP1BPPP/R1BQ1RK1 w - - 0 11',
        orientation: 'w',
        hint: 'Jump your rim knight from a4 into the central c5 square, where it attacks b7 and radiates power!',
        steps: [
          {
            accept: ['a4c5'],
            correctComment:
              '1. Nc5! Your sidelined knight leaps back into the heart of the battle, attacking b7 and dominating the queenside. Notice how Black’s d7 pawn cannot attack c5!',
            highlights: [
              { square: 'c5', color: 'green' },
              { square: 'b7', color: 'amber' },
            ],
            arrows: [{ from: 'c5', to: 'b7', color: 'green' }],
            wrongMoves: {
              a4c3: 'Nc3 is playable, but Nc5 is far more active—it lands in Black’s half of the board and immediately attacks b7!',
            },
            defaultWrongComment:
              'Bring your stranded a4-knight straight to the active c5 outpost (Nc5)!',
          },
        ],
      },
      {
        id: 'mg-ch5-ex4',
        title: 'Open Lines for the Bishop Pair',
        prompt: 'White to move. You hold the bishop pair (c1 and d3) against Black’s two knights. Play the central pawn break to rip open diagonals for your bishops!',
        goal: 'Unleash Bishop Pair',
        fen: 'r2q1rk1/pp3ppp/2n1pn2/2pp4/3P4/2PBP3/PP3PPP/R1BQ1RK1 w - - 0 11',
        orientation: 'w',
        hint: 'When you have two bishops vs two knights, open the center! Capture on c5 or push e3-e4? Pushing e3-e4 challenges d5 and opens the c1–h6 diagonal for your c1-bishop!',
        steps: [
          {
            accept: ['e3e4', 'd4c5'],
            correctComment:
              'Excellent! Opening the center with e4 (or dxc5) blasts open diagonals for your bishop pair—the exact imbalance you want to amplify against two knights.',
            highlights: [
              { square: 'c1', color: 'green' },
              { square: 'd3', color: 'green' },
            ],
            wrongMoves: {
              f2f4: 'f4 blocks your own c1-bishop’s diagonal! Open the center with e4 instead.',
            },
            defaultWrongComment:
              'You have the bishop pair—open central diagonals with e3-e4 (or dxc5)!',
          },
        ],
      },
      {
        id: 'mg-ch5-ex5',
        title: 'Begin the Ruy Lopez Knight Tour',
        prompt: 'White to move. Your knight on d2 is ready for the classic Ruy Lopez reroute to the kingside (d2–f1–g3). Play the next step of the maneuver!',
        goal: 'Reroute the Knight',
        fen: 'r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1N1PP1/R1BQR1K1 w - - 0 11',
        orientation: 'w',
        hint: 'Slide the d2-knight to f1 so it clears the c1-bishop and prepares to spring to g3 or e3!',
        steps: [
          {
            accept: ['d2f1'],
            correctComment:
              '1. Nf1! Classic grandmaster maneuvering. The knight opens the c1–h6 diagonal for your bishop and heads for g3 (eyeing f5) or e3 (eyeing d5 and f5).',
            highlights: [{ square: 'f1', color: 'green' }],
            arrows: [
              { from: 'f1', to: 'g3', color: 'green' },
              { from: 'f1', to: 'e3', color: 'blue' },
            ],
            wrongMoves: {
              d2b1: 'Don’t go backwards to b1! Reroute toward the kingside via f1.',
            },
            defaultWrongComment:
              'Continue the classic Ruy Lopez maneuver by tucking the knight to f1 (Nf1)!',
          },
        ],
      },
      {
        id: 'mg-ch5-ex6',
        title: 'Preserve Your Good Bishop',
        prompt: 'White to move. Black just played ...Na5 trying to trade off your prized light-squared "Spanish" bishop on b3. Retreat it to safety so it keeps slicing across the board!',
        goal: 'Preserve Good Bishop',
        fen: 'r1bq1rk1/2p1bppp/p2p1n2/np2p3/4P3/1BP2N1P/PP1N1PP1/R1BQR1K1 w - - 1 12',
        orientation: 'w',
        hint: 'Your b3-bishop is one of your best attacking pieces. Tuck it back on c2 where it stays safe and still eyes h7!',
        steps: [
          {
            accept: ['b3c2'],
            correctComment:
              '1. Bc2! You preserve your prized light-squared bishop on the b1–h7 diagonal, leaving Black’s knight stranded on the rim at a5.',
            highlights: [{ square: 'c2', color: 'green' }],
            arrows: [{ from: 'c2', to: 'h7', color: 'green' }],
            wrongMoves: {
              d2f1: 'If you ignore ...Na5, Black plays ...Nxb3 and eliminates your best attacking bishop! Tuck the bishop back to c2 first.',
            },
            defaultWrongComment:
              'Save your prized light-squared bishop from ...Nxb3 by retreating it to c2 (Bc2)!',
          },
        ],
      },
    ],
  },
];
