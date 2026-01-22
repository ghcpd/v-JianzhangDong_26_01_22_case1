/**
 * Mock Data for Music Discovery App
 * 
 * This file contains sample playlists and tracks to demonstrate the application.
 * In a production environment, this would be replaced with API calls to a backend service.
 */

import { Playlist, Track, MoodType } from './types';

// Helper function to generate mock tracks
const createTrack = (
  id: string,
  title: string,
  artist: string,
  duration: number,
  tempo: 'slow' | 'medium' | 'fast',
  popularity: number
): Track => ({
  id,
  title,
  artist,
  duration,
  previewUrl: '#',
  isFavorite: false,
  tempo,
  popularity
});

// Helper function to calculate total duration
const calculateTotalDuration = (tracks: Track[]): number => {
  return tracks.reduce((total, track) => total + track.duration, 0);
};

// Mock playlists data organized by mood
export const mockPlaylists: Playlist[] = [
  {
    id: 'pl1',
    name: 'Peaceful Morning',
    mood: 'relax',
    description: 'Start your day with calm and peaceful melodies',
    coverImage: 'relax-gradient',
    isFavorite: false,
    popularity: 85,
    isNew: false,
    isTrending: true,
    tracks: [
      createTrack('t1', 'Morning Breeze', 'Luna Rivers', 245, 'slow', 78),
      createTrack('t2', 'Quiet Sunrise', 'Echo Dreams', 198, 'slow', 82),
      createTrack('t3', 'Gentle Wake', 'Calm Collective', 223, 'slow', 75),
      createTrack('t4', 'Dawn Light', 'Serenity Sounds', 267, 'slow', 88),
    ],
    totalDuration: 0
  },
  {
    id: 'pl2',
    name: 'Deep Focus Zone',
    mood: 'focus',
    description: 'Concentration-enhancing tracks for productivity',
    coverImage: 'focus-gradient',
    isFavorite: false,
    popularity: 92,
    isNew: false,
    isTrending: true,
    tracks: [
      createTrack('t5', 'Flow State', 'Productivity Labs', 312, 'medium', 89),
      createTrack('t6', 'Neural Pathways', 'Focus Factory', 289, 'medium', 91),
      createTrack('t7', 'Mind Palace', 'Concentration', 334, 'medium', 87),
      createTrack('t8', 'Deep Work', 'Study Beats', 298, 'medium', 93),
      createTrack('t9', 'Focus Flow', 'Brain Waves', 276, 'medium', 85),
    ],
    totalDuration: 0
  },
  {
    id: 'pl3',
    name: 'Power Workout',
    mood: 'workout',
    description: 'High-energy beats to fuel your training',
    coverImage: 'workout-gradient',
    isFavorite: false,
    popularity: 88,
    isNew: true,
    isTrending: true,
    tracks: [
      createTrack('t10', 'Beast Mode', 'Gym Warriors', 189, 'fast', 95),
      createTrack('t11', 'Push Harder', 'Fitness Beats', 203, 'fast', 92),
      createTrack('t12', 'No Limits', 'Athletic Sound', 197, 'fast', 90),
      createTrack('t13', 'Maximum Power', 'Training Ground', 212, 'fast', 94),
    ],
    totalDuration: 0
  },
  {
    id: 'pl4',
    name: 'Party Vibes',
    mood: 'party',
    description: 'Pump up the energy with these party anthems',
    coverImage: 'party-gradient',
    isFavorite: false,
    popularity: 96,
    isNew: false,
    isTrending: true,
    tracks: [
      createTrack('t14', 'Dance All Night', 'DJ Pulse', 234, 'fast', 97),
      createTrack('t15', 'Electric Dreams', 'Party People', 218, 'fast', 94),
      createTrack('t16', 'Feel the Beat', 'Club Masters', 245, 'fast', 96),
      createTrack('t17', 'Midnight Energy', 'Dance Floor', 229, 'fast', 95),
      createTrack('t18', 'Party Never Stops', 'DJ Vibe', 241, 'fast', 98),
    ],
    totalDuration: 0
  },
  {
    id: 'pl5',
    name: 'Chill Evening',
    mood: 'chill',
    description: 'Unwind and relax after a long day',
    coverImage: 'chill-gradient',
    isFavorite: false,
    popularity: 87,
    isNew: false,
    isTrending: false,
    tracks: [
      createTrack('t19', 'Sunset Vibes', 'Chill Nation', 256, 'slow', 84),
      createTrack('t20', 'Lazy Sunday', 'Relaxed Mood', 243, 'slow', 86),
      createTrack('t21', 'Cozy Corner', 'Comfort Zone', 267, 'slow', 82),
      createTrack('t22', 'Evening Breeze', 'Mellow Beats', 234, 'medium', 88),
    ],
    totalDuration: 0
  },
  {
    id: 'pl6',
    name: 'Energy Boost',
    mood: 'energetic',
    description: 'Get pumped up and motivated',
    coverImage: 'energetic-gradient',
    isFavorite: false,
    popularity: 90,
    isNew: true,
    isTrending: false,
    tracks: [
      createTrack('t23', 'Lightning Strike', 'Electric Force', 198, 'fast', 91),
      createTrack('t24', 'Adrenaline Rush', 'Power Up', 205, 'fast', 89),
      createTrack('t25', 'Unstoppable', 'Dynamic Energy', 213, 'fast', 93),
    ],
    totalDuration: 0
  },
  {
    id: 'pl7',
    name: 'Love & Romance',
    mood: 'romantic',
    description: 'Perfect soundtracks for special moments',
    coverImage: 'romantic-gradient',
    isFavorite: false,
    popularity: 83,
    isNew: false,
    isTrending: false,
    tracks: [
      createTrack('t26', 'Heartbeat', 'Love Notes', 289, 'slow', 85),
      createTrack('t27', 'Sweet Embrace', 'Romantic Vibes', 276, 'slow', 81),
      createTrack('t28', 'Forever Yours', 'Soulful Love', 298, 'medium', 87),
      createTrack('t29', 'Moonlight Dance', 'Romance Collection', 267, 'slow', 83),
    ],
    totalDuration: 0
  },
  {
    id: 'pl8',
    name: 'Rainy Day Blues',
    mood: 'melancholic',
    description: 'Reflective and emotional tracks for introspective moments',
    coverImage: 'melancholic-gradient',
    isFavorite: false,
    popularity: 79,
    isNew: false,
    isTrending: false,
    tracks: [
      createTrack('t30', 'Gray Skies', 'Melancholy Sounds', 312, 'slow', 76),
      createTrack('t31', 'Solitude', 'Deep Emotions', 298, 'slow', 78),
      createTrack('t32', 'Reflection', 'Thoughtful Tunes', 287, 'slow', 80),
    ],
    totalDuration: 0
  },
];

// Calculate and set total durations
mockPlaylists.forEach(playlist => {
  playlist.totalDuration = calculateTotalDuration(playlist.tracks);
});

// Export individual playlists for easy access
export default mockPlaylists;
