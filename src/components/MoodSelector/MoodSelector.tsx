/**
 * =============================================================================
 * MOOD SELECTOR COMPONENT
 * =============================================================================
 * 
 * Provides a visual grid of mood categories for filtering playlists.
 * Each mood is represented by a colorful button with an emoji icon.
 * 
 * DESIGN NOTES:
 * - Uses mood-specific gradients for visual distinction
 * - Interactive hover and active states with scale transforms
 * - Multi-select capability with visual feedback
 * - Responsive grid layout adapts to screen size
 */

import React from 'react';
import { MoodCategory } from '../../types';
import { moodThemes, allMoodCategories } from '../../data/moodThemes';
import './MoodSelector.css';

interface MoodSelectorProps {
  selectedMoods: MoodCategory[];
  onMoodToggle: (mood: MoodCategory) => void;
  onClearAll: () => void;
}

const MoodSelector: React.FC<MoodSelectorProps> = ({
  selectedMoods,
  onMoodToggle,
  onClearAll,
}) => {
  return (
    <section className="mood-selector">
      <div className="mood-selector__header">
        <h2 className="mood-selector__title">
          <span className="mood-selector__title-icon">🎭</span>
          Browse by Mood
        </h2>
        {selectedMoods.length > 0 && (
          <button className="mood-selector__clear" onClick={onClearAll}>
            Clear all ({selectedMoods.length})
          </button>
        )}
      </div>

      <div className="mood-selector__grid">
        {allMoodCategories.map((mood) => {
          const theme = moodThemes[mood];
          const isSelected = selectedMoods.includes(mood);

          return (
            <button
              key={mood}
              className={`mood-btn ${isSelected ? 'mood-btn--selected' : ''}`}
              onClick={() => onMoodToggle(mood)}
              style={{
                '--gradient-start': theme.gradientStart,
                '--gradient-end': theme.gradientEnd,
                '--primary-color': theme.primaryColor,
              } as React.CSSProperties}
              aria-pressed={isSelected}
              aria-label={`${theme.name} mood filter`}
            >
              <span className="mood-btn__emoji">{theme.emoji}</span>
              <span className="mood-btn__name">{theme.name}</span>
              {isSelected && <span className="mood-btn__check">✓</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default MoodSelector;
