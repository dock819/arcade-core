export const GRID_SIZE = 10;

export const Shot = Object.freeze({
  NONE: 'none',
  HIT: 'hit',
  MISS: 'miss'
});

export const FLEET = [5, 4, 3, 3, 2];

function emptyRows(value) {
  const rows = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    const row = [];
    for (let x = 0; x < GRID_SIZE; x++) {
      row.push(value);
    }
    rows.push(row);
  }
  return rows;
}

function isOnGrid(x, y) {
  return Number.isInteger(x) && Number.isInteger(y) && x >= 0 && x < GRID_SIZE && y >= 0 && y < GRID_SIZE;
}

function canPlace(grid, blocks) {
  for (const block of blocks) {
    if (!isOnGrid(block.x, block.y) || findShipAt(grid, block.x, block.y)) return false;
  }
  return true;
}

export function createRandomBoard(random = Math.random) {
  const grid = { ships: [], shots: emptyRows(Shot.NONE) };

  for (const length of FLEET) {
    let blocks;

    do {
      const x = Math.floor(random() * GRID_SIZE);
      const y = Math.floor(random() * GRID_SIZE);
      const horizontal = random() < 0.5;

      blocks = [];
      for (let i = 0; i < length; i++) {
        if (horizontal) {
          blocks.push({ x: x + i, y: y });
        } else {
          blocks.push({ x: x, y: y + i });
        }
      }
    } while (!canPlace(grid, blocks));

    grid.ships.push({ blocks: blocks });
  }

  return grid;
}

export function findShipAt(grid, x, y) {
  for (const ship of grid.ships) {
    for (const block of ship.blocks) {
      if (block.x === x && block.y === y) return ship;
    }
  }
  return null;
}

export function isValidShot(grid, x, y) {
  return isOnGrid(x, y) && grid.shots[y][x] === Shot.NONE;
}

export function updateBoard(grid, x, y) {
  const newGrid = JSON.parse(JSON.stringify(grid));
  if (!isValidShot(grid, x, y)) return newGrid;

  if (findShipAt(grid, x, y)) {
    newGrid.shots[y][x] = Shot.HIT;
  } else {
    newGrid.shots[y][x] = Shot.MISS;
  }
  return newGrid;
}

export function isShipSunk(grid, ship) {
  for (const block of ship.blocks) {
    if (grid.shots[block.y][block.x] !== Shot.HIT) return false;
  }
  return true;
}

export function isGameComplete(grid) {
  let sunk = 0;
  for (const ship of grid.ships) {
    if (isShipSunk(grid, ship)) sunk++;
  }
  return sunk === FLEET.length;
}
