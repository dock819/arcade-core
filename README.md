# @chingchiehwang/arcade-core

Game logic for 2048, Battleship and The Mind, shared by the arcade frontend, API and realtime service.

```sh
npm install @chingchiehwang/arcade-core
```

- **2048:** `move`, `generateBlock`, `isMovable`, `movePoints`, `Direction`
- **Battleship:** `createRandomBoard`, `isValidShot`, `updateBoard`, `isGameComplete`, `findShipAt`, `isShipSunk`, `Shot`
- **The Mind:** `dealLevel`, `playCard`, `isLevelComplete`, `isGameOver`, `createGame`, `nextLevel`, `getPlayerView`, `MindStatus`, `MIN_PLAYERS` (2), `MAX_PLAYERS` (4), `MAX_LEVEL` (3)

The Mind rules: lives = number of players, level *n* deals *n* cards (1–100) to each player, a card played while anyone holds a lower one costs one life and discards every lower card, clearing level 3 wins. No bonus lives or throwing stars.
