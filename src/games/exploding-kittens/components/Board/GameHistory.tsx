import React from 'react';
import CardTile from '../Card/CardTile';
import { CardType, GameEventType } from '../../types';

interface GameHistoryProps {
  lastPlayedCards: CardType[];
  events: GameEventType[];
}

export default function GameHistory({ lastPlayedCards, events }: GameHistoryProps) {
  return (
    <div className="history" style={{ marginTop: 0 }}>
      <h2>Lịch sử bàn chơi</h2>
      <div className="lastCards">
        {lastPlayedCards?.length ? lastPlayedCards.map((card) => (
          <CardTile key={card.id} card={card} compact />
        )) : <span className="muted">Chưa có lá bài nào được đánh</span>}
      </div>
      <ul>
        {events.map((event, index) => (
          <li key={`${event.type}-${index}`}>{event.message || event.type}</li>
        ))}
      </ul>
    </div>
  );
}
