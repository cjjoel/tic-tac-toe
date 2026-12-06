---
name: Tic Tac Toe
description: A round of tic-tac-toe on a pixel-art hill under a blossom tree at night, played on a pane of glass.
colors:
  night: "#0b0a2e"
  ground: "#120f33"
  ink: "#fbeaff"
  ink-soft: "#d9c2ee"
  blossom: "#f6c9e6"
  blossom-hover: "#fbdcef"
  blossom-ink: "#1b1040"
  mark-x: "#ffd6f0"
  mark-x-glow: "#f08cc0"
  mark-o: "#9fe1ff"
  mark-o-glow: "#6fc4ff"
  glass: "rgb(18 12 50 / 0.58)"
  well: "rgb(8 5 30 / 0.55)"
  edge: "rgb(240 170 220 / 0.3)"
  rule: "rgb(240 200 240 / 0.45)"
typography:
  title:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
  action:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 800
  body:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 700
  label:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  cell: "10px"
  well: "12px"
  pane: "14px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "12px"
  md: "14px"
  lg: "24px"
  xl: "28px"
  xxl: "40px"
components:
  panel-glass:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pane}"
    padding: "34px 32px 30px"
  button-play:
    backgroundColor: "{colors.blossom}"
    textColor: "{colors.blossom-ink}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "14px"
    width: "100%"
  button-play-hover:
    backgroundColor: "{colors.blossom-hover}"
    textColor: "{colors.blossom-ink}"
  mark-tile:
    backgroundColor: "{colors.well}"
    rounded: "{rounded.pane}"
    height: "110px"
  switch-track:
    backgroundColor: "{colors.well}"
    rounded: "{rounded.well}"
    padding: "4px"
  switch-option:
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    rounded: "9px"
    padding: "10px 8px"
    height: "48px"
  switch-option-selected:
    backgroundColor: "{colors.blossom}"
    textColor: "{colors.blossom-ink}"
  board-cell:
    rounded: "{rounded.cell}"
  hint-pill:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
---

# Design System: Tic Tac Toe

## Overview

**Creative North Star: "Glass on Blossom Hill"**

Every surface is a small night scene: a 360×225 pixel-art diorama scaled up with hard pixel edges. It has a violet sky in Bayer-dithered bands, a crescent moon, a dark hill, and a bent trunk under a ragged magenta blossom mass. The interface does not sit on a page. It is a pane of frosted indigo glass set into the scene at a fixed spot relative to the tree, and the scene stays put behind it from setup to game.

Two materials meet on purpose. The world is coarse, dithered pixel art. The UI is smooth: rounded Nunito, soft corners, glowing vector marks. Neither borrows from the other. The scene is alive but quiet. Wind always blows left to right, stars twinkle on wall-clock time, and the scene answers play: a gust for the player's move, a star flare for the computer's, a shooting star at the round's end.

The density is low and calm. One panel or one board, nothing else on screen, no header and no visible title.

**Key Characteristics:**
- Pixel-art night scene (360×225, `image-rendering: pixelated`) covering the viewport as a 16:10 stage
- Frosted indigo glass panes with a thin pink edge ring and a soft drop shadow
- Rounded heavy Nunito (700 base, 800 for the action) on dark glass
- Two glowing mark colours, pink X and sky-blue O, drawn as smooth round-capped strokes
- Light tells state: glows on selection, hover and the round's end, not colour fills or badges

## Colors

A violet-night palette: deep indigo grounds, a single pale-pink action colour, and two luminous mark colours that glow against the dark.

### Primary
- **Blossom Pink** (`blossom`): the one action and selection colour. It fills the Play button and the selected switch option, rings the selected mark tile, marks text selection and draws every focus ring. Text on it is always Blossom Ink.
- **Pale Blossom** (`blossom-hover`): Play's hover fill, one step lighter.
- **Blossom Ink** (`blossom-ink`): deep indigo text on Blossom surfaces.

### Secondary
- **Petal X** (`mark-x`) with **Hot Petal Glow** (`mark-x-glow`): X's stroke and its 6px drop-shadow glow. It also tints the win edge when X wins.
- **Moonlit Sky O** (`mark-o`) with **Sky Glow** (`mark-o-glow`): O's stroke and glow. It also tints the win edge when O wins.

### Neutral
- **Night** (`night`): the top sky band and the browser theme colour.
- **Hill Ground** (`ground`): the page background and the hill. The scene's ground is tiled below the canvas on tall screens.
- **Moon Ink** (`ink`): primary text, very pale violet-white.
- **Lilac Ink** (`ink-soft`): unselected switch text. It lifts to Moon Ink on hover.
- **Indigo Glass** (`glass`): translucent pane fill behind an 8px backdrop blur.
- **Well** (`well`): a darker recess inside glass for tiles and the switch track.
- **Pink Edge** (`edge`): a 2px ring around glass panes and the hint pill.
- **Grid Rule** (`rule`): the board's four inner lines, inset 12% from each end with rounded 2px ends.

### Scene palette
The pixel scene keeps its own ramps in `src/scripts/scene.ts`: sky bands from `#0b0a2e` to `#7a4592`, a blossom mass from `#3a1450` to `#963690`, petals from `#b84d9c` to `#fff0f8`, bark `#0d0820`, and moon `#f6d9f0` with rim `#c79ad8`. These colours belong to the world only and never fill UI.

### Named Rules
**The One Pink Rule.** Blossom is the only filled accent in the UI. Anything the player can choose or press either becomes Blossom when chosen or is Blossom already. There is never a second action colour.

**The Marks Own Their Colours Rule.** Pink X and sky-blue O appear only on marks, the strike line and the matching win glow. They never colour buttons or text.

## Typography

**Display Font:** none. The page heading is screen-reader only.
**Body Font:** Nunito variable, self-hosted (weights 600–900), with `ui-rounded, system-ui, sans-serif` fallbacks.

**Character:** Rounded, heavy and friendly. It is a smooth counterpoint to the hard pixel scene, set heavy so it holds up on translucent glass.

### Hierarchy
- **Title** (700, 20px): the end-of-round hint pill ("Tap to play again").
- **Action** (800, 18px): Play, the only button label.
- **Body** (700, 17px): fieldset legends in the setup panel.
- **Label** (700, 16px, line-height 1.2, balanced wrap): switch options.

### Named Rules
**The Heavy Base Rule.** The document weight is 700. Nothing is set lighter, and 800 is reserved for the single action.

## Layout

The scene is a 16:10 stage (`--sw`/`--sh`/`--sx`/`--sy`) that covers the viewport: `max(100vw, 160dvh)` wide in landscape. UI is positioned in stage coordinates, not page flow. The stage's top-left corner sits at 55.56% of the stage width and 26.67% of its height, right of the tree and below the moon. The setup panel and the board share one grid cell and swap in place.

The board is `clamp(280px, 25% of stage width, 440px)` square in landscape. The panel matches it plus 20px.

**Portrait** (`max-aspect-ratio: 11/10`): the stage widens to `min(220vw, 130dvh)` and shifts so the tree crops into the top of the screen. UI drops into normal flow, centred below the tree with 24px side gutters, and the board becomes `min(100vw − 48px, 400px)`. At `max-width: 380px` the panel's side padding tightens to 22px.

Spacing rhythm: 4px inside the switch track, 12px between a legend and its control, 14px between tiles, 28px between fieldsets, 24px page gutter and 40px stage bottom padding.

## Elevation & Depth

Depth comes from translucency and light, not stacked cards. Glass panes float on the scene with a backdrop blur, a 2px pink ring and one soft ambient drop. Wells are recessed with an inset hairline. Every other shadow is a glow: pink light under Play, around the selected tile and inside hovered cells, plus the mark-coloured edge glow when a round ends. A blurred, screen-blended copy of the scene canvas (40% opacity) adds atmospheric bloom.

### Shadow Vocabulary
- **Pane** (`box-shadow: 0 0 0 2px var(--edge), 0 30px 60px rgb(0 0 0 / 0.35)`): every glass panel and the board.
- **Well hairline** (`box-shadow: inset 0 0 0 1px rgb(240 200 240 / 0.18)`): tiles and the switch track.
- **Selected glow** (`box-shadow: inset 0 0 0 2px var(--blossom), 0 0 24px rgb(240 140 200 / 0.35)`): a chosen mark tile.
- **Action glow** (`box-shadow: 0 6px 28px rgb(240 140 200 / 0.4)`, hover 36px at 0.6): Play.
- **Cell hover** (`box-shadow: inset 0 0 28px rgb(240 140 200 / 0.22)`): open cells on the player's turn.
- **Win edge** (`0 0 0 2px` mark colour + `0 0 44px` mark glow + pane drop): a board after a win, tinted by the winning mark. A draw uses a neutral pink.

### Named Rules
**The Light Not Ink Rule.** State is shown with glow and opacity: a tile at 0.6 opacity rises to 1, marks dim to 0.35 at the round's end, and the edge glows. Shadows are always soft and blurred.

## Shapes

Soft and consistent: 14px for panes and tiles, 12px for the switch track with 9px options inside it, 10px for board cells, and full pills for Play and the hint. Marks are drawn in a 100-unit box: X runs from 18 to 82, O has radius 34, the stroke is 9 wide with round caps and no fill. The scene alone keeps square pixel edges.

## Components

### Buttons
Play is the only button: a full-width pill, soft and glowing.
- **Shape:** full pill (999px).
- **Primary:** Blossom fill with Blossom Ink text, 800 weight at 18px, 14px padding, and the action glow.
- **Hover / Focus:** fill lightens to Pale Blossom and the glow widens over 0.3s. Focus is a 2px Blossom outline offset 3px.

### Mark Tiles (choice)
Two equal tiles in a row that act as radio buttons, each showing its glowing mark.
- **Rest:** Well fill with a hairline, 110px tall, 0.6 opacity. 0.85 on hover.
- **Selected:** full opacity, a 2px inset Blossom ring and the selected glow.

### Segmented Switch
A recessed Well track holding two equal radio options of at least 48px height. The selected option fills with Blossom and Blossom Ink. Unselected options are Lilac Ink and lift to Moon Ink on hover.

### Glass Panel
An Indigo Glass pane with an 8px backdrop blur, the pane shadow and 14px corners. It holds the setup form. On Play it fades and drops 8px over 0.45s while the empty board fades in at the same spot (0.15s delay).

### Board (signature)
A 3×3 glass pane with no outer cell borders. Only four inset Grid Rule lines divide it. Open cells glow faintly on hover and focus (focus ring inset 8px). Placed marks draw themselves over 0.45s ease-out, with X's second stroke 0.18s behind. At the round's end the marks dim, the edge glows in the winner's colour, and a strike line in that colour draws through the winning three. The whole board becomes the restart link. After 3.5s without pointer movement a hint pill ("Tap to play again") rises to straddle the bottom edge.

### Motion and the scene
State transitions take 0.3s, choreographed moves 0.45s and end-of-round light 0.8s. All use ease or ease-out. Under reduced motion, animations collapse, transitions shorten to 0.15s, the scene holds still, and reactions become a 1.2s brightening of the glow layer.

## Do's and Don'ts

### Do:
- **Do** set every UI element on glass over the scene, positioned in stage coordinates so it holds its place relative to the tree.
- **Do** keep the scene at 360×225 with pixelated scaling and Bayer dithering for gradients.
- **Do** keep UI type, corners and marks smooth: Nunito at 700+ and round-capped vector strokes with a 6px glow.
- **Do** use Blossom for every selected, pressed and focused state, with Blossom Ink on top.
- **Do** answer player and computer actions through the scene (gust, star flare, shooting star) and give a reduced-motion brightening equivalent.

### Don't:
- **Don't** place UI on an opaque card, a blank page or a white grid. The scene is always visible through the glass.
- **Don't** add a visible header or page title above the scene.
- **Don't** introduce a second filled accent, or use the mark colours for buttons or text.
- **Don't** use hard offset shadows or solid borders for depth. Use the pane ring, inset hairlines and blurred glow.
- **Don't** antialias or smooth the scene, and don't fill UI with scene colours.
