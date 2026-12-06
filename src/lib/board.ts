export type Mark = "X" | "O";
export type Cell = Mark | null;

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

export function winningLine(
  board: readonly Cell[],
): readonly [number, number, number] | undefined {
  return winningLines.find(
    ([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c],
  );
}

export function winner(board: readonly Cell[]): Mark | undefined {
  const line = winningLine(board);
  return line ? (board[line[0]] ?? undefined) : undefined;
}

export function isFull(board: readonly Cell[]): boolean {
  return !board.includes(null);
}

export function opponent(mark: Mark): Mark {
  return mark === "X" ? "O" : "X";
}
