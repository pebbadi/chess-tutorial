/**
 * Endgame Tutorial — Chapters 6 to 10
 * Rook Endgames (Lucena/Philidor, Active Rook & 7th Rank),
 * Minor Piece Endgames, Opposite-Colored Bishops & Fortresses,
 * and Practical Endgame Conversion Technique.
 */

export const ENDGAME_CHAPTERS_6_10 = [
  // =========================================================================
  // CHAPTER 6: Rook Endgames — Lucena & Philidor Positions
  // =========================================================================
  {
    id: 'endgame-ch6',
    number: 6,
    title: 'Rook Endgames: Lucena & Philidor',
    subtitle: 'Master the two pillars of every rook endgame: building the bridge and 3rd-rank defense.',
    difficulty: 'Intermediate',
    principles: [
      {
        title: 'The Lucena Position (Winning Technique)',
        explanation:
          'When your pawn is on the 7th rank, your King stands on the promotion square in front of it, and the enemy king is cut off by at least one file, you win by "Building a Bridge": put your Rook on the 4th rank (5th for Black) so that when your King steps out and faces checks from behind, your Rook blocks the checks!',
        keyTakeaway: 'Lucena formula: 1) Cut off enemy king, 2) Rook to the 4th rank, 3) King steps out, 4) Rook blocks checks on the 4th rank.',
      },
      {
        title: 'The Philidor Position (Drawing Technique)',
        explanation:
          'When defending R+P vs R with your King in front of the enemy pawn, place your Rook on the 3rd rank (6th for Black). This stops the enemy king from crossing to the 6th rank. The moment the enemy pawn advances to the 6th rank, immediately swing your Rook to the back rank (1st/8th) and check the enemy king from behind forever!',
        keyTakeaway: 'Philidor formula: Hold the 3rd rank until the pawn pushes, then switch to endless checks from behind.',
      },
      {
        title: 'Cut Off the Enemy King',
        explanation:
          'In R+P vs R endgames, cutting the defending king off by even ONE file (or rank) is often the entire difference between a win and a draw. Keep your Rook active as a wall.',
        keyTakeaway: 'Before pushing the pawn, cut the defending king off along a file.',
      },
    ],
    thoughtProcess: [
      'Determine whether you are attacking (aiming for Lucena) or defending (aiming for Philidor).',
      'If attacking: keep the enemy king cut off along a file. Once your pawn reaches the 7th and your king is on the 8th, lift your Rook to the 4th rank to build the bridge.',
      'If defending: get your King in front of the pawn and park your Rook on the 3rd rank (your 3rd, i.e., 6th rank for Black defending against a White pawn).',
      'Wait passively on the 3rd rank until the pawn advances to the 6th rank, then IMMEDIATELY move your Rook to the 1st rank to give checks from behind.',
    ],
    commonMistakes: [
      'In Philidor, checking from behind BEFORE the pawn reaches the 6th rank—this lets the enemy king hide on the 6th rank!',
      'In Lucena, moving the King out before lifting the Rook to the 4th rank, allowing endless vertical checks.',
      'Placing the Rook passively in front of your own passed pawn.',
    ],
    examples: [
      {
        title: 'Building the Lucena Bridge',
        summary:
          'White’s king is trapped in front of the e7 pawn. Watch how 1. Rc1+ pushes Black’s king back and 2. Rc4! builds the famous Lucena bridge.',
        fen: '2k1K3/4P3/8/8/8/8/1r6/5R2 w - - 0 1',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'Classic Lucena setup! White’s pawn is on e7, King on e8, and Black’s king is on c8. First, push Black’s king further away with Rc1+ so it cannot interfere.',
            highlights: [
              { square: 'e8', color: 'blue' },
              { square: 'e7', color: 'green' },
              { square: 'c8', color: 'amber' },
            ],
            arrows: [{ from: 'f1', to: 'c1', color: 'green' }],
          },
          {
            move: 'f1c1',
            commentary:
              '1. Rc1+! Forces Black’s king onto the b-file, completely cut off from the e-pawn.',
            highlights: [{ square: 'c1', color: 'green' }],
            arrows: [],
          },
          {
            move: 'c8b7',
            commentary: '1... Kb7. Black stays as close as possible.',
            highlights: [{ square: 'b7', color: 'amber' }],
            arrows: [{ from: 'c1', to: 'c4', color: 'green' }],
          },
          {
            move: 'c1c4',
            commentary:
              '2. Rc4! Building the Bridge on the 4th rank! Now White’s king can step out to f7-f6-e5 and block Black’s rook checks on the 4th rank!',
            highlights: [{ square: 'c4', color: 'green' }],
            arrows: [{ from: 'c4', to: 'f4', color: 'blue' }],
          },
          {
            move: 'b2b1',
            commentary: '2... Rb1. Black prepares to check from behind.',
            highlights: [],
            arrows: [{ from: 'e8', to: 'f7', color: 'green' }],
          },
          {
            move: 'e8f7',
            commentary: '3. Kf7! White’s king steps out, threatening e8=Q.',
            highlights: [{ square: 'f7', color: 'green' }],
            arrows: [],
          },
          {
            move: 'b1f1',
            commentary: '3... Rf1+. Black checks from behind.',
            highlights: [],
            arrows: [{ from: 'f7', to: 'e6', color: 'green' }],
          },
          {
            move: 'f7e6',
            commentary: '4. Ke6! Stepping closer to the 4th-rank bridge.',
            highlights: [{ square: 'e6', color: 'green' }],
            arrows: [],
          },
          {
            move: 'f1e1',
            commentary: '4... Re1+. Another check—now White steps to f5 and blocks next!',
            highlights: [],
            arrows: [{ from: 'e6', to: 'f5', color: 'green' }],
          },
          {
            move: 'e6f5',
            commentary: '5. Kf5! If 5... Rf1+, White plays 6. Rf4! closing the bridge and promoting on e8!',
            highlights: [{ square: 'f4', color: 'green' }],
            arrows: [{ from: 'c4', to: 'f4', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'ch6-ex1',
        title: 'Lucena: Push the King Away & Build the Bridge',
        prompt: 'White to move. Drive Black’s king to the b-file first, then lift your Rook to the 4th rank to build the Lucena Bridge!',
        goal: 'Cut off Black’s king & build the bridge',
        fen: '2k1K3/4P3/8/8/8/8/1r6/5R2 w - - 0 1',
        orientation: 'w',
        hint: 'Give check on the c-file (Rc1+) to drive Black’s king to the b-file, then lift your Rook to the 4th rank!',
        steps: [
          {
            accept: ['f1c1'],
            correctComment:
              '1. Rc1+! Driving Black’s king onto the b-file so it is completely cut off from the e-pawn.',
            highlights: [{ square: 'c1', color: 'green' }],
            wrongMoves: {
              f1f4: '1. Rf4 works too, but checking Black’s king further away first with 1. Rc1+ is even cleaner!',
            },
            defaultWrongComment:
              'Use Rc1+ to force Black’s king onto the b-file first!',
            reply: {
              uci: 'c8b7',
              commentary: 'Black plays 1... Kb7. Now lift your Rook to the 4th rank to build the Lucena Bridge!',
            },
          },
          {
            accept: ['c1c4'],
            correctComment:
              '2. Rc4! The Lucena Bridge! Now when White’s king steps out and Black checks from behind, White’s Rook blocks on the 4th rank!',
            highlights: [{ square: 'c4', color: 'green' }],
            defaultWrongComment:
              'Lift your Rook to the 4th rank (Rc4!) to build the bridge!',
          },
        ],
      },
      {
        id: 'ch6-ex2',
        title: 'Lucena: Close the Bridge!',
        prompt: 'White to move. You already built the bridge on d4, and Black just gave check on f1. Block the check on f4 and win!',
        goal: 'Complete the Lucena bridge',
        fen: '8/2k1P3/8/5K2/3R4/8/8/5r2 w - - 0 1',
        orientation: 'w',
        hint: 'Your Rook on d4 was placed on the 4th rank for this exact moment—interpose it on f4 to block the check!',
        steps: [
          {
            accept: ['d4f4'],
            correctComment:
              '1. Rf4! Closing the Lucena Bridge! Black must either trade rooks (1... Rxf4+ 2. Kxf4 Kd7 3. e8=Q+) or move the rook away and allow e8=Q!',
            highlights: [{ square: 'f4', color: 'green' }],
            wrongMoves: {
              f5e5: 'Running away with your King lets Black keep checking from behind forever! Use your 4th-rank Rook to block on f4!',
            },
            defaultWrongComment:
              'Slide your Rook from d4 to f4 to close the bridge and force promotion on e8!',
          },
        ],
      },
      {
        id: 'ch6-ex3',
        title: 'Philidor: Seize the 3rd Rank',
        prompt: 'Black to move. White threatens to march the King to e6. Set up the Philidor Defense on your 3rd rank (the 6th rank)!',
        goal: 'Establish the Philidor 6th-rank wall',
        fen: '4k3/8/8/4PK2/8/8/r7/7R b - - 0 1',
        orientation: 'b',
        hint: 'Park your Rook on the 6th rank so White’s King can NEVER step onto d6, e6, or f6!',
        steps: [
          {
            accept: ['a2a6'],
            correctComment:
              '1... Ra6! The textbook Philidor Defense! Your Rook builds a wall across the 6th rank, keeping White’s King locked out of d6, e6, and f6.',
            highlights: [
              { square: 'a6', color: 'green' },
              { square: 'e6', color: 'blue' },
            ],
            wrongMoves: {
              a2a1: 'Too early for back-rank checks! If 1... Ra1 2. Kf6 Rf1+ 3. Ke6!, White’s king hides in front of the pawn and wins. Hold the 6th rank FIRST!',
            },
            defaultWrongComment:
              'Place your Rook on the 6th rank (Ra6!) to stop White’s King from advancing to the 6th rank.',
            reply: {
              uci: 'e5e6',
              commentary: 'White pushes 2. e6, taking away the shelter square e6 from their own king. NOW switch to the back rank!',
            },
          },
          {
            accept: ['a6a1'],
            correctComment:
              '2... Ra1! Perfect Philidor switch! Because White’s pawn now occupies e6, White’s king has nowhere to hide from endless checks from behind (Rf1+, Rg1+, etc.). Easy draw!',
            arrows: [{ from: 'a1', to: 'f1', color: 'green' }],
            defaultWrongComment:
              'Now that White pushed e6, immediately drop your Rook to the 1st rank (Ra1!) to check from behind!',
          },
        ],
      },
      {
        id: 'ch6-ex4',
        title: 'Philidor: Endless Checks from Behind',
        prompt: 'Black to move. White just pushed e6 and played Kf6. Deliver checks from behind to force the draw!',
        goal: 'Check from behind to draw',
        fen: '4k3/8/4PK2/8/8/8/8/r6R b - - 0 1',
        orientation: 'b',
        hint: 'White’s king on f6 has no pawn shelter left. Check it from the f-file!',
        steps: [
          {
            accept: ['a1f1'],
            correctComment:
              '1... Rf1+! Checking from behind! White’s king cannot approach your Rook without abandoning the e6 pawn, and cannot hide on e6 because the pawn is in the way.',
            wrongMoves: {
              a1a6: 'If you go back to a6 now, White plays Rh8#! Keep checking from behind!',
            },
            defaultWrongComment:
              'Check White’s king from behind with Rf1+!',
            reply: {
              uci: 'f6e5',
              commentary: 'White retreats 2. Ke5 to try to escape checks. Keep checking on the e-file!',
            },
          },
          {
            accept: ['f1e1'],
            correctComment:
              '2... Re1+! White can never make progress without dropping the e6 pawn. Textbook Philidor draw!',
            defaultWrongComment:
              'Keep checking White’s king on the e-file (Re1+)!',
          },
        ],
      },
      {
        id: 'ch6-ex5',
        title: 'Cut Off the Defending King',
        prompt: 'White to move. Black’s king on f7 wants to step to e7 and d7 to blockade your d-pawn. Cut it off permanently along the e-file!',
        goal: 'Cut off Black’s king along the e-file',
        fen: '8/5k2/8/3P4/3K4/8/7r/R7 w - - 0 1',
        orientation: 'w',
        hint: 'Which file separates Black’s king on f7 from your d-pawn? Put your Rook on the e-file!',
        steps: [
          {
            accept: ['a1e1'],
            correctComment:
              '1. Re1! Building an invisible wall along the e-file! Black’s king can never cross to d7, allowing your King and d-pawn to march straight to promotion.',
            highlights: [{ square: 'e1', color: 'green' }],
            arrows: [{ from: 'e1', to: 'e8', color: 'green' }],
            wrongMoves: {
              d5d6: 'Pushing d6 before cutting off the king lets Black play Ke6 and blockade the pawn!',
            },
            defaultWrongComment:
              'Put your Rook on e1 to cut Black’s king off from the d-file!',
          },
        ],
      },
      {
        id: 'ch6-ex6',
        title: 'Avoid the Passive Rook Trap',
        prompt: 'Black to move. Your king is on e8 and White’s pawn is on e5. Wait patiently on the 6th rank—don’t leave it early!',
        goal: 'Make a patient waiting move on the 6th rank',
        fen: '4k3/8/r7/4PK2/8/8/8/7R b - - 0 1',
        orientation: 'b',
        hint: 'White has NOT pushed e6 yet! Stay on the 6th rank with a waiting move so White’s king still cannot cross.',
        steps: [
          {
            accept: ['a6b6', 'a6c6', 'a6d6', 'a6g6', 'a6h6'],
            correctComment:
              'Great patience! Staying on the 6th rank denies White’s king any entry square. Only drop to the 1st rank AFTER White plays e6!',
            wrongMoves: {
              a6a1: 'Too early! Since the pawn is still on e5, 1... Ra1 lets White play 2. Kf6 Rf1+ 3. Ke6! and White wins.',
            },
            defaultWrongComment:
              'Keep your Rook on the 6th rank (e.g., Rb6 or Rc6) until White pushes e6!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 7: Rook Endgames — Active Rook & 7th Rank
  // =========================================================================
  {
    id: 'endgame-ch7',
    number: 7,
    title: 'Active Rook & The 7th Rank',
    subtitle: 'Follow Tarrasch’s Rule: rooks belong behind passed pawns and on the 7th rank.',
    difficulty: 'Intermediate',
    principles: [
      {
        title: 'Tarrasch’s Rule: Rook Behind the Passed Pawn',
        explanation:
          'Whether the passed pawn is yours OR your opponent’s, place your Rook BEHIND it! Behind your own pawn, the Rook’s scope grows with every step the pawn advances. Behind an enemy pawn, you attack it while keeping your Rook maximally active.',
        keyTakeaway: 'Always put rooks BEHIND passed pawns—both yours and your opponent’s.',
      },
      {
        title: 'Activity Over Material in Rook Endgames',
        explanation:
          'Rook endgames are famous for being drawn a pawn down if your Rook is active, and lost even with equal material if your Rook is passive. Never tie your Rook down to passively defending a pawn when you can counterattack!',
        keyTakeaway: 'An active rook is easily worth a pawn in rook endgames.',
      },
      {
        title: 'The Pig on the 7th Rank',
        explanation:
          'A rook on the 7th rank (2nd for Black) simultaneously attacks unmoved enemy pawns AND cuts the enemy king off on the back rank. It is one of the strongest positional weapons in chess.',
        keyTakeaway: 'Seize the 7th rank to trap the enemy king and harvest pawns.',
      },
    ],
    thoughtProcess: [
      'Locate any passed pawns and check if you can get your Rook BEHIND them.',
      'Look for an open file to invade the 7th rank (2nd rank for Black).',
      'If a pawn of yours is attacked, ask: "Should I defend passively, or counterattack an enemy pawn with my Rook?" Usually counterattack!',
      'Keep your King active too—a rook on the 7th + an active king creates mating threats.',
    ],
    commonMistakes: [
      'Putting your Rook in FRONT of your own passed pawn, where it gets trapped as the pawn advances.',
      'Defending a flank pawn passively instead of activating the Rook behind the enemy’s pawns.',
      'Leaving an open file uncontested and allowing the opponent’s Rook onto your 2nd/7th rank.',
    ],
    examples: [
      {
        title: 'Tarrasch’s Rule: Active Rook Behind the Passer',
        summary:
          'See why putting your Rook behind your passed pawn beats putting it in front every single time.',
        fen: 'r5k1/5pp1/8/P7/8/8/5PP1/3R2K1 w - - 0 1',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'White has a passed a5 pawn, and Black’s rook on a8 is stuck passively in front of it. White’s rook belongs BEHIND the a5 pawn on a1!',
            highlights: [{ square: 'a5', color: 'green' }],
            arrows: [{ from: 'd1', to: 'a1', color: 'green' }],
          },
          {
            move: 'd1a1',
            commentary:
              '1. Ra1! Now White’s rook defends a5 from behind. As the pawn advances to a6 and a7, White’s rook becomes MORE active while Black’s rook on a8 is paralyzed!',
            highlights: [{ square: 'a1', color: 'green' }],
            arrows: [{ from: 'a1', to: 'a8', color: 'green' }],
          },
          {
            move: 'g8f8',
            commentary: '1... Kf8. Black tries to bring the king over.',
            highlights: [],
            arrows: [{ from: 'a5', to: 'a6', color: 'green' }],
          },
          {
            move: 'a5a6',
            commentary:
              '2. a6! Notice how White’s rook now controls 5 open squares behind the pawn, while Black’s rook is trapped on a8.',
            highlights: [{ square: 'a6', color: 'green' }],
            arrows: [],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'ch7-ex1',
        title: 'Tarrasch’s Rule: Get Behind Your Pawn',
        prompt: 'White to move. Place your Rook behind your passed a-pawn so it supports the advance all the way to a8!',
        goal: 'Place the Rook behind the passed pawn',
        fen: 'r5k1/5pp1/8/P7/8/8/5PP1/3R2K1 w - - 0 1',
        orientation: 'w',
        hint: 'Black’s rook on a8 is passively stuck in FRONT of your pawn. Put your Rook BEHIND your a5 pawn!',
        steps: [
          {
            accept: ['d1a1'],
            correctComment:
              '1. Ra1! Textbook Tarrasch’s Rule! Your Rook defends the a5 pawn from behind, and every time the pawn advances (a6, a7), your Rook gains even MORE room while Black’s rook on a8 stays paralyzed!',
            highlights: [{ square: 'a1', color: 'green' }],
            arrows: [{ from: 'a1', to: 'a5', color: 'green' }],
            wrongMoves: {
              d1d5: 'Rd5 defends from the side, which is temporary—as soon as you push a6, your Rook has to move again. Go behind the pawn with Ra1!',
            },
            defaultWrongComment:
              'Apply Tarrasch’s Rule: move your Rook to a1, directly behind your passed pawn!',
          },
        ],
      },
      {
        id: 'ch7-ex2',
        title: 'Invade the 7th Rank!',
        prompt: 'White to move. Seize the 7th rank with your Rook to trap Black’s king and attack Black’s pawns!',
        goal: 'Invade the 7th rank',
        fen: '2r3k1/p4ppp/8/8/8/8/P4PPP/3R2K1 w - - 0 1',
        orientation: 'w',
        hint: 'The d-file is wide open! Swing your Rook straight onto the 7th rank to attack a7 and cut off Black’s king.',
        steps: [
          {
            accept: ['d1d7'],
            correctComment:
              '1. Rd7! Seizing the 7th rank! Your Rook immediately attacks the a7 pawn and traps Black’s king on the back rank.',
            highlights: [
              { square: 'd7', color: 'green' },
              { square: 'a7', color: 'amber' },
            ],
            wrongMoves: {
              d1d8: '1. Rd8+?? hangs your Rook to 1... Rxd8! Always check if the 8th rank is guarded before checking!',
            },
            defaultWrongComment:
              'Invade the 7th rank along the open d-file with Rd7!',
          },
        ],
      },
      {
        id: 'ch7-ex3',
        title: 'Rook Behind the Enemy Pawn',
        prompt: 'Black to move. White’s a5 pawn is racing to a8. Put your Rook BEHIND White’s passed pawn!',
        goal: 'Get behind the enemy passed pawn',
        fen: '6k1/5pp1/8/P7/8/8/3r1PP1/5RK1 b - - 0 1',
        orientation: 'b',
        hint: 'Apply Tarrasch’s Rule: put your Rook BEHIND the opponent’s passed pawn (a2!) so it attacks the pawn and stays maximally active!',
        steps: [
          {
            accept: ['d2a2'],
            correctComment:
              '1... Ra2! Tarrasch’s Rule in defense! Behind the pawn, your Rook attacks a5 while remaining completely active along the 2nd rank and a-file.',
            highlights: [{ square: 'a2', color: 'green' }],
            arrows: [{ from: 'a2', to: 'a5', color: 'green' }],
            wrongMoves: {
              d2d8: 'Going in front of the pawn (Rd8-Ra8) traps your Rook passively on a8! Always get BEHIND the passed pawn.',
            },
            defaultWrongComment:
              'Swing your Rook to a2, directly behind White’s passed a-pawn!',
          },
        ],
      },
      {
        id: 'ch7-ex4',
        title: 'Counterattack Instead of Passive Defense',
        prompt: 'White to move. Black’s rook attacks your a2 pawn. Don’t defend passively—invade the 7th rank to counterattack!',
        goal: 'Activate on the 7th rank',
        fen: '6k1/5ppp/8/8/8/r7/P4PPP/3R2K1 w - - 0 1',
        orientation: 'w',
        hint: 'If you play Rd2, your Rook is passive. What happens if you play Rd8#?! Wait—check Black’s back rank! Even better: invade on the 7th or 8th rank!',
        steps: [
          {
            accept: ['d1d8'],
            correctComment:
              '1. Rd8#! Back-rank checkmate! Active rooks don’t just win pawns—they create lethal mating nets on the 7th and 8th ranks!',
            wrongMoves: {
              d1d2: 'Rd2 defends a2 passively and misses checkmate in 1! Always look for active 7th/8th rank invasions first.',
            },
            defaultWrongComment:
              'Look at Black’s trapped king on g8! Invade the 8th rank with Rd8#!',
          },
        ],
      },
      {
        id: 'ch7-ex5',
        title: 'Double Attack on the 7th Rank',
        prompt: 'White to move. Swing your Rook to the 7th rank to attack BOTH of Black’s pawns at once!',
        goal: 'Fork pawns from the 7th rank',
        fen: '6k1/p4p2/6p1/8/8/8/5PPP/3R2K1 w - - 0 1',
        orientation: 'w',
        hint: 'Look at the 7th rank: both a7 and f7 are undefended!',
        steps: [
          {
            accept: ['d1d7'],
            correctComment:
              '1. Rd7! Classic "Pig on the 7th"! Your Rook simultaneously attacks a7 and f7 while cutting off Black’s king on the 8th rank.',
            highlights: [
              { square: 'a7', color: 'amber' },
              { square: 'f7', color: 'amber' },
            ],
            defaultWrongComment:
              'Invade the 7th rank with Rd7 to attack both a7 and f7 simultaneously!',
          },
        ],
      },
      {
        id: 'ch7-ex6',
        title: 'Active Rook + King Mating Net',
        prompt: 'White to move. Your Rook is on the 7th rank and your King stands directly opposite Black’s king on g6. Deliver checkmate!',
        goal: 'Checkmate with Rook on the 7th',
        fen: '6k1/1R6/6K1/8/8/8/8/r7 w - - 0 1',
        orientation: 'w',
        hint: 'Your King on g6 seals f7, g7, and h7. Swing your Rook to the 8th rank for checkmate!',
        steps: [
          {
            accept: ['b7b8'],
            correctComment:
              '1. Rb8#! Checkmate! An active king combined with a rook on the 7th rank creates unstoppable mating nets.',
            highlights: [{ square: 'b8', color: 'green' }],
            defaultWrongComment:
              'Your King on g6 seals the 7th rank—swing your Rook to b8 for checkmate!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 8: Minor Piece Endgames — Knight vs Pawns & Good vs Bad Bishop
  // =========================================================================
  {
    id: 'endgame-ch8',
    number: 8,
    title: 'Minor Piece Endgames: Bishops & Knights',
    subtitle: 'Understand bishop vs knight imbalances, bad bishops, and the wrong-colored rook pawn.',
    difficulty: 'Intermediate',
    principles: [
      {
        title: 'Good Bishop vs Bad Bishop',
        explanation:
          'A "bad bishop" is blocked by its own pawns sitting on squares of the SAME color as the bishop. A "good bishop" has its pawns on the OPPOSITE color so its diagonals are wide open, while the enemy pawns are fixed on its color as juicy targets.',
        keyTakeaway: 'Fix your opponent’s pawns on your bishop’s color, and keep your own pawns on the opposite color.',
      },
      {
        title: 'Bishop Loves Both Wings; Knight Loves One Wing',
        explanation:
          'A long-range Bishop dominates when there are pawns on BOTH sides of the board (it can attack the queenside and defend the kingside at the same time). A Knight is strongest when all pawns are on ONE wing and the position is closed.',
        keyTakeaway: 'Pawns on both wings = Bishop advantage. Pawns on one wing = Knight holds its own.',
      },
      {
        title: 'The Wrong-Colored Rook Pawn Draw',
        explanation:
          'Bishop + Rook Pawn (a/h file) vs lone King is a DRAW if the bishop does NOT control the promotion corner square AND the defending king can reach that corner! Even a whole extra bishop cannot force the king out without stalemate.',
        keyTakeaway: 'Wrong-colored bishop + rook pawn = draw if the defending king reaches the corner.',
      },
    ],
    thoughtProcess: [
      'Check the color of the remaining bishop(s) and compare it to where the fixed pawns sit.',
      'If you have a Knight against a Bishop, try to keep pawns on one side of the board and create a protected outpost for your Knight.',
      'If you have a Bishop against a Knight, create passed pawns on opposite sides of the board to stretch the short-legged Knight.',
      'When defending down a piece against a rook pawn, check if the promotion corner is the opposite color of the enemy bishop—if yes, sprint to the corner!',
    ],
    commonMistakes: [
      'Putting all your pawns on the same color as your own bishop, turning it into a "tall pawn."',
      'Letting a Knight get trapped on the rim while trying to stop a rook pawn.',
      'Forgetting the wrong-colored bishop draw and resigning a drawn position!',
    ],
    examples: [
      {
        title: 'Wrong-Colored Rook Pawn Fortress',
        summary:
          'White has a Bishop and an h-pawn, but the Bishop is dark-squared while h8 is a LIGHT square. Watch Black effortlessly hold the draw.',
        fen: '6k1/8/6K1/7P/8/5B2/8/8 b - - 0 1',
        orientation: 'b',
        steps: [
          {
            move: null,
            commentary:
              'White has a dark-squared bishop (f3) and an h-pawn. Notice the promotion square h8 is a LIGHT square! White’s bishop can NEVER control h8.',
            highlights: [
              { square: 'h8', color: 'green' },
              { square: 'f3', color: 'amber' },
            ],
            arrows: [{ from: 'g8', to: 'h8', color: 'green' }],
          },
          {
            move: 'g8h8',
            commentary:
              '1... Kh8! Black simply sits on h8 and g8 forever. White can push h6-h7, bring the bishop anywhere, and still never drive Black out without stalemate!',
            highlights: [{ square: 'h8', color: 'green' }],
            arrows: [],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'ch8-ex1',
        title: 'Save the Wrong-Colored Rook Pawn',
        prompt: 'Black to move. White has a dark-squared bishop and an a-pawn, while a8 is a LIGHT square. Sprint to a8 to draw!',
        goal: 'Reach the drawing corner a8',
        fen: '2k5/8/1K6/P7/8/3B4/8/8 b - - 0 1',
        orientation: 'b',
        hint: 'Since White’s dark-squared bishop on d3 can NEVER control the light square a8, sprint straight to b8 and a8!',
        steps: [
          {
            accept: ['c8b8'],
            correctComment:
              '1... Kb8! Heading straight for a8. White’s dark-squared bishop can never control the light square a8, so this is a dead draw!',
            highlights: [{ square: 'a8', color: 'green' }],
            wrongMoves: {
              c8d7: 'Walking away lets White play Kb7 and promote! Always head straight to the corner a8.',
            },
            defaultWrongComment:
              'Sprint toward a8 with Kb8! White’s dark-squared bishop cannot control a8.',
            reply: {
              uci: 'a5a6',
              commentary: 'White pushes 2. a6. Step into the corner!',
            },
          },
          {
            accept: ['b8a8'],
            correctComment:
              '2... Ka8! Fortress achieved. White can never force you out of a8/b8 without stalemating you.',
            defaultWrongComment:
              'Step into a8 to lock in the wrong-colored bishop draw!',
          },
        ],
      },
      {
        id: 'ch8-ex2',
        title: 'Dominate the Knight on the Rim',
        prompt: 'White to move. Your Bishop on e4 ALREADY takes away c2, d3, and f3 from Black’s knight on e1! Attack the knight and seal its last square (g2)!',
        goal: 'Domination: trap and win the Knight',
        fen: '6k1/8/8/8/4B3/8/8/4n1K1 w - - 0 1',
        orientation: 'w',
        hint: 'Your Bishop on e4 already covers c2, d3, and f3. Which King move attacks the knight on e1 AND takes away g2?',
        steps: [
          {
            accept: ['g1f2'],
            correctComment:
              '1. Kf2! Total domination! Your Bishop on e4 controls c2, d3, and f3, while your King on f2 controls g2 and attacks the trapped knight on e1!',
            highlights: [
              { square: 'c2', color: 'red' },
              { square: 'd3', color: 'red' },
              { square: 'f3', color: 'red' },
              { square: 'g2', color: 'red' },
            ],
            defaultWrongComment:
              'Your Bishop on e4 already guards c2, d3, and f3. Step your King to f2 to guard g2 and trap the knight!',
          },
        ],
      },
      {
        id: 'ch8-ex3',
        title: 'Stop the Passed Pawn with a Knight',
        prompt: 'White to move. Black’s h3 pawn is about to promote. Use your Knight to stop it in time!',
        goal: 'Fork or blockade the passed pawn',
        fen: '6k1/8/8/8/8/5N1p/8/4K3 w - - 0 1',
        orientation: 'w',
        hint: 'Your Knight on f3 needs to control h2 or h1. Which jump stops h2 immediately?',
        steps: [
          {
            accept: ['f3h2', 'f3g1'],
            correctComment:
              'Correct! Nh2 (or Ng1) immediately blockades or controls the promotion path so Black’s pawn is stopped cold.',
            wrongMoves: {
              f3e5: 'Moving away lets Black play h2 and h1=Q! Jump toward the h-file immediately.',
            },
            defaultWrongComment:
              'Jump your Knight to h2 (blockade) or g1 (attacks h3 and stops h2) immediately!',
          },
        ],
      },
      {
        id: 'ch8-ex4',
        title: 'Fix Enemy Pawns on Your Bishop’s Color',
        prompt: 'White to move. You have a light-squared bishop. Fix Black’s pawn on a light square so it becomes a permanent target!',
        goal: 'Fix the target on a light square',
        fen: '6k1/5p2/6p1/8/5P2/4B3/6K1/8 w - - 0 1',
        orientation: 'w',
        hint: 'Black’s f7 pawn is on a light square, and g6 is on a dark square. If you play f5, Black’s g6 pawn is attacked and must either trade or leave f7 isolated on a light square!',
        steps: [
          {
            accept: ['f4f5'],
            correctComment:
              '1. f5! Fixing and attacking Black’s structure—now Black’s remaining pawns become vulnerable to your light-squared bishop and active king.',
            defaultWrongComment:
              'Push f5 to challenge Black’s pawn structure and open diagonals for your Bishop!',
          },
        ],
      },
      {
        id: 'ch8-ex5',
        title: 'Good Knight vs Bad Bishop Outpost',
        prompt: 'White to move. Black’s dark-squared bishop is blocked by its own pawns on d6 and f6. Plant your Knight on the eternal light-square outpost!',
        goal: 'Occupy the dominant light-square outpost',
        fen: '8/4b1k1/3p1p2/4p3/3NP3/4K3/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'Look at f5! It is a light square (Black’s dark-squared bishop can NEVER attack it) and forks e7 and d6!',
        steps: [
          {
            accept: ['d4f5'],
            correctComment:
              '1. Nf5+! The dream Good Knight vs Bad Bishop! The Knight lands on a light square that Black’s dark-squared bishop can never touch, forking King, Bishop, and d6!',
            highlights: [{ square: 'f5', color: 'green' }],
            defaultWrongComment:
              'Plant your Knight on the dominant light-square outpost f5 with check!',
          },
        ],
      },
      {
        id: 'ch8-ex6',
        title: 'Bishop Stops Pawns on Both Wings',
        prompt: 'White to move. Black threatens to push the a4 and h4 pawns on opposite wings. Use your Bishop’s long range to control the a3 square while your King stops the h-pawn!',
        goal: 'Control both wings at once',
        fen: '6k1/8/8/8/p6p/8/8/4B1K1 w - - 0 1',
        orientation: 'w',
        hint: 'Your King on g1 is right next to the h-pawn, so swing your Bishop onto the a3-f8 diagonal (Bb4, Bc3, or Bd2) to stop the a-pawn!',
        steps: [
          {
            accept: ['e1b4', 'e1c3', 'e1d2'],
            correctComment:
              'Excellent! That is the superpower of a Bishop in open endgames: it effortlessly stops the queenside a-pawn from afar while your King handles the kingside h-pawn.',
            defaultWrongComment:
              'Place your Bishop on the a3-f8 diagonal (Bb4, Bc3, or Bd2) to stop Black’s a-pawn!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 9: Opposite-Colored Bishops & Fortress Ideas
  // =========================================================================
  {
    id: 'endgame-ch9',
    number: 9,
    title: 'Opposite-Colored Bishops & Fortresses',
    subtitle: 'Set up impenetrable blockades to draw down material—and know how to break them.',
    difficulty: 'Advanced',
    principles: [
      {
        title: 'The Drawing Power of Opposite-Colored Bishops',
        explanation:
          'When White has a light-squared bishop and Black has a dark-squared bishop, the bishops can NEVER attack each other’s squares. That means the defender can set up an unbreakable blockade on one square color and draw even 1 or 2 pawns down!',
        keyTakeaway: 'Blockade the enemy passed pawns on the color of YOUR bishop—the enemy bishop can never drive you away.',
      },
      {
        title: 'Winning with Opposite-Colored Bishops: Two Widely Separated Passers',
        explanation:
          'To win an opposite-colored bishop endgame, a single extra pawn (or even two adjacent pawns) is rarely enough. You need TWO passed pawns separated by at least 2–3 files so the enemy bishop cannot blockade both diagonals at once!',
        keyTakeaway: 'Two separated passed pawns overload the lone defending bishop.',
      },
      {
        title: 'Building a Fortress',
        explanation:
          'A fortress is a defensive setup that the stronger side cannot break through even with extra material (like Q vs R+P, or B+P vs B). Recognize fortress patterns early so you can steer bad positions into unbreakable draws.',
        keyTakeaway: 'When behind in material, look for a fortress where your pieces protect each other and seal all entry squares.',
      },
    ],
    thoughtProcess: [
      'When defending opposite-colored bishops: put your King on one color (blocking one pawn/square) and your Bishop on its own color controlling the squares in front of the enemy pawns.',
      'Never let your opponent create two widely separated passed pawns.',
      'When attacking with opposite-colored bishops: keep pawns on both sides of the board and create a second passed pawn on the opposite wing.',
      'Check if a simple sacrifice of a pawn or piece lets you construct a fortress.',
    ],
    commonMistakes: [
      'Putting your King on the same square color as your own bishop when defending, leaving the opposite color wide open for the enemy king.',
      'Trading down to a single passed pawn in an opposite-colored bishop endgame when you are winning.',
      'Panic-pushing pawns that open entry squares into your fortress.',
    ],
    examples: [
      {
        title: 'Classic Opposite-Colored Bishop Blockade',
        summary:
          'Black is TWO pawns down (e5 & f5), yet draws effortlessly by setting up an unbreakable dark-square blockade!',
        fen: '8/4k3/3b4/4PP2/3P4/4B3/5K2/8 b - - 0 1',
        orientation: 'b',
        steps: [
          {
            move: null,
            commentary:
              'White is up THREE pawns (d4, e5, f5)! Normally that is hopeless. But notice the bishops are opposite-colored: Black has a dark-squared bishop (d6) while White has a light-squared bishop (e3). Black’s plan: control the dark squares so White’s pawns can NEVER cross!',
            highlights: [
              { square: 'e6', color: 'green' },
              { square: 'f6', color: 'green' },
            ],
            arrows: [{ from: 'd6', to: 'b4', color: 'green' }],
          },
          {
            move: 'd6b4',
            commentary:
              '1... Bb4! Keeping the bishop active on the a5-e1 diagonal while Black’s King holds e7/d7/e6. White’s light-squared bishop can NEVER challenge Black’s dark-square blockade!',
            highlights: [{ square: 'b4', color: 'green' }],
            arrows: [],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'ch9-ex1',
        title: 'Eliminate the Second Passer',
        prompt: 'Black to move. White has two connected passed pawns on d5 and e5. Reduce White to a single pawn for an effortless opposite-colored bishop draw!',
        goal: 'Capture the undefended pawn to draw',
        fen: '8/3k4/8/3PP3/8/4B1b1/4K3/8 b - - 0 1',
        orientation: 'b',
        hint: 'Look closely at White’s e5 pawn—your dark-squared bishop can capture it right now!',
        steps: [
          {
            accept: ['g3e5'],
            correctComment:
              '1... Bxe5! Capturing the undefended e5 pawn immediately ruins White’s pawn pair! With opposite-colored bishops, White can never win with just a single d-pawn.',
            defaultWrongComment:
              'Look closely at the e5 pawn—your dark-squared bishop can simply capture it and secure an instant draw!',
          },
        ],
      },
      {
        id: 'ch9-ex2',
        title: 'Never Trade Opposite-Colored Bishops When Down Pawns!',
        prompt: 'Black to move. You are down pawns, and White’s bishop on e3 is attacked. Should you trade bishops or keep them on the board?',
        goal: 'Keep opposite-colored bishops on the board',
        fen: '8/6k1/8/4PP2/3P4/4B3/5K2/2b5 b - - 0 1',
        orientation: 'b',
        hint: 'If you trade 1... Bxe3+??, the pure pawn endgame is completely lost! Keep the opposite-colored bishops on the board by retreating your Bishop along the diagonal (Ba3 or Bb2)!',
        steps: [
          {
            accept: ['c1a3', 'c1b2'],
            correctComment:
              'Smart! Keeping the opposite-colored bishops on the board gives Black strong drawing chances with a dark-square blockade. Trading bishops with Bxe3+?? would lose the pawn endgame on the spot!',
            wrongMoves: {
              c1e3: '1... Bxe3+?? blunders into a lost pawn endgame! When defending down pawns with opposite-colored bishops, NEVER trade bishops.',
            },
            defaultWrongComment:
              'Do NOT trade bishops! Keep opposite-colored bishops on the board (retreat the bishop to a3 or b2).',
          },
        ],
      },
      {
        id: 'ch9-ex3',
        title: 'Overload the Bishop with Two Separated Passers',
        prompt: 'White to move. With opposite-colored bishops, push the far passed pawn to stretch Black’s bishop across two diagonals!',
        goal: 'Push the separated passer to win',
        fen: '8/5k2/2b5/P4P2/8/4B3/5K2/8 w - - 0 1',
        orientation: 'w',
        hint: 'Black’s bishop on c6 currently watches BOTH a8 and f3? No, c6 is on the a8-h1 diagonal, so it stops a-pawn, while Black’s king stops the f-pawn. Push a6 to force Black’s bishop to stay on a8-h1, then advance f6!',
        steps: [
          {
            accept: ['a5a6'],
            correctComment:
              '1. a6! Pushing the a-pawn forces Black’s bishop to stay glued to the a8-h1 diagonal. Meanwhile White’s King and Bishop will escort the f-pawn!',
            wrongMoves: {
              f5f6: '1. f6 lets Black play 1... Kxf6 and eliminate your second passer, making it a dead draw! Push a6 first.',
            },
            defaultWrongComment:
              'Advance your queenside passed pawn (a6!) to stretch Black’s defense across both wings.',
            reply: {
              uci: 'f7f6',
              commentary: 'Black tries 1... Kf6 to blockade the f-pawn. Now push a7—Black’s bishop can’t defend both wings!',
            },
          },
          {
            accept: ['a6a7'],
            correctComment:
              '2. a7! Now White threatens Bd4+ or Kg3-f4, while Black’s bishop is permanently paralyzed on the a8-h1 diagonal.',
            defaultWrongComment:
              'Push a7 to lock Black’s bishop down completely!',
          },
        ],
      },
      {
        id: 'ch9-ex4',
        title: 'Classic Rook + Pawn Fortress vs Queen',
        prompt: 'Black to move. White has a Queen against your Rook and pawn. Set up the impenetrable 6th-rank fortress!',
        goal: 'Set up the R+P fortress on the 6th rank',
        fen: '8/5pk1/8/6r1/8/8/5Q2/5K2 b - - 0 1',
        orientation: 'b',
        hint: 'Place your Rook on g6, where it is solidly protected by your f7 pawn and shelters your King on g7/h7!',
        steps: [
          {
            accept: ['g5g6'],
            correctComment:
              '1... Rg6! The famous R+P vs Q fortress! The f7 pawn protects g6, the King hides behind them on g7/h7/f8, and White’s Queen cannot penetrate!',
            highlights: [
              { square: 'g6', color: 'green' },
              { square: 'f7', color: 'blue' },
            ],
            defaultWrongComment:
              'Drop your Rook to g6 where it is protected by the f7 pawn to build an unbreakable fortress!',
          },
        ],
      },
      {
        id: 'ch9-ex5',
        title: 'Opposite-Colored Bishops: Create an Extra Attacker',
        prompt: 'White to move. Opposite-colored bishops aren’t always drawish—the attacker has an unopposed piece on their bishop’s color! Seize the weak light squares around Black’s king!',
        goal: 'Exploit the unopposed bishop color',
        fen: '6k1/5p1p/6p1/8/8/2B5/5PPP/2b3K1 w - - 0 1',
        orientation: 'w',
        hint: 'Black’s dark-squared bishop on c1 can NEVER defend the light squares around Black’s king. Plant your Bishop on f6!',
        steps: [
          {
            accept: ['c3f6'],
            correctComment:
              '1. Bf6! Seizing the unopposed light squares around Black’s king. Black’s dark-squared bishop is completely helpless to contest f6, g7, or h8!',
            highlights: [{ square: 'f6', color: 'green' }],
            defaultWrongComment:
              'Plant your light-squared bishop on f6 to dominate the light squares around Black’s king!',
          },
        ],
      },
      {
        id: 'ch9-ex6',
        title: 'Keep Your Blockading Bishop Active',
        prompt: 'Black to move. White’s d4 pawn is defended by c3, and attacks your Bishop on c5. Retreat your Bishop along the active diagonal to maintain the dark-square blockade!',
        goal: 'Hold the fortress patiently',
        fen: '8/4k3/8/2b1P3/3P4/2P5/3BK3/8 b - - 0 1',
        orientation: 'b',
        hint: 'Retreat your Bishop to b6 so it stays on the a7-g1 diagonal, eyeing d4 and controlling the dark squares!',
        steps: [
          {
            accept: ['c5b6', 'c5b4'],
            correctComment:
              '1... Bb6! Keeping the bishop active on the a7-g1 diagonal, pressuring d4, and maintaining the dark-square blockade!',
            wrongMoves: {
              c5d4: '1... Bxd4?? gives away your bishop for a pawn (2. cxd4)! Retreat safely to b6 instead.',
            },
            defaultWrongComment:
              'Retreat your Bishop actively along the diagonal (Bb6) to maintain your dark-square blockade!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 10: Practical Endgame Technique & Conversion
  // =========================================================================
  {
    id: 'endgame-ch10',
    number: 10,
    title: 'Practical Technique & Conversion',
    subtitle: 'Principle of Two Weaknesses, "Do Not Rush", and trading into winning pawn endgames.',
    difficulty: 'Advanced',
    principles: [
      {
        title: 'The Principle of Two Weaknesses',
        explanation:
          'A single weakness in the opponent’s camp can usually be defended by their King and pieces. To break through, first tie their pieces down to Weakness #1, then open a SECOND front on the other side of the board. The defender cannot guard both at once!',
        keyTakeaway: 'Fix one weakness to tie down the defender, then create a second weakness on the far side.',
      },
      {
        title: 'Do Not Rush (Improve Everything First)',
        explanation:
          'When your opponent has no counterplay, there is zero reason to force matters hastily. First centralize your King, put every piece on its ideal square, gain space, and only THEN launch the decisive breakthrough.',
        keyTakeaway: 'If your opponent has no counterplay, improve your worst piece before striking.',
      },
      {
        title: 'Trading into a Winning Pawn Endgame',
        explanation:
          'The cleanest way to convert an extra pawn or positional advantage is often to trade the last pair of pieces into a 100% concrete, calculated King-and-Pawn endgame. Always calculate the pawn endgame to the very end BEFORE trading!',
        keyTakeaway: 'Trade pieces when ahead—ONLY after calculating the resulting pawn endgame.',
      },
    ],
    thoughtProcess: [
      'When ahead in the endgame, ask: "What is my opponent’s ONLY source of counterplay?" Eliminate it first!',
      'Improve your King to its most active square before making irreversible pawn moves.',
      'If the opponent is defending one weakness well, look for a pawn break on the opposite wing (Principle of Two Weaknesses).',
      'Before trading the last pair of pieces, calculate the pawn endgame concretely (Opposition, Rule of the Square, Protected Passers).',
      'When completely winning, stay alert for opponent stalemate tricks!',
    ],
    commonMistakes: [
      'Trading the last pair of rooks or minor pieces into a DRAWN pawn endgame without calculating.',
      'Rushing a pawn break before your King is centralized, giving the opponent unnecessary counterplay.',
      'Getting careless when up a Queen or Rook and falling into a desperate stalemate trap.',
    ],
    examples: [
      {
        title: 'Converting via a Calculated Piece Trade',
        summary:
          'White is up a pawn with the King already on the 6th rank. Watch White trade rooks at the exact moment it produces a 100% winning K+P endgame!',
        fen: '4k3/3r4/4K3/4P3/8/8/8/3R4 w - - 0 1',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'White is up an e5 pawn, and White’s King is ALREADY on the 6th rank (e6). Remember Chapter 3: K+P vs K with the attacking King on the 6th rank is an automatic win! Trade rooks immediately!',
            highlights: [
              { square: 'e6', color: 'green' },
              { square: 'd7', color: 'amber' },
            ],
            arrows: [{ from: 'd1', to: 'd7', color: 'green' }],
          },
          {
            move: 'd1d7',
            commentary:
              '1. Rxd7! Simplifying straight into a textbook winning K+P endgame. Notice there is zero chance of counterplay left for Black.',
            highlights: [{ square: 'd7', color: 'green' }],
            arrows: [],
          },
          {
            move: 'e8f8',
            commentary: '1... Kf8. Black cannot even capture on d7 (King on e6 defends d7!). White is now up a full Rook too—and even if Black’s king could recapture, K+P with King on the 6th rank is an automatic win!',
            highlights: [],
            arrows: [],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'ch10-ex1',
        title: 'Trade into a Winning Pawn Endgame',
        prompt: 'White to move. Your King is already on the 6th rank (e6) in front of your e5 pawn. Simplify into a guaranteed winning K+P endgame!',
        goal: 'Simplify into a winning K+P endgame',
        fen: '4k3/3r4/4K3/4P3/8/8/8/3R4 w - - 0 1',
        orientation: 'w',
        hint: 'Trade rooks on d7! After 1. Rxd7 Kxd7, wait—White’s king is on e6 and Black’s king is on d7, so White plays Kf7 and promotes! Check the concrete calculation!',
        steps: [
          {
            accept: ['d1d7'],
            correctComment:
              '1. Rxd7! Cleanest conversion possible! After 1... Kxd7, White plays 2. Kf7! and escorts the e-pawn straight to e8=Q!',
            highlights: [{ square: 'd7', color: 'green' }],
            wrongMoves: {
              d1a1: 'Why complicate with a rook endgame when 1. Rxd7! simplifies into a 100% forced win?',
            },
            defaultWrongComment:
              'Trade rooks with Rxd7! to simplify into a trivially winning K+P endgame.',
          },
        ],
      },
      {
        id: 'ch10-ex2',
        title: 'Do NOT Trade into a Drawn Pawn Endgame!',
        prompt: 'White to move. You are up an a-pawn, and Black offers a rook trade on b6. Should you trade rooks or keep them on the board?',
        goal: 'Avoid trading into a drawn rook-pawn endgame',
        fen: '1k6/8/1r6/P7/8/8/8/1R4K1 w - - 0 1',
        orientation: 'w',
        hint: 'If you trade 1. Rxb6+??, Black’s king is right next to a8! Remember Chapter 3: a rook pawn with the defending king on a8/b8 is a DEAD DRAW! Keep rooks on the board!',
        steps: [
          {
            accept: ['b1a1', 'b1c1', 'b1d1', 'b1e1', 'b1f1', 'g1f2'],
            correctComment:
              'Smart calculation! By NOT trading rooks (keeping rooks on the board or activating your King with Kf2), you keep winning chances alive. Trading on b6 would have been an instant theoretical draw!',
            wrongMoves: {
              b1b6: '1. Rxb6+?? blunders away the win! Black’s king on b8 steps into a8 and holds the theoretical rook-pawn draw. Always calculate the pawn endgame BEFORE trading!',
            },
            defaultWrongComment:
              'Do NOT capture on b6—that hands Black a trivial rook-pawn draw! Activate your King (Kf2) or swing your Rook behind the pawn (Ra1).',
          },
        ],
      },
      {
        id: 'ch10-ex3',
        title: 'Principle of Two Weaknesses',
        prompt: 'White to move. Black’s king is tied down to defending the queenside a6 pawn. Open a SECOND front on the kingside!',
        goal: 'Create a second weakness on the kingside',
        fen: '8/1k3pp1/p7/P4P2/6P1/4K3/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'Black’s king is stuck guarding a6. Push g5! (or f6!) to start a second front on the kingside where Black has no king to help!',
        steps: [
          {
            accept: ['f5f6', 'g4g5'],
            correctComment:
              '1. f6! (or g5!) The Principle of Two Weaknesses in action! Black’s king is tied to the queenside (a6), so opening a second front on the kingside stretches Black past the breaking point.',
            wrongMoves: {
              e3d4: 'Kd4 is fine, but opening the kingside immediately with f6! forces Black’s pawn structure apart while Black’s king is stranded on b7.',
            },
            defaultWrongComment:
              'Create a second weakness on the kingside with f6 or g5 while Black’s king is stuck on b7!',
          },
        ],
      },
      {
        id: 'ch10-ex4',
        title: 'Spot & Avoid the Stalemate Trap!',
        prompt: 'White to move. Black just played Rf7?? offering a free Rook! Do NOT fall for the stalemate trap—give check along the long diagonal instead!',
        goal: 'Avoid the stalemate trap & checkmate',
        fen: '7k/5r2/7K/8/8/8/5Q2/8 w - - 0 1',
        orientation: 'w',
        hint: 'If you greedily play 1. Qxf7??, Black’s king on h8 is NOT in check and has ZERO legal moves (STALEMATE!). Check along the a1-h8 diagonal (Qd4+ or Qb2+) instead!',
        steps: [
          {
            accept: ['f2d4', 'f2b2'],
            correctComment:
              'Brilliant! You spotted Black’s stalemate trap (1. Qxf7?? is instant stalemate!) and instead checked along the long diagonal (Qd4+ or Qb2+), winning cleanly!',
            wrongMoves: {
              f2f7: '1. Qxf7?? STALEMATE! Black’s king on h8 is not in check and has zero legal moves (g8, g7, h7 are all covered!). Always check for stalemate when your opponent sacrifices their last piece!',
            },
            defaultWrongComment:
              'Don’t take the poisoned rook on f7 (stalemate)! Give check along the long diagonal (Qd4+ or Qb2+)!',
          },
        ],
      },
      {
        id: 'ch10-ex5',
        title: 'Do Not Rush: Centralize First',
        prompt: 'White to move. You have a dominant knight and extra pawn, and Black has zero counterplay. Improve your King before pushing anything!',
        goal: 'Improve your King before breaking through',
        fen: '8/5pk1/6p1/4N3/4P3/8/5PP1/6K1 w - - 0 1',
        orientation: 'w',
        hint: 'Follow the "Do Not Rush" principle: bring your King off the back rank toward the center (Kf1-e2-d3) first!',
        steps: [
          {
            accept: ['g1f1'],
            correctComment:
              '1. Kf1! "Do Not Rush." Black has no counterplay, so you calmly centralize your King before deciding where to strike.',
            wrongMoves: {
              f2f4: 'Pushing f4 right away weakens e4 and leaves your King sitting on g1. Improve your King first!',
            },
            defaultWrongComment:
              'Follow "Do Not Rush": bring your King into the game with Kf1 first!',
          },
        ],
      },
      {
        id: 'ch10-ex6',
        title: 'Convert the Extra Piece Cleanly',
        prompt: 'White to move. You are up a Rook, and Black has one last dangerous passed pawn on b2. Stop the pawn cleanly and win!',
        goal: 'Eliminate opponent’s only counterplay',
        fen: '8/5k2/8/8/8/8/1p4K1/R7 w - - 0 1',
        orientation: 'w',
        hint: 'Eliminate your opponent’s ONLY counterplay! Get behind the b2 pawn or capture/stop it immediately with Rb1.',
        steps: [
          {
            accept: ['a1b1'],
            correctComment:
              '1. Rb1! Prophylaxis and clean conversion: you immediately neutralize Black’s ONLY source of counterplay (the b2 pawn). Next you simply capture Rxb2 and deliver basic K+R checkmate from Chapter 1!',
            highlights: [{ square: 'b1', color: 'green' }],
            wrongMoves: {
              a1a7: '1. Ra7+? lets Black play Ke6 and then promote b1=Q! Always eliminate your opponent’s counterplay FIRST.',
            },
            defaultWrongComment:
              'Stop Black’s only counterplay immediately with Rb1!',
          },
        ],
      },
    ],
  },
];
