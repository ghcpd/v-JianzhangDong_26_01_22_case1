/**
 * SearchBar Component
 * 
 * Feature: Search & Filters (Requirement 2.4)
 * 
 * A comprehensive search and filter interface that allows users to:
 * - Search playlists and tracks by keyword
 * - Filter by mood categories
 * - Filter by tempo (slow/medium/fast)
 * - Sort by popularity, recency, or duration
 * 
 * Visual Design:
 * - Prominent search input with icon
 * - Colorful filter chips with mood gradients
 * - Dropdown selectors for tempo and sorting
 * - Smooth transitions and hover effects
 * - Clear active state indicators
 */

import React from 'react';
import { MoodType, TempoType, SortType, FilterState } from '../types';
import { colors, spacing, borderRadius, transitions, typography, moodGradients } from '../theme';

interface SearchBarProps {
  filterState: FilterState;
  onFilterChange: (newState: Partial<FilterState>) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ filterState, onFilterChange }) => {
  const moods: MoodType[] = ['relax', 'focus', 'workout', 'party', 'chill', 'energetic', 'romantic', 'melancholic'];
  const tempos: TempoType[] = ['slow', 'medium', 'fast'];
  const sortOptions: SortType[] = ['popularity', 'recent', 'duration'];
  
  // Toggle mood filter
  const toggleMood = (mood: MoodType) => {
    const newMoods = filterState.selectedMoods.includes(mood)
      ? filterState.selectedMoods.filter(m => m !== mood)
      : [...filterState.selectedMoods, mood];
    onFilterChange({ selectedMoods: newMoods });
  };
  
  // Clear all filters
  const clearFilters = () => {
    onFilterChange({
      searchQuery: '',
      selectedMoods: [],
      selectedTempo: null,
      sortBy: 'popularity'
    });
  };
  
  const hasActiveFilters = 
    filterState.searchQuery !== '' || 
    filterState.selectedMoods.length > 0 || 
    filterState.selectedTempo !== null ||
    filterState.sortBy !== 'popularity';
  
  return (
    <div style={styles.container}>
      {/* Search input */}
      <div style={styles.searchWrapper}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          type="text"
          placeholder="Search playlists or tracks..."
          value={filterState.searchQuery}
          onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
          style={styles.searchInput}
        />
        {filterState.searchQuery && (
          <button 
            style={styles.clearBtn}
            onClick={() => onFilterChange({ searchQuery: '' })}
            title="Clear search"
          >
            ✕
          </button>
        )}
      </div>
      
      {/* Filters section */}
      <div style={styles.filtersSection}>
        {/* Mood filters */}
        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Mood:</label>
          <div style={styles.moodChips}>
            {moods.map(mood => (
              <button
                key={mood}
                style={{
                  ...styles.moodChip,
                  background: filterState.selectedMoods.includes(mood) 
                    ? moodGradients[mood]
                    : colors.cardBg,
                  border: filterState.selectedMoods.includes(mood)
                    ? 'none'
                    : `1px solid ${colors.border}`,
                }}
                onClick={() => toggleMood(mood)}
              >
                {mood}
              </button>
            ))}
          </div>
        </div>
        
        {/* Tempo and Sort filters */}
        <div style={styles.selectGroup}>
          {/* Tempo filter */}
          <div style={styles.selectWrapper}>
            <label style={styles.filterLabel}>Tempo:</label>
            <select
              value={filterState.selectedTempo || ''}
              onChange={(e) => onFilterChange({ selectedTempo: e.target.value as TempoType || null })}
              style={styles.select}
            >
              <option value="">All</option>
              {tempos.map(tempo => (
                <option key={tempo} value={tempo}>
                  {tempo.charAt(0).toUpperCase() + tempo.slice(1)}
                </option>
              ))}
            </select>
          </div>
          
          {/* Sort filter */}
          <div style={styles.selectWrapper}>
            <label style={styles.filterLabel}>Sort by:</label>
            <select
              value={filterState.sortBy}
              onChange={(e) => onFilterChange({ sortBy: e.target.value as SortType })}
              style={styles.select}
            >
              {sortOptions.map(option => (
                <option key={option} value={option}>
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </option>
              ))}
            </select>
          </div>
          
          {/* Clear filters button */}
          {hasActiveFilters && (
            <button 
              style={styles.clearFiltersBtn}
              onClick={clearFilters}
            >
              Clear All Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Component styles
const styles: { [key: string]: React.CSSProperties } = {
  // Main container
  container: {
    width: '100%',
    marginBottom: spacing.xxl,
  },
  
  // Search input wrapper
  searchWrapper: {
    position: 'relative',
    marginBottom: spacing.xl,
  },
  
  searchIcon: {
    position: 'absolute',
    left: spacing.lg,
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: '1.2rem',
    pointerEvents: 'none',
  },
  
  // Search input field
  // Large, prominent with ample padding
  // Smooth focus transitions
  searchInput: {
    width: '100%',
    padding: `${spacing.lg} ${spacing.lg} ${spacing.lg} 3.5rem`,
    background: colors.cardBg,
    border: `2px solid ${colors.border}`,
    borderRadius: borderRadius.full,
    fontSize: typography.bodyLarge,
    color: colors.textPrimary,
    transition: `all ${transitions.normal}`,
  },
  
  clearBtn: {
    position: 'absolute',
    right: spacing.lg,
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: typography.bodyLarge,
    color: colors.textMuted,
    cursor: 'pointer',
    padding: spacing.sm,
    transition: `all ${transitions.fast}`,
  },
  
  // Filters section
  filtersSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.lg,
  },
  
  // Filter group for mood chips
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.md,
  },
  
  filterLabel: {
    fontSize: typography.bodySmall,
    fontWeight: typography.weightSemiBold,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  
  // Mood chips container
  moodChips: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  
  // Individual mood chip
  // Gradient background when selected
  // Smooth transitions
  moodChip: {
    padding: `${spacing.sm} ${spacing.lg}`,
    borderRadius: borderRadius.full,
    fontSize: typography.bodySmall,
    fontWeight: typography.weightSemiBold,
    color: colors.textPrimary,
    cursor: 'pointer',
    transition: `all ${transitions.fast}`,
    textTransform: 'capitalize',
  },
  
  // Select group for tempo and sort
  selectGroup: {
    display: 'flex',
    gap: spacing.lg,
    alignItems: 'flex-end',
    flexWrap: 'wrap',
  },
  
  selectWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.sm,
    flex: '1',
    minWidth: '150px',
  },
  
  // Select dropdown
  select: {
    padding: `${spacing.md} ${spacing.lg}`,
    background: colors.cardBg,
    border: `1px solid ${colors.border}`,
    borderRadius: borderRadius.md,
    fontSize: typography.body,
    color: colors.textPrimary,
    cursor: 'pointer',
    transition: `all ${transitions.fast}`,
  },
  
  // Clear all filters button
  clearFiltersBtn: {
    padding: `${spacing.md} ${spacing.xl}`,
    background: colors.accent,
    borderRadius: borderRadius.full,
    fontSize: typography.bodySmall,
    fontWeight: typography.weightSemiBold,
    color: colors.textPrimary,
    cursor: 'pointer',
    transition: `all ${transitions.fast}`,
    whiteSpace: 'nowrap',
  },
};

// Add hover and focus effects
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  /* Search input focus effect */
  input[style*="borderRadius: ${borderRadius.full}"]:focus {
    border-color: ${colors.accent};
    box-shadow: 0 0 0 3px rgba(255, 107, 157, 0.2);
  }
  
  /* Clear button hover */
  button[style*="position: absolute"][style*="right: ${spacing.lg}"]:hover {
    color: ${colors.textPrimary};
    transform: translateY(-50%) scale(1.2);
  }
  
  /* Mood chip hover effect */
  button[style*="textTransform: capitalize"]:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px ${colors.shadow};
  }
  
  /* Select hover effect */
  select:hover {
    border-color: ${colors.borderHover};
    background: ${colors.cardHoverBg};
  }
  
  /* Select focus effect */
  select:focus {
    outline: none;
    border-color: ${colors.accent};
    box-shadow: 0 0 0 3px rgba(255, 107, 157, 0.2);
  }
  
  /* Clear filters button hover */
  button[style*="background: ${colors.accent}"]:hover {
    background: ${colors.accentHover};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px ${colors.shadow};
  }
`;
document.head.appendChild(styleSheet);

export default SearchBar;
