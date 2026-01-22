/**
 * =============================================================================
 * PLAYLIST DETAIL MODAL COMPONENT
 * =============================================================================
 * 
 * Full-screen modal displaying detailed playlist information including:
 * - Playlist header with artwork and metadata
 * - Track list with preview capability
 * - Individual track favorite toggles
 * 
 * DESIGN NOTES:
 * - Full-screen modal with backdrop blur
 * - Header gradient matches playlist mood
 * - Smooth enter/exit animations
 * - Scrollable track list
 */

import React, { useRef, useEffect } from 'react';
import { Playlist, Track } from '../../types';
import { moodThemes } from '../../data/moodThemes';
import TrackItem from '../TrackItem';
import './PlaylistDetail.css';

interface PlaylistDetailProps {
  playlist: Playlist;
  currentlyPlayingId: string | null;
  onClose: () => void;
  onTrackPlay: (track: Track) => void;
  onTrackFavorite: (playlistId: string, trackId: string) => void;
  onPlaylistFavorite: (playlistId: string) => void;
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

const PlaylistDetail: React.FC<PlaylistDetailProps> = ({
  playlist,
  currentlyPlayingId,
  onClose,
  onTrackPlay,
  onTrackFavorite,
  onPlaylistFavorite,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const theme = moodThemes[playlist.mood];

  /**
   * Handle click outside to close modal
   */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="playlist-detail-overlay">
      <div
        ref={modalRef}
        className="playlist-detail"
        style={{
          '--gradient-start': theme.gradientStart,
          '--gradient-end': theme.gradientEnd,
          '--primary-color': theme.primaryColor,
        } as React.CSSProperties}
        role="dialog"
        aria-modal="true"
        aria-labelledby="playlist-title"
      >
        {/* Close button */}
        <button
          className="playlist-detail__close"
          onClick={onClose}
          aria-label="Close playlist detail"
        >
          ✕
        </button>

        {/* Header Section */}
        <header className="playlist-detail__header">
          <div className="playlist-detail__cover">
            <img
              src={playlist.coverImage}
              alt={playlist.name}
              className="playlist-detail__cover-image"
            />
          </div>

          <div className="playlist-detail__info">
            <span className="playlist-detail__mood-badge">
              {theme.emoji} {theme.name}
            </span>
            
            <h1 id="playlist-title" className="playlist-detail__title">
              {playlist.name}
            </h1>
            
            <p className="playlist-detail__description">
              {playlist.description}
            </p>

            <div className="playlist-detail__meta">
              <span className="playlist-detail__tracks-count">
                🎵 {playlist.tracks.length} tracks
              </span>
              <span className="playlist-detail__separator">•</span>
              <span className="playlist-detail__duration">
                ⏱️ {formatDuration(playlist.totalDuration)}
              </span>
              <span className="playlist-detail__separator">•</span>
              <span className="playlist-detail__popularity">
                🔥 {playlist.popularity}% popularity
              </span>
            </div>

            <div className="playlist-detail__actions">
              <button
                className="playlist-detail__play-btn"
                onClick={() => playlist.tracks[0] && onTrackPlay(playlist.tracks[0])}
              >
                ▶ Play All
              </button>
              <button
                className={`playlist-detail__favorite-btn ${
                  playlist.isFavorite ? 'playlist-detail__favorite-btn--active' : ''
                }`}
                onClick={() => onPlaylistFavorite(playlist.id)}
              >
                {playlist.isFavorite ? '❤️ Saved' : '🤍 Save'}
              </button>
            </div>
          </div>
        </header>

        {/* Track List */}
        <section className="playlist-detail__tracks">
          <h2 className="playlist-detail__tracks-title">Tracks</h2>
          
          <div className="playlist-detail__tracks-list">
            {playlist.tracks.map((track, index) => (
              <TrackItem
                key={track.id}
                track={track}
                index={index + 1}
                isPlaying={currentlyPlayingId === track.id}
                onPlay={() => onTrackPlay(track)}
                onFavorite={() => onTrackFavorite(playlist.id, track.id)}
                moodTheme={theme}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PlaylistDetail;
