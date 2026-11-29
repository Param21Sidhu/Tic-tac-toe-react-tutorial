
import { minimax } from './minimax';
import { calculateWinner } from './calculateWinner';

export function hardMode(squares) {

    if (calculateWinner(squares)) return -1;

    const board = squares.slice();

    let bestScore = -Infinity;
    let bestMove = -1;

    for (let i = 0; i < 9; i++) {

        if (board[i] === null) {

            board[i] = "O";

            let score = minimax(board, false,0);

            board[i] = null;

            if (score > bestScore) {

                bestScore = score;
                bestMove = i;
            }
        }
    }

    return bestMove;
}
