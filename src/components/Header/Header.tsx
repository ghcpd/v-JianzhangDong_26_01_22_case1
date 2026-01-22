/**
 * =============================================================================
 * HEADER COMPONENT
 * =============================================================================
 * 
 * The header component provides:
 * - Brand logo and name
 * - Search functionality with real-time filtering
 * - User favorites quick access
 * 
 * DESIGN NOTES:
 * - Glass morphism effect for modern look (backdrop-blur)
 * - Sticky positioning for always-visible navigation
 * - Responsive search bar with smooth animations
 */

import React from 'react';
import './Header.css';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  favoritesCount: number;
  onFavoritesClick: () => void;
}

const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  favoritesCount,
  onFavoritesClick,
}) => {
  return (
    <header className="header">
      {/* Logo Section */}
      <div className="header__logo">
        <span className="header__logo-icon">🎵</span>
        <h1 className="header__logo-text">MoodBeats</h1>
      </div>

      {/* Search Bar */}
      <div className="header__search">
        <span className="header__search-icon">🔍</span>
        <input
          type="text"
          className="header__search-input"
          placeholder="Search playlists, tracks, or artists..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search playlists and tracks"
        />
        {searchQuery && (
          <button
            className="header__search-clear"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Actions Section */}
      <div className="header__actions">
        <button
          className="header__favorites-btn"
          onClick={onFavoritesClick}
          aria-label={`View favorites (${favoritesCount})`}
        >
          <span className="header__favorites-icon">❤️</span>
          {favoritesCount > 0 && (
            <span className="header__favorites-badge">{favoritesCount}</span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
