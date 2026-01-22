/**
 * DiscoverySection Component
 * 
 * Feature: Discovery Highlights (Requirement 2.5)
 * 
 * Displays curated recommendations and trending content on the home screen:
 * - Featured playlist with large hero banner
 * - Trending moods carousel
 * - New releases section
 * - Popular picks
 * 
 * Visual Design:
 * - Large hero section with gradient overlay
 * - Horizontal scrolling carousels
 * - Animation on scroll into view
 * - Dynamic content highlighting
 */

import React from 'react';
import { Playlist } from '../types';
import { colors, spacing, borderRadius, transitions, typography, moodGradients } from '../theme';

interface DiscoverySectionProps {
  playlists: Playlist[];
  onPlaylistClick: (playlist: Playlist) => void;
}

const DiscoverySection: React.FC<DiscoverySectionProps> = ({ playlists, onPlaylistClick }) => {
  // Get featured playlist (highest popularity)
  const featuredPlaylist = playlists.reduce((prev, current) => 
    current.popularity > prev.popularity ? current : prev
  );
  
  // Get trending playlists
  const trendingPlaylists = playlists.filter(p => p.isTrending).slice(0, 4);
  
  // Get new playlists
  const newPlaylists = playlists.filter(p => p.isNew).slice(0, 3);
  
  return (
    <div style={styles.container}>
      {/* Hero Section - Featured Playlist */}
      <section style={styles.heroSection} className="fade-in">
        <div 
          style={{
            ...styles.heroBackground,
            background: moodGradients[featuredPlaylist.mood]
          }}
        />
        <div style={styles.heroContent}>
          <div style={styles.heroBadge}>
            <span>✨ Featured Playlist</span>
          </div>
          <h1 style={styles.heroTitle}>{featuredPlaylist.name}</h1>
          <p style={styles.heroDescription}>{featuredPlaylist.description}</p>
          <div style={styles.heroMeta}>
            <span style={styles.heroMood}>{featuredPlaylist.mood.toUpperCase()}</span>
            <span style={styles.heroDot}>•</span>
            <span>{featuredPlaylist.tracks.length} tracks</span>
            <span style={styles.heroDot}>•</span>
            <span>{featuredPlaylist.popularity}% popularity</span>
          </div>
          <button 
            style={styles.heroBtn}
            onClick={() => onPlaylistClick(featuredPlaylist)}
          >
            Explore Now →
          </button>
        </div>
      </section>
      
      {/* Trending Section */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>🔥 Trending Now</h2>
          <p style={styles.sectionSubtitle}>Most popular moods this week</p>
        </div>
        <div style={styles.carousel}>
          {trendingPlaylists.map((playlist, index) => (
            <div 
              key={playlist.id}
              style={{
                ...styles.trendingCard,
                animationDelay: `${index * 100}ms`
              }}
              className="scale-in"
              onClick={() => onPlaylistClick(playlist)}
            >
              <div 
                style={{
                  ...styles.trendingCardBg,
                  background: moodGradients[playlist.mood]
                }}
              />
              <div style={styles.trendingCardContent}>
                <div style={styles.trendingRank}>#{index + 1}</div>
                <h3 style={styles.trendingTitle}>{playlist.name}</h3>
                <p style={styles.trendingMood}>{playlist.mood}</p>
                <div style={styles.trendingStats}>
                  <span>🎵 {playlist.tracks.length}</span>
                  <span>⭐ {playlist.popularity}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* New Releases Section */}
      {newPlaylists.length > 0 && (
        <section style={styles.section}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>✨ Fresh Drops</h2>
            <p style={styles.sectionSubtitle}>Newly added playlists</p>
          </div>
          <div style={styles.newGrid}>
            {newPlaylists.map((playlist, index) => (
              <div 
                key={playlist.id}
                style={{
                  ...styles.newCard,
                  animationDelay: `${index * 100}ms`
                }}
                className="fade-in"
                onClick={() => onPlaylistClick(playlist)}
              >
                <div 
                  style={{
                    ...styles.newCardGradient,
                    background: moodGradients[playlist.mood]
                  }}
                />
                <div style={styles.newCardContent}>
                  <div style={styles.newBadge}>NEW</div>
                  <h3 style={styles.newTitle}>{playlist.name}</h3>
                  <p style={styles.newDescription}>{playlist.description}</p>
                  <div style={styles.newMoodTag}>{playlist.mood}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      
      {/* Mood Explorer Quick Access */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>🎨 Explore by Mood</h2>
          <p style={styles.sectionSubtitle}>Find the perfect vibe</p>
        </div>
        <div style={styles.moodGrid}>
          {Object.keys(moodGradients).map((mood, index) => (
            <div 
              key={mood}
              style={{
                ...styles.moodCard,
                background: moodGradients[mood as keyof typeof moodGradients],
                animationDelay: `${index * 50}ms`
              }}
              className="scale-in"
              onClick={() => {
                // This would filter by mood in the main app
                const moodPlaylists = playlists.filter(p => p.mood === mood);
                if (moodPlaylists.length > 0) {
                  onPlaylistClick(moodPlaylists[0]);
                }
              }}
            >
              <div style={styles.moodCardOverlay}>
                <span style={styles.moodCardText}>{mood.toUpperCase()}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// Component styles
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    width: '100%',
  },
  
  // Hero section styles
  heroSection: {
    position: 'relative',
    height: '500px',
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    marginBottom: spacing.xxxl,
  },
  
  heroBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    transition: `transform ${transitions.slow}`,
  },
  
  heroContent: {
    position: 'relative',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    padding: spacing.xxl,
    background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.7) 100%)',
    zIndex: 1,
  },
  
  heroBadge: {
    background: 'rgba(255, 255, 255, 0.2)',
    padding: `${spacing.sm} ${spacing.xl}`,
    borderRadius: borderRadius.full,
    fontSize: typography.bodySmall,
    fontWeight: typography.weightBold,
    marginBottom: spacing.lg,
    backdropFilter: 'blur(10px)',
    border: `1px solid ${colors.border}`,
  },
  
  heroTitle: {
    fontSize: '4rem',
    fontWeight: typography.weightBold,
    marginBottom: spacing.lg,
    textShadow: '0 4px 24px rgba(0,0,0,0.4)',
    maxWidth: '800px',
  },
  
  heroDescription: {
    fontSize: typography.bodyLarge,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
    maxWidth: '600px',
  },
  
  heroMeta: {
    display: 'flex',
    gap: spacing.md,
    fontSize: typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  
  heroMood: {
    background: 'rgba(255, 255, 255, 0.2)',
    padding: `${spacing.xs} ${spacing.md}`,
    borderRadius: borderRadius.full,
    fontWeight: typography.weightBold,
  },
  
  heroDot: {
    opacity: 0.5,
  },
  
  heroBtn: {
    fontSize: typography.bodyLarge,
    fontWeight: typography.weightBold,
    padding: `${spacing.lg} ${spacing.xxl}`,
    background: colors.accent,
    borderRadius: borderRadius.full,
    cursor: 'pointer',
    transition: `all ${transitions.normal}`,
    boxShadow: `0 8px 24px ${colors.shadow}`,
  },
  
  // Section styles
  section: {
    marginBottom: spacing.xxxl,
  },
  
  sectionHeader: {
    marginBottom: spacing.xl,
  },
  
  sectionTitle: {
    fontSize: typography.h2,
    fontWeight: typography.weightBold,
    marginBottom: spacing.sm,
    color: colors.textPrimary,
  },
  
  sectionSubtitle: {
    fontSize: typography.body,
    color: colors.textSecondary,
  },
  
  // Trending carousel
  carousel: {
    display: 'flex',
    gap: spacing.lg,
    overflowX: 'auto',
    paddingBottom: spacing.lg,
  },
  
  trendingCard: {
    position: 'relative',
    minWidth: '280px',
    height: '220px',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    cursor: 'pointer',
    transition: `all ${transitions.normal}`,
    boxShadow: `0 8px 24px ${colors.shadow}`,
  },
  
  trendingCardBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    transition: `transform ${transitions.normal}`,
  },
  
  trendingCardContent: {
    position: 'relative',
    height: '100%',
    padding: spacing.lg,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.7) 100%)',
    zIndex: 1,
  },
  
  trendingRank: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    fontSize: typography.h3,
    fontWeight: typography.weightBold,
    color: 'rgba(255, 255, 255, 0.3)',
  },
  
  trendingTitle: {
    fontSize: typography.h4,
    fontWeight: typography.weightBold,
    marginBottom: spacing.xs,
  },
  
  trendingMood: {
    fontSize: typography.bodySmall,
    color: colors.textSecondary,
    textTransform: 'capitalize',
    marginBottom: spacing.sm,
  },
  
  trendingStats: {
    display: 'flex',
    gap: spacing.md,
    fontSize: typography.bodySmall,
    color: colors.textSecondary,
  },
  
  // New releases grid
  newGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: spacing.lg,
  },
  
  newCard: {
    position: 'relative',
    height: '200px',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    cursor: 'pointer',
    transition: `all ${transitions.normal}`,
    boxShadow: `0 8px 24px ${colors.shadow}`,
  },
  
  newCardGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    transition: `transform ${transitions.normal}`,
  },
  
  newCardContent: {
    position: 'relative',
    height: '100%',
    padding: spacing.lg,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    background: 'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 100%)',
    zIndex: 1,
  },
  
  newBadge: {
    alignSelf: 'flex-start',
    background: colors.warning,
    padding: `${spacing.xs} ${spacing.md}`,
    borderRadius: borderRadius.full,
    fontSize: typography.caption,
    fontWeight: typography.weightBold,
    color: colors.darkBg,
  },
  
  newTitle: {
    fontSize: typography.h4,
    fontWeight: typography.weightBold,
    marginBottom: spacing.sm,
  },
  
  newDescription: {
    fontSize: typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  
  newMoodTag: {
    alignSelf: 'flex-start',
    background: 'rgba(255, 255, 255, 0.2)',
    padding: `${spacing.xs} ${spacing.md}`,
    borderRadius: borderRadius.full,
    fontSize: typography.caption,
    fontWeight: typography.weightBold,
    textTransform: 'uppercase',
    backdropFilter: 'blur(10px)',
  },
  
  // Mood grid
  moodGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: spacing.md,
  },
  
  moodCard: {
    height: '120px',
    borderRadius: borderRadius.md,
    cursor: 'pointer',
    transition: `all ${transitions.normal}`,
    overflow: 'hidden',
  },
  
  moodCardOverlay: {
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(0, 0, 0, 0.3)',
    backdropFilter: 'blur(5px)',
    transition: `all ${transitions.normal}`,
  },
  
  moodCardText: {
    fontSize: typography.h5,
    fontWeight: typography.weightBold,
    letterSpacing: '1px',
  },
};

// Add hover effects
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  /* Hero button hover */
  button[style*="background: ${colors.accent}"]:hover {
    background: ${colors.accentHover};
    transform: translateY(-4px);
    box-shadow: 0 12px 32px ${colors.shadow};
  }
  
  /* Trending card hover */
  div[style*="minWidth: '280px'"]:hover {
    transform: translateY(-8px);
    box-shadow: 0 16px 48px ${colors.shadow};
  }
  
  div[style*="minWidth: '280px'"]:hover > div[style*="position: absolute"]:first-child {
    transform: scale(1.1);
  }
  
  /* New card hover */
  div[style*="gridTemplateColumns: repeat"] > div:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 36px ${colors.shadow};
  }
  
  /* Mood card hover */
  div[style*="height: '120px'"][style*="cursor: pointer"]:hover {
    transform: scale(1.05);
  }
  
  div[style*="height: '120px'"][style*="cursor: pointer"]:hover > div {
    background: rgba(0, 0, 0, 0.1);
  }
  
  /* Carousel scrollbar */
  div[style*="overflowX: auto"]::-webkit-scrollbar {
    height: 8px;
  }
  
  div[style*="overflowX: auto"]::-webkit-scrollbar-thumb {
    background: ${colors.cardBg};
    border-radius: 4px;
  }
`;
document.head.appendChild(styleSheet);

export default DiscoverySection;
