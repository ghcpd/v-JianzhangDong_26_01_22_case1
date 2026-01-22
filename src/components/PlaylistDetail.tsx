import { Playlist, Track } from '../types';
import { Heart, PlayCircle, X, Clock3 } from 'lucide-react';
import { moods } from '../data/mockData';

interface Props {
  playlist: Playlist;
  onClose: () => void;
  onPreview: (track: Track) => void;
  isPlayingId?: string;
  onToggleFavorite: (id: string) => void;
  onToggleTrackFavorite: (id: string) => void;
  isFavorite: boolean;
  favoriteTracks: Set<string>;
}

export function PlaylistDetail({
  playlist,
  onClose,
  onPreview,
  isPlayingId,
  onToggleFavorite,
  onToggleTrackFavorite,
  isFavorite,
  favoriteTracks
}: Props) {
  const moodMeta = moods.find(m => m.key === playlist.mood);
  return (
    <div className="detail-shell">
      <div className="detail-bar">
        <div>
          <div className="eyebrow" style={{ color: moodMeta?.accent }}>{playlist.mood}</div>
          <h2>{playlist.title}</h2>
          <p>{playlist.description}</p>
          <div className="detail-meta">
            <span><Clock3 size={14} /> {Math.round(playlist.totalDuration / 60)} min</span>
            <span>🔥 {playlist.popularity}</span>
            <span>Avg tempo {playlist.tempo} BPM</span>
          </div>
          <div className="tag-row">
            {playlist.tags.map(tag => (
              <span key={tag} className="pill">{tag}</span>
            ))}
          </div>
        </div>
        <div className="detail-actions">
          <button className="ghost" onClick={() => onToggleFavorite(playlist.id)}>
            <Heart size={16} /> {isFavorite ? 'Unfavorite' : 'Favorite'} playlist
          </button>
          <button className="ghost" onClick={onClose}>
            <X size={16} /> Close
          </button>
        </div>
      </div>

      <div className="tracks">
        {playlist.tracks.map(track => (
          <div key={track.id} className="track-row">
            <div>
              <div className="track-title">{track.title}</div>
              <div className="track-sub">{track.artist} · {track.tempo} BPM · {Math.round(track.duration / 60)} min</div>
            </div>
            <div className="track-actions">
              <button className="ghost" onClick={() => onPreview(track)}>
                <PlayCircle size={16} /> {isPlayingId === track.id ? 'Pause' : 'Preview'}
              </button>
              <button className={`icon-button ${favoriteTracks.has(track.id) ? 'icon-button-active' : ''}`} onClick={() => onToggleTrackFavorite(track.id)}>
                <Heart size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
