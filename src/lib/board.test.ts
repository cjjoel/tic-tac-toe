import { expect, test } from "vitest";
import type { Cell } from "./board";
import { winner, winningLine } from "./board";

test("finds the winning line", () => {
  const board: Cell[] = ["O", "X", null, "O", "X", null, "O", null, "X"];

  expect(winningLine(board)).toEqual([0, 3, 6]);
  expect(winner(board)).toBe("O");
});

test("has no winning line while the round is open", () => {
  const board: Cell[] = ["X", "O", null, null, "X", null, null, null, "O"];

  expect(winningLine(board)).toBeUndefined();
  expect(winner(board)).toBeUndefined();
});
