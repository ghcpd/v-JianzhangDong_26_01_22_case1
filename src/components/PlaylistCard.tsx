import { Heart, Clock3, Music2 } from 'lucide-react';
import { Playlist } from '../types';
import { moods } from '../data/mockData';

interface Props {
  playlist: Playlist;
  onOpen: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  isFavorite: boolean;
}

export function PlaylistCard({ playlist, onOpen, onToggleFavorite, isFavorite }: Props) {
  const moodMeta = moods.find(m => m.key === playlist.mood);
  const durationMinutes = Math.round(playlist.totalDuration / 60);

  return (
    <article className="playlist-card" style={{ background: moodMeta?.hue }}>
      <div className="playlist-media" onClick={() => onOpen(playlist.id)}>
        <img src={playlist.cover} alt={`${playlist.title} cover`} loading="lazy" />
      </div>
      <div className="playlist-body">
        <div className="playlist-top">
          <div className="playlist-mood" style={{ color: moodMeta?.accent }}>
            {playlist.mood}
          </div>
          <button
            className={`icon-button ${isFavorite ? 'icon-button-active' : ''}`}
            onClick={() => onToggleFavorite(playlist.id)}
            aria-label="toggle favorite"
          >
            <Heart size={18} />
          </button>
        </div>
        <h3 className="playlist-title" onClick={() => onOpen(playlist.id)}>{playlist.title}</h3>
        <p className="playlist-desc">{playlist.description}</p>
        <div className="playlist-meta">
          <span><Clock3 size={14} /> {durationMinutes} min</span>
          <span><Music2 size={14} /> {playlist.tracks.length} tracks</span>
          <span>🔥 {playlist.popularity}</span>
        </div>
        <div className="tag-row">
          {playlist.tags.map(tag => (
            <span key={tag} className="pill">{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
