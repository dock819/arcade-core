# Changelog

## 1.2.1

- Simplified The Mind code. Removed the unused `removePlayer`, `activePlayerCount` and `lowestCard`.

## 1.2.0

- Added The Mind: `dealLevel`, `createGame`, `playCard`, `nextLevel`, `removePlayer`, `isLevelComplete`, `isGameOver`, `getPlayerView` and `lowestCard`.
- No changes to 2048 or Battleship, so 1.1.x users can upgrade safely.

## 1.1.1

- Added Battleship: `createRandomBoard`, `isValidShot`, `updateBoard` and `isGameComplete`.

## 1.0.1

- Documented `movePoints` in the README. It was exported in 1.0.0 but not described, and it takes the place of the removed `score` function.

## 1.0.0

- First release: `Direction`, `move`, `generateBlock`, `isDirectionMovable`, `isMovable` and `movePoints`.
