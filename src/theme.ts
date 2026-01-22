/**
 * Color System and Design Tokens
 * 
 * This file defines the complete color palette and design system for the Music Discovery App.
 * Each mood has a unique gradient and color scheme to create visual distinction and emotional resonance.
 * 
 * Design Philosophy:
 * - Vibrant, bold colors that evoke emotion
 * - Gradients to create depth and visual interest
 * - High contrast for readability
 * - Smooth transitions between states
 */

// Mood-specific gradients - each mood has a unique visual identity
export const moodGradients = {
  relax: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', // Purple to deep purple
  focus: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', // Pink to coral
  workout: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', // Hot pink to yellow
  party: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)', // Cyan to deep purple
  chill: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', // Mint to soft pink
  energetic: 'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)', // Orange to red
  romantic: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', // Peach gradient
  melancholic: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', // Blue gradient
};

// Primary color palette
export const colors = {
  // Background colors
  darkBg: '#0a0e27',
  darkerBg: '#060814',
  cardBg: 'rgba(255, 255, 255, 0.05)',
  cardHoverBg: 'rgba(255, 255, 255, 0.08)',
  
  // Text colors
  textPrimary: '#ffffff',
  textSecondary: 'rgba(255, 255, 255, 0.7)',
  textMuted: 'rgba(255, 255, 255, 0.5)',
  
  // Accent colors
  accent: '#ff6b9d',
  accentHover: '#ff8fb3',
  success: '#4ade80',
  warning: '#fbbf24',
  
  // UI elements
  border: 'rgba(255, 255, 255, 0.1)',
  borderHover: 'rgba(255, 255, 255, 0.2)',
  shadow: 'rgba(0, 0, 0, 0.3)',
};

// Typography scale - harmonious font sizes following a modular scale
export const typography = {
  // Headings
  h1: '3rem', // 48px - Main page titles
  h2: '2.25rem', // 36px - Section titles
  h3: '1.75rem', // 28px - Card titles
  h4: '1.5rem', // 24px - Subsection titles
  h5: '1.25rem', // 20px - Small headings
  
  // Body text
  body: '1rem', // 16px - Regular text
  bodyLarge: '1.125rem', // 18px - Emphasized text
  bodySmall: '0.875rem', // 14px - Secondary text
  caption: '0.75rem', // 12px - Captions and labels
  
  // Font weights
  weightLight: 300,
  weightRegular: 400,
  weightMedium: 500,
  weightSemiBold: 600,
  weightBold: 700,
};

// Spacing system - consistent spacing rhythm using 8px base unit
export const spacing = {
  xs: '0.25rem', // 4px
  sm: '0.5rem', // 8px
  md: '1rem', // 16px
  lg: '1.5rem', // 24px
  xl: '2rem', // 32px
  xxl: '3rem', // 48px
  xxxl: '4rem', // 64px
};

// Border radius system
export const borderRadius = {
  sm: '0.375rem', // 6px
  md: '0.75rem', // 12px
  lg: '1rem', // 16px
  xl: '1.5rem', // 24px
  full: '9999px', // Fully rounded
};

// Animation and transition settings
export const transitions = {
  fast: '150ms ease',
  normal: '250ms ease',
  slow: '350ms ease',
  
  // Easing functions
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)', // Bouncy spring effect
};

// Z-index system for layering
export const zIndex = {
  base: 1,
  dropdown: 10,
  modal: 100,
  tooltip: 200,
  notification: 300,
};

// Breakpoints for responsive design
export const breakpoints = {
  mobile: '640px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1280px',
};

// Export mood colors for programmatic access
export const getMoodGradient = (mood: string): string => {
  return moodGradients[mood as keyof typeof moodGradients] || moodGradients.relax;
};
