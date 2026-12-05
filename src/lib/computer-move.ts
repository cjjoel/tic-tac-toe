import { type Cell, type Mark, isFull, opponent, winner } from "./board";

interface ScoredMove {
  position: number;
  score: number;
}

// A faithful port of the Rails ComputerMoveService: O always maximizes and X
// always minimizes, scores ignore depth, and among equally scored moves the
// highest index wins.
export function chooseComputerMove(
  board: readonly Cell[],
  computer: Mark,
): number | undefined {
  return bestMove([...board], computer)?.position;
}

function bestMove(board: Cell[], turn: Mark): ScoredMove | undefined {
  let best: ScoredMove | undefined;
  for (let position = 0; position < board.length; position++) {
    if (board[position] !== null) continue;
    board[position] = turn;
    const score = minimax(board, opponent(turn));
    board[position] = null;
    if (
      best === undefined ||
      (turn === "O" ? score >= best.score : score <= best.score)
    ) {
      best = { position, score };
    }
  }
  return best;
}

function minimax(board: Cell[], turn: Mark): number {
  const won = winner(board);
  if (won === "O") return 10;
  if (won === "X") return -10;
  if (isFull(board)) return 0;
  return bestMove(board, turn)!.score;
}
