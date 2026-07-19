import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export default function MainLayout() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-container">
          <Link to="/" className="brand-logo">
            <span className="logo-icon">🔥</span>
            <span className="logo-text">ANTIGRAVITY GAMES</span>
          </Link>
          <nav className="header-nav">
            <Link to="/" className="nav-link">Trang chủ</Link>
            <Link to="/games" className="nav-link">Trò chơi</Link>
            <Link to="/about" className="nav-link">Giới thiệu</Link>
          </nav>
          <div className="header-actions">
            <button className="btn-primary">Đăng nhập</button>
          </div>
        </div>
      </header>

      <main className="app-content">
        <Outlet />
      </main>

      <footer className="app-footer">
        <div className="footer-container">
          <p>&copy; 2026 Antigravity Games. Nền tảng Board Game chuẩn Production.</p>
        </div>
      </footer>
    </div>
  );
}
