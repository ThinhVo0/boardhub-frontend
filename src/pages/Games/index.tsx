import React from 'react';
import { Link } from 'react-router-dom';

export default function Games() {
  const gamesList = [
    {
      id: 'exploding-kittens',
      title: 'Exploding Kittens',
      category: 'Card Game',
      players: '2-5 Players',
      icon: '🐱',
      active: true,
    },
    {
      id: 'uno',
      title: 'Uno',
      category: 'Card Game',
      players: '2-10 Players',
      icon: '🃏',
      active: false,
    },
    {
      id: 'werewolf',
      title: 'Werewolf',
      category: 'Social Deduction',
      players: '6-18 Players',
      icon: '🐺',
      active: false,
    },
    {
      id: 'monopoly',
      title: 'Monopoly',
      category: 'Board Game',
      players: '2-6 Players',
      icon: '🎲',
      active: false,
    },
  ];

  return (
    <div className="games-page-container">
      <div className="page-header">
        <h1>Chọn Trò Chơi</h1>
        <p>Chọn một trò chơi bên dưới để tham gia sảnh chờ hoặc tạo phòng mới.</p>
      </div>

      <div className="games-list-grid">
        {gamesList.map((game) => (
          <div key={game.id} className={`game-list-card ${!game.active ? 'disabled' : ''}`}>
            <span className="game-list-icon">{game.icon}</span>
            <div className="game-list-info">
              <span className="game-category">{game.category}</span>
              <h2>{game.title}</h2>
              <span className="game-players">{game.players}</span>
            </div>
            <div className="game-list-action">
              {game.active ? (
                <Link to={`/games/${game.id}`} className="btn-play">
                  Chọn game
                </Link>
              ) : (
                <button className="btn-disabled" disabled>
                  Chưa mở
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
