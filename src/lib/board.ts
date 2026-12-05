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

export function winner(board: readonly Cell[]): Mark | undefined {
  for (const [a, b, c] of winningLines) {
    const mark = board[a];
    if (mark && mark === board[b] && mark === board[c]) return mark;
  }
  return undefined;
}

export function isFull(board: readonly Cell[]): boolean {
  return !board.includes(null);
}

export function opponent(mark: Mark): Mark {
  return mark === "X" ? "O" : "X";
}
