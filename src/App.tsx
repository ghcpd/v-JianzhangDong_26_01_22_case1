import { useEffect, useMemo, useRef, useState } from 'react';
import { playlists as playlistData, moods } from './data/mockData';
import { Playlist, Track, Mood } from './types';
import { usePersistentSet } from './hooks/usePersistentSet';
import { PlaylistCard } from './components/PlaylistCard';
import { PlaylistDetail } from './components/PlaylistDetail';
import { SearchFilters } from './components/SearchFilters';
import { DiscoveryHighlights } from './components/DiscoveryHighlights';
import { Headphones, Heart, Search } from 'lucide-react';

function matchesTempo(range: 'any' | 'chill' | 'mid' | 'high', bpm: number) {
  if (range === 'any') return true;
  if (range === 'chill') return bpm < 95;
  if (range === 'mid') return bpm >= 95 && bpm <= 120;
  return bpm > 120;
}

function formatSeconds(total: number) {
  const mins = Math.floor(total / 60);
  const hours = Math.floor(mins / 60);
  if (hours > 0) {
    const remaining = mins % 60;
    return `${hours}h ${remaining}m`;
  }
  return `${mins}m`;
}

export default function App() {
  const [search, setSearch] = useState('');
  const [mood, setMood] = useState<Mood | 'All'>('All');
  const [tempo, setTempo] = useState<'any' | 'chill' | 'mid' | 'high'>('any');
  const [popularity, setPopularity] = useState(70);
  const [openId, setOpenId] = useState<string | null>(null);
  const [playingId, setPlayingId] = useState<string | undefined>();

  const favoritesPlaylists = usePersistentSet('favorites:playlists');
  const favoritesTracks = usePersistentSet('favorites:tracks');

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;
    return () => {
      audio.pause();
    };
  }, []);

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    return playlistData.filter(p => {
      const meetsMood = mood === 'All' || p.mood === mood;
      const meetsTempo = matchesTempo(tempo, p.tempo);
      const meetsPopularity = p.popularity >= popularity;
      const inPlaylist =
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some(t => t.toLowerCase().includes(query));
      const inTracks = p.tracks.some(t => t.title.toLowerCase().includes(query) || t.artist.toLowerCase().includes(query));
      const matchesSearch = query.length === 0 || inPlaylist || inTracks;
      return meetsMood && meetsTempo && meetsPopularity && matchesSearch;
    });
  }, [search, mood, tempo, popularity]);

  const trending = useMemo(() => [...playlistData].sort((a, b) => b.popularity - a.popularity).slice(0, 3), []);
  const featured = useMemo(() => [...playlistData].sort((a, b) => b.tempo - a.tempo).slice(0, 3), []);

  const openPlaylist = playlistData.find(p => p.id === openId) || null;

  const handlePreview = (track: Track) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playingId === track.id) {
      audio.pause();
      setPlayingId(undefined);
      return;
    }
    audio.pause();
    audio.src = track.previewUrl;
    audio.currentTime = 0;
    audio.play();
    setPlayingId(track.id);
  };

  const heroStats = useMemo(() => {
    const totalTracks = playlistData.reduce((acc, p) => acc + p.tracks.length, 0);
    const totalDuration = playlistData.reduce((acc, p) => acc + p.totalDuration, 0);
    return { totalTracks, totalDuration, playlists: playlistData.length };
  }, []);

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Mood-based Discovery</p>
          <h1>Feel the spectrum of sound.</h1>
          <p className="hero-sub">Browse bold playlists, preview tracks instantly, and favorite the moods you vibe with most.</p>
          <div className="hero-actions">
            <button className="primary" onClick={() => setSearch('')}>Reset filters</button>
            <button className="ghost" onClick={() => setMood('All')}>
              <Search size={16} /> Explore everything
            </button>
          </div>
          <div className="hero-stats">
            <span><Headphones size={16} /> {heroStats.playlists} playlists</span>
            <span>{heroStats.totalTracks} tracks</span>
            <span>{formatSeconds(heroStats.totalDuration)} of music</span>
          </div>
        </div>
        <div className="hero-moods">
          {moods.slice(0, 5).map(m => (
            <div key={m.key} className="hero-mood-card" style={{ background: m.hue }} onClick={() => setMood(m.key as Mood)}>
              <span>{m.key}</span>
            </div>
          ))}
        </div>
      </header>

      <main className="content">
        <DiscoveryHighlights trending={trending} featured={featured} onOpen={setOpenId} />

        <SearchFilters
          search={search}
          mood={mood}
          tempo={tempo}
          popularity={popularity}
          onSearch={setSearch}
          onMood={setMood}
          onTempo={setTempo}
          onPopularity={setPopularity}
        />

        <section className="panel">
          <div className="panel-header">
            <div className="panel-title">
              <Heart size={18} />
              <span>Browse Playlists</span>
            </div>
            <div className="panel-subtitle">Click a card to view tracks and preview audio.</div>
          </div>

          <div className="grid">
            {filtered.map(p => (
              <PlaylistCard
                key={p.id}
                playlist={p}
                onOpen={setOpenId}
                onToggleFavorite={favoritesPlaylists.toggle}
                isFavorite={favoritesPlaylists.has(p.id)}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="empty">No playlists match that search. Try relaxing filters.</div>
          )}
        </section>
      </main>

      {openPlaylist && (
        <div className="drawer">
          <div className="drawer-backdrop" onClick={() => setOpenId(null)}></div>
          <div className="drawer-content">
            <PlaylistDetail
              playlist={openPlaylist}
              onClose={() => setOpenId(null)}
              onPreview={handlePreview}
              isPlayingId={playingId}
              onToggleFavorite={favoritesPlaylists.toggle}
              onToggleTrackFavorite={favoritesTracks.toggle}
              isFavorite={favoritesPlaylists.has(openPlaylist.id)}
              favoriteTracks={favoritesTracks.ids}
            />
          </div>
        </div>
      )}
    </div>
  );
}
