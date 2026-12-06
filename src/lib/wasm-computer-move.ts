import type { Cell, Mark } from "./board";

interface ComputerMoveExports {
  choose_computer_move(x: number, o: number, computer: number): number;
}

export type ChooseComputerMove = (
  board: readonly Cell[],
  computer: Mark,
) => number | undefined;

export async function loadWasmComputerMove(
  bytes: BufferSource,
): Promise<ChooseComputerMove> {
  const { instance } = await WebAssembly.instantiate(bytes);
  const { choose_computer_move } =
    instance.exports as unknown as ComputerMoveExports;

  return (board, computer) => {
    let x = 0;
    let o = 0;
    for (let position = 0; position < board.length; position++) {
      if (board[position] === "X") x |= 1 << position;
      else if (board[position] === "O") o |= 1 << position;
    }
    const position = choose_computer_move(x, o, computer === "X" ? 0 : 1);
    return position === -1 ? undefined : position;
  };
}
