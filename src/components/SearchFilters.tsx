import { moods } from '../data/mockData';
import { Mood } from '../types';
import { Sparkles, Filter } from 'lucide-react';

interface Props {
  search: string;
  mood: Mood | 'All';
  tempo: 'any' | 'chill' | 'mid' | 'high';
  popularity: number;
  onSearch: (value: string) => void;
  onMood: (value: Mood | 'All') => void;
  onTempo: (value: 'any' | 'chill' | 'mid' | 'high') => void;
  onPopularity: (value: number) => void;
}

export function SearchFilters({ search, mood, tempo, popularity, onSearch, onMood, onTempo, onPopularity }: Props) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div className="panel-title">
          <Filter size={18} />
          <span>Search & Filters</span>
        </div>
        <div className="panel-subtitle">Find playlists by mood, tempo, or popularity.</div>
      </div>
      <div className="filters-grid">
        <label className="field">
          <span className="field-label">Search playlists or tracks</span>
          <input
            value={search}
            onChange={e => onSearch(e.target.value)}
            placeholder="Type a playlist, track, or artist"
          />
        </label>

        <label className="field">
          <span className="field-label">Mood</span>
          <div className="chip-row">
            <button
              className={`chip ${mood === 'All' ? 'chip-active' : ''}`}
              onClick={() => onMood('All')}
            >
              <Sparkles size={14} />
              <span>All</span>
            </button>
            {moods.map(m => (
              <button
                key={m.key}
                className={`chip ${mood === m.key ? 'chip-active' : ''}`}
                style={{ background: mood === m.key ? m.hue : undefined }}
                onClick={() => onMood(m.key as Mood)}
              >
                <span>{m.key}</span>
              </button>
            ))}
          </div>
        </label>

        <label className="field">
          <span className="field-label">Tempo</span>
          <div className="segmented">
            {[
              { key: 'any', label: 'Any' },
              { key: 'chill', label: 'Chill < 95' },
              { key: 'mid', label: 'Mid 95-120' },
              { key: 'high', label: 'High > 120' }
            ].map(opt => (
              <button
                key={opt.key}
                className={`segment ${tempo === opt.key ? 'segment-active' : ''}`}
                onClick={() => onTempo(opt.key as Props['tempo'])}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </label>

        <label className="field">
          <span className="field-label">Popularity threshold ({popularity}+)</span>
          <input
            type="range"
            min={60}
            max={100}
            value={popularity}
            onChange={e => onPopularity(Number(e.target.value))}
          />
          <div className="range-value">{popularity}</div>
        </label>
      </div>
    </section>
  );
}
