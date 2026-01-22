/**
 * Type Definitions for Music Discovery App
 * 
 * This file contains all TypeScript interfaces and types used throughout the application.
 * It ensures type safety and provides clear data structure documentation.
 */

// Mood categories for playlists - each mood has distinct visual theming
export type MoodType = 'relax' | 'focus' | 'workout' | 'party' | 'chill' | 'energetic' | 'romantic' | 'melancholic';

// Filter options for search functionality
export type TempoType = 'slow' | 'medium' | 'fast';
export type SortType = 'popularity' | 'recent' | 'duration';

// Track interface - represents an individual music track
export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: number; // in seconds
  previewUrl: string; // URL to audio preview (mock in this demo)
  isFavorite: boolean;
  tempo: TempoType;
  popularity: number; // 0-100
}

// Playlist interface - represents a collection of tracks organized by mood
export interface Playlist {
  id: string;
  name: string;
  mood: MoodType;
  description: string;
  coverImage: string; // gradient or color scheme identifier
  tracks: Track[];
  isFavorite: boolean;
  totalDuration: number; // in seconds
  popularity: number; // 0-100
  isNew?: boolean; // for highlighting new playlists
  isTrending?: boolean; // for discovery highlights
}

// Search and filter state
export interface FilterState {
  searchQuery: string;
  selectedMoods: MoodType[];
  selectedTempo: TempoType | null;
  sortBy: SortType;
}
