import { Playlist } from '../types';
import { Flame, Stars } from 'lucide-react';

interface Props {
  trending: Playlist[];
  featured: Playlist[];
  onOpen: (id: string) => void;
}

export function DiscoveryHighlights({ trending, featured, onOpen }: Props) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div className="panel-title">
          <Stars size={18} />
          <span>Discovery Highlights</span>
        </div>
        <div className="panel-subtitle">Curated picks and what listeners love right now.</div>
      </div>
      <div className="highlight-grid">
        {featured.map(item => (
          <div key={item.id} className="highlight-card" onClick={() => onOpen(item.id)}>
            <div className="highlight-media">
              <img src={item.cover} alt={item.title} loading="lazy" />
              <div className="highlight-overlay"></div>
            </div>
            <div className="highlight-body">
              <div className="pill">{item.mood}</div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="trending-row">
        <div className="trending-label"><Flame size={16} /> Trending moods</div>
        <div className="chip-row">
          {trending.map(item => (
            <button key={item.id} className="chip" onClick={() => onOpen(item.id)}>
              <span>{item.mood}</span>
              <span className="chip-sub">{item.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
