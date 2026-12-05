import { chooseComputerMove } from "./computer-move";

type Mark = "X" | "O";
export type Cell = Mark | null;

export interface Game {
  player: Mark;
  board: Cell[];
}

export const storageKey = "tic-tac-toe.match";
const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function result(board: Cell[]): string {
  for (const [a, b, c] of winningLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return `${board[a]} wins!`;
    }
  }
  return board.includes(null) ? "" : "Draw!";
}

function playComputer(game: Game) {
  const position = chooseComputerMove(game.board);
  if (position !== undefined)
    game.board[position] = game.player === "X" ? "O" : "X";
}

export function createGame(player: Mark, computerStarts: boolean): Game {
  const game = { player, board: Array<Cell>(9).fill(null) };
  if (computerStarts) playComputer(game);
  return game;
}

export function playTurn(game: Game, position: number) {
  if (game.board[position] !== null || result(game.board)) return;
  game.board[position] = game.player;
  if (!result(game.board)) playComputer(game);
}

export function saveGame(game: Game) {
  sessionStorage.setItem(storageKey, JSON.stringify(game));
}

export function loadGame(): Game | null {
  try {
    const game = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
    if (
      (game?.player === "X" || game?.player === "O") &&
      Array.isArray(game.board) &&
      game.board.length === 9 &&
      game.board.every(
        (cell: unknown) => cell === null || cell === "X" || cell === "O",
      )
    ) {
      return game;
    }
  } catch {
    // An unreadable match takes the player back to setup.
  }
  return null;
}
