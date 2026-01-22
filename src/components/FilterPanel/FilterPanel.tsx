/**
 * =============================================================================
 * FILTER PANEL COMPONENT
 * =============================================================================
 * 
 * Advanced filtering options for playlists and tracks:
 * - Tempo filters (slow, medium, fast)
 * - Popularity threshold
 * - Sort options
 * 
 * DESIGN NOTES:
 * - Collapsible panel for space efficiency
 * - Pill-style toggle buttons
 * - Range slider for popularity
 */

import React, { useState } from 'react';
import { Tempo } from '../../types';
import './FilterPanel.css';

interface FilterPanelProps {
  selectedTempos: Tempo[];
  minPopularity: number;
  sortBy: 'popularity' | 'recent' | 'name';
  onTempoToggle: (tempo: Tempo) => void;
  onPopularityChange: (value: number) => void;
  onSortChange: (sort: 'popularity' | 'recent' | 'name') => void;
}

const TEMPO_OPTIONS: { value: Tempo; label: string; emoji: string }[] = [
  { value: 'slow', label: 'Slow', emoji: '🐢' },
  { value: 'medium', label: 'Medium', emoji: '🚶' },
  { value: 'fast', label: 'Fast', emoji: '⚡' },
];

const SORT_OPTIONS: { value: 'popularity' | 'recent' | 'name'; label: string }[] = [
  { value: 'popularity', label: '🔥 Most Popular' },
  { value: 'recent', label: '🕐 Most Recent' },
  { value: 'name', label: '🔤 Name A-Z' },
];

const FilterPanel: React.FC<FilterPanelProps> = ({
  selectedTempos,
  minPopularity,
  sortBy,
  onTempoToggle,
  onPopularityChange,
  onSortChange,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="filter-panel">
      <button
        className="filter-panel__toggle"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
      >
        <span className="filter-panel__toggle-icon">⚙️</span>
        <span className="filter-panel__toggle-text">
          {isExpanded ? 'Hide Filters' : 'Show Filters'}
        </span>
        <span className={`filter-panel__chevron ${isExpanded ? 'filter-panel__chevron--open' : ''}`}>
          ▼
        </span>
      </button>

      <div className={`filter-panel__content ${isExpanded ? 'filter-panel__content--open' : ''}`}>
        {/* Tempo Filter */}
        <div className="filter-panel__group">
          <label className="filter-panel__label">Tempo</label>
          <div className="filter-panel__options">
            {TEMPO_OPTIONS.map((option) => (
              <button
                key={option.value}
                className={`filter-panel__pill ${
                  selectedTempos.includes(option.value) ? 'filter-panel__pill--active' : ''
                }`}
                onClick={() => onTempoToggle(option.value)}
                aria-pressed={selectedTempos.includes(option.value)}
              >
                <span>{option.emoji}</span>
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Popularity Filter */}
        <div className="filter-panel__group">
          <label className="filter-panel__label">
            Minimum Popularity: {minPopularity}%
          </label>
          <div className="filter-panel__slider-wrapper">
            <input
              type="range"
              min="0"
              max="100"
              value={minPopularity}
              onChange={(e) => onPopularityChange(Number(e.target.value))}
              className="filter-panel__slider"
              aria-label="Minimum popularity filter"
            />
            <div 
              className="filter-panel__slider-fill"
              style={{ width: `${minPopularity}%` }}
            />
          </div>
        </div>

        {/* Sort Options */}
        <div className="filter-panel__group">
          <label className="filter-panel__label">Sort By</label>
          <div className="filter-panel__options">
            {SORT_OPTIONS.map((option) => (
              <button
                key={option.value}
                className={`filter-panel__pill ${
                  sortBy === option.value ? 'filter-panel__pill--active' : ''
                }`}
                onClick={() => onSortChange(option.value)}
                aria-pressed={sortBy === option.value}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FilterPanel;
