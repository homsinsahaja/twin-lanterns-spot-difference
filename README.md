# Twin Lanterns — spot the difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/homsinsahaja/twin-lanterns-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/homsinsahaja/twin-lanterns-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An entry for the [make.fun "best spot the difference game" bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

Every evening the harbour keeper lights two lanterns and paints the same
picture twice — but never quite the same. **Twin Lanterns** is a complete
spot-the-difference game across three hand-drawn scenes, each painted twice
by the same canvas code, the twin quietly applying exactly seven changes:

1. **Harbour at Dusk** — a lighthouse, a sailboat, harbour houses and a dock
   cat under a setting sun.
2. **Market at Dawn** — fruit, preserve and bread stalls under bunting, with
   a clock tower watching over the square.
3. **Garden at Night** — a moonlit pond, an owl in the oak, a swing, paper
   lanterns and fireflies.

## Play

Open `game/index.html` in a desktop browser (or `node serve.ts`, then
http://localhost:8080). No build step, no network requests, no assets —
every boat, stall, owl and firefly is drawn by the game's own code, and
every sound is synthesised with WebAudio.

- **Click either picture** where the twins disagree. Found differences get a
  glowing gold marker on both pictures, and the counter shows how many remain.
- **3:00 on the clock** per scene; a wrong click costs 5 seconds and breaks
  your streak. Three finds in a row start earning streak bonuses.
- **Hint (−40)** makes a lantern flicker near something different.
  **H** hint · **R** restart · **1–3** jump to a scene.
- Finish all 21 differences for the keeper's bow and a star rating.

## Hand-in

`node main.ts` copies `game/` and `screenshots/` to `/output` (or
`MAKEFUN_OUTPUT_DIR`), verifies every copy byte for byte, and writes a
verified `dossier.json` with the vendored make.fun library. The four
screenshots are real renders of the game from headless Chromium: the harbour
mid-hunt with markers on found differences and four still hiding, the market,
the garden, and the title card.
