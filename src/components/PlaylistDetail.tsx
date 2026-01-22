/**
 * PlaylistDetail Component
 * 
 * Feature: Playlist Detail View (Requirement 2.2)
 * 
 * A full-screen modal view that displays:
 * - Playlist header with gradient background matching mood
 * - Complete track listing with durations
 * - Play/preview controls for each track
 * - Favorite toggles for individual tracks
 * - Total playlist duration
 * - Back button to return to browse view
 * 
 * Visual Design:
 * - Large gradient header for visual impact
 * - Card-based track list with hover effects
 * - Smooth slide-in animation
 * - Backdrop blur effect
 */

import React from 'react';
import { Playlist, Track } from '../types';
import { moodGradients, colors, spacing, borderRadius, transitions, typography } from '../theme';

interface PlaylistDetailProps {
  playlist: Playlist;
  onClose: () => void;
  onToggleFavorite: () => void;
  onToggleTrackFavorite: (trackId: string) => void;
  onPreviewTrack: (track: Track) => void;
  currentPreviewTrack: Track | null;
}

const PlaylistDetail: React.FC<PlaylistDetailProps> = ({
  playlist,
  onClose,
  onToggleFavorite,
  onToggleTrackFavorite,
  onPreviewTrack,
  currentPreviewTrack
}) => {
  // Helper function to format duration in minutes:seconds
  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  // Calculate total duration
  const totalMinutes = Math.floor(playlist.totalDuration / 60);
  
  const gradient = moodGradients[playlist.mood];
  
  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()} className="scale-in">
        {/* Header section with gradient background */}
        <div style={{...styles.header, background: gradient}}>
          <button style={styles.backBtn} onClick={onClose}>
            ← Back
          </button>
          
          <div style={styles.headerContent}>
            <div style={styles.moodBadge}>
              <span>{playlist.mood.toUpperCase()}</span>
            </div>
            <h1 style={styles.playlistTitle}>{playlist.name}</h1>
            <p style={styles.playlistDescription}>{playlist.description}</p>
            <div style={styles.playlistMeta}>
              <span>{playlist.tracks.length} tracks</span>
              <span style={styles.dot}>•</span>
              <span>{totalMinutes} min</span>
              <span style={styles.dot}>•</span>
              <span>{playlist.popularity}% popularity</span>
            </div>
            
            <button 
              style={styles.favoritePlaylistBtn}
              onClick={onToggleFavorite}
            >
              {playlist.isFavorite ? '❤️' : '🤍'} {playlist.isFavorite ? 'Favorited' : 'Add to Favorites'}
            </button>
          </div>
        </div>
        
        {/* Track list section */}
        <div style={styles.trackList}>
          <h2 style={styles.trackListTitle}>Tracks</h2>
          
          {playlist.tracks.map((track, index) => (
            <div 
              key={track.id} 
              style={{
                ...styles.trackItem,
                animationDelay: `${index * 50}ms`
              }}
              className="fade-in"
            >
              {/* Track number */}
              <span style={styles.trackNumber}>{index + 1}</span>
              
              {/* Track info */}
              <div style={styles.trackInfo}>
                <div style={styles.trackTitle}>{track.title}</div>
                <div style={styles.trackArtist}>{track.artist}</div>
              </div>
              
              {/* Track metadata */}
              <div style={styles.trackMeta}>
                <span style={styles.trackTempo}>{track.tempo}</span>
                <span style={styles.trackDuration}>{formatDuration(track.duration)}</span>
              </div>
              
              {/* Track controls */}
              <div style={styles.trackControls}>
                <button 
                  style={{
                    ...styles.previewBtn,
                    background: currentPreviewTrack?.id === track.id ? colors.accent : 'transparent'
                  }}
                  onClick={() => onPreviewTrack(track)}
                  title="Preview track"
                >
                  {currentPreviewTrack?.id === track.id ? '⏸' : '▶'}
                </button>
                
                <button 
                  style={styles.trackFavoriteBtn}
                  onClick={() => onToggleTrackFavorite(track.id)}
                  title={track.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  {track.isFavorite ? '❤️' : '🤍'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Component styles
const styles: { [key: string]: React.CSSProperties } = {
  // Overlay covers entire screen with dark backdrop
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.85)',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
    padding: spacing.lg,
    overflowY: 'auto',
  },
  
  // Modal container
  modal: {
    width: '100%',
    maxWidth: '900px',
    background: colors.darkBg,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    boxShadow: `0 24px 64px ${colors.shadow}`,
    maxHeight: '90vh',
    display: 'flex',
    flexDirection: 'column',
  },
  
  // Header with gradient background
  header: {
    padding: spacing.xxl,
    position: 'relative',
    color: colors.textPrimary,
  },
  
  backBtn: {
    fontSize: typography.body,
    fontWeight: typography.weightSemiBold,
    color: colors.textPrimary,
    padding: `${spacing.sm} ${spacing.lg}`,
    background: 'rgba(0, 0, 0, 0.3)',
    borderRadius: borderRadius.full,
    cursor: 'pointer',
    transition: `all ${transitions.fast}`,
    backdropFilter: 'blur(10px)',
    border: `1px solid ${colors.border}`,
    marginBottom: spacing.xl,
  },
  
  headerContent: {
    textAlign: 'center',
  },
  
  moodBadge: {
    display: 'inline-block',
    background: 'rgba(255, 255, 255, 0.2)',
    padding: `${spacing.xs} ${spacing.lg}`,
    borderRadius: borderRadius.full,
    fontSize: typography.caption,
    fontWeight: typography.weightBold,
    letterSpacing: '1px',
    marginBottom: spacing.md,
    backdropFilter: 'blur(10px)',
  },
  
  playlistTitle: {
    fontSize: typography.h1,
    fontWeight: typography.weightBold,
    marginBottom: spacing.md,
    textShadow: '0 2px 16px rgba(0, 0, 0, 0.3)',
  },
  
  playlistDescription: {
    fontSize: typography.bodyLarge,
    color: colors.textSecondary,
    maxWidth: '600px',
    margin: `0 auto ${spacing.lg}`,
  },
  
  playlistMeta: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
    fontSize: typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  
  dot: {
    opacity: 0.5,
  },
  
  favoritePlaylistBtn: {
    fontSize: typography.body,
    fontWeight: typography.weightSemiBold,
    padding: `${spacing.md} ${spacing.xl}`,
    background: 'rgba(255, 255, 255, 0.2)',
    borderRadius: borderRadius.full,
    cursor: 'pointer',
    transition: `all ${transitions.fast}`,
    backdropFilter: 'blur(10px)',
    border: `1px solid ${colors.border}`,
  },
  
  // Track list section
  trackList: {
    padding: spacing.xxl,
    overflowY: 'auto',
    flex: 1,
  },
  
  trackListTitle: {
    fontSize: typography.h3,
    fontWeight: typography.weightBold,
    marginBottom: spacing.xl,
    color: colors.textPrimary,
  },
  
  // Individual track item
  trackItem: {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.lg,
    padding: spacing.lg,
    background: colors.cardBg,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    transition: `all ${transitions.fast}`,
    border: `1px solid ${colors.border}`,
  },
  
  trackNumber: {
    fontSize: typography.bodyLarge,
    fontWeight: typography.weightBold,
    color: colors.textMuted,
    minWidth: '30px',
  },
  
  trackInfo: {
    flex: 1,
    minWidth: 0, // Allow text truncation
  },
  
  trackTitle: {
    fontSize: typography.body,
    fontWeight: typography.weightSemiBold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  
  trackArtist: {
    fontSize: typography.bodySmall,
    color: colors.textSecondary,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  
  trackMeta: {
    display: 'flex',
    gap: spacing.md,
    alignItems: 'center',
  },
  
  trackTempo: {
    fontSize: typography.caption,
    color: colors.textMuted,
    padding: `${spacing.xs} ${spacing.sm}`,
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: borderRadius.sm,
    textTransform: 'uppercase',
    fontWeight: typography.weightSemiBold,
  },
  
  trackDuration: {
    fontSize: typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: typography.weightMedium,
    minWidth: '45px',
    textAlign: 'right',
  },
  
  trackControls: {
    display: 'flex',
    gap: spacing.sm,
  },
  
  previewBtn: {
    fontSize: '1.2rem',
    padding: spacing.sm,
    borderRadius: borderRadius.full,
    cursor: 'pointer',
    transition: `all ${transitions.fast}`,
    border: `1px solid ${colors.border}`,
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  trackFavoriteBtn: {
    fontSize: '1.2rem',
    padding: spacing.sm,
    background: 'transparent',
    borderRadius: borderRadius.full,
    cursor: 'pointer',
    transition: `all ${transitions.fast}`,
    border: `1px solid ${colors.border}`,
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};

// Add hover effects
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  /* Track item hover effect */
  div[style*="display: flex"][style*="align-items: center"]:has(span[style*="minWidth: '30px'"]):hover {
    background: ${colors.cardHoverBg} !important;
    border-color: ${colors.borderHover} !important;
    transform: translateX(4px);
  }
  
  /* Button hover effects */
  button[style*="borderRadius: ${borderRadius.full}"]:hover {
    transform: scale(1.1);
    border-color: ${colors.borderHover};
  }
  
  /* Preview button active state */
  button[style*="background: ${colors.accent}"]:hover {
    background: ${colors.accentHover} !important;
  }
`;
document.head.appendChild(styleSheet);

export default PlaylistDetail;
