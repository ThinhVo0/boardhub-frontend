import React from 'react';
import CardTile from '../Card/CardTile';
import { PrivateEventType } from '../../types';

interface PrivateEventProps {
  event: PrivateEventType;
}

export default function PrivateEvent({ event }: PrivateEventProps) {
  if (event.type === 'SEE_THE_FUTURE') {
    return (
      <div className="privateCard" style={{ border: 0, padding: 0, background: 'transparent' }}>
        <div className="lastCards" style={{ marginTop: '4px' }}>
          {event.payload?.map((card) => <CardTile key={card.id} card={card} compact />)}
        </div>
      </div>
    );
  }

  return (
    <div className="privateCard">
      <strong>Sự kiện riêng ({event.type})</strong>
      <span>{event.message}</span>
    </div>
  );
}
