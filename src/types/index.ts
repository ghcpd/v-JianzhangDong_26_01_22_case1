/**
 * =============================================================================
 * TYPES & INTERFACES
 * =============================================================================
 * 
 * This file contains all TypeScript type definitions for the Music Discovery app.
 * Centralized types ensure consistency across components and make the codebase
 * easier to maintain and understand.
 */

/**
 * Mood Categories
 * ---------------
 * Represents different mood categories for playlist classification.
 * Each mood has a unique visual identity (colors, gradients) in the UI.
 */
export type MoodCategory = 
  | 'relax'      // Calm, peaceful, meditation music
  | 'focus'      // Concentration, study, work music
  | 'workout'    // High energy, exercise music
  | 'party'      // Upbeat, dance, celebration music
  | 'romantic'   // Love songs, slow ballads
  | 'melancholy' // Sad, reflective, emotional music
  | 'energetic'  // Uplifting, motivational music
  | 'chill';     // Lo-fi, ambient, casual listening

/**
 * Tempo Classification
 * --------------------
 * Used for filtering tracks by speed/energy level.
 */
export type Tempo = 'slow' | 'medium' | 'fast';

/**
 * Track Interface
 * ---------------
 * Represents a single music track with all its metadata.
 */
export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;       // Duration in seconds
  previewUrl: string;     // URL for 30-second preview clip
  coverImage: string;     // Album artwork URL
  tempo: Tempo;
  popularity: number;     // 0-100 popularity score
  isFavorite: boolean;
}

/**
 * Playlist Interface
 * ------------------
 * Represents a curated playlist with mood theming.
 */
export interface Playlist {
  id: string;
  name: string;
  description: string;
  mood: MoodCategory;
  coverImage: string;
  tracks: Track[];
  totalDuration: number;  // Total duration in seconds
  isFavorite: boolean;
  isFeatured: boolean;    // Whether this playlist is featured/promoted
  createdAt: string;
  popularity: number;     // 0-100 popularity score
}

/**
 * Mood Theme Configuration
 * ------------------------
 * Visual styling configuration for each mood category.
 * Includes gradient colors, accent colors, and emoji icons.
 */
export interface MoodTheme {
  mood: MoodCategory;
  name: string;
  emoji: string;
  primaryColor: string;    // Main accent color
  secondaryColor: string;  // Secondary accent for gradients
  gradientStart: string;   // Gradient start color
  gradientEnd: string;     // Gradient end color
  textColor: string;       // Text color for contrast
}

/**
 * Filter State Interface
 * ----------------------
 * Represents the current state of search and filter options.
 */
export interface FilterState {
  searchQuery: string;
  selectedMoods: MoodCategory[];
  selectedTempos: Tempo[];
  minPopularity: number;
  sortBy: 'popularity' | 'recent' | 'name';
}

/**
 * Audio Player State
 * ------------------
 * Represents the current state of the audio player.
 */
export interface AudioPlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  volume: number;
}
