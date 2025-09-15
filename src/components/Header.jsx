import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';
import './Header.css';

const Header = ({ toggleMusic, isMusicPlaying, playMetallicSound, playGunSound }) => {
  const scrollToSection = (sectionClass) => {
    const section = document.querySelector(`.${sectionClass}`);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    scrollToSection('first-section');
  };

  const handleAptosClick = (e) => {
    e.preventDefault();
    scrollToSection('aptos-section');
  };

  const handleDanceClick = (e) => {
    e.preventDefault();
    scrollToSection('dance-section');
  };

  const handleWorkClick = (e) => {
    e.preventDefault();
    scrollToSection('work-section');
  };

  const handleHover = () => {
    playGunSound();
  };

  return (
    <header>
      <div className="header-logo">
        <Link to="/" className="logo-link">Рифкат Production</Link>
        <button
          onClick={toggleMusic}
          className="sound-toggle"
        >
          {isMusicPlaying ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <path d="M15 9l6 6m0-6l-6 6" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          )}
        </button>
      </div>
      <nav>
        <ul>
          <li>
            <Link
              to="/"
              className="nav-link"
              onClick={handleHomeClick}
              onMouseEnter={handleHover}
              aria-label="Перейти к главной секции"
            >
              <FaHome className="nav-icon" />
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/"
              className="nav-link"
              onClick={handleAptosClick}
              onMouseEnter={handleHover}
              aria-label="Перейти к секции Aptos Trip"
            >
              Aptos Trip
            </Link>
          </li>
          <li>
            <Link
              to="/"
              className="nav-link"
              onClick={handleDanceClick}
              onMouseEnter={handleHover}
              aria-label="Перейти к секции Танцы"
            >
              Танцы
            </Link>
          </li>
          <li>
            <Link
              to="/"
              className="nav-link"
              onClick={handleWorkClick}
              onMouseEnter={handleHover}
              aria-label="Перейти к секции Опыт работы"
            >
              Опыт работы
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;