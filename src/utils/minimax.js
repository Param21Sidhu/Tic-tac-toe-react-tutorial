import { calculateWinner } from "./calculateWinner";

export function minimax(squares, isMaximizing, depth) {

    const winner = calculateWinner(squares);

    if (winner && winner.player === "O") return 10 - depth;

    if (winner && winner.player === "X") return depth - 10;

    if (!squares.includes(null)) return 0;


 if (isMaximizing) {

        let bestScore = -Infinity;

        for (let i = 0; i < 9; i++) {
            if (squares[i] === null) {

                squares[i] = "O";

                let score = minimax(squares, false, depth + 1);

                squares[i] = null;

                bestScore = Math.max(bestScore, score);
            }
        }

        return bestScore;

    } else {

        let bestScore = Infinity;

        for (let i = 0; i < 9; i++) {
            if (squares[i] === null) {

                squares[i] = "X";

                let score = minimax(squares, true, depth + 1);

                squares[i] = null;

                bestScore = Math.min(bestScore, score);
            }
        }

        return bestScore;
    }
}