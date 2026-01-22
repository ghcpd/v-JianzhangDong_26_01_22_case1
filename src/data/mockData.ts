/**
 * =============================================================================
 * MOCK DATA - PLAYLISTS & TRACKS
 * =============================================================================
 * 
 * This file contains mock data for the Music Discovery app.
 * In a production environment, this data would come from an API.
 * 
 * Data Structure:
 * - Each playlist contains metadata and an array of tracks
 * - Tracks have preview URLs (simulated) and mood/tempo classifications
 * - Popularity scores range from 0-100
 */

import { Playlist, Track } from '../types';

/**
 * Helper to generate a placeholder image URL with mood-specific colors
 */
const getPlaceholderImage = (mood: string, id: number): string => {
  const colors: Record<string, string> = {
    relax: '9b59b6',
    focus: '3498db',
    workout: 'e74c3c',
    party: 'e91e63',
    romantic: 'ec407a',
    melancholy: '5c6bc0',
    energetic: 'f39c12',
    chill: '00bcd4',
  };
  const color = colors[mood] || '333333';
  return `https://via.placeholder.com/400/${color}/ffffff?text=${mood.charAt(0).toUpperCase() + mood.slice(1)}+${id}`;
};

/**
 * Generate mock tracks for a playlist
 */
const generateTracks = (
  mood: string,
  playlistId: string,
  count: number
): Track[] => {
  const artistsByMood: Record<string, string[]> = {
    relax: ['Enya', 'Yiruma', 'Ludovico Einaudi', 'Max Richter', 'Ólafur Arnalds'],
    focus: ['Brian Eno', 'Tycho', 'Bonobo', 'Boards of Canada', 'Four Tet'],
    workout: ['Eminem', 'Kanye West', 'The Prodigy', 'Daft Punk', 'Skrillex'],
    party: ['Calvin Harris', 'David Guetta', 'Tiësto', 'Marshmello', 'Diplo'],
    romantic: ['Ed Sheeran', 'Adele', 'John Legend', 'Sam Smith', 'Bruno Mars'],
    melancholy: ['Radiohead', 'Bon Iver', 'Elliott Smith', 'The National', 'Mazzy Star'],
    energetic: ['Pharrell', 'Dua Lipa', 'The Weeknd', 'Lizzo', 'Bruno Mars'],
    chill: ['Mac DeMarco', 'Khruangbin', 'Tame Impala', 'Beach House', 'Washed Out'],
  };

  const trackNames: Record<string, string[]> = {
    relax: ['Peaceful Morning', 'Gentle Waves', 'Quiet Moments', 'Serenity', 'Tranquil Dreams', 'Soft Light', 'Calm Waters', 'Still Air'],
    focus: ['Deep Work', 'Concentration', 'Flow State', 'Clear Mind', 'Productivity', 'Mental Clarity', 'Zone In', 'Focused Energy'],
    workout: ['Power Up', 'Beast Mode', 'No Limits', 'Push Harder', 'Maximum Effort', 'Champion', 'Unstoppable', 'Fire Inside'],
    party: ['Turn It Up', 'Dance Floor', 'Let\'s Go', 'Party Time', 'Celebration', 'Night Out', 'Feel The Beat', 'All Night Long'],
    romantic: ['First Kiss', 'Moonlight', 'Forever Yours', 'True Love', 'Sweet Dreams', 'Heartbeat', 'Soul Connection', 'Endless Love'],
    melancholy: ['Rainy Days', 'Memories Fade', 'Lost In Thought', 'Grey Skies', 'Nostalgia', 'Bittersweet', 'Empty Room', 'Time Passes'],
    energetic: ['Good Vibes', 'Sunshine', 'Rise Up', 'Happy Days', 'Positive Energy', 'Bright Side', 'Electric Feel', 'On Top'],
    chill: ['Lazy Sunday', 'Cool Breeze', 'Laid Back', 'Easy Going', 'Mellow Mood', 'Smooth Sailing', 'Relax Mode', 'Casual Vibes'],
  };

  const tempoByMood: Record<string, ('slow' | 'medium' | 'fast')[]> = {
    relax: ['slow', 'slow', 'medium'],
    focus: ['medium', 'slow', 'medium'],
    workout: ['fast', 'fast', 'medium'],
    party: ['fast', 'fast', 'medium'],
    romantic: ['slow', 'medium', 'slow'],
    melancholy: ['slow', 'slow', 'medium'],
    energetic: ['fast', 'medium', 'fast'],
    chill: ['slow', 'medium', 'slow'],
  };

  const artists = artistsByMood[mood] || artistsByMood.chill;
  const names = trackNames[mood] || trackNames.chill;
  const tempos = tempoByMood[mood] || tempoByMood.chill;

  return Array.from({ length: count }, (_, i) => ({
    id: `${playlistId}-track-${i + 1}`,
    title: names[i % names.length] + (i >= names.length ? ` ${Math.floor(i / names.length) + 1}` : ''),
    artist: artists[i % artists.length],
    album: `${mood.charAt(0).toUpperCase() + mood.slice(1)} Collection Vol. ${Math.floor(i / 3) + 1}`,
    duration: Math.floor(Math.random() * 120) + 180, // 3-5 minutes
    previewUrl: `https://example.com/preview/${playlistId}-track-${i + 1}.mp3`,
    coverImage: getPlaceholderImage(mood, i + 1),
    tempo: tempos[i % tempos.length],
    popularity: Math.floor(Math.random() * 40) + 60, // 60-100
    isFavorite: false,
  }));
};

/**
 * Calculate total duration of tracks
 */
const calculateTotalDuration = (tracks: Track[]): number => {
  return tracks.reduce((total, track) => total + track.duration, 0);
};

/**
 * Mock Playlists Data
 * -------------------
 * Comprehensive collection of playlists across all mood categories
 */
export const mockPlaylists: Playlist[] = [
  // RELAX PLAYLISTS
  {
    id: 'relax-1',
    name: 'Peaceful Meditation',
    description: 'Gentle ambient sounds for deep meditation and relaxation. Perfect for unwinding after a long day.',
    mood: 'relax',
    coverImage: getPlaceholderImage('relax', 1),
    tracks: generateTracks('relax', 'relax-1', 12),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: true,
    createdAt: '2024-01-15',
    popularity: 95,
  },
  {
    id: 'relax-2',
    name: 'Spa & Wellness',
    description: 'Soothing melodies designed for spa experiences and self-care moments.',
    mood: 'relax',
    coverImage: getPlaceholderImage('relax', 2),
    tracks: generateTracks('relax', 'relax-2', 10),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: false,
    createdAt: '2024-02-20',
    popularity: 88,
  },

  // FOCUS PLAYLISTS
  {
    id: 'focus-1',
    name: 'Deep Work Sessions',
    description: 'Instrumental tracks to help you achieve deep focus and maximum productivity.',
    mood: 'focus',
    coverImage: getPlaceholderImage('focus', 1),
    tracks: generateTracks('focus', 'focus-1', 15),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: true,
    createdAt: '2024-01-10',
    popularity: 92,
  },
  {
    id: 'focus-2',
    name: 'Study Beats',
    description: 'Perfect background music for studying, reading, and learning new skills.',
    mood: 'focus',
    coverImage: getPlaceholderImage('focus', 2),
    tracks: generateTracks('focus', 'focus-2', 12),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: false,
    createdAt: '2024-03-05',
    popularity: 85,
  },

  // WORKOUT PLAYLISTS
  {
    id: 'workout-1',
    name: 'Beast Mode Activated',
    description: 'High-energy tracks to push you through the toughest workouts. No pain, no gain!',
    mood: 'workout',
    coverImage: getPlaceholderImage('workout', 1),
    tracks: generateTracks('workout', 'workout-1', 18),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: true,
    createdAt: '2024-02-01',
    popularity: 97,
  },
  {
    id: 'workout-2',
    name: 'Cardio Explosion',
    description: 'Fast-paced beats for running, cycling, and cardio exercises.',
    mood: 'workout',
    coverImage: getPlaceholderImage('workout', 2),
    tracks: generateTracks('workout', 'workout-2', 14),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: false,
    createdAt: '2024-01-25',
    popularity: 89,
  },

  // PARTY PLAYLISTS
  {
    id: 'party-1',
    name: 'Weekend Vibes',
    description: 'The ultimate party playlist to keep the dance floor moving all night long!',
    mood: 'party',
    coverImage: getPlaceholderImage('party', 1),
    tracks: generateTracks('party', 'party-1', 20),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: true,
    createdAt: '2024-03-10',
    popularity: 98,
  },
  {
    id: 'party-2',
    name: 'Club Anthems',
    description: 'Massive club hits and electronic bangers for an unforgettable night.',
    mood: 'party',
    coverImage: getPlaceholderImage('party', 2),
    tracks: generateTracks('party', 'party-2', 16),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: false,
    createdAt: '2024-02-15',
    popularity: 91,
  },

  // ROMANTIC PLAYLISTS
  {
    id: 'romantic-1',
    name: 'Love Songs Collection',
    description: 'Beautiful love songs for romantic moments and special occasions.',
    mood: 'romantic',
    coverImage: getPlaceholderImage('romantic', 1),
    tracks: generateTracks('romantic', 'romantic-1', 14),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: true,
    createdAt: '2024-02-14',
    popularity: 94,
  },
  {
    id: 'romantic-2',
    name: 'Dinner Date',
    description: 'Sophisticated and romantic background music for the perfect dinner date.',
    mood: 'romantic',
    coverImage: getPlaceholderImage('romantic', 2),
    tracks: generateTracks('romantic', 'romantic-2', 10),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: false,
    createdAt: '2024-01-20',
    popularity: 86,
  },

  // MELANCHOLY PLAYLISTS
  {
    id: 'melancholy-1',
    name: 'Rainy Day Reflections',
    description: 'Emotional and introspective tracks for moments of deep reflection.',
    mood: 'melancholy',
    coverImage: getPlaceholderImage('melancholy', 1),
    tracks: generateTracks('melancholy', 'melancholy-1', 12),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: false,
    createdAt: '2024-03-01',
    popularity: 82,
  },
  {
    id: 'melancholy-2',
    name: 'Midnight Thoughts',
    description: 'Hauntingly beautiful songs for late-night contemplation.',
    mood: 'melancholy',
    coverImage: getPlaceholderImage('melancholy', 2),
    tracks: generateTracks('melancholy', 'melancholy-2', 10),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: true,
    createdAt: '2024-02-28',
    popularity: 79,
  },

  // ENERGETIC PLAYLISTS
  {
    id: 'energetic-1',
    name: 'Good Morning Sunshine',
    description: 'Start your day with positive energy and uplifting vibes!',
    mood: 'energetic',
    coverImage: getPlaceholderImage('energetic', 1),
    tracks: generateTracks('energetic', 'energetic-1', 15),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: true,
    createdAt: '2024-01-05',
    popularity: 93,
  },
  {
    id: 'energetic-2',
    name: 'Feel Good Hits',
    description: 'Happy songs guaranteed to boost your mood and energy levels.',
    mood: 'energetic',
    coverImage: getPlaceholderImage('energetic', 2),
    tracks: generateTracks('energetic', 'energetic-2', 12),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: false,
    createdAt: '2024-03-15',
    popularity: 90,
  },

  // CHILL PLAYLISTS
  {
    id: 'chill-1',
    name: 'Lo-Fi Beats',
    description: 'Chill lo-fi hip hop beats to relax and study to.',
    mood: 'chill',
    coverImage: getPlaceholderImage('chill', 1),
    tracks: generateTracks('chill', 'chill-1', 20),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: true,
    createdAt: '2024-02-10',
    popularity: 96,
  },
  {
    id: 'chill-2',
    name: 'Sunday Afternoon',
    description: 'Laid-back tunes for a lazy Sunday afternoon.',
    mood: 'chill',
    coverImage: getPlaceholderImage('chill', 2),
    tracks: generateTracks('chill', 'chill-2', 14),
    totalDuration: 0,
    isFavorite: false,
    isFeatured: false,
    createdAt: '2024-01-30',
    popularity: 87,
  },
];

// Calculate total durations for all playlists
mockPlaylists.forEach((playlist) => {
  playlist.totalDuration = calculateTotalDuration(playlist.tracks);
});

/**
 * Get featured playlists
 */
export const getFeaturedPlaylists = (): Playlist[] => {
  return mockPlaylists.filter((p) => p.isFeatured);
};

/**
 * Get trending moods based on playlist popularity
 */
export const getTrendingMoods = (): string[] => {
  const moodPopularity: Record<string, number> = {};
  
  mockPlaylists.forEach((playlist) => {
    if (!moodPopularity[playlist.mood]) {
      moodPopularity[playlist.mood] = 0;
    }
    moodPopularity[playlist.mood] += playlist.popularity;
  });

  return Object.entries(moodPopularity)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([mood]) => mood);
};

/**
 * Get playlist by ID
 */
export const getPlaylistById = (id: string): Playlist | undefined => {
  return mockPlaylists.find((p) => p.id === id);
};

/**
 * Get playlists by mood
 */
export const getPlaylistsByMood = (mood: string): Playlist[] => {
  return mockPlaylists.filter((p) => p.mood === mood);
};
