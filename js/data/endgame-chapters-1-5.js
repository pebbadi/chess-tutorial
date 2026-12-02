/**
 * Endgame Tutorial — Chapters 1 to 5
 * Each chapter includes Principles, Thought Process, Common Mistakes,
 * Interactive Worked Examples, and 6 Practice Exercises with move-by-move commentary.
 */

export const ENDGAME_CHAPTERS_1_5 = [
  // =========================================================================
  // CHAPTER 1: Basic Checkmates (Queen & Rook)
  // =========================================================================
  {
    id: 'endgame-ch1',
    number: 1,
    title: 'Basic Checkmates: Queen & Rook',
    subtitle: 'Restrict the enemy king, shrink the box, and avoid stalemate.',
    difficulty: 'Fundamental',
    principles: [
      {
        title: 'Shrink the Box, Do Not Chase with Checks',
        explanation:
          'Random checks let the lone king escape toward the center. Instead, use your Queen or Rook to build an invisible fence (cutting off a rank or file) and steadily shrink the rectangle of squares the enemy king can visit.',
        keyTakeaway: 'Cut off first, check only to force the king to the next rank.',
      },
      {
        title: 'The King Is an Active Attacker',
        explanation:
          'A single Queen or Rook cannot checkmate a lone king without help (unless two heavy pieces cooperate). Your King must march up to guard the mating square or take away the enemy king’s escape squares.',
        keyTakeaway: 'With King + Rook vs King, your King must stand directly opposite the enemy king on the 6th/3rd rank.',
      },
      {
        title: 'The Stalemate Alarm',
        explanation:
          'Whenever your opponent has only a king left, check before every non-checking move: "Does the enemy king still have at least one legal square?" Leaving the king with zero moves while not in check turns a win into a draw.',
        keyTakeaway: 'On the edge of the board, always leave the enemy king 2 squares to shuffle until your King arrives.',
      },
    ],
    thoughtProcess: [
      'Identify which edge of the board the enemy king is closest to.',
      'Use your heavy piece to cut the king off along a rank or file so it cannot cross back toward the center.',
      'Bring your own King closer to support the heavy piece and take away escape squares.',
      'With K+R vs K, use a "waiting move" with the Rook when the kings are misaligned so the enemy king is forced to step into direct opposition.',
      'Before every quiet move near the corner, verify the enemy king has a legal square to prevent stalemate.',
    ],
    commonMistakes: [
      'Putting the Queen a knight’s jump away on the 2nd/7th rank when the enemy king is trapped in the corner (instant stalemate!).',
      'Giving aimless checks with the Rook that drive the enemy king back to the center.',
      'Forgetting to use a waiting move (tempo move) in K+R vs K when the kings are not aligned.',
    ],
    examples: [
      {
        title: 'King + Rook: The Waiting Move & Back-Rank Mate',
        summary:
          'Watch how White cuts off the Black king, uses a waiting move to force opposition, and delivers checkmate on the edge.',
        fen: '3k4/8/2K5/8/8/8/8/R7 w - - 0 1',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'Black’s king is already on the 8th rank, and White’s king is on c6. If White plays Ra8+, Black escapes to e7. Notice the kings are NOT directly opposite (c6 vs d8). White needs Black to step to c8 or e8 while the White king is opposite.',
            highlights: [
              { square: 'c6', color: 'blue' },
              { square: 'd8', color: 'amber' },
            ],
            arrows: [{ from: 'a1', to: 'a7', color: 'green' }],
          },
          {
            move: 'a1a7',
            commentary:
              '1. Ra7! Cuts the Black king permanently on the 8th rank. Now Black cannot step to the 7th rank at all.',
            highlights: [
              { square: 'a7', color: 'green' },
              { square: 'c8', color: 'amber' },
              { square: 'e8', color: 'amber' },
            ],
            arrows: [{ from: 'a7', to: 'h7', color: 'green' }],
          },
          {
            move: 'd8e8',
            commentary:
              '1... Ke8. Black tries to run away from White’s king. White simply follows one file behind or chases toward the corner.',
            highlights: [{ square: 'e8', color: 'amber' }],
            arrows: [{ from: 'c6', to: 'd6', color: 'blue' }],
          },
          {
            move: 'c6d6',
            commentary:
              '2. Kd6! White keeps stalking the Black king. Notice White does not step directly opposite yet—White wants Black to run out of room.',
            highlights: [{ square: 'd6', color: 'blue' }],
            arrows: [],
          },
          {
            move: 'e8f8',
            commentary: '2... Kf8. Black keeps fleeing toward the h8 corner.',
            highlights: [{ square: 'f8', color: 'amber' }],
            arrows: [{ from: 'd6', to: 'e6', color: 'blue' }],
          },
          {
            move: 'd6e6',
            commentary: '3. Ke6. Continuing the chase.',
            highlights: [{ square: 'e6', color: 'blue' }],
            arrows: [],
          },
          {
            move: 'f8g8',
            commentary: '3... Kg8. Almost out of squares.',
            highlights: [{ square: 'g8', color: 'amber' }],
            arrows: [{ from: 'e6', to: 'f6', color: 'blue' }],
          },
          {
            move: 'e6f6',
            commentary: '4. Kf6. Now Black has only h8 left.',
            highlights: [{ square: 'f6', color: 'blue' }],
            arrows: [],
          },
          {
            move: 'g8h8',
            commentary:
              '4... Kh8. Black is in the corner. If White plays Kg6, Black must step back to g8—putting the kings directly opposite!',
            highlights: [{ square: 'h8', color: 'amber' }],
            arrows: [{ from: 'f6', to: 'g6', color: 'green' }],
          },
          {
            move: 'f6g6',
            commentary:
              '5. Kg6! White steps to g6 (not f7, which would allow nothing? Wait: after Kf7 Kh7, Black still escapes). With Kg6, Black’s ONLY legal move is Kg8.',
            highlights: [
              { square: 'g6', color: 'green' },
              { square: 'g8', color: 'red' },
            ],
            arrows: [],
          },
          {
            move: 'h8g8',
            commentary:
              '5... Kg8. Forced! Now the kings stand directly opposite on g6 and g8. White’s king guards f7, g7, and h7.',
            highlights: [
              { square: 'f7', color: 'blue' },
              { square: 'g7', color: 'blue' },
              { square: 'h7', color: 'blue' },
            ],
            arrows: [{ from: 'a7', to: 'a8', color: 'green' }],
          },
          {
            move: 'a7a8',
            commentary:
              '6. Ra8#! Checkmate. The Rook delivers the blow on the 8th rank while the White King seals every escape square on the 7th rank.',
            highlights: [{ square: 'a8', color: 'green' }],
            arrows: [{ from: 'a8', to: 'g8', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'ch1-ex1',
        title: 'Clean Queen Checkmate',
        prompt: 'White to move. Deliver checkmate in 1 move.',
        goal: 'Checkmate in 1',
        fen: '4k3/8/4K3/8/8/8/8/Q7 w - - 0 1',
        orientation: 'w',
        hint: 'Your King already covers d7, e7, and f7. Deliver check on the 8th rank with your Queen!',
        steps: [
          {
            accept: ['a1a8', 'a1h8'],
            correctComment:
              'Checkmate! Your Queen delivers an immediate back-rank checkmate on the 8th rank because your King on e6 seals d7, e7, and f7.',
            wrongMoves: {
              a1a7: 'Qa7 cuts off the 7th rank, which is winning, but you already have checkmate in 1! Look at the 8th rank.',
              a1e5: 'Qe5+ lets Black step to f8 or d8. Look at the 8th rank for immediate checkmate!',
            },
            defaultWrongComment:
              'That misses checkmate in 1. Your King on e6 already guards d7, e7, and f7—use the Queen on the 8th rank (Qa8# or Qh8#) to finish the game.',
          },
        ],
      },
      {
        id: 'ch1-ex2',
        title: 'Avoid the Corner Stalemate',
        prompt: 'White to move. Keep the Black king trapped without stalemating, then deliver mate.',
        goal: 'Checkmate in 2',
        fen: '7k/5Q2/6K1/8/8/8/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'You actually have an immediate checkmate right now! Look for squares defended by your King on g6.',
        steps: [
          {
            accept: ['f7g7', 'f7f8', 'f7e8', 'f7h7'],
            correctComment:
              'Checkmate! Your King on g6 protects the mating square (or covers the escape squares on f7/g7/h7), leaving the Black king zero escape.',
            wrongMoves: {
              f7f6: 'Careful! Qf6+ lets Black play Kg8. Why give Black air when you have mate in 1?',
              g6h6: 'Stalemate! After Kh6, the Black king on h8 is not in check and has no legal moves. Always verify the opponent has a legal move before playing a non-check.',
            },
            defaultWrongComment:
              'Look closer—your King on g6 already guards h7 and f7. You can deliver checkmate immediately!',
          },
        ],
      },
      {
        id: 'ch1-ex3',
        title: 'The Rook Waiting Move',
        prompt: 'White to move. Use a waiting move with the Rook to force Black into opposition, then checkmate.',
        goal: 'Checkmate in 2',
        fen: '4k3/R7/3K4/8/8/8/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'If you play Ke6, Black runs to f8. Instead, keep the Rook on the 7th rank to pass the turn to Black!',
        steps: [
          {
            accept: ['a7b7', 'a7c7', 'a7f7', 'a7g7', 'a7h7'],
            correctComment:
              'Great waiting move! By sliding the Rook along the 7th rank, you keep Black trapped on the 8th rank and pass the turn. Now Black is forced to step into direct opposition on d8!',
            highlights: [{ square: 'd6', color: 'blue' }],
            wrongMoves: {
              d6e6: 'After Ke6, Black slips away to f8 and escapes toward the corner. A waiting move on the 7th rank forces Black to step straight into your King!',
              a7a8: 'Ra8+ lets Black escape to f7! Never check on the 8th rank until the kings are directly opposite.',
            },
            defaultWrongComment:
              'Don’t release the 7th rank! Slide the Rook along the 7th rank (e.g., Rb7 or Rc7) as a waiting move to put Black in zugzwang.',
            reply: {
              uci: 'e8d8',
              commentary: 'Black steps into direct opposition (Kd8), right in front of your King on d6!',
            },
          },
          {
            accept: ['b7b8', 'c7c8', 'f7f8', 'g7g8', 'h7h8'],
            correctComment:
              'Checkmate! Because the kings are opposite on d6 and d8, your King seals c7, d7, and e7 while the Rook delivers the final blow on the 8th rank.',
            defaultWrongComment:
              'The kings are now directly opposite! Swing your Rook up to the 8th rank for checkmate.',
          },
        ],
      },
      {
        id: 'ch1-ex4',
        title: 'Two Rooks Lawnmower Mate',
        prompt: 'White to move. Use the two rooks to push the Black king to the edge and checkmate.',
        goal: 'Checkmate in 2',
        fen: '8/3k4/R7/1R6/8/8/8/4K3 w - - 0 1',
        orientation: 'w',
        hint: 'Your a6 Rook already cuts off the 6th rank. Which Rook should deliver check on the 7th rank to push the King to the 8th?',
        steps: [
          {
            accept: ['b5b7'],
            correctComment:
              '1. Rb7+! This is the classic "lawnmower" (or ladder) technique: one Rook holds the 6th rank while the other checks on the 7th, forcing the Black king to the 8th rank.',
            arrows: [{ from: 'a6', to: 'a8', color: 'green' }],
            wrongMoves: {
              a6a7: 'After Ra7+, Black escapes down to c6 because you abandoned the 6th rank! Always move the BACK rook to leapfrog the front rook.',
            },
            defaultWrongComment:
              'Use the ladder technique: keep the a6 Rook guarding the 6th rank, and leapfrog the b5 Rook to the 7th rank.',
            reply: {
              uci: 'd7c8',
              commentary: 'Black is forced to the 8th rank (Kc8). Now leapfrog the other Rook to the 8th rank!',
            },
          },
          {
            accept: ['a6a8'],
            correctComment:
              '2. Ra8#! Checkmate. The b7 Rook guards the entire 7th rank while the a8 Rook delivers mate on the 8th.',
            defaultWrongComment:
              'Leapfrog the a6 Rook to a8 for checkmate!',
          },
        ],
      },
      {
        id: 'ch1-ex5',
        title: 'Back-Rank Mate in the Corner',
        prompt: 'White to move. Black’s king is trapped in the corner. Deliver checkmate in 1!',
        goal: 'Checkmate in 1',
        fen: 'k7/8/1K6/8/8/8/8/2R5 w - - 0 1',
        orientation: 'w',
        hint: 'Your King on b6 already controls a7 and b7. Swing the Rook to the 8th rank!',
        steps: [
          {
            accept: ['c1c8'],
            correctComment:
              '1. Rc8#! Instant checkmate! Your King on b6 controls a7 and b7, so Black has zero escape squares from the 8th-rank check.',
            wrongMoves: {
              c1a1: 'After Ra1+, Black escapes to b8 because your King on b6 does NOT guard b8! Deliver check along the 8th rank instead.',
              c1c7: 'Rc7 keeps Black trapped on the 8th rank, which works too, but you already have checkmate in 1 on c8!',
            },
            defaultWrongComment:
              'Look at the squares your King on b6 controls: a7 and b7. Swing your Rook to the 8th rank (Rc8#) for checkmate!',
          },
        ],
      },
      {
        id: 'ch1-ex6',
        title: 'Don’t Stalemate with the Queen!',
        prompt: 'White to move. Black’s king is trapped on a8/b8. Bring your King to c6 WITHOUT causing stalemate, then deliver mate!',
        goal: 'Avoid stalemate & checkmate in 2',
        fen: 'k7/3Q4/8/3K4/8/8/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'The Queen on d7 already traps the Black king on a8 and b8. Walk your King to c6 (not the Queen!) so Black must move to b8, then mate on b7!',
        steps: [
          {
            accept: ['d5c6'],
            correctComment:
              '1. Kc6! Your King steps right into mating position while leaving Black the b8 square (no stalemate!).',
            highlights: [{ square: 'c6', color: 'green' }],
            wrongMoves: {
              d7c7: 'Stalemate! Qc7 takes away b8, b7, and a7, leaving the Black king with zero legal moves.',
              d7c6: 'After Qc6+ Black plays Ka7 and escapes out of the corner. Keep the Queen on d7 and walk your King to c6!',
            },
            defaultWrongComment:
              'Keep the Queen on d7 so Black stays boxed in, and step your King to c6 to prepare Qb7#!',
            reply: {
              uci: 'a8b8',
              commentary: 'Black is forced to shuffle to b8. Now deliver checkmate on b7!',
            },
          },
          {
            accept: ['d7b7'],
            correctComment:
              '2. Qb7#! Checkmate! Your King on c6 defends the Queen on b7 and seals every escape square.',
            defaultWrongComment:
              'Deliver checkmate on b7, supported by your King on c6!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 2: The Rule of the Square & Passed Pawns
  // =========================================================================
  {
    id: 'endgame-ch2',
    number: 2,
    title: 'Rule of the Square & Passed Pawns',
    subtitle: 'Calculate pawn races instantly and use outside passed pawns as decoys.',
    difficulty: 'Fundamental',
    principles: [
      {
        title: 'The Rule of the Square',
        explanation:
          'Imagine a square whose side runs from the passed pawn straight to its promotion square, extending toward the defending king. If the defending king can step INTO (or is already inside) that square on its turn, it catches the pawn. If not, the pawn promotes!',
        keyTakeaway: 'Count the pawn’s steps to promotion; draw a square of that size. Inside = caught, outside = queens!',
      },
      {
        title: 'Watch Out for the 2-Square First Move',
        explanation:
          'When a pawn is still on its starting rank (2nd for White, 7th for Black), it can jump TWO squares on its first move. Draw the square as if the pawn were already on the 3rd (or 6th) rank!',
        keyTakeaway: 'A pawn on its starting rank is effectively one rank closer to promotion.',
      },
      {
        title: 'The Outside Passed Pawn Decoy',
        explanation:
          'When both sides have pawns on one wing, an extra passed pawn on the far side of the board acts as a magnet. The enemy king MUST leave the main battle to stop it, allowing your king to invade and sweep up the remaining pawns.',
        keyTakeaway: 'Push the outside passer to drag the enemy king away, then feast on the other wing.',
      },
    ],
    thoughtProcess: [
      'Spot any passed pawn (no enemy pawns ahead on its file or adjacent files).',
      'Apply the Rule of the Square mentally: count squares from the pawn to the 8th/1st rank, then count the same number horizontally toward the enemy king.',
      'Check whose turn it is—one tempo often decides whether the king enters the square.',
      'In races, check if a pawn promotes WITH CHECK or if a king move can simultaneously threaten the enemy pawn and support your own.',
      'If you have an outside passed pawn, don’t be afraid to sacrifice it as a decoy while your king invades the opponent’s pawns.',
    ],
    commonMistakes: [
      'Forgetting that a pawn on the 2nd/7th rank can advance two squares at once.',
      'Pushing your pawn blindly when your king needs to step in to stop the opponent’s pawn first.',
      'Trying to protect a doomed outside passed pawn instead of using the time to invade with your king.',
    ],
    examples: [
      {
        title: 'The Rule of the Square in Action',
        summary:
          'White’s pawn on a4 needs 4 moves to queen (a5-a6-a7-a8). Watch how the square a4-e4-e8-a8 immediately reveals the truth.',
        fen: '8/8/8/6k1/P7/8/8/4K3 w - - 0 1',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'White to move. From a4 to a8 is 4 squares, so the square is a4-e4-e8-a8. Black’s king on g5 is outside the square—even if Black moved first, Kf5 would still be outside! Wait: if White plays a5, the square shrinks to a5-d5-d8-a8.',
            highlights: [
              { square: 'a4', color: 'green' },
              { square: 'a8', color: 'green' },
              { square: 'e8', color: 'blue' },
              { square: 'e4', color: 'blue' },
            ],
            arrows: [{ from: 'a4', to: 'a5', color: 'green' }],
          },
          {
            move: 'a4a5',
            commentary:
              '1. a5! Now the pawn is 3 squares from a8, so the square shrinks to a5-d5-d8-a8. Black’s king on g5 is miles outside.',
            highlights: [
              { square: 'a5', color: 'green' },
              { square: 'd5', color: 'blue' },
              { square: 'd8', color: 'blue' },
            ],
            arrows: [],
          },
          {
            move: 'g5f6',
            commentary: '1... Kf6. Black tries to sprint diagonally toward the square.',
            highlights: [{ square: 'f6', color: 'amber' }],
            arrows: [{ from: 'a5', to: 'a6', color: 'green' }],
          },
          {
            move: 'a5a6',
            commentary: '2. a6! The square shrinks to a6-c6-c8-a8. Black cannot catch it.',
            highlights: [
              { square: 'a6', color: 'green' },
              { square: 'c6', color: 'blue' },
              { square: 'c8', color: 'blue' },
            ],
            arrows: [],
          },
          {
            move: 'f6e7',
            commentary: '2... Ke7. Still outside.',
            highlights: [],
            arrows: [{ from: 'a6', to: 'a7', color: 'green' }],
          },
          {
            move: 'a6a7',
            commentary: '3. a7! Promotion is unstoppable next move.',
            highlights: [{ square: 'a8', color: 'green' }],
            arrows: [],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'ch2-ex1',
        title: 'Catch the Runaway Pawn',
        prompt: 'White to move. Black’s h4 pawn is racing to h1. Enter the square immediately!',
        goal: 'Enter the square to stop the pawn',
        fen: '8/8/8/8/3K3p/8/8/6k1 w - - 0 1',
        orientation: 'w',
        hint: 'From h4 to h1 is 3 squares (square: e4-h4-h1-e1). Which king move steps straight into that square?',
        steps: [
          {
            accept: ['d4e3', 'd4e4'],
            correctComment:
              'Correct! Stepping onto the e-file enters the square (e4-h4-h1-e1). Now White’s king catches the pawn in time.',
            highlights: [
              { square: 'e4', color: 'green' },
              { square: 'e1', color: 'blue' },
              { square: 'h1', color: 'blue' },
            ],
            wrongMoves: {
              d4d3: 'Kd3 stays on the d-file—OUTSIDE the square! After 1... h3, the square shrinks to f3-h3-h1-f1 and you can never catch it.',
              d4c4: 'Moving away from the pawn lets Black promote easily!',
            },
            defaultWrongComment:
              'Apply the Rule of the Square: h4 to h1 is 3 squares, so the square starts on the e-file. Step into the e-file immediately!',
            reply: {
              uci: 'h4h3',
              commentary: 'Black pushes 1... h3. Now the square shrinks to f3-h3-h1-f1. Keep stepping into the square!',
            },
          },
          {
            accept: ['e3f3', 'e4f3'],
            correctComment:
              'Spot on! You entered the new square (f3-h3-h1-f1). Black’s pawn will be captured on h2 or h1.',
            defaultWrongComment:
              'Step onto the f-file (Kf3) to stay inside the shrinking square!',
          },
        ],
      },
      {
        id: 'ch2-ex2',
        title: 'The Two-Square Leap',
        prompt: 'White to move. Black’s king on g5 thinks it can catch the a2 pawn. Use the 2-square leap to leave Black outside the square!',
        goal: 'Outrun the Black king',
        fen: '8/8/8/6k1/8/8/P7/4K3 w - - 0 1',
        orientation: 'w',
        hint: 'A pawn on the 2nd rank can jump TWO squares! Compare a3 (square a3-f3-f8-a8, which Black enters via Kf5!) vs a4 (square a4-e4-e8-a8, which Black CANNOT reach!).',
        steps: [
          {
            accept: ['a2a4'],
            correctComment:
              '1. a4! Using the 2-square jump shrinks the square to a4-e4-e8-a8 immediately. Even on Black’s turn, Kf5 is STILL outside the e-file, so White promotes untouched!',
            highlights: [
              { square: 'a4', color: 'green' },
              { square: 'e4', color: 'blue' },
              { square: 'e8', color: 'blue' },
            ],
            wrongMoves: {
              a2a3: 'Too slow! After 1. a3 Kf5!, Black steps onto the f-file—right inside the a3-f3-f8-a8 square—and catches the pawn!',
            },
            defaultWrongComment:
              'Use the pawn’s two-square starting jump (a4!) to shrink the square so Black cannot reach the e-file!',
          },
        ],
      },
      {
        id: 'ch2-ex3',
        title: 'Outside Passed Pawn Decoy',
        prompt: 'White to move. Your a-pawn is a decoy. Push it to lure Black’s king away, then invade the kingside!',
        goal: 'Lure the enemy king & invade',
        fen: '8/5pp1/4k3/8/P4PP1/4K3/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'Push your outside passed pawn first so Black’s king is forced to abandon the f7 and g7 pawns.',
        steps: [
          {
            accept: ['a4a5'],
            correctComment:
              '1. a5! Black’s king must chase the a-pawn (otherwise it queens immediately), abandoning the kingside pawns.',
            arrows: [{ from: 'e6', to: 'd6', color: 'amber' }],
            wrongMoves: {
              e3e4: 'If you move your king first, Black’s king can stay central or even counterattack. Push the outside passer to force Black’s king away!',
            },
            defaultWrongComment:
              'Activate your outside passed pawn with a5 to force Black’s king to leave the kingside.',
            reply: {
              uci: 'e6d6',
              commentary: 'Black plays 1... Kd6, chasing the a-pawn. Now push once more to drag Black even further away!',
            },
          },
          {
            accept: ['a5a6'],
            correctComment:
              '2. a6! Black’s king is dragged all the way to c6/c7, while your King prepares to march into d4-e5-f6 and win the kingside pawns.',
            defaultWrongComment:
              'Push a6 to drag Black’s king all the way to the c-file!',
            reply: {
              uci: 'd6c6',
              commentary: 'Black plays 2... Kc6 to catch the pawn. Now invade toward the kingside with your King!',
            },
          },
          {
            accept: ['e3e4', 'e3d4'],
            correctComment:
              'Excellent! White’s King marches to e5-f6 (or d5-e6) while Black’s King is stuck on the a-file. That is the power of an outside passed pawn.',
            defaultWrongComment:
              'Now that Black’s king is distracted on the queenside, advance your King toward the center and kingside (Ke4 or Kd4).',
          },
        ],
      },
      {
        id: 'ch2-ex4',
        title: 'Create a Passed Pawn!',
        prompt: 'White to move. You have a 2-vs-1 pawn majority on the queenside. Create an unstoppable passed pawn cleanly.',
        goal: 'Create a passed pawn',
        fen: '8/1p4k1/8/P7/1P6/8/6K1/8 w - - 0 1',
        orientation: 'w',
        hint: 'Support your a5 pawn first with b5! Then a6 breaks through whether Black captures or not.',
        steps: [
          {
            accept: ['b4b5'],
            correctComment:
              '1. b5! Supporting the a6 advance so that after 2. a6 bxa6 3. bxa6, your pawn queens untouched while Black’s king is outside the square.',
            wrongMoves: {
              a5a6: 'Careful! After 1. a6 bxa6, you have no pawn on b5 to recapture, so you just gave away your a-pawn!',
            },
            defaultWrongComment:
              'Advance b5 first so that when you push a6, you can recapture on a6 and create an unstoppable passed pawn.',
            reply: {
              uci: 'g7f6',
              commentary: 'Black races over with 1... Kf6. Now break through to create the passed pawn!',
            },
          },
          {
            accept: ['a5a6'],
            correctComment:
              '2. a6! Whether Black captures (2... bxa6 3. bxa6) or ignores it, White’s a-pawn is completely outside Black’s square and promotes!',
            defaultWrongComment:
              'Push a6! If Black captures bxa6, your b5 pawn recaptures bxa6 and queens.',
          },
        ],
      },
      {
        id: 'ch2-ex5',
        title: 'King + Pawn vs Faster Race',
        prompt: 'White to move. Both sides have passed pawns. Calculate who promotes first—or if you promote with check!',
        goal: 'Win the pawn race',
        fen: '6k1/8/P7/8/8/7p/8/4K3 w - - 0 1',
        orientation: 'w',
        hint: 'White’s pawn is on a6 (2 moves from a8). Black’s pawn is on h3 (2 moves from h1). Who moves first, and what happens on a8?',
        steps: [
          {
            accept: ['a6a7'],
            correctComment:
              '1. a7! Because it is White’s turn, White queens first—AND a8 is on the 8th rank where Black’s king sits on g8! That means White promotes WITH CHECK.',
            wrongMoves: {
              e1f2: 'If you try to chase the h-pawn with Kf2, Black plays h2 and you waste a tempo while you could just promote with check!',
            },
            defaultWrongComment:
              'Push your pawn! Count the tempos: White reaches a8 first and gives check to the king on g8.',
            reply: {
              uci: 'h3h2',
              commentary: 'Black pushes 1... h2, threatening h1=Q. Promote with check!',
            },
          },
          {
            accept: ['a7a8q'],
            correctComment:
              '2. a8=Q+! Promoting with check wins a vital tempo, and after Black’s king moves, White’s Queen controls h1 (or captures the h2 pawn).',
            defaultWrongComment:
              'Promote your pawn to a Queen on a8 with check!',
          },
        ],
      },
      {
        id: 'ch2-ex6',
        title: 'Shoulder the Pursuing King',
        prompt: 'White to move. Your pawn is on a5, and Black’s king on d5 is inside the square. Use your King to block Black’s path!',
        goal: 'Block Black’s king so the pawn queens',
        fen: '8/8/8/P2k4/8/2K5/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'If you push 1. a6 right now, Black plays Kc6 and catches the pawn. Step to b4 to shield your pawn and keep Black out!',
        steps: [
          {
            accept: ['c3b4'],
            correctComment:
              '1. Kb4! Shouldering! White’s King steps onto b4, shielding the a-pawn and preparing to march up alongside it.',
            highlights: [
              { square: 'b4', color: 'green' },
              { square: 'c5', color: 'blue' },
            ],
            wrongMoves: {
              a5a6: 'After 1. a6 Kc6, Black steps right into the square and captures the pawn. Support with your King first!',
            },
            defaultWrongComment:
              'Don’t push the pawn yet—bring your King up to b4 to shield the a-pawn and keep Black’s king out.',
            reply: {
              uci: 'd5c6',
              commentary: 'Black tries 1... Kc6 to blockade the a-pawn. Keep shouldering with Kc4!',
            },
          },
          {
            accept: ['b4c4'],
            correctComment:
              '2. Kc4! Keeping Black’s king off b5 and preparing Kb5-a6. Never rush a pawn push when your king can escort it safely.',
            defaultWrongComment:
              'Play Kc4 to keep shouldering Black’s king and prepare Kb5.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 3: Opposition & Key Squares (K+P vs K)
  // =========================================================================
  {
    id: 'endgame-ch3',
    number: 3,
    title: 'Opposition & Key Squares (K+P vs K)',
    subtitle: 'Master the single most important endgame in all of chess.',
    difficulty: 'Fundamental',
    principles: [
      {
        title: 'Direct Opposition',
        explanation:
          'When two kings stand on the same file or rank with exactly ONE square between them, the player who JUST moved "has the opposition." The other player is in zugzwang and must give way to the left or right, allowing the opposing king to outflank.',
        keyTakeaway: 'Having the opposition means it is your OPPONENT’S turn to blink and step aside.',
      },
      {
        title: 'Key Squares of a Pawn',
        explanation:
          'For any non-rook pawn on the 2nd–4th rank, its Key Squares are the three squares TWO ranks ahead of it (left, center, right). For a pawn on the 5th rank, the Key Squares are the three squares ONE rank ahead (6th rank). If the attacking king reaches ANY Key Square, the pawn wins regardless of who moves!',
        keyTakeaway: 'King IN FRONT of the pawn! Reach a Key Square and the win is guaranteed.',
      },
      {
        title: 'The 6th-Rank Rule & Rook-Pawn Exception',
        explanation:
          'If your King reaches the 6th rank directly in front of your pawn (for White), you win regardless of who has the opposition. Exception: Rook pawns (a- and h-files) are drawn if the defending king reaches the promotion corner (a8/h8) because stalemate traps the attacker.',
        keyTakeaway: 'King on the 6th rank = automatic win (except a- and h-pawns!).',
      },
    ],
    thoughtProcess: [
      'When attacking with K+P vs K: always lead with your KING, not your pawn!',
      'Identify the pawn’s Key Squares (2 ranks ahead if pawn is on ranks 2–4; 1 rank ahead if on rank 5).',
      'If the enemy king blocks you, take Direct Opposition so the enemy king must step aside, then outflank.',
      'When defending K vs K+P: stay directly in front of the pawn and take Direct Opposition whenever the attacking king advances.',
      'If defending against a rook pawn (a/h file), simply sprint to the corner square (a8/h8) for an easy draw.',
    ],
    commonMistakes: [
      'Pushing the pawn alongside the king too early, which allows the defender to take opposition and force a draw.',
      'Giving check on the 7th rank when your king is beside the pawn (leads to stalemate!).',
      'Trying to fight for opposition against a rook pawn instead of just walking into the corner.',
    ],
    examples: [
      {
        title: 'Outflanking with Opposition to Win K+P vs K',
        summary:
          'White’s king is in front of the pawn. Watch how taking opposition forces Black to give way so White’s king reaches the 6th rank.',
        fen: '4k3/8/8/4K3/4P3/8/8/8 w - - 0 1',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'White’s pawn is on e4, so its Key Squares are d6, e6, and f6. White’s king is on e5. If White pushes 1. e5?, Black plays Ke7 and draws! Instead, White MUST advance the king.',
            highlights: [
              { square: 'd6', color: 'green' },
              { square: 'e6', color: 'green' },
              { square: 'f6', color: 'green' },
            ],
            arrows: [{ from: 'e5', to: 'd6', color: 'green' }],
          },
          {
            move: 'e5d6',
            commentary:
              '1. Kd6! White’s king steps directly onto a Key Square (d6). Now White wins no matter what Black plays.',
            highlights: [{ square: 'd6', color: 'green' }],
            arrows: [],
          },
          {
            move: 'e8d8',
            commentary: '1... Kd8. Black takes opposition, trying to stop e7.',
            highlights: [{ square: 'd8', color: 'amber' }],
            arrows: [{ from: 'e4', to: 'e5', color: 'green' }],
          },
          {
            move: 'e4e5',
            commentary:
              '2. e5! Now White uses the pawn as a spare tempo to pass the turn back to Black! Remember: with your King on the 6th rank, you win even without opposition.',
            highlights: [{ square: 'e5', color: 'green' }],
            arrows: [],
          },
          {
            move: 'd8e8',
            commentary: '2... Ke8. Black stays in front of the pawn.',
            highlights: [{ square: 'e8', color: 'amber' }],
            arrows: [{ from: 'd6', to: 'e6', color: 'green' }],
          },
          {
            move: 'd6e6',
            commentary:
              '3. Ke6! Taking Direct Opposition on the 6th rank! Now Black MUST step to d8 or f8.',
            highlights: [
              { square: 'e6', color: 'green' },
              { square: 'e8', color: 'amber' },
            ],
            arrows: [],
          },
          {
            move: 'e8f8',
            commentary: '3... Kf8. Black yields the d7 square.',
            highlights: [{ square: 'd7', color: 'green' }],
            arrows: [{ from: 'e6', to: 'd7', color: 'green' }],
          },
          {
            move: 'e6d7',
            commentary:
              '4. Kd7! White’s king controls e8 (the promotion square). The pawn now marches straight to e8=Q!',
            highlights: [{ square: 'e8', color: 'green' }],
            arrows: [{ from: 'e5', to: 'e8', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'ch3-ex1',
        title: 'Take Direct Opposition to Win',
        prompt: 'White to move. Take Direct Opposition so Black must step aside and let your King invade the 6th rank.',
        goal: 'Take opposition & reach the 6th rank',
        fen: '4k3/8/8/3K4/4P3/8/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'Your King is on d5 and Black’s is on e8. Which move reaches a Key Square on the 6th rank immediately?',
        steps: [
          {
            accept: ['d5e6'],
            correctComment:
              '1. Ke6! Not only do you reach a Key Square on the 6th rank, you ALSO seize Direct Opposition! Black must step aside to d8 or f8.',
            highlights: [
              { square: 'e6', color: 'green' },
              { square: 'e8', color: 'amber' },
            ],
            wrongMoves: {
              e4e5: '1. e5? allows 1... Ke7 and Black holds the opposition! Always lead with your King.',
              d5d6: '1. Kd6 also reaches a Key Square and wins, though 1. Ke6 is even cleaner because it immediately forces Black to step aside.',
            },
            defaultWrongComment:
              'Advance your King to e6 to seize both the 6th rank and Direct Opposition!',
            reply: {
              uci: 'e8d8',
              commentary: 'Black steps aside with 1... Kd8. Now outflank to the opposite side (f7)!',
            },
          },
          {
            accept: ['e6f7'],
            correctComment:
              '2. Kf7! Outflanking! White’s King now escorts the pawn all the way to e8 while keeping Black’s king shut out.',
            defaultWrongComment:
              'Black stepped to d8, leaving f7 open. Outflank with Kf7!',
          },
        ],
      },
      {
        id: 'ch3-ex2',
        title: 'Defend with Direct Opposition',
        prompt: 'Black to move. White threatens to invade on the 5th rank. Hold the draw by seizing Direct Opposition!',
        goal: 'Hold the draw with opposition',
        fen: '8/4k3/8/8/4K3/4P3/8/8 b - - 0 1',
        orientation: 'b',
        hint: 'Stand directly opposite White’s king on e4 with ONE square between you (e6)!',
        steps: [
          {
            accept: ['e7e6'],
            correctComment:
              '1... Ke6! Direct Opposition! White’s king cannot step to d5 or f5 without letting you stay right in front of the pawn. Textbook drawing defense!',
            highlights: [
              { square: 'e6', color: 'green' },
              { square: 'e4', color: 'blue' },
            ],
            wrongMoves: {
              e7d6: '1... Kd6 allows 2. Kf5! and White’s king outflanks you and reaches a Key Square. Take Direct Opposition on e6!',
              e7f6: '1... Kf6 allows 2. Kd5! and White’s king outflanks you. Take Direct Opposition on e6!',
            },
            defaultWrongComment:
              'Step directly opposite White’s king with 1... Ke6 to seize Direct Opposition!',
          },
        ],
      },
      {
        id: 'ch3-ex3',
        title: 'The Spare Tempo Pawn Push',
        prompt: 'White to move. Your King is on the 6th rank (d6), and Black took opposition on d8. Use your pawn to pass the turn!',
        goal: 'Use the pawn tempo to win',
        fen: '3k4/8/3K4/8/4P3/8/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'If you move your King away from d6, Black follows. Push the pawn to keep your King on the 6th rank and force Black to move!',
        steps: [
          {
            accept: ['e4e5'],
            correctComment:
              '1. e5! Your King stays planted on the 6th rank while the pawn push passes the turn to Black. Now Black must yield.',
            wrongMoves: {
              d6e6: '1. Ke6 Ke8 repeats or gives Black opposition after e5. Pushing e5 first keeps Black completely boxed in.',
            },
            defaultWrongComment:
              'Keep your King on the 6th rank and push e5 to pass the turn to Black.',
            reply: {
              uci: 'd8e8',
              commentary: 'Black plays 1... Ke8. Now take Direct Opposition on the 6th rank!',
            },
          },
          {
            accept: ['d6e6'],
            correctComment:
              '2. Ke6! Direct Opposition on the 6th rank. Black must step to d8 or f8, and White’s King steps to d7 or f7 to escort the pawn home.',
            defaultWrongComment:
              'Step to e6 to take Direct Opposition on the 6th rank!',
          },
        ],
      },
      {
        id: 'ch3-ex4',
        title: 'Don’t Check on the 7th Rank!',
        prompt: 'White to move. Promote your e6 pawn cleanly without allowing a stalemate trap!',
        goal: 'Promote cleanly without stalemate',
        fen: '4k3/8/4PK2/8/8/8/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'Advance your King to f7 or g7 (or push e7) to control e8 and escort the pawn home.',
        steps: [
          {
            accept: ['f6g7', 'e6e7'],
            correctComment:
              'Clean technique! Whether you advance your King to g7 or push e7 (forcing Kd7 followed by Kf7), White controls e8 and promotes without any stalemate.',
            wrongMoves: {
              f6e5: 'Retreating lets Black play Ke7 and blockade the pawn! Keep pressing forward.',
            },
            defaultWrongComment:
              'Advance your King to g7 or push e7 to take control of e8!',
          },
        ],
      },
      {
        id: 'ch3-ex5',
        title: 'Rook Pawn Draw Defense',
        prompt: 'Black to move. White has an extra a-pawn. Secure the theoretical draw immediately!',
        goal: 'Reach the drawing corner',
        fen: '2k5/8/1K6/P7/8/8/8/8 b - - 0 1',
        orientation: 'b',
        hint: 'Against a rook pawn (a- or h-file), opposition doesn’t matter—just get your King to the promotion corner (a8 or b8)!',
        steps: [
          {
            accept: ['c8b8'],
            correctComment:
              '1... Kb8! Heading straight for the a8 corner. Once Black reaches a8/b8, White can NEVER force Black out without causing stalemate!',
            highlights: [
              { square: 'a8', color: 'green' },
              { square: 'b8', color: 'green' },
            ],
            wrongMoves: {
              c8d7: 'Walking away from the a-file lets White play Ka7 and promote easily! Always head straight for a8/b8.',
            },
            defaultWrongComment:
              'Against a rook pawn, sprint directly to the promotion corner (Kb8-Ka8)!',
            reply: {
              uci: 'a5a6',
              commentary: 'White pushes 2. a6. Step into the corner to lock in the draw!',
            },
          },
          {
            accept: ['b8a8'],
            correctComment:
              '2... Ka8! Drawn! If White plays 3. a7, it is immediate stalemate. If White plays 3. Kc7, Black plays 3... Ka7 and captures or draws.',
            defaultWrongComment:
              'Step into the a8 corner! White can never drive you out without stalemating you.',
          },
        ],
      },
      {
        id: 'ch3-ex6',
        title: 'Lead With Your King',
        prompt: 'White to move. Never push your pawn ahead of your King in K+P vs K! Step around the pawn so your King leads the march.',
        goal: 'Get your King in front of the pawn',
        fen: '4k3/8/8/8/8/4P3/4K3/8 w - - 0 1',
        orientation: 'w',
        hint: 'Your King is stuck behind the e3 pawn. Step to d3 or f3 so you can march ahead to e4-e5!',
        steps: [
          {
            accept: ['e2d3', 'e2f3'],
            correctComment:
              'Correct! Your King must get IN FRONT of the e3 pawn to reach its Key Squares. Stepping to d3 or f3 begins the winning march to e4-e5.',
            wrongMoves: {
              e3e4: '1. e4? pushes the pawn ahead of your King, making it easy for Black’s king to blockade and take opposition! Always lead with your King.',
            },
            defaultWrongComment:
              'Do not push the pawn yet! Step around the pawn with Kd3 or Kf3 so your King leads the way.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 4: King Activity & Triangulation
  // =========================================================================
  {
    id: 'endgame-ch4',
    number: 4,
    title: 'King Activity & Triangulation',
    subtitle: 'Centralize your king, shoulder your rival, and lose a tempo to create zugzwang.',
    difficulty: 'Intermediate',
    principles: [
      {
        title: 'The King Becomes a Fighting Piece',
        explanation:
          'In the opening and middlegame, the king hides for safety. In the endgame, with queens off the board, the king is worth roughly 4 points of fighting strength! An active king in the center or enemy camp often outweighs a whole pawn.',
        keyTakeaway: 'Activate your king immediately once the endgame begins.',
      },
      {
        title: 'Triangulation (Losing a Tempo)',
        explanation:
          'Sometimes you want the exact same position, except with your OPPONENT to move (zugzwang). Because a king can travel around a triangle of 3 squares in 3 moves while the defender only has 2 squares to toggle between, you return to your starting square with the turn reversed!',
        keyTakeaway: '3 moves around a triangle vs 2-square shuttle = tempo lost, opponent in zugzwang.',
      },
      {
        title: 'Shouldering the Enemy King',
        explanation:
          'Using your king’s body to physically block the enemy king from approaching a critical square or pawn is called "shouldering." Always ask: can my king walk in a path that denies my opponent the shortest route?',
        keyTakeaway: 'Block the enemy king’s shortest path with your own king.',
      },
    ],
    thoughtProcess: [
      'Before moving any pawn, ask: "How can I make my King more active?"',
      'Look for entry squares into the opponent’s camp (weak squares on the 5th/6th rank).',
      'If direct invasion is blocked by the enemy king, check if the enemy king is tied down to defending a pawn—if so, use Triangulation to put them in zugzwang!',
      'Count how many safe squares your king has vs the enemy king’s safe squares: 3 vs 2 means triangulation works.',
    ],
    commonMistakes: [
      'Leaving the king passive on the back rank while pushing pawns.',
      'Repeating moves back and forth instead of making a 3-move triangle to lose a tempo.',
      'Allowing the enemy king to penetrate first while grabbing an unimportant flank pawn.',
    ],
    examples: [
      {
        title: 'Classic Triangulation to Create Zugzwang',
        summary:
          'White wants this exact position with Black to move so White can invade on c6 or e6. Watch White use a 3-move triangle (Kd5-Kc4-Kd4-Kd5) to lose a tempo!',
        fen: '8/3k4/p2p4/P2K4/8/8/8/8 w - - 0 1',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'If it were Black’s turn right now, Black would be in zugzwang: Kc7 allows Ke6, and Ke7 allows Kc6! White needs to pass the turn to Black by triangulating with the King.',
            highlights: [
              { square: 'd5', color: 'blue' },
              { square: 'c4', color: 'green' },
              { square: 'd4', color: 'green' },
            ],
            arrows: [
              { from: 'd5', to: 'c4', color: 'green' },
              { from: 'c4', to: 'd4', color: 'green' },
              { from: 'd4', to: 'd5', color: 'green' },
            ],
          },
          {
            move: 'd5c4',
            commentary:
              '1. Kc4! Step 1 of the triangle. Black must keep guarding d6 and c6, so Black steps to c6.',
            highlights: [{ square: 'c4', color: 'green' }],
            arrows: [],
          },
          {
            move: 'd7c6',
            commentary: '1... Kc6. Black tries to stay active and guard d6.',
            highlights: [{ square: 'c6', color: 'amber' }],
            arrows: [{ from: 'c4', to: 'd4', color: 'green' }],
          },
          {
            move: 'c4d4',
            commentary:
              '2. Kd4! Step 2 of the triangle. Black must retreat to d7 to guard against Kd5-e6.',
            highlights: [{ square: 'd4', color: 'green' }],
            arrows: [],
          },
          {
            move: 'c6d7',
            commentary: '2... Kd7. Black returns to d7.',
            highlights: [{ square: 'd7', color: 'amber' }],
            arrows: [{ from: 'd4', to: 'd5', color: 'green' }],
          },
          {
            move: 'd4d5',
            commentary:
              '3. Kd5! Triangle complete! Look at the board: it is the EXACT starting position, except now it is BLACK to move! Black is in zugzwang and must give way.',
            highlights: [
              { square: 'd5', color: 'green' },
              { square: 'd7', color: 'red' },
            ],
            arrows: [],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'ch4-ex1',
        title: 'Activate the King First',
        prompt: 'White to move. Both sides have symmetric pawns. Seize the center with your King before Black can!',
        goal: 'March the King into the center',
        fen: '8/5ppk/8/8/8/8/5PP1/6K1 w - - 0 1',
        orientation: 'w',
        hint: 'Don’t push pawns yet—bring your King toward the center (Kf1-e2-d3) to dominate the board.',
        steps: [
          {
            accept: ['g1f1'],
            correctComment:
              '1. Kf1! Activating your king toward the center is the #1 rule of pawn endgames. Pawns can’t move backwards, so keep them flexible while your King takes command.',
            wrongMoves: {
              g2g4: 'Pushing g4 creates weaknesses and leaves your King sitting passively on g1. Activate the King first!',
            },
            defaultWrongComment:
              'Bring your King off the back rank toward the center (Kf1).',
            reply: {
              uci: 'h7g6',
              commentary: 'Black also activates with 1... Kg6. Keep marching toward the center!',
            },
          },
          {
            accept: ['f1e2'],
            correctComment:
              '2. Ke2! Your King is racing into the heart of the board, ready to outplay Black’s king.',
            defaultWrongComment:
              'Keep advancing your King toward the center with Ke2.',
          },
        ],
      },
      {
        id: 'ch4-ex2',
        title: 'Direct King Infiltration',
        prompt: 'White to move. Black’s king is tied to d6. Invade straight behind Black’s pawns with your King!',
        goal: 'Infiltrate with the King',
        fen: '8/3k4/3p4/2pP4/2P1K3/8/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'Look at the f5 square—Black cannot stop your King from marching f5-g6!',
        steps: [
          {
            accept: ['e4f5'],
            correctComment:
              '1. Kf5! White’s active king invades directly toward f6 and g6. Always check if direct invasion works before trying slower maneuvers.',
            wrongMoves: {
              e4f4: 'Kf4 is slower—you can invade straight onto f5 immediately!',
            },
            defaultWrongComment:
              'Invade with Kf5 to infiltrate behind Black’s pawns!',
            reply: {
              uci: 'd7e7',
              commentary: 'Black plays 1... Ke7 to defend f6. Keep infiltrating with Kg6!',
            },
          },
          {
            accept: ['f5g6'],
            correctComment:
              '2. Kg6! White outflanks Black’s king and prepares to penetrate decisively.',
            defaultWrongComment:
              'Keep pressing forward with Kg6 to outflank Black’s king!',
          },
        ],
      },
      {
        id: 'ch4-ex3',
        title: 'Zugzwang on the 5th Rank',
        prompt: 'White to move. Put Black in zugzwang so Black’s king must abandon the f5 pawn!',
        goal: 'Force Black to drop the pawn',
        fen: '8/8/5k2/5p2/4KP2/8/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'Look at e4 vs f6. If White plays Kd5, Black plays Kg6/Kf7 and White wins f5? Wait—take opposition with Ke5? No, f5 covers e4! Step to d5 to threaten Kd6-e6 or Ke5!',
        steps: [
          {
            accept: ['e4d5'],
            correctComment:
              '1. Kd5! White’s king steps up aggressively, threatening Ke5 or Kd6. Notice how Black’s king is tied to the f5 pawn.',
            wrongMoves: {
              e4d4: 'Kd4 is passive and lets Black play Ke6 with opposition! Step forward to d5.',
            },
            defaultWrongComment:
              'Advance your King to d5 to outflank Black and pressure the f5 pawn.',
            reply: {
              uci: 'f6g6',
              commentary: 'Black retreats 1... Kg6 to stay near f5. Now invade with Ke5 or Ke6!',
            },
          },
          {
            accept: ['d5e6', 'd5e5'],
            correctComment:
              '2. Ke6 (or Ke5)! Black’s f5 pawn falls, and White wins easily.',
            defaultWrongComment:
              'Step into e6 or e5 to attack and win the f5 pawn!',
          },
        ],
      },
      {
        id: 'ch4-ex4',
        title: 'Shouldering the Enemy King',
        prompt: 'White to move. Keep Black’s king away from your d5 pawn by shouldering it off the e-file!',
        goal: 'Shoulder Black’s king away',
        fen: '8/8/6k1/3P4/3K4/8/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'If you push d6 immediately, Black plays Kf6 and catches up. Step to e5 to physically block Black’s king!',
        steps: [
          {
            accept: ['d4e5'],
            correctComment:
              '1. Ke5! Classic shouldering! White’s king blocks Black from reaching f6 and d6, clearing the runway for the d-pawn.',
            highlights: [
              { square: 'e5', color: 'green' },
              { square: 'f6', color: 'blue' },
            ],
            wrongMoves: {
              d5d6: '1. d6 allows 1... Kf7 and Black’s king gets right in front of the pawn! Shoulder first with Ke5.',
            },
            defaultWrongComment:
              'Use your King on e5 to shoulder Black’s king away from the d-pawn!',
            reply: {
              uci: 'g6f7',
              commentary: 'Black tries 1... Kf7 to get in front of the pawn. Now step to d6!',
            },
          },
          {
            accept: ['e5d6'],
            correctComment:
              '2. Kd6! White’s king reaches the 6th rank in front of the pawn—an automatic win!',
            defaultWrongComment:
              'Step to d6 to keep Black’s king locked out and reach the winning 6th rank!',
          },
        ],
      },
      {
        id: 'ch4-ex5',
        title: 'True Triangulation: Lose the Tempo',
        prompt: 'White to move. Use a 3-move King triangle (Kd5 -> Kc4 -> Kd4 -> Kd5) to put Black in zugzwang!',
        goal: 'Complete the 3-move triangulation',
        fen: '8/3k4/p2p4/P2K4/8/8/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'Step back to c4 first (triangle: d5-c4-d4-d5), then d4, then return to d5 with Black to move!',
        steps: [
          {
            accept: ['d5c4'],
            correctComment:
              '1. Kc4! Step 1 of the triangle. Black must keep watching d6 and c6.',
            wrongMoves: {
              d5e4: 'Ke4 lets Black play Kc6 and stay active. Use the c4-d4-d5 triangle!',
            },
            defaultWrongComment:
              'Start the triangle with Kc4!',
            reply: {
              uci: 'd7c6',
              commentary: 'Black plays 1... Kc6. Now play Step 2 of the triangle: Kd4!',
            },
          },
          {
            accept: ['c4d4'],
            correctComment:
              '2. Kd4! Step 2 of the triangle. Now Black must retreat to d7, letting you return to d5 with the turn reversed!',
            defaultWrongComment:
              'Play Kd4 to complete the second leg of your triangle!',
            reply: {
              uci: 'c6d7',
              commentary: 'Black retreats 2... Kd7. Now step back to d5 to put Black in zugzwang!',
            },
          },
          {
            accept: ['d4d5'],
            correctComment:
              '3. Kd5! Perfect triangulation! Same position, now BLACK to move—zugzwang!',
            defaultWrongComment:
              'Return to d5 to complete the triangle and put Black in zugzwang!',
          },
        ],
      },
      {
        id: 'ch4-ex6',
        title: 'Infiltrate the Weak Squares',
        prompt: 'White to move. Black’s king is stuck on the rim at h6. Activate your King immediately to dominate the center!',
        goal: 'Penetrate Black’s position',
        fen: '8/6p1/5p1k/5P2/4K3/8/6P1/8 w - - 0 1',
        orientation: 'w',
        hint: 'March your King forward to d5 to dominate the center and prepare to invade!',
        steps: [
          {
            accept: ['e4d5'],
            correctComment:
              '1. Kd5! Strong king activity! Advancing toward the enemy pawns forces Black onto the defensive immediately.',
            wrongMoves: {
              g2g4: 'Pushing g4 before activating your King gives Black counterplay with Kg5! Activate your King first.',
            },
            defaultWrongComment:
              'March your King forward to d5 to dominate the center.',
            reply: {
              uci: 'h6g5',
              commentary: 'Black tries to get active with 1... Kg5. Defend your f5 pawn cleanly with Ke4!',
            },
          },
          {
            accept: ['d5e4'],
            correctComment:
              '2. Ke4! Defending f5 while keeping your King centralized and preventing Black’s counterplay.',
            defaultWrongComment:
              'Step back to e4 to defend f5 cleanly!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPTER 5: Pawn Endgames — Breakthroughs & Protected Passers
  // =========================================================================
  {
    id: 'endgame-ch5',
    number: 5,
    title: 'Pawn Breakthroughs & Protected Passers',
    subtitle: 'Shatter blocked pawn chains with sacrifices and leverage protected passed pawns.',
    difficulty: 'Intermediate',
    principles: [
      {
        title: 'The 3-on-3 Pawn Breakthrough',
        explanation:
          'When three pawns face three pawns on the 5th vs 7th rank (e.g., a5-b5-c5 vs a7-b7-c7), the side to move can sacrifice TWO pawns to force the third pawn straight to promotion! Start by pushing the MIDDLE pawn (b6!).',
        keyTakeaway: '3 vs 3 on the 5th rank: push the middle pawn first, then sacrifice the opposite wing pawn!',
      },
      {
        title: 'The Protected Passed Pawn',
        explanation:
          'A passed pawn defended by another pawn is an endgame monster. The defending king is permanently chained to the square in front of the passed pawn (if it leaves, the pawn queens), while your king is completely free to roam the entire board and capture everything else.',
        keyTakeaway: 'A protected passed pawn ties down the enemy king forever, giving your king total freedom.',
      },
      {
        title: 'Deflection & Decoy Sacrifices',
        explanation:
          'In pure pawn endgames, material matters less than promotion. Sacrificing one pawn to deflect a defending pawn or lure the enemy king out of the square often wins on the spot.',
        keyTakeaway: 'Always look for pawn sacrifices that clear the path to the 8th rank.',
      },
    ],
    thoughtProcess: [
      'Look for 3-on-3 or 2-on-2 pawn clusters near the 5th/6th rank—check if a sacrifice creates an unstoppable passer.',
      'In a 3-on-3 breakthrough, always calculate pushing the CENTER pawn of the trio first.',
      'If you can create a protected passed pawn, do it! Then ignore it and walk your king to attack the opponent’s other pawns.',
      'Always verify the enemy king is outside the square of the newly created passed pawn.',
    ],
    commonMistakes: [
      'Pushing a side pawn instead of the middle pawn in a 3-on-3 breakthrough.',
      'Defending your protected passed pawn with your own king instead of sending your king to attack elsewhere.',
      'Forgetting that a breakthrough only works if the enemy king is too far away to catch the survivor.',
    ],
    examples: [
      {
        title: 'The Famous 3-on-3 Pawn Breakthrough',
        summary:
          'White has 3 pawns against 3 pawns on the queenside, and Black’s king is far away on h7. Watch White sacrifice TWO pawns to promote the third!',
        fen: '8/ppp4k/8/PPP5/8/8/8/7K w - - 0 1',
        orientation: 'w',
        steps: [
          {
            move: null,
            commentary:
              'Material is completely equal (3 pawns vs 3), and Black’s king is on h7. White can force a queen right now! Remember the pattern: push the MIDDLE pawn first.',
            highlights: [
              { square: 'b5', color: 'green' },
              { square: 'b6', color: 'blue' },
            ],
            arrows: [{ from: 'b5', to: 'b6', color: 'green' }],
          },
          {
            move: 'b5b6',
            commentary:
              '1. b6! The key move. Black must capture (otherwise White plays bxa7 or bxc7 and queens). Suppose Black plays 1... axb6.',
            highlights: [{ square: 'b6', color: 'green' }],
            arrows: [],
          },
          {
            move: 'a7b6',
            commentary:
              '1... axb6. Now do NOT recapture axb6! Instead, sacrifice the OTHER flank pawn (c6!) to deflect the b7 pawn.',
            highlights: [{ square: 'c5', color: 'green' }],
            arrows: [{ from: 'c5', to: 'c6', color: 'green' }],
          },
          {
            move: 'c5c6',
            commentary:
              '2. c6! Brilliant! If Black plays 2... bxc6, White plays 3. a6! and the a-pawn promotes untouched.',
            highlights: [
              { square: 'c6', color: 'green' },
              { square: 'a5', color: 'blue' },
            ],
            arrows: [{ from: 'a5', to: 'a8', color: 'green' }],
          },
          {
            move: 'b7c6',
            commentary: '2... bxc6. Black takes the second sacrifice, opening the a-file.',
            highlights: [],
            arrows: [{ from: 'a5', to: 'a6', color: 'green' }],
          },
          {
            move: 'a5a6',
            commentary:
              '3. a6! Unstoppable! Black’s king on h7 is way outside the square. White promotes to a Queen in two moves.',
            highlights: [{ square: 'a8', color: 'green' }],
            arrows: [{ from: 'a6', to: 'a8', color: 'green' }],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'ch5-ex1',
        title: 'Execute the 3-on-3 Breakthrough',
        prompt: 'White to move. Break through Black’s kingside pawns to promote a queen!',
        goal: 'Force a passed pawn via breakthrough',
        fen: '1k6/5ppp/8/5PPP/8/8/8/1K6 w - - 0 1',
        orientation: 'w',
        hint: 'Always push the MIDDLE pawn of the 3-on-3 cluster first!',
        steps: [
          {
            accept: ['g5g6'],
            correctComment:
              '1. g6! Pushing the middle pawn cracks Black’s structure wide open.',
            wrongMoves: {
              f5f6: '1. f6? allows 1... gxf6! and White has no breakthrough left. Always push the middle pawn first!',
              h5h6: '1. h6? allows 1... gxh6! and Black stops the breakthrough. Push the middle pawn (g6)!',
            },
            defaultWrongComment:
              'Start the 3-on-3 breakthrough by pushing the middle pawn (g6)!',
            reply: {
              uci: 'h7g6',
              commentary: 'Black captures 1... hxg6. Now sacrifice the OPPOSITE wing pawn (f6)!',
            },
          },
          {
            accept: ['f5f6'],
            correctComment:
              '2. f6! Deflecting the g7 pawn so your h-pawn can race to h8!',
            wrongMoves: {
              h5g6: 'If you recapture 2. hxg6, Black plays 2... fxg6 and keeps everything blocked! Sacrifice f6 instead.',
            },
            defaultWrongComment:
              'Don’t recapture on g6! Sacrifice the opposite wing pawn with f6!',
            reply: {
              uci: 'g7f6',
              commentary: 'Black captures 2... gxf6. Now launch the survivor!',
            },
          },
          {
            accept: ['h5h6'],
            correctComment:
              '3. h6! Completely unstoppable—White promotes on h8!',
            defaultWrongComment:
              'Push your h-pawn (h6) straight toward promotion!',
          },
        ],
      },
      {
        id: 'ch5-ex2',
        title: 'The 2-on-2 Breakthrough',
        prompt: 'White to move. Your pawns are on a5 and b5 against a7 and b7. Break through to queen!',
        goal: 'Promote via pawn sacrifice',
        fen: '6k1/pp6/8/PP6/8/8/8/6K1 w - - 0 1',
        orientation: 'w',
        hint: 'Push a6! If Black takes bxa6, push b6 and your b-pawn queens; if Black ignores it, axb7 wins!',
        steps: [
          {
            accept: ['a5a6', 'b5b6'],
            correctComment:
              'Breakthrough! Pushing a6 (or b6) forces a capture that clears the adjacent file for the other pawn to sprint to promotion!',
            defaultWrongComment:
              'Push a6 or b6 to shatter Black’s two pawns and create an unstoppable passed pawn!',
          },
        ],
      },
      {
        id: 'ch5-ex3',
        title: 'Exploit the Protected Passed Pawn',
        prompt: 'White to move. Your d5 pawn is a protected passed pawn (defended by c4). Black’s king is chained to d7/d6. Walk your King to attack Black’s kingside!',
        goal: 'Leave the passer & invade the kingside',
        fen: '8/3k2pp/8/3P4/2P5/4K3/6PP/8 w - - 0 1',
        orientation: 'w',
        hint: 'Black’s king can NEVER leave the d-file or d6-d7-d8 wins. Ignore the queenside and march your King toward g7 and h7!',
        steps: [
          {
            accept: ['e3f4', 'e3e4'],
            correctComment:
              '1. Kf4 (or Ke4)! Because your protected passed pawn on d5 keeps Black’s king permanently paralyzed, your King has a free pass to invade the kingside!',
            wrongMoves: {
              c4c5: 'Don’t push c5! That gives away the protection of d5 or lets Black blockade. Leave the protected passer untouched and attack with your King!',
            },
            defaultWrongComment:
              'Leave your protected passed pawn alone—march your King toward the kingside (Kf4 or Ke4)!',
            reply: {
              uci: 'd7d6',
              commentary: 'Black stays chained to the d-pawn with 1... Kd6. Keep marching toward the kingside!',
            },
          },
          {
            accept: ['f4f5', 'f4g5', 'e4f5'],
            correctComment:
              '2. Kf5 (or Kg5)! White’s King will sweep up Black’s kingside pawns while Black’s King watches helplessly from d6.',
            defaultWrongComment:
              'Keep advancing your King into Black’s kingside (Kf5 or Kg5)!',
          },
        ],
      },
      {
        id: 'ch5-ex4',
        title: 'Create a Protected Passed Pawn',
        prompt: 'White to move. Instead of trading pawns on e6, push past to create a monster protected passed pawn!',
        goal: 'Create a protected passed pawn',
        fen: '8/6k1/4p3/3PP3/2P5/4K3/8/8 w - - 0 1',
        orientation: 'w',
        hint: 'If you capture dxe6, your d-pawn disappears. Push d6! to create a passed pawn protected by your e5 pawn!',
        steps: [
          {
            accept: ['d5d6'],
            correctComment:
              '1. d6! Now White has a passed d-pawn protected by e5—Black’s king is forced to race over and stay glued to d7, while White’s King dominates the entire board!',
            highlights: [
              { square: 'd6', color: 'green' },
              { square: 'e5', color: 'blue' },
            ],
            wrongMoves: {
              d5e6: '1. dxe6 gives away your protected chain! Pushing d6 creates an unbreakable protected passed pawn.',
            },
            defaultWrongComment:
              'Push d6! to create a passed pawn solidly protected by e5.',
          },
        ],
      },
      {
        id: 'ch5-ex5',
        title: 'Pawn Deflection Sacrifice',
        prompt: 'White to move. Black’s king on e7 is just inside the square of your a-pawn, and guards f7. Distract Black with a pawn sacrifice!',
        goal: 'Deflect the Black king',
        fen: '8/4k3/8/P4P2/8/8/8/4K3 w - - 0 1',
        orientation: 'w',
        hint: 'Both pawns are passed! Push the pawn that drags Black’s king AWAY from the other one.',
        steps: [
          {
            accept: ['a5a6'],
            correctComment:
              '1. a6! Black’s king MUST run toward the a-file (Kd7-c7), abandoning the f-pawn, OR chase the f-pawn and let the a-pawn queen!',
            wrongMoves: {
              e1f2: 'No need to move the King! With two widely separated passed pawns, simply push a6—Black’s king cannot be in two places at once.',
            },
            defaultWrongComment:
              'Push a6! If Black chases it, your f-pawn promotes; if Black ignores it, the a-pawn promotes.',
            reply: {
              uci: 'e7d7',
              commentary: 'Black runs toward the a-pawn with 1... Kd7. Push a7 to drag Black even further, or sprint with f6!',
            },
          },
          {
            accept: ['a6a7', 'f5f6'],
            correctComment:
              'Winning! One of your two pawns is now completely unstoppable.',
            defaultWrongComment:
              'Push a7 (forcing Kc7, then f6 wins) or push f6 immediately!',
          },
        ],
      },
      {
        id: 'ch5-ex6',
        title: 'Breakthrough Against a Distracted King',
        prompt: 'White to move. Black’s king went pawn-hunting on a2. Punish it with a kingside breakthrough!',
        goal: 'Execute the kingside breakthrough',
        fen: '8/5pp1/7p/5P1P/6P1/8/k7/6K1 w - - 0 1',
        orientation: 'w',
        hint: 'Prepare the breakthrough by pushing g5! If Black captures hxg5, your f-pawn or h-pawn breaks free.',
        steps: [
          {
            accept: ['g4g5'],
            correctComment:
              '1. g5! Attacking h6 immediately. If 1... hxg5, White plays 2. f6! gxf6 3. h6 and promotes!',
            wrongMoves: {
              f5f6: '1. f6? allows 1... gxf6 and Black’s pawns stay intact on the h-file. Push g5 first!',
            },
            defaultWrongComment:
              'Push g5 to break open Black’s kingside pawn chain!',
            reply: {
              uci: 'h6g5',
              commentary: 'Black captures 1... hxg5. Now sacrifice the f-pawn to deflect g7!',
            },
          },
          {
            accept: ['f5f6'],
            correctComment:
              '2. f6! Brilliant deflection! After 2... gxf6, 3. h6 is unstoppable.',
            defaultWrongComment:
              'Sacrifice f6! to deflect the g7 pawn so your h-pawn can race to h8.',
            reply: {
              uci: 'g7f6',
              commentary: 'Black takes 2... gxf6. Now race to h8!',
            },
          },
          {
            accept: ['h5h6'],
            correctComment:
              '3. h6! Unstoppable promotion on h8. That is the deadly power of a pawn breakthrough!',
            defaultWrongComment:
              'Push h6—nothing can stop it from queening!',
          },
        ],
      },
    ],
  },
];
