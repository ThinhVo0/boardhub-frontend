export interface CardType {
  id: string;
  type: string;
}

export interface PlayerType {
  id: string;
  name: string;
  bot: boolean;
  status: string;
  hand?: CardType[];
  pendingTurns?: number;
}

export interface GameStateType {
  roomId: string;
  players: PlayerType[];
  currentPlayerIndex: number;
  drawPile: { id: string }[];
  discardPile: CardType[];
  phase: string;
  winner?: string | null;
  pendingAction?: any;
}

export interface GameEventType {
  type: string;
  message?: string;
}

export interface PrivateEventType {
  type: string;
  message?: string;
  payload?: CardType[];
}
