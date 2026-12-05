import type { Cell } from "./game";

export function chooseComputerMove(board: readonly Cell[]): number | undefined {
  const empty = board.flatMap((cell, index) => (cell === null ? [index] : []));
  return empty[Math.floor(Math.random() * empty.length)];
}
