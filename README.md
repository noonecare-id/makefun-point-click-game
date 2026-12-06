# Mira and the Tide Lantern

[![Competition](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/noonecare-id/makefun-point-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/noonecare-id/makefun-point-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A small, complete point-and-click adventure about an apprentice, a patient ferryman, and the light that brings people home. Two original canvas-painted scenes, an oil-and-soot repair puzzle, contextual refusals, and a ferryman who remembers your work. No libraries, downloads, or external assets. All dialogue and procedural artwork are original to this entry.

Click the jetty to walk. Click outlined objects to approach and interact. Select an inventory object, then click its destination to use it. Click the selected object again or press Escape to put it away. Talk to Toma for clues; H gives a hint for the current repair. There is no timer or failure state.

**Keyboard:** A/D or arrows walk; E approaches and interacts with the nearest hotspot; 1–4 select inventory objects; H gives a hint; R restarts after the ending. The ending also has a Play again button.

**Run locally:** with Node 22.18 or newer, run `node serve.ts 8080`, then open `http://127.0.0.1:8080`. Static files in `game/` also work on any ordinary HTTP server. The canvas scales to fit the window; its drawing space is 1280 × 720.

**Package:** `MAKEFUN_OUTPUT_DIR=/tmp/mira-output node main.ts`. This copies the game and four real browser screenshots and builds the canonical dossier with the unchanged kit library.

**Reproducible scenes:** `?shot=cover`, `?shot=dialogue`, `?shot=room`, and `?shot=finale` stage four fixed playable states. Each sets `window.__shotReady` after painting. These are the same scenes, artwork and interactions as normal play; animation is frozen only for consistent captures.
