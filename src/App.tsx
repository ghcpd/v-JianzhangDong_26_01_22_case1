/**
 * Main App Component
 * 
 * The root component that orchestrates all features:
 * 1. Browse Mood-based Playlists - Grid of playlist cards
 * 2. Playlist Detail View - Modal with track listings
 * 3. Track Preview & Favorites - Audio preview and favorite management
 * 4. Search & Filters - Real-time filtering of playlists
 * 5. Discovery Highlights - Featured content and recommendations
 * 
 * State Management:
 * - Playlist data with favorites
 * - Track favorites
 * - Current playing preview
 * - Filter and search state
 * - Selected playlist for detail view
 * 
 * Architecture:
 * - Component-based design with clear separation of concerns
 * - Centralized state management
 * - Event handlers for user interactions
 * - Real-time filtering and search
 */

import React, { useState, useEffect } from 'react';
import PlaylistCard from './components/PlaylistCard';
import PlaylistDetail from './components/PlaylistDetail';
import SearchBar from './components/SearchBar';
import DiscoverySection from './components/DiscoverySection';
import mockPlaylists from './mockData';
import { Playlist, Track, FilterState } from './types';
import { colors, spacing, borderRadius, typography } from './theme';
import { globalStyles } from './globalStyles';

function App() {
  // ===== STATE MANAGEMENT =====
  
  // Playlist data with local state for favorites
  const [playlists, setPlaylists] = useState<Playlist[]>(mockPlaylists);
  
  // Selected playlist for detail view
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  
  // Currently previewing track
  const [previewTrack, setPreviewTrack] = useState<Track | null>(null);
  
  // Filter and search state
  const [filterState, setFilterState] = useState<FilterState>({
    searchQuery: '',
    selectedMoods: [],
    selectedTempo: null,
    sortBy: 'popularity'
  });
  
  // Show discovery section toggle
  const [showDiscovery, setShowDiscovery] = useState<boolean>(true);
  
  // ===== EVENT HANDLERS =====
  
  /**
   * Toggle playlist favorite status
   * Updates the playlist in the local state
   */
  const togglePlaylistFavorite = (playlistId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setPlaylists(prev => prev.map(pl => 
      pl.id === playlistId ? { ...pl, isFavorite: !pl.isFavorite } : pl
    ));
    
    // Update selected playlist if it's the one being favorited
    if (selectedPlaylist && selectedPlaylist.id === playlistId) {
      setSelectedPlaylist(prev => prev ? { ...prev, isFavorite: !prev.isFavorite } : null);
    }
  };
  
  /**
   * Toggle track favorite status
   * Updates the track within its playlist
   */
  const toggleTrackFavorite = (trackId: string) => {
    setPlaylists(prev => prev.map(pl => ({
      ...pl,
      tracks: pl.tracks.map(track => 
        track.id === trackId ? { ...track, isFavorite: !track.isFavorite } : track
      )
    })));
    
    // Update selected playlist tracks
    if (selectedPlaylist) {
      setSelectedPlaylist(prev => prev ? {
        ...prev,
        tracks: prev.tracks.map(track =>
          track.id === trackId ? { ...track, isFavorite: !track.isFavorite } : track
        )
      } : null);
    }
  };
  
  /**
   * Handle track preview
   * In a real app, this would play audio
   * For this demo, we toggle the preview state
   */
  const handlePreviewTrack = (track: Track) => {
    if (previewTrack?.id === track.id) {
      setPreviewTrack(null); // Stop preview
    } else {
      setPreviewTrack(track); // Start preview
      
      // Auto-stop preview after 30 seconds (simulated)
      setTimeout(() => {
        setPreviewTrack(null);
      }, 30000);
    }
  };
  
  /**
   * Update filter state
   */
  const handleFilterChange = (newState: Partial<FilterState>) => {
    setFilterState(prev => ({ ...prev, ...newState }));
    
    // Hide discovery section when filters are applied
    const hasFilters = newState.searchQuery || 
                       (newState.selectedMoods && newState.selectedMoods.length > 0) ||
                       newState.selectedTempo;
    if (hasFilters) {
      setShowDiscovery(false);
    } else if (filterState.searchQuery === '' && 
               filterState.selectedMoods.length === 0 && 
               !filterState.selectedTempo) {
      setShowDiscovery(true);
    }
  };
  
  /**
   * Open playlist detail view
   */
  const openPlaylistDetail = (playlist: Playlist) => {
    setSelectedPlaylist(playlist);
  };
  
  /**
   * Close playlist detail view
   */
  const closePlaylistDetail = () => {
    setSelectedPlaylist(null);
    setPreviewTrack(null); // Stop any playing preview
  };
  
  // ===== FILTERING AND SORTING LOGIC =====
  
  /**
   * Filter and sort playlists based on current filter state
   */
  const getFilteredPlaylists = (): Playlist[] => {
    let filtered = [...playlists];
    
    // Search filter
    if (filterState.searchQuery) {
      const query = filterState.searchQuery.toLowerCase();
      filtered = filtered.filter(pl => 
        pl.name.toLowerCase().includes(query) ||
        pl.description.toLowerCase().includes(query) ||
        pl.mood.toLowerCase().includes(query) ||
        pl.tracks.some(track => 
          track.title.toLowerCase().includes(query) ||
          track.artist.toLowerCase().includes(query)
        )
      );
    }
    
    // Mood filter
    if (filterState.selectedMoods.length > 0) {
      filtered = filtered.filter(pl => 
        filterState.selectedMoods.includes(pl.mood)
      );
    }
    
    // Tempo filter
    if (filterState.selectedTempo) {
      filtered = filtered.filter(pl =>
        pl.tracks.some(track => track.tempo === filterState.selectedTempo)
      );
    }
    
    // Sorting
    switch (filterState.sortBy) {
      case 'popularity':
        filtered.sort((a, b) => b.popularity - a.popularity);
        break;
      case 'recent':
        // Simulate recency by using isNew flag
        filtered.sort((a, b) => {
          if (a.isNew && !b.isNew) return -1;
          if (!a.isNew && b.isNew) return 1;
          return b.popularity - a.popularity;
        });
        break;
      case 'duration':
        filtered.sort((a, b) => b.totalDuration - a.totalDuration);
        break;
    }
    
    return filtered;
  };
  
  const filteredPlaylists = getFilteredPlaylists();
  
  // ===== EFFECTS =====
  
  // Inject global styles on mount
  useEffect(() => {
    const styleTag = document.createElement('style');
    styleTag.textContent = globalStyles;
    document.head.appendChild(styleTag);
    
    return () => {
      document.head.removeChild(styleTag);
    };
  }, []);
  
  // ===== RENDER =====
  
  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header} className="slide-in">
        <div style={styles.headerContent}>
          <h1 style={styles.logo}>
            <span style={styles.logoIcon}>🎵</span>
            MoodTunes
          </h1>
          <p style={styles.tagline}>Discover music for every mood</p>
        </div>
      </header>
      
      {/* Main Content */}
      <main style={styles.main}>
        <div style={styles.container}>
          
          {/* Search and Filters */}
          <SearchBar 
            filterState={filterState}
            onFilterChange={handleFilterChange}
          />
          
          {/* Discovery Section - Show when no active filters */}
          {showDiscovery && filteredPlaylists.length === playlists.length && (
            <DiscoverySection 
              playlists={playlists}
              onPlaylistClick={openPlaylistDetail}
            />
          )}
          
          {/* Playlist Grid */}
          <section style={styles.playlistSection}>
            {!showDiscovery && (
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>
                  {filterState.searchQuery ? 'Search Results' : 'All Playlists'}
                </h2>
                <p style={styles.sectionSubtitle}>
                  {filteredPlaylists.length} {filteredPlaylists.length === 1 ? 'playlist' : 'playlists'} found
                </p>
              </div>
            )}
            
            {filteredPlaylists.length > 0 ? (
              <div style={styles.playlistGrid}>
                {filteredPlaylists.map((playlist, index) => (
                  <div 
                    key={playlist.id}
                    style={{
                      animationDelay: `${index * 50}ms`
                    }}
                    className="fade-in"
                  >
                    <PlaylistCard
                      playlist={playlist}
                      onClick={() => openPlaylistDetail(playlist)}
                      onToggleFavorite={(e) => togglePlaylistFavorite(playlist.id, e)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div style={styles.noResults} className="fade-in">
                <span style={styles.noResultsIcon}>🔍</span>
                <h3 style={styles.noResultsTitle}>No playlists found</h3>
                <p style={styles.noResultsText}>
                  Try adjusting your search or filters
                </p>
              </div>
            )}
          </section>
        </div>
      </main>
      
      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>
          Made with ❤️ for music lovers everywhere
        </p>
      </footer>
      
      {/* Playlist Detail Modal */}
      {selectedPlaylist && (
        <PlaylistDetail
          playlist={selectedPlaylist}
          onClose={closePlaylistDetail}
          onToggleFavorite={() => togglePlaylistFavorite(selectedPlaylist.id)}
          onToggleTrackFavorite={toggleTrackFavorite}
          onPreviewTrack={handlePreviewTrack}
          currentPreviewTrack={previewTrack}
        />
      )}
      
      {/* Preview Indicator - Shows when a track is being previewed */}
      {previewTrack && (
        <div style={styles.previewIndicator} className="slide-in">
          <div style={styles.previewContent}>
            <span style={styles.previewIcon}>▶</span>
            <div style={styles.previewInfo}>
              <div style={styles.previewTitle}>{previewTrack.title}</div>
              <div style={styles.previewArtist}>{previewTrack.artist}</div>
            </div>
            <button 
              style={styles.previewCloseBtn}
              onClick={() => setPreviewTrack(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Component styles
const styles: { [key: string]: React.CSSProperties } = {
  app: {
    minHeight: '100vh',
    background: colors.darkerBg,
    color: colors.textPrimary,
  },
  
  // Header styles
  header: {
    padding: `${spacing.xxl} 0`,
    background: colors.darkBg,
    borderBottom: `1px solid ${colors.border}`,
    position: 'sticky',
    top: 0,
    zIndex: 50,
    backdropFilter: 'blur(10px)',
  },
  
  headerContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: `0 ${spacing.xl}`,
  },
  
  logo: {
    fontSize: typography.h2,
    fontWeight: typography.weightBold,
    display: 'flex',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  
  logoIcon: {
    fontSize: '2.5rem',
  },
  
  tagline: {
    fontSize: typography.body,
    color: colors.textSecondary,
    fontWeight: typography.weightMedium,
  },
  
  // Main content
  main: {
    padding: `${spacing.xxxl} 0`,
  },
  
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: `0 ${spacing.xl}`,
  },
  
  // Section styles
  playlistSection: {
    marginTop: spacing.xxxl,
  },
  
  sectionHeader: {
    marginBottom: spacing.xl,
  },
  
  sectionTitle: {
    fontSize: typography.h2,
    fontWeight: typography.weightBold,
    marginBottom: spacing.sm,
  },
  
  sectionSubtitle: {
    fontSize: typography.body,
    color: colors.textSecondary,
  },
  
  // Playlist grid
  playlistGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: spacing.xl,
  },
  
  // No results state
  noResults: {
    textAlign: 'center',
    padding: `${spacing.xxxl} ${spacing.xl}`,
  },
  
  noResultsIcon: {
    fontSize: '4rem',
    display: 'block',
    marginBottom: spacing.lg,
  },
  
  noResultsTitle: {
    fontSize: typography.h3,
    fontWeight: typography.weightBold,
    marginBottom: spacing.md,
  },
  
  noResultsText: {
    fontSize: typography.body,
    color: colors.textSecondary,
  },
  
  // Footer
  footer: {
    padding: `${spacing.xxl} 0`,
    marginTop: spacing.xxxl,
    borderTop: `1px solid ${colors.border}`,
    textAlign: 'center',
  },
  
  footerText: {
    fontSize: typography.bodySmall,
    color: colors.textMuted,
  },
  
  // Preview indicator
  previewIndicator: {
    position: 'fixed',
    bottom: spacing.xl,
    right: spacing.xl,
    background: colors.accent,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    boxShadow: `0 8px 24px ${colors.shadow}`,
    zIndex: 200,
    minWidth: '300px',
  },
  
  previewContent: {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.md,
  },
  
  previewIcon: {
    fontSize: '1.5rem',
  },
  
  previewInfo: {
    flex: 1,
  },
  
  previewTitle: {
    fontSize: typography.body,
    fontWeight: typography.weightSemiBold,
    marginBottom: spacing.xs,
  },
  
  previewArtist: {
    fontSize: typography.bodySmall,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  
  previewCloseBtn: {
    fontSize: typography.bodyLarge,
    padding: spacing.sm,
    cursor: 'pointer',
    transition: 'all 150ms ease',
  },
};

export default App;
