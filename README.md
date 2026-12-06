# lantern-keepers-last-night

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Arkanjak/lantern-keepers-last-night/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Arkanjak/lantern-keepers-last-night/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

The Lantern Keeper's Last Night — an original point-and-click adventure for the desktop browser. A storm is coming, a ship is due past the reef, and the great lamp is dry. Feed the cat, find the brass key, fetch the oil, trim the wick, and light the lamp before the ship reaches the rocks.

## Play

Serve the `game/` folder with any static HTTP server and open `index.html`:

    python3 -m http.server --directory game 8080

Then open http://localhost:8080. Click to walk and use hotspots, click an inventory item then a hotspot to use it, Tab cycles hotspots, Enter uses one, I cycles items, Esc closes dialogue.

## Hand in

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
