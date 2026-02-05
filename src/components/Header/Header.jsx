import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header__content">
        <div className="header__logo">DailyNews</div>
        <nav className="header__nav">
          <a href="#" className="header__link">Главная</a>
          <a href="#" className="header__link">Блог</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;