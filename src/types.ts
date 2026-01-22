export type Mood = 'Relax' | 'Focus' | 'Workout' | 'Party' | 'Chill' | 'Sunset' | 'Deep Work' | 'Feel Good';

export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: number; // seconds
  tempo: number; // BPM
  popularity: number; // 0-100
  previewUrl: string;
}

export interface Playlist {
  id: string;
  title: string;
  mood: Mood;
  description: string;
  cover: string;
  totalDuration: number; // seconds
  popularity: number;
  tempo: number;
  tracks: Track[];
  tags: string[];
}
