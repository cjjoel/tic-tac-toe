---
version: 1
slug: "src-pages-game-astro"
primary_target: "src/pages/game.astro"
related_targets: ["src/pages/index.astro"]
---

# Blossom Hill: setup and game

Scope: the setup page (`src/pages/index.astro`) and game page (`src/pages/game.astro`), one continuous scene. Mode: Experience (a casual player is inside a small calm place for one round).

Locked sketches: `.impeccable/mocks/decision/r12-blossom.html` (game) and `.impeccable/mocks/decision/f3-tiles.html` (setup). Code-led build, no image generation.

## Direction contract

THESIS: The game is played on a hill under a blossom tree at night; the board is a pane of glass set into that scene. It refuses the category default of a header, a title and a white grid on a blank page.

OWN-WORLD: Pixel art at 360×225 scaled 4×, violet night sky in Bayer-dithered bands, a crescent moon, a dark hill. A bent thick trunk under a ragged magenta blossom mass with hundreds of pixel flowers. Frosted indigo glass panels with a thin pink edge, Nunito, smooth glowing SVG marks: X pink #ffd6f0, O sky blue #9fe1ff.

STORY: The player picks a mark and who starts, presses Play, and plays a round where the tree and sky answer each move: a gust for theirs, a star flare for the computer's. The round's end is told by light, and tapping the board starts again.

FIRST VIEWPORT: Tree on the left third, moon top right, glass panel or board right of centre at about x=800, y=250 of 1440×900. No header, no title. Play is the panel's only button.

FORM: Pixel diorama with glass UI, the single pinned direction. seed: none (pinned) "The design is locked" (HANDOFF.md).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Build notes

- Board marks use the shared `Mark` geometry (X 18→82, O r=34, the setup tiles' shapes) at a 16.5% cell inset. That renders the same size as r12's marks (X 12→88 at a 22% inset): about 51px in a 120px cell.
