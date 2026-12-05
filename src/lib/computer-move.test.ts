import { expect, test } from "vitest";
import type { Cell } from "./board";
import { chooseComputerMove } from "./computer-move";

test("should return perfect move", () => {
  const board: Cell[] = ["O", "X", null, null, "X", null, null, null, null];

  expect(chooseComputerMove(board, "O")).toBe(7);
});
