import React from 'react';

export default function About() {
  return (
    <div className="about-page-container">
      <div className="page-header">
        <h1>Giới Thiệu</h1>
        <p>Tìm hiểu thêm về nền tảng game của chúng tôi.</p>
      </div>

      <section className="about-content">
        <h2>Antigravity Board Game Platform</h2>
        <p>
          Dự án được xây dựng với mục tiêu cung cấp một sân chơi board game trực tuyến đỉnh cao,
          sử dụng các công nghệ hiện đại hàng đầu như Spring Boot (Backend) và React + TypeScript + Vite (Frontend).
        </p>
        <p>
          Với kiến trúc Modular Monolith chuẩn production ở Backend, chúng tôi có thể dễ dàng mở rộng và tích hợp thêm nhiều trò chơi mới như Uno, Werewolf, Monopoly một cách nhanh chóng mà không làm ảnh hưởng đến các trò chơi đang chạy.
        </p>
        <h3>Công nghệ sử dụng:</h3>
        <ul>
          <li><strong>Frontend:</strong> React 18, TypeScript, Vite, React Router 6, StompJS/SockJS.</li>
          <li><strong>Backend:</strong> Spring Boot, Spring WebSocket, Maven, Java 17+.</li>
        </ul>
      </section>
    </div>
  );
}
