import { readFile } from "node:fs/promises";
import { type Rolldown, build } from "vite";
import { type BenchRunOptions, test } from "vitest";
import { type Cell, type Mark, isFull, opponent, winner } from "./board";
import {
  type ChooseComputerMove,
  loadWasmComputerMove,
} from "./wasm-computer-move";

const wasmPath = new URL(
  "../../computer-move-wasm/target/wasm32-unknown-unknown/release/computer_move.wasm",
  import.meta.url,
);

async function bundleTypeScriptComputerMove(): Promise<ChooseComputerMove> {
  const output = (await build({
    configFile: false,
    logLevel: "silent",
    build: {
      write: false,
      minify: false,
      lib: {
        entry: new URL("computer-move.ts", import.meta.url).pathname,
        formats: ["es"],
      },
    },
  })) as Rolldown.RolldownOutput[];
  const code = output[0].output[0].code;
  const module = await import(
    `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`
  );
  return module.chooseComputerMove;
}

const chooseComputerMove = await bundleTypeScriptComputerMove();
const bytes = await readFile(wasmPath);
const chooseWasmComputerMove = await loadWasmComputerMove(bytes);

function reachablePositions(): Cell[][] {
  const visited = new Set<string>();
  const boards = new Map<string, Cell[]>();
  const visit = (board: Cell[], turn: Mark) => {
    if (winner(board) || isFull(board)) return;
    const key = board.map((cell) => cell ?? "-").join("");
    if (visited.has(key + turn)) return;
    visited.add(key + turn);
    boards.set(key, [...board]);
    for (let position = 0; position < board.length; position++) {
      if (board[position] !== null) continue;
      board[position] = turn;
      visit(board, opponent(turn));
      board[position] = null;
    }
  };
  visit(Array<Cell>(9).fill(null), "X");
  visit(Array<Cell>(9).fill(null), "O");
  return [...boards.values()];
}

const positions = reachablePositions();

for (const board of positions) {
  for (const computer of ["X", "O"] as const) {
    const expected = chooseComputerMove(board, computer);
    const actual = chooseWasmComputerMove(board, computer);
    if (actual !== expected) {
      throw new Error(
        `WASM chose ${actual} but TypeScript chose ${expected} for ${computer} on ${JSON.stringify(board)}`,
      );
    }
  }
}

const empty = Array<Cell>(9).fill(null);
const center: Cell[] = [null, null, null, null, "X", null, null, null, null];
const corner: Cell[] = ["X", null, null, null, null, null, null, null, null];

function compare(
  name: string,
  run: (choose: ChooseComputerMove) => void,
  options: BenchRunOptions = {},
) {
  test(name, { timeout: 300_000 }, async ({ bench }) => {
    await bench.compare(
      bench("TypeScript", () => run(chooseComputerMove)),
      bench("WASM", () => run(chooseWasmComputerMove)),
      options,
    );
  });
}

compare("empty board, computer plays X", (choose) => choose(empty, "X"));
compare("empty board, computer plays O", (choose) => choose(empty, "O"));
compare("player took the center, computer plays O", (choose) =>
  choose(center, "O"),
);
compare("player took a corner, computer plays O", (choose) =>
  choose(corner, "O"),
);
compare(
  `every reachable position (${positions.length})`,
  (choose) => {
    for (const board of positions) {
      choose(board, "X");
      choose(board, "O");
    }
  },
  { iterations: 10, time: 0 },
);

const compiled = await WebAssembly.compile(bytes);

test("WASM startup", async ({ bench }) => {
  await bench.compare(
    bench("compile", async () => {
      await WebAssembly.compile(bytes);
    }),
    bench("instantiate", async () => {
      await WebAssembly.instantiate(compiled);
    }),
    bench("load (compile + instantiate)", async () => {
      await loadWasmComputerMove(bytes);
    }),
  );
});
