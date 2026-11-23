# @chingchiehwang/arcade-core

Game logic for 2048 and Battleship.

Install:

```sh
npm install @chingchiehwang/arcade-core
```

## 2048

```js
import { move, generateBlock, isDirectionMovable, isMovable, movePoints, Direction } from '@chingchiehwang/arcade-core';
```

`movePoints(board, direction)` returns the points a move earns.

## Battleship

```js
import { createRandomBoard, isValidShot, updateBoard, isGameComplete, findShipAt, isShipSunk, Shot } from '@chingchiehwang/arcade-core';
```

`createRandomBoard(random = Math.random)` returns a grid with all five ships placed randomly.
