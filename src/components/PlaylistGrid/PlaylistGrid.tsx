/**
 * =============================================================================
 * PLAYLIST GRID COMPONENT
 * =============================================================================
 * 
 * Displays a responsive grid of playlist cards.
 * Handles empty states and loading states.
 * 
 * DESIGN NOTES:
 * - CSS Grid with auto-fit for responsive columns
 * - Cards have consistent aspect ratios
 * - Section title with playlist count
 */

import React from 'react';
import { Playlist } from '../../types';
import PlaylistCard from '../PlaylistCard';
import './PlaylistGrid.css';

interface PlaylistGridProps {
  playlists: Playlist[];
  title: string;
  onPlaylistClick: (playlist: Playlist) => void;
  onFavoriteToggle: (playlistId: string) => void;
}

const PlaylistGrid: React.FC<PlaylistGridProps> = ({
  playlists,
  title,
  onPlaylistClick,
  onFavoriteToggle,
}) => {
  if (playlists.length === 0) {
    return (
      <section className="playlist-grid">
        <h2 className="playlist-grid__title">{title}</h2>
        <div className="playlist-grid__empty">
          <span className="playlist-grid__empty-icon">🎵</span>
          <p className="playlist-grid__empty-text">
            No playlists found matching your criteria.
          </p>
          <p className="playlist-grid__empty-hint">
            Try adjusting your filters or search query.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="playlist-grid">
      <div className="playlist-grid__header">
        <h2 className="playlist-grid__title">{title}</h2>
        <span className="playlist-grid__count">
          {playlists.length} playlist{playlists.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="playlist-grid__container">
        {playlists.map((playlist) => (
          <PlaylistCard
            key={playlist.id}
            playlist={playlist}
            onPlaylistClick={onPlaylistClick}
            onFavoriteToggle={onFavoriteToggle}
          />
        ))}
      </div>
    </section>
  );
};

export default PlaylistGrid;
