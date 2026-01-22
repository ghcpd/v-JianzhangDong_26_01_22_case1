/**
 * =============================================================================
 * TRACK ITEM COMPONENT
 * =============================================================================
 * 
 * Individual track row component for playlist detail view.
 * Features:
 * - Track number and basic info
 * - Play/pause toggle with visual feedback
 * - Favorite button
 * - Duration display
 * 
 * DESIGN NOTES:
 * - Compact horizontal layout
 * - Hover state reveals actions
 * - Playing state shows animated indicator
 */

import React from 'react';
import { Track, MoodTheme } from '../../types';
import './TrackItem.css';

interface TrackItemProps {
  track: Track;
  index: number;
  isPlaying: boolean;
  onPlay: () => void;
  onFavorite: () => void;
  moodTheme: MoodTheme;
}

/**
 * Format duration from seconds to mm:ss format
 */
const formatTrackDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const TrackItem: React.FC<TrackItemProps> = ({
  track,
  index,
  isPlaying,
  onPlay,
  onFavorite,
  moodTheme,
}) => {
  return (
    <div
      className={`track-item ${isPlaying ? 'track-item--playing' : ''}`}
      style={{
        '--primary-color': moodTheme.primaryColor,
        '--gradient-start': moodTheme.gradientStart,
      } as React.CSSProperties}
    >
      {/* Track Number / Play Button */}
      <div className="track-item__number" onClick={onPlay}>
        {isPlaying ? (
          <div className="track-item__equalizer">
            <span className="track-item__bar"></span>
            <span className="track-item__bar"></span>
            <span className="track-item__bar"></span>
          </div>
        ) : (
          <>
            <span className="track-item__index">{index}</span>
            <span className="track-item__play">▶</span>
          </>
        )}
      </div>

      {/* Track Info */}
      <div className="track-item__info">
        <span className="track-item__title">{track.title}</span>
        <span className="track-item__artist">{track.artist}</span>
      </div>

      {/* Album */}
      <div className="track-item__album">{track.album}</div>

      {/* Duration */}
      <div className="track-item__duration">
        {formatTrackDuration(track.duration)}
      </div>

      {/* Favorite Button */}
      <button
        className={`track-item__favorite ${
          track.isFavorite ? 'track-item__favorite--active' : ''
        }`}
        onClick={(e) => {
          e.stopPropagation();
          onFavorite();
        }}
        aria-label={track.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {track.isFavorite ? '❤️' : '🤍'}
      </button>
    </div>
  );
};

export default TrackItem;
