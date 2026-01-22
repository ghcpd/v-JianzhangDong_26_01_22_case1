/**
 * =============================================================================
 * MOOD THEMES CONFIGURATION
 * =============================================================================
 * 
 * COLOR SYSTEM DOCUMENTATION
 * --------------------------
 * 
 * The color system is designed around the psychological associations of colors
 * with different moods and emotional states:
 * 
 * 1. RELAX (Purple/Lavender): Calming, peaceful, associated with meditation
 *    - Primary: #9b59b6 (Amethyst purple)
 *    - Creates a sense of tranquility and peace
 * 
 * 2. FOCUS (Blue): Concentration, clarity, productivity
 *    - Primary: #3498db (Bright blue)
 *    - Blue is proven to enhance focus and reduce stress
 * 
 * 3. WORKOUT (Red/Orange): Energy, power, motivation
 *    - Primary: #e74c3c (Vibrant red)
 *    - Red increases heart rate and creates urgency
 * 
 * 4. PARTY (Magenta/Pink): Celebration, excitement, fun
 *    - Primary: #e91e63 (Hot pink)
 *    - Vibrant and festive, associated with nightlife
 * 
 * 5. ROMANTIC (Rose/Pink): Love, intimacy, warmth
 *    - Primary: #ec407a (Rose pink)
 *    - Soft pink evokes feelings of love and tenderness
 * 
 * 6. MELANCHOLY (Deep Blue): Sadness, reflection, introspection
 *    - Primary: #5c6bc0 (Indigo)
 *    - Deeper blues evoke thoughtfulness and emotion
 * 
 * 7. ENERGETIC (Yellow/Orange): Happiness, optimism, vitality
 *    - Primary: #f39c12 (Bright orange)
 *    - Warm colors create feelings of energy and joy
 * 
 * 8. CHILL (Teal/Cyan): Relaxed, casual, modern
 *    - Primary: #00bcd4 (Cyan)
 *    - Cool tones for laid-back vibes
 * 
 * GRADIENT STRATEGY
 * -----------------
 * Each mood uses a gradient from a lighter to darker shade of its primary color.
 * This creates depth and visual interest while maintaining mood consistency.
 * Gradients are typically applied at 135° angle (top-left to bottom-right)
 * for a dynamic, modern feel.
 */

import { MoodTheme, MoodCategory } from '../types';

/**
 * Complete mood theme definitions with color configurations
 */
export const moodThemes: Record<MoodCategory, MoodTheme> = {
  relax: {
    mood: 'relax',
    name: 'Relax',
    emoji: '🧘',
    primaryColor: '#9b59b6',
    secondaryColor: '#8e44ad',
    gradientStart: '#a855f7',
    gradientEnd: '#6366f1',
    textColor: '#ffffff',
  },
  focus: {
    mood: 'focus',
    name: 'Focus',
    emoji: '🎯',
    primaryColor: '#3498db',
    secondaryColor: '#2980b9',
    gradientStart: '#3b82f6',
    gradientEnd: '#1d4ed8',
    textColor: '#ffffff',
  },
  workout: {
    mood: 'workout',
    name: 'Workout',
    emoji: '💪',
    primaryColor: '#e74c3c',
    secondaryColor: '#c0392b',
    gradientStart: '#ef4444',
    gradientEnd: '#dc2626',
    textColor: '#ffffff',
  },
  party: {
    mood: 'party',
    name: 'Party',
    emoji: '🎉',
    primaryColor: '#e91e63',
    secondaryColor: '#c2185b',
    gradientStart: '#ec4899',
    gradientEnd: '#be185d',
    textColor: '#ffffff',
  },
  romantic: {
    mood: 'romantic',
    name: 'Romantic',
    emoji: '💕',
    primaryColor: '#ec407a',
    secondaryColor: '#d81b60',
    gradientStart: '#f472b6',
    gradientEnd: '#db2777',
    textColor: '#ffffff',
  },
  melancholy: {
    mood: 'melancholy',
    name: 'Melancholy',
    emoji: '🌧️',
    primaryColor: '#5c6bc0',
    secondaryColor: '#3f51b5',
    gradientStart: '#818cf8',
    gradientEnd: '#4f46e5',
    textColor: '#ffffff',
  },
  energetic: {
    mood: 'energetic',
    name: 'Energetic',
    emoji: '⚡',
    primaryColor: '#f39c12',
    secondaryColor: '#e67e22',
    gradientStart: '#fbbf24',
    gradientEnd: '#f59e0b',
    textColor: '#1a1a2e',
  },
  chill: {
    mood: 'chill',
    name: 'Chill',
    emoji: '🌊',
    primaryColor: '#00bcd4',
    secondaryColor: '#0097a7',
    gradientStart: '#22d3d1',
    gradientEnd: '#0891b2',
    textColor: '#ffffff',
  },
};

/**
 * Helper function to get mood theme by category
 */
export const getMoodTheme = (mood: MoodCategory): MoodTheme => {
  return moodThemes[mood];
};

/**
 * Get CSS gradient string for a mood
 */
export const getMoodGradient = (mood: MoodCategory): string => {
  const theme = moodThemes[mood];
  return `linear-gradient(135deg, ${theme.gradientStart}, ${theme.gradientEnd})`;
};

/**
 * Get all mood categories as an array
 */
export const allMoodCategories: MoodCategory[] = [
  'relax',
  'focus',
  'workout',
  'party',
  'romantic',
  'melancholy',
  'energetic',
  'chill',
];
