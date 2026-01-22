/**
 * PlaylistCard Component
 * 
 * Feature: Browse Mood-based Playlists (Requirement 2.1)
 * 
 * A visually striking card component that represents a playlist.
 * Each card features:
 * - Mood-specific gradient background
 * - Playlist cover with hover effects
 * - Playlist name and track count
 * - Favorite toggle button
 * - Trending/New badges
 * - Smooth animations on hover and interaction
 * 
 * Visual Design:
 * - Large, prominent cards with gradient backgrounds
 * - Smooth scale and shadow transitions on hover
 * - Badge overlays for trending/new playlists
 * - Semi-transparent overlay for better text readability
 */

import React from 'react';
import { Playlist } from '../types';
import { moodGradients, colors, spacing, borderRadius, transitions, typography } from '../theme';

interface PlaylistCardProps {
  playlist: Playlist;
  onClick: () => void;
  onToggleFavorite: (e: React.MouseEvent) => void;
}

const PlaylistCard: React.FC<PlaylistCardProps> = ({ playlist, onClick, onToggleFavorite }) => {
  const gradient = moodGradients[playlist.mood];
  
  return (
    <div style={styles.card} onClick={onClick}>
      {/* Gradient background */}
      <div style={{...styles.gradientBg, background: gradient}} />
      
      {/* Badges for trending/new playlists */}
      {playlist.isTrending && (
        <div style={styles.badge}>
          <span style={styles.badgeText}>🔥 Trending</span>
        </div>
      )}
      {playlist.isNew && (
        <div style={{...styles.badge, top: playlist.isTrending ? '48px' : '12px'}}>
          <span style={styles.badgeText}>✨ New</span>
        </div>
      )}
      
      {/* Content overlay */}
      <div style={styles.content}>
        <div style={styles.header}>
          <div>
            <h3 style={styles.title}>{playlist.name}</h3>
            <p style={styles.subtitle}>{playlist.tracks.length} tracks</p>
          </div>
          
          {/* Favorite button */}
          <button 
            style={styles.favoriteBtn}
            onClick={onToggleFavorite}
            aria-label={playlist.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {playlist.isFavorite ? '❤️' : '🤍'}
          </button>
        </div>
        
        {/* Mood tag */}
        <div style={styles.moodTag}>
          <span style={styles.moodText}>{playlist.mood.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
};

// Component styles with extensive comments explaining design choices
const styles: { [key: string]: React.CSSProperties } = {
  // Main card container
  // Uses relative positioning to allow absolute positioning of child elements
  // Transform and transition create smooth hover effects
  card: {
    position: 'relative',
    height: '280px',
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    cursor: 'pointer',
    transition: `all ${transitions.normal}`,
    boxShadow: `0 8px 24px ${colors.shadow}`,
  },
  
  // Gradient background layer
  // Absolute positioning covers entire card
  // Transition allows smooth color changes
  gradientBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    transition: `transform ${transitions.normal}`,
  },
  
  // Content overlay with semi-transparent background
  // Ensures text is readable against gradient
  // Flexbox for vertical alignment
  content: {
    position: 'relative',
    height: '100%',
    padding: spacing.lg,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.6) 100%)',
    zIndex: 1,
  },
  
  // Header section with title and favorite button
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  
  // Playlist title
  // Bold, large text for prominence
  title: {
    fontSize: typography.h4,
    fontWeight: typography.weightBold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    textShadow: '0 2px 8px rgba(0,0,0,0.3)',
  },
  
  // Track count subtitle
  subtitle: {
    fontSize: typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: typography.weightMedium,
  },
  
  // Favorite button
  // Large hit area for easy clicking
  // Hover effect increases size
  favoriteBtn: {
    fontSize: '1.5rem',
    padding: spacing.sm,
    background: 'rgba(0,0,0,0.3)',
    borderRadius: borderRadius.full,
    transition: `all ${transitions.fast}`,
    backdropFilter: 'blur(10px)',
    border: `1px solid ${colors.border}`,
  },
  
  // Badge for trending/new indicators
  // Positioned in top-right corner
  badge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    background: colors.accent,
    padding: `${spacing.xs} ${spacing.md}`,
    borderRadius: borderRadius.full,
    zIndex: 2,
    backdropFilter: 'blur(10px)',
    boxShadow: `0 2px 8px ${colors.shadow}`,
  },
  
  badgeText: {
    fontSize: typography.caption,
    fontWeight: typography.weightBold,
    color: colors.textPrimary,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  
  // Mood tag at bottom of card
  moodTag: {
    display: 'inline-block',
    alignSelf: 'flex-start',
    background: 'rgba(255,255,255,0.2)',
    padding: `${spacing.xs} ${spacing.md}`,
    borderRadius: borderRadius.full,
    backdropFilter: 'blur(10px)',
    border: `1px solid ${colors.border}`,
  },
  
  moodText: {
    fontSize: typography.caption,
    fontWeight: typography.weightSemiBold,
    color: colors.textPrimary,
    letterSpacing: '1px',
  },
};

// Add hover effects using CSS-in-JS pattern
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  /* Hover effects for playlist cards */
  div[style*="position: relative"] > div[style*="position: absolute"]:first-child {
    transition: transform ${transitions.normal};
  }
  
  div[style*="position: relative"]:hover {
    transform: translateY(-8px);
    box-shadow: 0 16px 48px ${colors.shadow};
  }
  
  div[style*="position: relative"]:hover > div[style*="position: absolute"]:first-child {
    transform: scale(1.05);
  }
  
  /* Favorite button hover effect */
  button[aria-label*="favorite"]:hover {
    transform: scale(1.2);
    background: rgba(0,0,0,0.5);
  }
`;
document.head.appendChild(styleSheet);

export default PlaylistCard;
