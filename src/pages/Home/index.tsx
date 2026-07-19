import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const featuredGames = [
    {
      id: 'exploding-kittens',
      title: 'Exploding Kittens',
      desc: 'Trò chơi mèo nổ đầy kịch tính, chiến thuật và may rủi. Hãy cố gắng sống sót!',
      icon: '🐱💥',
      status: 'Đang hoạt động',
      path: '/games/exploding-kittens',
    },
    {
      id: 'uno',
      title: 'Uno Classic',
      desc: 'Trò chơi bài Uno quen thuộc với những cú lật kèo ngoạn mục từ lá +4.',
      icon: '🃏🌈',
      status: 'Sắp ra mắt',
      path: '#',
    },
    {
      id: 'werewolf',
      title: 'Werewolf (Ma Sói)',
      desc: 'Tìm ra ẩn số ma sói trong đêm tối hoặc thuyết phục dân làng loại bỏ nghi phạm.',
      icon: '🐺🌕',
      status: 'Sắp ra mắt',
      path: '#',
    },
    {
      id: 'monopoly',
      title: 'Monopoly (Cờ Tỷ Phú)',
      desc: 'Mua đất, xây nhà, thu phí và đẩy đối thủ vào cảnh phá sản để trở thành tỷ phú.',
      icon: '🎩🏢',
      status: 'Sắp ra mắt',
      path: '#',
    },
  ];

  return (
    <div className="home-container">
      <section className="hero-section">
        <h1 className="hero-title">Nền Tảng Chơi Game Cực Đỉnh</h1>
        <p className="hero-subtitle">
          Khám phá thế giới board game trực tuyến với giao diện hiện đại, kết nối thời gian thực siêu mượt mà.
        </p>
        <div className="hero-cta">
          <Link to="/games" className="btn-hero-primary">Chơi Ngay</Link>
          <Link to="/about" className="btn-hero-secondary">Tìm hiểu thêm</Link>
        </div>
      </section>

      <section className="games-section">
        <h2 className="section-title">Các Trò Chơi Nổi Bật</h2>
        <div className="games-grid">
          {featuredGames.map((game) => (
            <div key={game.id} className="game-card">
              <div className="game-card-icon">{game.icon}</div>
              <h3 className="game-card-title">{game.title}</h3>
              <p className="game-card-desc">{game.desc}</p>
              <div className="game-card-footer">
                <span className={`game-status ${game.status === 'Đang hoạt động' ? 'active' : 'upcoming'}`}>
                  {game.status}
                </span>
                {game.status === 'Đang hoạt động' ? (
                  <Link to={game.path} className="game-play-btn">Vào chơi ➔</Link>
                ) : (
                  <span className="game-lock-btn">Khóa 🔒</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
