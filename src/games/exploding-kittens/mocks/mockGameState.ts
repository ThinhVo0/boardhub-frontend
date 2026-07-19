import { CardType, PlayerType, GameStateType } from '../types';

export const mockCards: CardType[] = [
  {
    id: 'card-defuse-1',
    type: 'DEFUSE',
  },
  {
    id: 'card-attack-1',
    type: 'ATTACK',
  },
  {
    id: 'card-nope-1',
    type: 'NOPE',
  },
  {
    id: 'card-future-1',
    type: 'SEE_THE_FUTURE',
  },
  {
    id: 'card-tacocat-1',
    type: 'TACOCAT',
  },
  {
    id: 'card-tacocat-2',
    type: 'TACOCAT',
  },
];

export const mockPlayers: PlayerType[] = [
  {
    id: 'player-you',
    name: 'You',
    bot: false,
    status: 'CONNECTED',
    hand: mockCards,
  },
  {
    id: 'player-minh',
    name: 'Minh',
    bot: true,
    status: 'CONNECTED',
    hand: Array.from({ length: 6 }, (_, i) => ({ id: `bot-card-minh-${i}`, type: 'DEFUSE' })),
  },
  {
    id: 'player-lan',
    name: 'Lan',
    bot: true,
    status: 'CONNECTED',
    hand: Array.from({ length: 4 }, (_, i) => ({ id: `bot-card-lan-${i}`, type: 'DEFUSE' })),
  },
  {
    id: 'player-khoa',
    name: 'Khoa',
    bot: true,
    status: 'DEAD',
    hand: [],
  },
];

export const mockGameState: GameStateType = {
  roomId: 'demo-room',
  phase: 'ACTION_PHASE',
  currentPlayerIndex: 0,
  drawPile: Array.from({ length: 31 }, (_, i) => ({ id: `draw-${i}` })),
  discardPile: [
    {
      id: 'discard-skip-1',
      type: 'SKIP',
    },
    {
      id: 'discard-attack-1',
      type: 'ATTACK',
    },
  ],
  players: mockPlayers,
};
