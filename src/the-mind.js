export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 4;
export const MAX_LEVEL = 3;

export const MindStatus = {
  PLAYING: 'playing',
  LEVEL_CLEARED: 'level_cleared',
  WON: 'won',
  LOST: 'lost'
};

export function dealLevel(level, playerCount, random = Math.random) {
  // make a deck of cards 1 to 100
  const deck = [];
  for (let card = 1; card <= 100; card++) {
    deck.push(card);
  }

  // shuffle it
  deck.sort(() => random() - 0.5);

  // each player takes `level` cards off the top, lowest card first
  const hands = [];
  for (let p = 0; p < playerCount; p++) {
    const hand = deck.splice(0, level);
    hand.sort((a, b) => a - b);
    hands.push(hand);
  }
  return hands;
}

function startLevel(state, level, random) {
  const dealt = dealLevel(level, state.playerIds.length, random);
  const hands = {};
  state.playerIds.forEach((id, i) => {
    hands[id] = dealt[i];
  });
  return { ...state, level: level, hands: hands, pile: [], status: MindStatus.PLAYING };
}

export function createGame(playerIds, random = Math.random) {
  return startLevel({ playerIds: playerIds, lives: playerIds.length }, 1, random);
}

export function nextLevel(state, random = Math.random) {
  return startLevel(state, state.level + 1, random);
}

export function isLevelComplete(state) {
  return state.playerIds.every((id) => state.hands[id].length === 0);
}

export function isGameOver(state) {
  return state.status === MindStatus.WON || state.status === MindStatus.LOST;
}

export function playCard(state, playerId) {
  const next = structuredClone(state);
  if (next.hands[playerId].length === 0) return next;

  const card = next.hands[playerId].shift();
  next.pile.push(card);

  let mistake = false;
  for (const id of next.playerIds) {
    if (next.hands[id].some((held) => held < card)) mistake = true;
    next.hands[id] = next.hands[id].filter((held) => held > card);
  }
  if (mistake) next.lives -= 1;

  if (next.lives === 0) {
    next.status = MindStatus.LOST;
  } else if (isLevelComplete(next)) {
    next.status = next.level === MAX_LEVEL ? MindStatus.WON : MindStatus.LEVEL_CLEARED;
  }
  return next;
}

// What one player may see: their own hand, but only card counts for everyone else.
export function getPlayerView(state, playerId) {
  return {
    level: state.level,
    maxLevel: MAX_LEVEL,
    lives: state.lives,
    status: state.status,
    pile: state.pile,
    players: state.playerIds.map((id) => ({ id: id, cardCount: state.hands[id].length })),
    hand: state.hands[playerId]
  };
}
