# The Last Light of Gull Rock

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![make.fun](https://img.shields.io/badge/make.fun-best--point--and--click--game--20261206--2000-blue)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Node](https://img.shields.io/badge/node-22-green)](https://nodejs.org/)

A cozy point-and-click adventure in one painted scene. You are **Wren**, a young
lighthouse keeper in a yellow oilskin coat, in her cottage on Gull Rock at dusk.
The great lamp is dark, rain is on the window, and the supply ship comes at dusk.
Light the lamp before the ship reaches the rocks.

## The story

Old sailor **Bram** dozes by the fireplace, and he remembers everything you do —
wake him first and he will tell you what the lamp needs. The lantern on the
workbench is dry, the storm-flint is locked in the sea chest under the window,
and the brass key is already on your belt. Oil the lantern, open the chest,
strike the flint — and Gull Rock shines again.

## How to play

- **Click** anywhere to make Wren walk there. Click a hotspot and she walks over
  and acts: talk to Bram, look at the lantern, try the chest.
- **Inventory:** click an object in the strip along the bottom to hold it, then
  click a hotspot to use it there. Wrong combinations get a short in-character
  refusal — never a dead end.
- **Keyboard:** `1` / `2` / `3` select inventory items, `Tab` cycles the
  hotspots, `Enter` uses the highlighted hotspot, `Esc` closes dialogue.

## The puzzle

1. Talk to Bram — he tells you the lamp needs oil and the flint is locked away.
2. Use the **Oil Can** on the **Brass Lantern**.
3. Use the **Brass Key** on the **Sea Chest** — the storm-flint joins your satchel.
4. Use the **Storm-Flint** on the **Brass Lantern** — the great lamp wakes, its
   beam sweeps the sea, and the ship is safe.

## Running it

Serve `game/` with any static server and open `index.html` in a desktop browser:

```sh
cd game && python3 -m http.server 8080
```

No build step, no libraries, no network requests. All art is drawn procedurally
on canvas, all sounds are tiny WebAudio blips. `main.ts` (Node 22, stdlib only)
copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
