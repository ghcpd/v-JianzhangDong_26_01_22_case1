/**
 * =============================================================================
 * MAIN APPLICATION COMPONENT
 * =============================================================================
 * 
 * The root component that orchestrates the entire Music Discovery app.
 * 
 * STATE MANAGEMENT:
 * - Uses React useState for local state
 * - Manages playlists, favorites, filters, and audio player state
 * 
 * FEATURES IMPLEMENTED:
 * 1. Browse Mood-based Playlists - MoodSelector component
 * 2. Playlist Detail View - PlaylistDetail modal
 * 3. Track Preview & Favorites - AudioPlayer + favorite toggles
 * 4. Search & Filters - Header search + FilterPanel
 * 5. Discovery Highlights - FeaturedSection
 */

import React, { useState, useMemo, useCallback } from 'react';
import { Playlist, Track, MoodCategory, Tempo, FilterState } from './types';
import { mockPlaylists, getFeaturedPlaylists, getTrendingMoods } from './data/mockData';
import Header from './components/Header';
import FeaturedSection from './components/FeaturedSection';
import MoodSelector from './components/MoodSelector';
import FilterPanel from './components/FilterPanel';
import PlaylistGrid from './components/PlaylistGrid';
import PlaylistDetail from './components/PlaylistDetail';
import AudioPlayer from './components/AudioPlayer';
import './App.css';

/**
 * Initial filter state
 */
const initialFilterState: FilterState = {
  searchQuery: '',
  selectedMoods: [],
  selectedTempos: [],
  minPopularity: 0,
  sortBy: 'popularity',
};

const App: React.FC = () => {
  // ============ STATE MANAGEMENT ============
  
  // Playlist data with favorites state
  const [playlists, setPlaylists] = useState<Playlist[]>(mockPlaylists);
  
  // Filter and search state
  const [filters, setFilters] = useState<FilterState>(initialFilterState);
  
  // UI state
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  
  // Audio player state
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // ============ COMPUTED VALUES ============
  
  /**
   * Get featured playlists for the hero section
   */
  const featuredPlaylists = useMemo(() => {
    return playlists.filter((p) => p.isFeatured);
  }, [playlists]);

  /**
   * Get trending mood categories
   */
  const trendingMoods = useMemo(() => {
    return getTrendingMoods() as MoodCategory[];
  }, []);

  /**
   * Count total favorites (playlists + tracks)
   */
  const favoritesCount = useMemo(() => {
    const playlistFavorites = playlists.filter((p) => p.isFavorite).length;
    const trackFavorites = playlists.reduce(
      (count, p) => count + p.tracks.filter((t) => t.isFavorite).length,
      0
    );
    return playlistFavorites + trackFavorites;
  }, [playlists]);

  /**
   * Filter and sort playlists based on current filter state
   */
  const filteredPlaylists = useMemo(() => {
    let result = [...playlists];

    // Filter by favorites if showing favorites only
    if (showFavoritesOnly) {
      result = result.filter(
        (p) => p.isFavorite || p.tracks.some((t) => t.isFavorite)
      );
    }

    // Filter by search query
    if (filters.searchQuery.trim()) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.tracks.some(
            (t) =>
              t.title.toLowerCase().includes(query) ||
              t.artist.toLowerCase().includes(query)
          )
      );
    }

    // Filter by selected moods
    if (filters.selectedMoods.length > 0) {
      result = result.filter((p) => filters.selectedMoods.includes(p.mood));
    }

    // Filter by tempo (if any tracks match)
    if (filters.selectedTempos.length > 0) {
      result = result.filter((p) =>
        p.tracks.some((t) => filters.selectedTempos.includes(t.tempo))
      );
    }

    // Filter by minimum popularity
    if (filters.minPopularity > 0) {
      result = result.filter((p) => p.popularity >= filters.minPopularity);
    }

    // Sort results
    switch (filters.sortBy) {
      case 'popularity':
        result.sort((a, b) => b.popularity - a.popularity);
        break;
      case 'recent':
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [playlists, filters, showFavoritesOnly]);

  // ============ EVENT HANDLERS ============

  /**
   * Handle search query change
   */
  const handleSearchChange = useCallback((query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
  }, []);

  /**
   * Toggle mood filter
   */
  const handleMoodToggle = useCallback((mood: MoodCategory) => {
    setFilters((prev) => ({
      ...prev,
      selectedMoods: prev.selectedMoods.includes(mood)
        ? prev.selectedMoods.filter((m) => m !== mood)
        : [...prev.selectedMoods, mood],
    }));
  }, []);

  /**
   * Clear all mood filters
   */
  const handleClearMoods = useCallback(() => {
    setFilters((prev) => ({ ...prev, selectedMoods: [] }));
  }, []);

  /**
   * Toggle tempo filter
   */
  const handleTempoToggle = useCallback((tempo: Tempo) => {
    setFilters((prev) => ({
      ...prev,
      selectedTempos: prev.selectedTempos.includes(tempo)
        ? prev.selectedTempos.filter((t) => t !== tempo)
        : [...prev.selectedTempos, tempo],
    }));
  }, []);

  /**
   * Update minimum popularity filter
   */
  const handlePopularityChange = useCallback((value: number) => {
    setFilters((prev) => ({ ...prev, minPopularity: value }));
  }, []);

  /**
   * Update sort option
   */
  const handleSortChange = useCallback(
    (sort: 'popularity' | 'recent' | 'name') => {
      setFilters((prev) => ({ ...prev, sortBy: sort }));
    },
    []
  );

  /**
   * Toggle playlist favorite status
   */
  const handlePlaylistFavorite = useCallback((playlistId: string) => {
    setPlaylists((prev) =>
      prev.map((p) =>
        p.id === playlistId ? { ...p, isFavorite: !p.isFavorite } : p
      )
    );
  }, []);

  /**
   * Toggle track favorite status
   */
  const handleTrackFavorite = useCallback(
    (playlistId: string, trackId: string) => {
      setPlaylists((prev) =>
        prev.map((p) =>
          p.id === playlistId
            ? {
                ...p,
                tracks: p.tracks.map((t) =>
                  t.id === trackId ? { ...t, isFavorite: !t.isFavorite } : t
                ),
              }
            : p
        )
      );
      // Update selectedPlaylist if it's currently open
      setSelectedPlaylist((prev) => {
        if (prev && prev.id === playlistId) {
          return {
            ...prev,
            tracks: prev.tracks.map((t) =>
              t.id === trackId ? { ...t, isFavorite: !t.isFavorite } : t
            ),
          };
        }
        return prev;
      });
    },
    []
  );

  /**
   * Handle playlist card click - open detail view
   */
  const handlePlaylistClick = useCallback((playlist: Playlist) => {
    setSelectedPlaylist(playlist);
  }, []);

  /**
   * Close playlist detail modal
   */
  const handleCloseDetail = useCallback(() => {
    setSelectedPlaylist(null);
  }, []);

  /**
   * Handle track play - start preview
   */
  const handleTrackPlay = useCallback((track: Track) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying((prev) => !prev);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  }, [currentTrack]);

  /**
   * Toggle play/pause
   */
  const handlePlayPause = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  /**
   * Close audio player
   */
  const handleClosePlayer = useCallback(() => {
    setCurrentTrack(null);
    setIsPlaying(false);
  }, []);

  /**
   * Toggle favorites view
   */
  const handleFavoritesClick = useCallback(() => {
    setShowFavoritesOnly((prev) => !prev);
  }, []);

  /**
   * Handle trending mood click from featured section
   */
  const handleTrendingMoodClick = useCallback((mood: MoodCategory) => {
    setFilters((prev) => ({
      ...prev,
      selectedMoods: [mood],
    }));
    // Scroll to mood selector
    document.querySelector('.mood-selector')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, []);

  // ============ RENDER ============

  return (
    <div className="app">
      {/* Header with search */}
      <Header
        searchQuery={filters.searchQuery}
        onSearchChange={handleSearchChange}
        favoritesCount={favoritesCount}
        onFavoritesClick={handleFavoritesClick}
      />

      {/* Main content area */}
      <main className="app__main">
        {/* Show favorites mode indicator */}
        {showFavoritesOnly && (
          <div className="app__favorites-mode">
            <span>❤️ Showing Favorites Only</span>
            <button onClick={handleFavoritesClick}>Show All</button>
          </div>
        )}

        {/* Featured section (only show when not filtering) */}
        {!showFavoritesOnly &&
          filters.selectedMoods.length === 0 &&
          !filters.searchQuery && (
            <FeaturedSection
              featuredPlaylists={featuredPlaylists}
              trendingMoods={trendingMoods}
              onPlaylistClick={handlePlaylistClick}
              onMoodClick={handleTrendingMoodClick}
            />
          )}

        {/* Mood selector */}
        <MoodSelector
          selectedMoods={filters.selectedMoods}
          onMoodToggle={handleMoodToggle}
          onClearAll={handleClearMoods}
        />

        {/* Advanced filters */}
        <FilterPanel
          selectedTempos={filters.selectedTempos}
          minPopularity={filters.minPopularity}
          sortBy={filters.sortBy}
          onTempoToggle={handleTempoToggle}
          onPopularityChange={handlePopularityChange}
          onSortChange={handleSortChange}
        />

        {/* Playlist grid */}
        <PlaylistGrid
          playlists={filteredPlaylists}
          title={
            showFavoritesOnly
              ? 'Your Favorites'
              : filters.searchQuery
              ? `Search Results for "${filters.searchQuery}"`
              : filters.selectedMoods.length > 0
              ? 'Matching Playlists'
              : 'All Playlists'
          }
          onPlaylistClick={handlePlaylistClick}
          onFavoriteToggle={handlePlaylistFavorite}
        />
      </main>

      {/* Playlist detail modal */}
      {selectedPlaylist && (
        <PlaylistDetail
          playlist={selectedPlaylist}
          currentlyPlayingId={currentTrack?.id || null}
          onClose={handleCloseDetail}
          onTrackPlay={handleTrackPlay}
          onTrackFavorite={handleTrackFavorite}
          onPlaylistFavorite={handlePlaylistFavorite}
        />
      )}

      {/* Audio player */}
      <AudioPlayer
        track={currentTrack}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        onClose={handleClosePlayer}
      />
    </div>
  );
};

export default App;
