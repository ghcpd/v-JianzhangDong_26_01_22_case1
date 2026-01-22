/**
 * =============================================================================
 * PLAYLIST CARD COMPONENT
 * =============================================================================
 * 
 * Displays a playlist in a visually rich card format with:
 * - Cover artwork with gradient overlay
 * - Mood-themed styling
 * - Favorite toggle button
 * - Track count and duration info
 * 
 * DESIGN NOTES:
 * - Large card format for immersive browsing
 * - Hover effects with image zoom and shadow expansion
 * - Gradient overlays for text readability on images
 * - Consistent aspect ratio maintained across cards
 */

import React from 'react';
import { Playlist } from '../../types';
import { moodThemes } from '../../data/moodThemes';
import './PlaylistCard.css';

interface PlaylistCardProps {
  playlist: Playlist;
  onPlaylistClick: (playlist: Playlist) => void;
  onFavoriteToggle: (playlistId: string) => void;
}

/**
 * Format duration from seconds to human-readable format
 */
const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes} min`;
};

const PlaylistCard: React.FC<PlaylistCardProps> = ({
  playlist,
  onPlaylistClick,
  onFavoriteToggle,
}) => {
  const theme = moodThemes[playlist.mood];

  /**
   * Handle favorite button click without triggering card click
   */
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFavoriteToggle(playlist.id);
  };

  return (
    <article
      className={`playlist-card ${playlist.isFeatured ? 'playlist-card--featured' : ''}`}
      onClick={() => onPlaylistClick(playlist)}
      style={{
        '--gradient-start': theme.gradientStart,
        '--gradient-end': theme.gradientEnd,
        '--primary-color': theme.primaryColor,
      } as React.CSSProperties}
      role="button"
      tabIndex={0}
      aria-label={`${playlist.name} - ${playlist.tracks.length} tracks`}
      onKeyDown={(e) => e.key === 'Enter' && onPlaylistClick(playlist)}
    >
      {/* Cover Image Section */}
      <div className="playlist-card__image-wrapper">
        <img
          src={playlist.coverImage}
          alt={playlist.name}
          className="playlist-card__image"
          loading="lazy"
        />
        
        {/* Gradient overlay for text readability */}
        <div className="playlist-card__overlay" />

        {/* Featured badge */}
        {playlist.isFeatured && (
          <span className="playlist-card__badge">⭐ Featured</span>
        )}

        {/* Play button overlay (visible on hover) */}
        <div className="playlist-card__play-overlay">
          <span className="playlist-card__play-icon">▶</span>
        </div>

        {/* Mood indicator */}
        <span className="playlist-card__mood-tag">
          {theme.emoji} {theme.name}
        </span>
      </div>

      {/* Content Section */}
      <div className="playlist-card__content">
        <div className="playlist-card__header">
          <h3 className="playlist-card__title">{playlist.name}</h3>
          <button
            className={`playlist-card__favorite ${
              playlist.isFavorite ? 'playlist-card__favorite--active' : ''
            }`}
            onClick={handleFavoriteClick}
            aria-label={
              playlist.isFavorite
                ? 'Remove from favorites'
                : 'Add to favorites'
            }
          >
            {playlist.isFavorite ? '❤️' : '🤍'}
          </button>
        </div>

        <p className="playlist-card__description">{playlist.description}</p>

        <div className="playlist-card__meta">
          <span className="playlist-card__tracks">
            🎵 {playlist.tracks.length} tracks
          </span>
          <span className="playlist-card__duration">
            ⏱️ {formatDuration(playlist.totalDuration)}
          </span>
        </div>

        {/* Popularity bar */}
        <div className="playlist-card__popularity">
          <div
            className="playlist-card__popularity-bar"
            style={{ width: `${playlist.popularity}%` }}
            aria-label={`${playlist.popularity}% popularity`}
          />
        </div>
      </div>
    </article>
  );
};

export default PlaylistCard;
