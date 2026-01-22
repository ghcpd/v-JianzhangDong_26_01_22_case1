/**
 * Global Styles
 * 
 * Base styling for the entire application including:
 * - CSS Reset
 * - Global layout styles
 * - Typography defaults
 * - Scrollbar customization
 * - Animation keyframes
 */

import { colors, typography, transitions } from './theme';

export const globalStyles = `
  /* CSS Reset and base styles */
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  html, body, #root {
    width: 100%;
    height: 100%;
    overflow-x: hidden;
  }
  
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${colors.darkerBg};
    color: ${colors.textPrimary};
    font-size: ${typography.body};
    line-height: 1.6;
  }
  
  /* Custom scrollbar styling */
  ::-webkit-scrollbar {
    width: 12px;
    height: 12px;
  }
  
  ::-webkit-scrollbar-track {
    background: ${colors.darkerBg};
  }
  
  ::-webkit-scrollbar-thumb {
    background: ${colors.cardBg};
    border-radius: 6px;
    border: 2px solid ${colors.darkerBg};
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: ${colors.cardHoverBg};
  }
  
  /* Typography defaults */
  h1, h2, h3, h4, h5, h6 {
    font-weight: ${typography.weightBold};
    line-height: 1.2;
    margin-bottom: 0.5em;
  }
  
  h1 {
    font-size: ${typography.h1};
  }
  
  h2 {
    font-size: ${typography.h2};
  }
  
  h3 {
    font-size: ${typography.h3};
  }
  
  p {
    margin-bottom: 1em;
  }
  
  /* Button reset */
  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    background: none;
    color: inherit;
  }
  
  /* Link reset */
  a {
    text-decoration: none;
    color: inherit;
  }
  
  /* Input reset */
  input {
    font-family: inherit;
    border: none;
    outline: none;
  }
  
  /* Animation keyframes */
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideIn {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(0);
    }
  }
  
  @keyframes scaleIn {
    from {
      transform: scale(0.95);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }
  
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
  
  @keyframes shimmer {
    0% {
      background-position: -1000px 0;
    }
    100% {
      background-position: 1000px 0;
    }
  }
  
  /* Utility classes */
  .fade-in {
    animation: fadeIn ${transitions.slow} ${transitions.easeOut};
  }
  
  .slide-in {
    animation: slideIn ${transitions.normal} ${transitions.easeOut};
  }
  
  .scale-in {
    animation: scaleIn ${transitions.normal} ${transitions.spring};
  }
  
  /* Text selection */
  ::selection {
    background: ${colors.accent};
    color: ${colors.textPrimary};
  }
`;
