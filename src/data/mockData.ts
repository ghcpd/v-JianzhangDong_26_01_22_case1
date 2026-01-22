import { Playlist } from '../types';

// Lightweight mock data; cover images use free Unsplash sources for mood cues.
const preview = {
  smooth: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  synth: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
  groove: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3'
};

export const playlists: Playlist[] = [
  {
    id: 'pl-relax-haze',
    title: 'Neon Haze',
    mood: 'Relax',
    description: 'Airy synths, soft beats, and late-night city glow.',
    cover: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    totalDuration: 58 * 60,
    popularity: 82,
    tempo: 78,
    tags: ['ambient', 'downtempo', 'soft synths'],
    tracks: [
      { id: 't1', title: 'Violet Streets', artist: 'Lumen', duration: 212, tempo: 80, popularity: 79, previewUrl: preview.smooth },
      { id: 't2', title: 'Glass Garden', artist: 'Marin', duration: 241, tempo: 76, popularity: 81, previewUrl: preview.smooth },
      { id: 't3', title: 'Low Orbit', artist: 'Colorphase', duration: 198, tempo: 78, popularity: 75, previewUrl: preview.synth }
    ]
  },
  {
    id: 'pl-focus-clarity',
    title: 'Clarity Flow',
    mood: 'Focus',
    description: 'Minimal beats and steady pulses to keep you locked in.',
    cover: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    totalDuration: 72 * 60,
    popularity: 90,
    tempo: 94,
    tags: ['electronica', 'instrumental', 'deep focus'],
    tracks: [
      { id: 't4', title: 'Signal Bloom', artist: 'Kiro', duration: 256, tempo: 96, popularity: 88, previewUrl: preview.synth },
      { id: 't5', title: 'Aerial Grid', artist: 'Northline', duration: 233, tempo: 92, popularity: 86, previewUrl: preview.smooth },
      { id: 't6', title: 'Vector Calm', artist: 'Idlehands', duration: 248, tempo: 94, popularity: 80, previewUrl: preview.smooth }
    ]
  },
  {
    id: 'pl-workout-ignite',
    title: 'Ignite HIIT',
    mood: 'Workout',
    description: 'High-voltage drops and relentless drums to move faster.',
    cover: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80',
    totalDuration: 64 * 60,
    popularity: 87,
    tempo: 134,
    tags: ['edm', 'bass', 'high energy'],
    tracks: [
      { id: 't7', title: 'Kinetic', artist: 'Nova Pulse', duration: 202, tempo: 136, popularity: 84, previewUrl: preview.groove },
      { id: 't8', title: 'Voltage Run', artist: 'Sable', duration: 218, tempo: 132, popularity: 89, previewUrl: preview.groove },
      { id: 't9', title: 'Skyfire', artist: 'Arc Light', duration: 207, tempo: 134, popularity: 85, previewUrl: preview.groove }
    ]
  },
  {
    id: 'pl-party-spectrum',
    title: 'Spectrum Party',
    mood: 'Party',
    description: 'Disco meets future pop. Glittering hooks and neon bass.',
    cover: 'https://images.unsplash.com/photo-1507878866276-a947ef722fee?auto=format&fit=crop&w=900&q=80',
    totalDuration: 70 * 60,
    popularity: 93,
    tempo: 122,
    tags: ['disco', 'pop', 'dance floor'],
    tracks: [
      { id: 't10', title: 'Chrome Heart', artist: 'Lustre', duration: 231, tempo: 122, popularity: 92, previewUrl: preview.groove },
      { id: 't11', title: 'Afterglow', artist: 'Celeste V', duration: 219, tempo: 124, popularity: 90, previewUrl: preview.groove },
      { id: 't12', title: 'Mirrorball', artist: 'Glass City', duration: 215, tempo: 120, popularity: 88, previewUrl: preview.groove }
    ]
  },
  {
    id: 'pl-chill-sunset',
    title: 'Sunset Lines',
    mood: 'Sunset',
    description: 'Golden-hour guitars and hazy vocals. Warm and unhurried.',
    cover: 'https://images.unsplash.com/photo-1526481280695-3c469c2f99d4?auto=format&fit=crop&w=900&q=80',
    totalDuration: 55 * 60,
    popularity: 78,
    tempo: 92,
    tags: ['indie', 'lofi', 'warm'],
    tracks: [
      { id: 't13', title: 'Citrus Skies', artist: 'Rhea', duration: 204, tempo: 90, popularity: 76, previewUrl: preview.smooth },
      { id: 't14', title: 'Soft Bloom', artist: 'Dunes', duration: 217, tempo: 94, popularity: 78, previewUrl: preview.synth },
      { id: 't15', title: 'Horizon', artist: 'Mesa', duration: 206, tempo: 92, popularity: 80, previewUrl: preview.smooth }
    ]
  },
  {
    id: 'pl-deep-focus',
    title: 'Deep Work Vault',
    mood: 'Deep Work',
    description: 'Textured drones, no lyrics, built for long concentration.',
    cover: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80',
    totalDuration: 80 * 60,
    popularity: 83,
    tempo: 68,
    tags: ['drone', 'cinematic', 'focus'],
    tracks: [
      { id: 't16', title: 'Lumen Arc', artist: 'Phase State', duration: 312, tempo: 70, popularity: 77, previewUrl: preview.smooth },
      { id: 't17', title: 'Silent Engine', artist: 'Kepler', duration: 295, tempo: 66, popularity: 81, previewUrl: preview.smooth },
      { id: 't18', title: 'Magnetic', artist: 'Greyline', duration: 305, tempo: 68, popularity: 79, previewUrl: preview.synth }
    ]
  }
];

export const moods = [
  { key: 'Relax', hue: 'linear-gradient(120deg, #6dd3ff, #c3e7ff)', accent: '#5fb0ff' },
  { key: 'Focus', hue: 'linear-gradient(120deg, #8af5d9, #3bd1a9)', accent: '#2ea885' },
  { key: 'Workout', hue: 'linear-gradient(120deg, #ff8fb1, #ff4d79)', accent: '#e32958' },
  { key: 'Party', hue: 'linear-gradient(120deg, #ffd76f, #ff8a00)', accent: '#ff7a00' },
  { key: 'Chill', hue: 'linear-gradient(120deg, #cbb2ff, #7f7bff)', accent: '#6a60f5' },
  { key: 'Sunset', hue: 'linear-gradient(120deg, #ffb089, #ff7e5f)', accent: '#ff6a3d' },
  { key: 'Deep Work', hue: 'linear-gradient(120deg, #8fd3f4, #84fab0)', accent: '#5ab887' },
  { key: 'Feel Good', hue: 'linear-gradient(120deg, #ffd1ff, #f78fb3)', accent: '#f45c9b' }
] as const;
