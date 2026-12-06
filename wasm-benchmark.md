# Is the WebAssembly version faster?

Yes. It works out the computer's move about 4.5 times faster than the current version.

## What we compared

The computer's move is currently worked out in TypeScript. We rewrote the same logic in Rust, turned it into WebAssembly, and timed both. First we checked that both always choose the same move, so the only difference is speed.

## Results

- **Computer plays first:** 74 milliseconds now, 16 with WebAssembly.
- **Computer replies to the first move:** 7 to 8 milliseconds now, under 2 with WebAssembly.
- **Every possible game situation (6,617):** 0.76 seconds now, 0.17 with WebAssembly.
- **Setting up WebAssembly when the game loads:** under a millisecond, once.

## What it means for players

Today the slowest move takes about 74 milliseconds. That's already too fast to notice, so players wouldn't see a difference in normal play. Switching would make the game faster, but nobody would notice.

Part of the speedup comes from storing the board more compactly in the new version, not only from WebAssembly.
