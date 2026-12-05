import { type Cell, type Mark, isFull, opponent, winner } from "./board";
import { chooseComputerMove } from "./computer-move";

export interface Game {
  player: Mark;
  board: Cell[];
}

export const storageKey = "tic-tac-toe.match";

export function result(board: Cell[]): string {
  const won = winner(board);
  if (won) return `${won} wins!`;
  return isFull(board) ? "Draw!" : "";
}

function playComputer(game: Game) {
  const computer = opponent(game.player);
  const position = chooseComputerMove(game.board, computer);
  if (position !== undefined) game.board[position] = computer;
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
