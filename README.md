# Tic-Tac-Toe

🎮 **Play and enjoy the game:** [Tic-Tac-Toe Live Demo](https://tic-tac-toe-kappa-blush.vercel.app/)



A simple and interactive 3×3 Tic-Tac-Toe game built using React and JavaScript. Players can play against another player or against the computer with different difficulty levels.

## Features

- Player vs Player (PvP)
- Player vs Computer (PvC)
- Easy and Hard difficulty modes
- Winner and draw detection
- Winning squares highlighting
- Move history and time travel
- Reusable React components

## Technologies Used

- React.js
- JavaScript
- HTML and CSS
- React Hooks (`useState` and `useEffect`)
- Props and conditional rendering

## Algorithms Used

### Easy Mode — Random Selection

The computer selects a random available square from the board without evaluating future moves.

### Hard Mode — Minimax Algorithm

The computer uses the Minimax algorithm without alpha-beta pruning to evaluate all possible legal game outcomes.

- Recursion to explore possible moves.
- Backtracking to undo simulated moves.
- Maximization for the computer (O).
- Minimization for the human (X).
- Depth-based scoring to prioritize faster wins and delay losses.

The computer plays optimally and cannot be defeated when the algorithm is implemented correctly.

### Winner Detection

The algorithm checks all eight possible winning combinations, including rows, columns, and diagonals.

## How It Works

React manages the game state, player turns, difficulty selection, and move history. The `useEffect` hook triggers the computer's turn, while separate utility functions handle the game algorithms.

## Getting Started

```bash
npm install
npm start
```

## Algorithm Reference

[GeeksforGeeks — Minimax Algorithm](https://www.geeksforgeeks.org/dsa/minimax-algorithm-in-game-theory-set-1-introduction/)
