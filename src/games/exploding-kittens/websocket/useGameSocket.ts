import { useEffect, useRef, useState } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { GameStateType, GameEventType, PrivateEventType, PlayerType } from '../types';

interface UseGameSocketProps {
  roomId: string;
  playerId: string;
  playerName: string;
  triggerDrawAnimation: (playerId: string, nextPlayers: PlayerType[]) => void;
  triggerPlayAnimation: (playerId: string, nextPlayers: PlayerType[], cardType: string | null) => void;
  triggerStealAnimation: (targetId: string, actorId: string) => void;
  onEventReceived?: (event: GameEventType) => void;
}

export function useGameSocket({
  roomId,
  playerId,
  playerName,
  triggerDrawAnimation,
  triggerPlayAnimation,
  triggerStealAnimation,
  onEventReceived
}: UseGameSocketProps) {
  const [connected, setConnected] = useState(false);
  const [state, setState] = useState<GameStateType | null>(null);
  const [events, setEvents] = useState<GameEventType[]>([]);
  const [privateEvents, setPrivateEvents] = useState<PrivateEventType[]>([]);
  const stompRef = useRef<Client | null>(null);

  useEffect(() => {
    return () => {
      stompRef.current?.deactivate();
    };
  }, []);

  function appendEvent(event: GameEventType) {
    setEvents((items) => [event, ...items].slice(0, 10));
    if (onEventReceived) {
      onEventReceived(event);
    }
  }

  function appendPrivateEvent(event: PrivateEventType) {
    setPrivateEvents((items) => [event, ...items].slice(0, 4));
  }

  function connectAndJoin() {
    if (!roomId.trim() || !playerName.trim()) {
      return;
    }

    const client = new Client({
      webSocketFactory: () => new SockJS('http://127.0.0.1:8080/ws'),
      reconnectDelay: 2500,
      debug: () => {},
      onConnect: () => {
        setConnected(true);
        client.subscribe(`/topic/rooms/${roomId}/state`, (message) => {
          const newState = JSON.parse(message.body) as GameStateType;
          setState((prev) => {
            const wasMyTurn = prev?.phase === 'ACTION_PHASE' && prev?.players?.[prev?.currentPlayerIndex]?.id === playerId;
            const isMyTurn = newState?.phase === 'ACTION_PHASE' && newState?.players?.[newState?.currentPlayerIndex]?.id === playerId;
            if (wasMyTurn && !isMyTurn) {
              setPrivateEvents([]);
            }

            if (prev && newState && newState.drawPile.length < prev.drawPile.length) {
              const activePlayer = prev.players[prev.currentPlayerIndex];
              if (activePlayer) {
                triggerDrawAnimation(activePlayer.id, newState.players);
              }
            }
            return newState;
          });
        });
        client.subscribe(`/topic/rooms/${roomId}/events`, (message) => {
          const ev = JSON.parse(message.body) as GameEventType;
          appendEvent(ev);

          // Detect Play Card Event
          if (ev.type === 'CARD_PLAYED' || ev.type === 'BOT_ACTION' || ev.type === 'BOT_NOPE') {
            setState((currentState) => {
              if (currentState && currentState.players) {
                const actor = currentState.players.find((p) => ev.message?.startsWith(p.name));
                if (actor) {
                  let cardType: string | null = null;
                  const msg = ev.message || '';
                  if (msg.includes("Gỡ Bom")) cardType = "DEFUSE";
                  else if (msg.includes("Mèo Nổ")) cardType = "EXPLODING_KITTEN";
                  else if (msg.includes("Bỏ Lượt") || msg.includes("Skip") || msg.includes("Qua Lượt")) cardType = "SKIP";
                  else if (msg.includes("Tấn Công")) cardType = "ATTACK";
                  else if (msg.includes("Xin Bài")) cardType = "FAVOR";
                  else if (msg.includes("Xáo Bài")) cardType = "SHUFFLE";
                  else if (msg.includes("Xem Tương Lai")) cardType = "SEE_THE_FUTURE";
                  else if (msg.includes("Phủ Nhận") || msg.includes("Nope")) cardType = "NOPE";
                  else if (msg.includes("Mèo Tacocat") || msg.includes("Tacocat")) cardType = "TACOCAT";
                  else if (msg.includes("Mèo Râu")) cardType = "BEARD_CAT";
                  else if (msg.includes("Mèo Dưa Hấu")) cardType = "CATTERMELON";
                  else if (msg.includes("Mèo Khoai Tây")) cardType = "HAIRY_POTATO_CAT";

                  triggerPlayAnimation(actor.id, currentState.players, cardType);
                }
              }
              return currentState;
            });
          }

          // Detect Steals / Favors Target Connection Animations
          if (
            ev.type === 'CARD_PLAYED' || 
            ev.type === 'BOT_ACTION' || 
            ev.type === 'BOT_NOPE' || 
            ev.type === 'FAVOR_RESOLVED' || 
            ev.type === 'CARD_RESOLVED'
          ) {
            setState((currentState) => {
              if (currentState && currentState.players) {
                const players = currentState.players;
                const msg = ev.message || '';

                // Case 1: Steal via cat pairs
                if (msg.includes(" đã ăn trộm 1 lá bài ngẫu nhiên từ ")) {
                  const parts = msg.split(" đã ăn trộm 1 lá bài ngẫu nhiên từ ");
                  const actorName = parts[0];
                  const targetName = parts[1].replace(".", "").trim();
                  const actor = players.find((p) => p.name === actorName);
                  const target = players.find((p) => p.name === targetName);
                  if (actor && target) {
                    triggerStealAnimation(target.id, actor.id);
                  }
                }

                // Case 2: Favor card given
                else if (msg.includes(" đã đưa 1 lá bài cho ")) {
                  const parts = msg.split(" đã đưa 1 lá bài cho ");
                  const giverName = parts[0];
                  const receiverName = parts[1].replace(".", "").trim();
                  const giver = players.find((p) => p.name === giverName);
                  const receiver = players.find((p) => p.name === receiverName);
                  if (giver && receiver) {
                    triggerStealAnimation(giver.id, receiver.id);
                  }
                }

                // Case 3: Favor request initiated
                else if (msg.includes(" đã yêu cầu ") && msg.includes(" cho 1 lá bài")) {
                  const parts = msg.split(" đã yêu cầu ");
                  const actorName = parts[0];
                  const targetName = msg.substring(msg.indexOf(" đã yêu cầu ") + 12, msg.indexOf(" cho 1 lá bài")).trim();
                  const actor = players.find((p) => p.name === actorName);
                  const target = players.find((p) => p.name === targetName);
                  if (actor && target) {
                    triggerStealAnimation(actor.id, target.id);
                  }
                }
              }
              return currentState;
            });
          }
        });
        client.subscribe(`/topic/rooms/${roomId}/players/${playerId}`, (message) => {
          appendPrivateEvent(JSON.parse(message.body) as PrivateEventType);
        });
        client.subscribe('/topic/errors', (message) => {
          appendEvent(JSON.parse(message.body) as GameEventType);
        });
        client.publish({
          destination: '/app/rooms/join',
          body: JSON.stringify({ roomId, playerId, playerName }),
        });
      },
      onDisconnect: () => setConnected(false),
      onStompError: () => setConnected(false),
    });

    stompRef.current?.deactivate();
    stompRef.current = client;
    client.activate();
  }

  function publish(destination: string, body: any) {
    stompRef.current?.publish({
      destination,
      body: JSON.stringify(body),
    });
  }

  function disconnect() {
    setState(null);
    setEvents([]);
    setPrivateEvents([]);
    stompRef.current?.deactivate();
    setConnected(false);
  }

  return {
    connected,
    state,
    events,
    privateEvents,
    setPrivateEvents,
    connectAndJoin,
    publish,
    disconnect
  };
}
