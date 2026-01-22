/**
 * =============================================================================
 * AUDIO PLAYER COMPONENT
 * =============================================================================
 * 
 * Mini player bar for track preview functionality.
 * Features:
 * - Currently playing track info
 * - Play/pause controls
 * - Progress bar
 * - Volume control (simplified)
 * 
 * DESIGN NOTES:
 * - Fixed position at bottom of viewport
 * - Glass morphism styling
 * - Smooth slide-up animation when track is playing
 * - Responsive layout
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Track } from '../../types';
import { moodThemes } from '../../data/moodThemes';
import './AudioPlayer.css';

interface AudioPlayerProps {
  track: Track | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onClose: () => void;
}

/**
 * Format time from seconds to mm:ss
 */
const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const AudioPlayer: React.FC<AudioPlayerProps> = ({
  track,
  isPlaying,
  onPlayPause,
  onClose,
}) => {
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);

  /**
   * Simulate audio playback progress
   * In a real app, this would be controlled by an actual audio element
   */
  const simulateProgress = useCallback(() => {
    if (!track) return;

    // Simulate 30-second preview
    const previewDuration = 30;
    
    if (isPlaying) {
      progressInterval.current = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev + 0.1;
          if (newTime >= previewDuration) {
            if (progressInterval.current) {
              clearInterval(progressInterval.current);
            }
            return 0;
          }
          setProgress((newTime / previewDuration) * 100);
          return newTime;
        });
      }, 100);
    } else {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    }
  }, [isPlaying, track]);

  useEffect(() => {
    simulateProgress();
    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    };
  }, [simulateProgress]);

  // Reset when track changes
  useEffect(() => {
    setProgress(0);
    setCurrentTime(0);
  }, [track?.id]);

  if (!track) {
    return null;
  }

  return (
    <div className="audio-player">
      {/* Progress bar */}
      <div className="audio-player__progress-track">
        <div
          className="audio-player__progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="audio-player__content">
        {/* Track Info */}
        <div className="audio-player__track-info">
          <img
            src={track.coverImage}
            alt={track.title}
            className="audio-player__cover"
          />
          <div className="audio-player__details">
            <span className="audio-player__title">{track.title}</span>
            <span className="audio-player__artist">{track.artist}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="audio-player__controls">
          <button
            className="audio-player__btn audio-player__btn--secondary"
            aria-label="Previous"
          >
            ⏮️
          </button>
          <button
            className="audio-player__btn audio-player__btn--primary"
            onClick={onPlayPause}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? '⏸️' : '▶️'}
          </button>
          <button
            className="audio-player__btn audio-player__btn--secondary"
            aria-label="Next"
          >
            ⏭️
          </button>
        </div>

        {/* Time Display */}
        <div className="audio-player__time">
          <span className="audio-player__current-time">
            {formatTime(currentTime)}
          </span>
          <span className="audio-player__separator">/</span>
          <span className="audio-player__duration">0:30</span>
        </div>

        {/* Close Button */}
        <button
          className="audio-player__close"
          onClick={onClose}
          aria-label="Close player"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default AudioPlayer;
