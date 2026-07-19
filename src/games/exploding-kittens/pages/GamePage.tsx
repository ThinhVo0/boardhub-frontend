import React, { useEffect, useMemo, useState } from 'react';
import { Bomb } from 'lucide-react';
import { useGameSocket } from '../websocket/useGameSocket';
import CardTile, { CARD_META } from '../components/Card/CardTile';
import CardIllustration from '../components/Card/CardIllustration';
import PlayerAvatar from '../components/Player/PlayerAvatar';
import GameHistory from '../components/Board/GameHistory';
import GameTimer from '../components/Timer/GameTimer';
import PrivateEvent from '../components/Board/PrivateEvent';
import { PlayerType, CardType } from '../types';

function createPlayerId(): string {
  const existing = localStorage.getItem('explodingKittensPlayerId');
  if (existing) {
    return existing;
  }
  const id = crypto.randomUUID();
  localStorage.setItem('explodingKittensPlayerId', id);
  return id;
}

interface AnimatingCard {
  playerId: string;
  isMe: boolean;
  opponentIndex: number;
  key: number;
}

interface AnimatingPlayCard {
  playerId: string;
  isMe: boolean;
  opponentIndex: number;
  cardType: string | null;
  key: number;
}

interface AnimatingStealCard {
  srcId: string;
  dstId: string;
  key: number;
}

export default function GamePage() {
  const [roomId, setRoomId] = useState('demo-room');
  const [playerName, setPlayerName] = useState('');
  const [playerId] = useState<string>(createPlayerId);
  const [selectedCardIds, setSelectedCardIds] = useState<string[]>([]);
  const [targetPlayerId, setTargetPlayerId] = useState<string>('');
  const [bombIndex, setBombIndex] = useState<number>(0);
  const [animatingCard, setAnimatingCard] = useState<AnimatingCard | null>(null);
  const [animatingPlayCard, setAnimatingPlayCard] = useState<AnimatingPlayCard | null>(null);
  const [animatingStealCard, setAnimatingStealCard] = useState<AnimatingStealCard | null>(null);
  const [localSelectingTarget, setLocalSelectingTarget] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);

  function triggerDrawAnimation(drawingPlayerId: string, currentPlayers: PlayerType[]) {
    const isMe = drawingPlayerId === playerId;
    const otherPlayers = currentPlayers.filter((p) => p.id !== playerId);
    const opponentIndex = otherPlayers.findIndex((p) => p.id === drawingPlayerId);
    setAnimatingCard({
      playerId: drawingPlayerId,
      isMe,
      opponentIndex,
      key: Date.now(),
    });
    setTimeout(() => setAnimatingCard(null), 750);
  }

  function triggerPlayAnimation(actorId: string, currentPlayers: PlayerType[], cardType: string | null) {
    const isMe = actorId === playerId;
    const otherPlayers = currentPlayers.filter((p) => p.id !== playerId);
    const opponentIndex = otherPlayers.findIndex((p) => p.id === actorId);
    setAnimatingPlayCard({
      playerId: actorId,
      isMe,
      opponentIndex,
      cardType,
      key: Date.now(),
    });
    setTimeout(() => setAnimatingPlayCard(null), 750);

    if (cardType === 'SHUFFLE') {
      setIsShuffling(true);
      setTimeout(() => setIsShuffling(false), 1200);
    }
  }

  function triggerStealAnimation(srcId: string, dstId: string) {
    setAnimatingStealCard({
      srcId,
      dstId,
      key: Date.now(),
    });
    setTimeout(() => setAnimatingStealCard(null), 800);
  }

  // Bind WebSocket client custom hook
  const {
    connected,
    state,
    events,
    privateEvents,
    setPrivateEvents,
    connectAndJoin: connectAndJoinSocket,
    publish,
    disconnect
  } = useGameSocket({
    roomId,
    playerId,
    playerName,
    triggerDrawAnimation,
    triggerPlayAnimation,
    triggerStealAnimation
  });

  const me = useMemo(
    () => state?.players?.find((player) => player.id === playerId),
    [state, playerId],
  );
  const currentPlayer = state?.players?.[state?.currentPlayerIndex];
  const opponents = state?.players?.filter((player) => player.id !== playerId) ?? [];
  const selectedCards = me?.hand?.filter((card) => selectedCardIds.includes(card.id)) ?? [];

  const myTurn = state?.phase === 'ACTION_PHASE' && currentPlayer?.id === playerId;
  const waitingForNope = state?.phase === 'WAITING_FOR_NOPE';
  const defusing = state?.phase === 'WAITING_FOR_BOMB_INSERTION' && state?.pendingAction?.actorId === playerId;
  const favorToGive = state?.phase === 'WAITING_FOR_FAVOR_CARD' && state?.pendingAction?.targetPlayerId === playerId;
  const nopeCard = me?.hand?.find((card) => card.type === 'NOPE');
  const canDraw = myTurn && !selectedCardIds.length && !localSelectingTarget;
  const canStart = connected && state?.phase === 'WAITING_FOR_PLAYERS' && (state?.players?.length ?? 0) >= 2;
  const canStartWithBots = connected && state?.phase === 'WAITING_FOR_PLAYERS' && (state?.players?.length ?? 0) >= 1;
  const requiresTarget = selectedCards.length === 1
    ? selectedCards[0].type === 'FAVOR'
    : selectedCards.length === 2 && selectedCards.every((card) => card.type === selectedCards[0].type && card.type.includes('CAT'));
  const canPlay = myTurn && selectedCards.length > 0;

  // Update interval for WAITING_FOR_NOPE 5s timer
  useEffect(() => {
    const pendingAction = state?.pendingAction;
    let interval: any;
    if (state?.phase === 'WAITING_FOR_NOPE' && pendingAction?.expiresAt) {
      const expiresAtMs = new Date(pendingAction.expiresAt).getTime();
      interval = setInterval(() => {
        const remaining = (expiresAtMs - Date.now()) / 1000;
        setTimeLeft(Math.max(0, remaining));
      }, 50);
    } else {
      setTimeLeft(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [state?.phase, state?.pendingAction?.expiresAt]);

  function connectAndJoin(event: React.FormEvent) {
    event.preventDefault();
    connectAndJoinSocket();
  }

  function startGame() {
    publish('/app/rooms/start', { roomId, botCount: 0 });
  }

  function startGameWithBots() {
    publish('/app/rooms/start', { roomId, botCount: 3 });
  }

  function toggleCard(cardId: string) {
    setSelectedCardIds((ids) => (
      ids.includes(cardId) ? ids.filter((id) => id !== cardId) : [...ids, cardId]
    ));
  }

  function playSelectedCards() {
    // If the card played requires targeting a player first, enter local target selection phase!
    if (requiresTarget && !targetPlayerId) {
      setLocalSelectingTarget(true);
      return;
    }

    publish('/app/cards/play', {
      roomId,
      playerId,
      cardIds: selectedCardIds,
      targetPlayerId: targetPlayerId || null,
    });
    setSelectedCardIds([]);
    setTargetPlayerId('');
    setLocalSelectingTarget(false);
    setPrivateEvents([]); // Clear preview
  }

  function drawCard() {
    publish('/app/cards/draw', { roomId, playerId });
    setPrivateEvents([]); // Clear preview
  }

  function playNope() {
    if (!nopeCard) {
      return;
    }
    publish('/app/cards/play', {
      roomId,
      playerId,
      cardIds: [nopeCard.id],
      targetPlayerId: null,
    });
  }

  function insertBomb() {
    publish('/app/cards/insert-bomb', {
      roomId,
      playerId,
      index: Number(bombIndex),
    });
  }

  function giveFavor(cardId: string) {
    publish('/app/cards/give-favor', { roomId, playerId, cardId });
  }

  function leaveRoom() {
    disconnect();
    setSelectedCardIds([]);
    setTargetPlayerId('');
    setLocalSelectingTarget(false);
  }

  function getPlayerCoords(playerIdVal: string, currentPlayers: PlayerType[]) {
    if (playerIdVal === playerId) {
      return { top: '92%', left: '8%' };
    }
    const otherPlayers = currentPlayers.filter((p) => p.id !== playerId);
    const idx = otherPlayers.findIndex((p) => p.id === playerIdVal);
    if (idx === 0) return { top: '15%', left: '20%' };
    if (idx === 1) return { top: '15%', left: '40%' };
    if (idx === 2) return { top: '15%', left: '60%' };
    if (idx === 3) return { top: '15%', left: '80%' };
    return { top: '50%', left: '50%' };
  }

  const pendingActionActorId = (state as any)?.pendingAction?.actorId;
  const pendingActionTargetPlayerId = (state as any)?.pendingAction?.targetPlayerId;

  return (
    <div className="gamePageContainer">
      <section className="topBar">
        <div>
          <p className="eyebrow">Trò chơi board game</p>
          <h1>Exploding Kittens (Mèo Nổ)</h1>
        </div>
        <form className="joinForm" onSubmit={connectAndJoin}>
          <input value={roomId} onChange={(event) => setRoomId(event.target.value)} placeholder="Tên phòng" />
          <input value={playerName} onChange={(event) => setPlayerName(event.target.value)} placeholder="Tên của bạn" />
          <button type="submit">{connected ? 'Kết nối lại' : 'Tham gia'}</button>
          {connected && (
            <button type="button" className="leaveButton" onClick={leaveRoom}>
              Rời phòng
            </button>
          )}
        </form>
      </section>

      <section className="gameGrid">
        <section className="board">
          {/* Circular/wood table top row: Bots */}
          <div className="opponentsRow">
            {opponents.map((player) => {
              const isTargeted = 
                (localSelectingTarget && targetPlayerId === player.id) ||
                (state?.phase === 'WAITING_FOR_NOPE' && pendingActionTargetPlayerId === player.id) ||
                (state?.phase === 'WAITING_FOR_FAVOR_CARD' && pendingActionTargetPlayerId === player.id);

              const activeTurn = currentPlayer?.id === player.id;

              return (
                <button
                  key={player.id}
                  className={`opponentSeat ${targetPlayerId === player.id ? 'selectedTarget' : ''} ${activeTurn ? 'activeTurn' : ''}`}
                  disabled={player.status === 'DEAD' || player.status === 'WINNER' || (!localSelectingTarget && state?.phase === 'ACTION_PHASE' && currentPlayer?.id !== playerId)}
                  onClick={() => {
                    if (localSelectingTarget) {
                      publish('/app/cards/play', {
                        roomId,
                        playerId,
                        cardIds: selectedCardIds,
                        targetPlayerId: player.id,
                      });
                      setSelectedCardIds([]);
                      setTargetPlayerId('');
                      setLocalSelectingTarget(false);
                      setPrivateEvents([]);
                    } else {
                      setTargetPlayerId(player.id);
                    }
                  }}
                >
                  <div className="avatarWrapper">
                    <PlayerAvatar name={player.name} isBot={player.bot} status={player.status} />
                    {player.status === 'DEAD' && <div className="deadOverlay">LOẠI</div>}
                    {player.status === 'WINNER' && <div className="winnerOverlay">THẮNG</div>}
                    
                    {/* Visual target pointer hand */}
                    {isTargeted && <div className="pointingHand">👇</div>}
                  </div>
                  <span className="opponentName">
                    <strong>{player.name}</strong>
                  </span>

                  {/* Overlapping tiny card fan */}
                  <div className="opponentHand">
                    {Array.from({ length: Math.min(player.hand?.length ?? 0, 5) }).map((_, cIdx) => (
                      <div 
                        key={cIdx} 
                        className="tinyCardBack" 
                        style={{ 
                          transform: `rotate(${(cIdx - (Math.min(player.hand?.length ?? 0, 5) - 1) / 2) * 12}deg) translateX(${(cIdx - (Math.min(player.hand?.length ?? 0, 5) - 1) / 2) * 6}px)`,
                          zIndex: cIdx
                        }}
                      />
                    ))}
                  </div>
                  <span className="cardCountLabel">{player.hand?.length ?? 0} lá</span>
                  {(player.pendingTurns ?? 0) > 1 && (
                    <span className="turnsBadge">{player.pendingTurns} lượt</span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="tableCenter">
            {/* Draw pile */}
            <div 
              className={`deckStack ${canDraw ? 'interactive' : ''} ${isShuffling ? 'shuffling' : ''}`} 
              onClick={canDraw ? drawCard : undefined}
              title={canDraw ? "Click để rút bài!" : `Chồng bài rút (${state?.drawPile?.length ?? 0} lá)`}
            >
              {isShuffling && (
                <>
                  <div className="shuffle-card shuffle-card-1"></div>
                  <div className="shuffle-card shuffle-card-2"></div>
                  <div className="shuffle-card shuffle-card-3"></div>
                </>
              )}
              <div className="deckCardBack shadow-stack">
                <div className="pattern">
                  <Bomb size={36} className="bombIcon" />
                </div>
                <span className="cardCount">{state?.drawPile?.length ?? 0}</span>
                <span className="deckLabel">CỌC BÀI RÚT</span>
              </div>
            </div>

            {/* Discard pile */}
            <div className="discardSlot">
              {state?.discardPile?.length ? (
                <div className="discardStack">
                  <CardTile card={state.discardPile[state.discardPile.length - 1]} />
                  <span className="discardCountBadge">{state.discardPile.length} lá bài đã dùng</span>
                </div>
              ) : (
                <div className="emptyDiscardSlot">
                  <span className="discardPlaceholder">VỨT BÀI VÀO ĐÂY</span>
                </div>
              )}
            </div>
          </div>

          {/* Top-Right Corner Timer Icon Pill */}
          {waitingForNope && (
            <GameTimer timeLeft={timeLeft} />
          )}

          {/* Draw Card flying animation component */}
          {animatingCard && (
            <div 
              key={animatingCard.key} 
              className={`flyingCard ${
                animatingCard.isMe 
                  ? 'fly-to-me' 
                  : `fly-to-opponent-${animatingCard.opponentIndex}`
              }`}
            >
              <div className="flyingCardInner" />
            </div>
          )}

          {/* Play Card flying animation component */}
          {animatingPlayCard && state && (
            <div 
              key={animatingPlayCard.key} 
              className={`flyingCard ${
                animatingPlayCard.isMe 
                  ? 'fly-from-me' 
                  : `fly-from-opponent-${animatingPlayCard.opponentIndex}`
              }`}
            >
              {animatingPlayCard.cardType ? (
                <div className={`flyingCardInner face-up ${CARD_META[animatingPlayCard.cardType]?.tone}`}>
                  <span className="flyingCardLabel">{CARD_META[animatingPlayCard.cardType]?.label}</span>
                  <div className="flyingCardArt">
                    <CardIllustration type={animatingPlayCard.cardType} />
                  </div>
                </div>
              ) : (
                <div className="flyingCardInner" />
              )}
            </div>
          )}

          {/* Steal / Favor Target Path flying animation component */}
          {animatingStealCard && state && (
            <div 
              key={animatingStealCard.key} 
              className="stealingCard"
              style={{
                '--src-top': getPlayerCoords(animatingStealCard.srcId, state.players).top,
                '--src-left': getPlayerCoords(animatingStealCard.srcId, state.players).left,
                '--dst-top': getPlayerCoords(animatingStealCard.dstId, state.players).top,
                '--dst-left': getPlayerCoords(animatingStealCard.dstId, state.players).left,
              } as React.CSSProperties}
            >
              <div className="flyingCardInner" />
            </div>
          )}

          {localSelectingTarget && (
            <div className="bannerPrompt">
              👉 Hãy chọn một đối thủ ở phía trên để cướp / xin bài!
            </div>
          )}

          <div className="actionStrip">
            <button disabled={!canStart} onClick={startGame}>Bắt đầu Game</button>
            <button disabled={!canStartWithBots} onClick={startGameWithBots}>Chơi với 3 Bot</button>
            <button disabled={!canPlay} onClick={playSelectedCards}>
              {requiresTarget && !targetPlayerId ? 'Chọn mục tiêu & Đánh' : 'Đánh các lá đã chọn'}
            </button>
            <button disabled={!canDraw} onClick={drawCard}>Rút bài</button>
            <button disabled={!waitingForNope || !nopeCard} onClick={playNope}>Phủ Nhận (Nope)</button>
          </div>

          {defusing && (
            <div className="urgentBox">
              <strong>Đang gỡ bom!</strong>
              <span>Chọn vị trí đặt lại Mèo Nổ vào chồng bài:</span>
              <input
                type="number"
                min="0"
                max={state?.drawPile?.length ?? 0}
                value={bombIndex}
                onChange={(event) => setBombIndex(Number(event.target.value))}
              />
              <button onClick={insertBomb}>Đặt lại Mèo Nổ</button>
            </div>
          )}

          {favorToGive && (
            <div className="urgentBox">
              <strong>Yêu cầu cho bài</strong>
              <span>Chọn 1 lá bài trong tay để cho:</span>
              <div className="miniHand">
                {me?.hand?.map((card) => (
                  <button key={card.id} onClick={() => giveFavor(card.id)}>
                    {CARD_META[card.type]?.label ?? card.type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {privateEvents.length > 0 && (
            <div className="privateFeed">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', borderBottom: '1px solid #b2ebf2', paddingBottom: '6px' }}>
                <strong style={{ color: '#00838f', fontSize: '13px' }}>KẾT QUẢ TIÊN TRI (XEM TRƯỚC)</strong>
                <button 
                  onClick={() => setPrivateEvents([])}
                  style={{
                    background: '#e0f7fa',
                    color: '#00838f',
                    border: '1px solid #b2ebf2',
                    borderRadius: '4px',
                    padding: '2px 8px',
                    fontSize: '11px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  Đóng
                </button>
              </div>
              {privateEvents.map((event, index) => (
                <PrivateEvent key={`${event.type}-${index}`} event={event} />
              ))}
            </div>
          )}
        </section>

        <aside className="panel turnPanel">
          <GameHistory lastPlayedCards={(state as any)?.lastPlayedCards ?? []} events={events} />
        </aside>
      </section>

      <section className="handArea">
        <div className="handLayout">
          {me && (
            <div className={`mySeat ${myTurn ? 'activeTurn' : ''} ${me.status === 'DEAD' ? 'dead' : ''}`}>
              <div className="avatarWrapper">
                <PlayerAvatar name={me.name} isBot={false} status={me.status} />
                {me.status === 'DEAD' && <div className="deadOverlay">LOẠI</div>}
                {me.status === 'WINNER' && <div className="winnerOverlay">THẮNG</div>}
              </div>
              <span className="opponentName">
                <strong>{me.name} (Bạn)</strong>
              </span>
              {(me.pendingTurns ?? 0) > 1 && (
                <span className="turnsBadge myTurns">{me.pendingTurns} lượt</span>
              )}
            </div>
          )}
          <div className="myHandSection">
            <div className="panelHeader">
              <h2>Bài trên tay bạn</h2>
              <span className="muted">{me?.hand?.length ?? 0} lá</span>
            </div>
            <div className="handGrid">
              {me?.hand?.map((card) => (
                <button
                  key={card.id}
                  className={`cardButton ${selectedCardIds.includes(card.id) ? 'selectedCard' : ''}`}
                  onClick={() => toggleCard(card.id)}
                >
                  <CardTile card={card} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
