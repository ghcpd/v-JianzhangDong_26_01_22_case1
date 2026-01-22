# MoodTunes - Music Discovery & Mood-based Playlist Explorer

![MoodTunes](https://img.shields.io/badge/React-18.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 📖 Project Overview

**MoodTunes** is a vibrant, immersive music discovery application that helps users explore and enjoy music based on their mood or activity. The application features a bold, colorful interface with smooth animations, gradient backgrounds, and an intuitive user experience designed for music exploration.

### Real-World Use Case

Imagine you're starting your workday and need focus music, or you're heading to the gym and want high-energy workout tracks. MoodTunes lets you instantly discover curated playlists tailored to your current mood or activity. Browse through visually distinct mood categories, preview tracks, save your favorites, and discover trending music—all in one beautifully designed interface.

## ✨ Key Features

### 1. Browse Mood-based Playlists
- **Visual Categories**: Each mood (Relax, Focus, Workout, Party, Chill, Energetic, Romantic, Melancholic) has a unique gradient color scheme
- **Large Card Layout**: Playlists are displayed as prominent, visually striking cards
- **Trending & New Badges**: Visual indicators for trending and newly added playlists
- **Favorite Toggle**: Quick access to mark playlists as favorites
- **Smooth Animations**: Cards animate on hover with scale and shadow effects

**Implementation**: The `PlaylistCard` component uses mood-specific gradients from the design system, with CSS transitions for hover effects and badges for visual emphasis.

### 2. Playlist Detail View
- **Full-Screen Modal**: Immersive view with gradient header matching the playlist mood
- **Complete Track Listing**: View all tracks with artist names, durations, and tempo indicators
- **Metadata Display**: Shows total tracks, duration, and popularity rating
- **Favorite Management**: Toggle favorites for both playlists and individual tracks
- **Smooth Transitions**: Modal slides in with scale animation

**Implementation**: The `PlaylistDetail` component renders as a modal overlay with backdrop blur, featuring a large gradient header and scrollable track list with individual controls.

### 3. Track Preview & Favorites
- **Track Preview Controls**: Play/pause button for each track
- **Visual Feedback**: Active preview tracks are highlighted with accent colors
- **Favorite Toggle**: Heart icon for marking tracks as favorites
- **Preview Indicator**: Floating notification showing currently playing track
- **Auto-stop**: Previews automatically stop after 30 seconds

**Implementation**: State management in the main `App` component tracks the currently playing preview and synchronizes it across the detail view and preview indicator.

### 4. Search & Filters
- **Keyword Search**: Search across playlist names, descriptions, tracks, and artists
- **Mood Filters**: Toggle multiple mood categories with colorful chips
- **Tempo Filter**: Filter by slow, medium, or fast tempo
- **Sort Options**: Sort by popularity, recency, or duration
- **Real-time Filtering**: Results update instantly as you type or change filters
- **Clear Filters**: One-click to reset all filters

**Implementation**: The `SearchBar` component manages filter state with mood chips styled using mood-specific gradients. The filtering logic in `App` processes all criteria and updates the display in real-time.

### 5. Discovery Highlights
- **Hero Featured Playlist**: Large banner showcasing the most popular playlist
- **Trending Section**: Horizontal carousel of trending playlists with ranking
- **New Releases**: Grid of newly added playlists with "NEW" badges
- **Mood Explorer**: Quick access grid to browse all mood categories
- **Curated Recommendations**: Visually emphasized content to aid discovery

**Implementation**: The `DiscoverySection` component analyzes playlist data to identify trending and new content, presenting it in various layouts (hero, carousel, grid) with staggered animations.

## 🎨 Design System

### Color Philosophy
The application uses a **vibrant, bold color palette** with strong gradients to evoke emotion and create visual hierarchy:

- **Background**: Deep dark tones (#0a0e27, #060814) for contrast
- **Mood Gradients**: Each mood has a unique gradient (e.g., purple for relax, hot pink-yellow for workout)
- **Accent Color**: Vibrant pink (#ff6b9d) for interactive elements
- **Transparency**: Strategic use of rgba and backdrop-filter for depth

### Typography Scale
- **Modular Scale**: Harmonious font sizes from 12px (captions) to 48px (hero titles)
- **Font Weights**: Range from 300 (light) to 700 (bold) for hierarchy
- **Line Height**: 1.2 for headings, 1.6 for body text

### Spacing Rhythm
- **8px Base Unit**: All spacing follows multiples of 8px (4px, 8px, 16px, 24px, 32px, 48px, 64px)
- **Consistent Padding**: Component padding uses the spacing scale for visual rhythm

### Animation System
- **Timing**: Fast (150ms), Normal (250ms), Slow (350ms) transitions
- **Easing**: Cubic-bezier functions for smooth, natural motion
- **Keyframes**: fadeIn, slideIn, scaleIn animations for component entrance
- **Hover Effects**: Transform and shadow transitions on interactive elements

### Layout Strategy
- **CSS Grid**: Responsive auto-fit grids for playlist cards (min 320px)
- **Flexbox**: For component layouts and alignment
- **Sticky Header**: Navigation stays visible during scroll
- **Modal Overlays**: Full-screen backdrops with backdrop-filter blur

## 🛠️ Technical Stack

- **Framework**: React 18.2.0
- **Language**: TypeScript 5.0.0
- **Build Tool**: Create React App with react-scripts
- **Styling**: CSS-in-JS with inline styles and dynamic style injection
- **State Management**: React Hooks (useState, useEffect)
- **Type Safety**: Full TypeScript coverage with interfaces for all data structures

## 📂 Project Structure

```
music-discovery-app/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── PlaylistCard.tsx    # Mood-based playlist cards
│   │   ├── PlaylistDetail.tsx  # Detailed playlist view modal
│   │   ├── SearchBar.tsx       # Search and filter interface
│   │   └── DiscoverySection.tsx # Discovery highlights
│   ├── types.ts                # TypeScript interfaces
│   ├── mockData.ts             # Sample playlist data
│   ├── theme.ts                # Design system tokens
│   ├── globalStyles.ts         # Global CSS styles
│   ├── App.tsx                 # Main application component
│   └── index.tsx               # React entry point
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── start.bat                   # Windows startup script
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Version 14 or higher (includes npm)
- Download from: https://nodejs.org/

### Installation & Running

#### Option 1: Quick Start (Recommended for Windows)

1. Double-click `start.bat` in the project folder
2. The script will automatically:
   - Check for Node.js installation
   - Install dependencies (first run only)
   - Start the development server
   - Open the app in your default browser

#### Option 2: Manual Start

1. Open a terminal/command prompt in the project folder

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. The application will automatically open at `http://localhost:3000`

### What to Expect

- **First Run**: Dependencies installation takes 2-5 minutes depending on your internet connection
- **Subsequent Runs**: The app starts in seconds
- **Browser**: Opens automatically in your default browser
- **Hot Reload**: Changes to code automatically refresh the page

### Stopping the Application

- Press `Ctrl+C` in the terminal/command prompt
- Or simply close the terminal window

## 🎯 Usage Guide

### Browsing Playlists

1. **Discovery Section**: Scroll through the featured playlist, trending section, and new releases
2. **Mood Explorer**: Click any mood card to see playlists in that category
3. **Playlist Cards**: Hover over cards to see animation effects
4. **Favorites**: Click the heart icon to mark playlists as favorites

### Searching & Filtering

1. **Search Bar**: Type keywords to search across playlists and tracks
2. **Mood Chips**: Click mood chips to filter by one or multiple moods
3. **Tempo Filter**: Select slow, medium, or fast from the dropdown
4. **Sort Options**: Sort results by popularity, recency, or duration
5. **Clear Filters**: Click "Clear All Filters" to reset

### Viewing Playlist Details

1. **Click Any Card**: Opens the full playlist detail modal
2. **Track List**: See all tracks with durations and tempo indicators
3. **Preview Tracks**: Click the play button to preview a track (simulated)
4. **Favorite Tracks**: Click the heart icon on individual tracks
5. **Back Button**: Return to the browse view

### Track Preview

1. **Preview Indicator**: A floating notification appears when previewing
2. **Active State**: The play button shows a pause icon for the active track
3. **Stop Preview**: Click the X on the preview indicator or click pause

## 🧪 Testing the Application

### Feature Checklist

- ✅ Browse mood-based playlists with distinct visual themes
- ✅ View detailed playlist information with track listings
- ✅ Preview tracks (simulated with UI feedback)
- ✅ Toggle favorites for playlists and tracks
- ✅ Search playlists and tracks by keyword
- ✅ Filter by mood, tempo, and sort options
- ✅ Explore discovery highlights and trending content
- ✅ Responsive animations and hover effects
- ✅ Smooth transitions between views

### Interactive Elements to Test

1. **Hover Effects**: Hover over playlist cards, buttons, and mood chips
2. **Modal Animation**: Open and close playlist details to see scale-in animation
3. **Search**: Try searching for "focus", "workout", or artist names
4. **Filters**: Combine multiple mood filters and tempo filters
5. **Preview**: Click play buttons to activate the preview indicator
6. **Favorites**: Toggle favorites and see heart icons update

## 📋 Dependencies

### Production Dependencies
- `react`: ^18.2.0 - UI framework
- `react-dom`: ^18.2.0 - React DOM renderer
- `typescript`: ^5.0.0 - Type safety and tooling
- `@types/react`: ^18.2.0 - React type definitions
- `@types/react-dom`: ^18.2.0 - React DOM type definitions

### Development Dependencies
- `react-scripts`: 5.0.1 - Build tooling and development server

### Note on Dependencies
All dependencies are standard React ecosystem packages. No hidden or complex dependencies are required. The application uses Create React App's built-in configuration for TypeScript support.

## 🎨 Customization

### Adding New Moods

1. Add the mood type to `src/types.ts`:
   ```typescript
   export type MoodType = 'relax' | 'focus' | 'your-new-mood';
   ```

2. Add the gradient to `src/theme.ts`:
   ```typescript
   export const moodGradients = {
     'your-new-mood': 'linear-gradient(135deg, #color1 0%, #color2 100%)',
   };
   ```

3. Add playlists with the new mood to `src/mockData.ts`

### Modifying Colors

Edit `src/theme.ts` to change:
- Background colors
- Text colors
- Accent colors
- Mood gradients

### Adjusting Animations

Edit `src/theme.ts` to modify:
- Transition timing
- Easing functions
- Animation durations

## 🔧 Troubleshooting

### Port Already in Use
If port 3000 is occupied:
1. Stop other applications using port 3000
2. Or the script will prompt to use an alternative port

### Dependencies Installation Fails
1. Check internet connection
2. Try clearing npm cache: `npm cache clean --force`
3. Delete `node_modules` folder and `package-lock.json`
4. Run `npm install` again

### Application Won't Start
1. Ensure Node.js version is 14 or higher: `node --version`
2. Check for errors in the terminal
3. Try deleting `node_modules` and reinstalling

### Browser Doesn't Open Automatically
1. The app is still running - check the terminal for the URL
2. Manually open `http://localhost:3000` in your browser

## 📝 Code Documentation

All code files include comprehensive comments explaining:
- **Component Purpose**: What each component does and why
- **Design Decisions**: Why specific styling or layout choices were made
- **State Management**: How data flows through the application
- **Event Handlers**: What happens when users interact
- **Styling Rationale**: Color systems, spacing, and animation choices

### Key Files to Review

- `src/App.tsx`: Main application logic and state management
- `src/theme.ts`: Complete design system documentation
- `src/components/`: Individual feature implementations
- `src/types.ts`: Data structure definitions

## 🌟 Future Enhancements

Potential features for expansion:
- Real audio playback with Web Audio API
- User authentication and personal favorites
- Social sharing of playlists
- AI-powered mood detection
- Integration with music streaming APIs (Spotify, Apple Music)
- Offline mode with cached playlists
- Playlist creation and editing
- Dark/light theme toggle

## 📄 License

This project is created as a demonstration UI case study. Feel free to use and modify for learning purposes.

## 🙏 Acknowledgments

- Design inspired by modern music streaming applications
- Color gradients curated for emotional resonance
- Built with React and TypeScript best practices

---

**Enjoy exploring music with MoodTunes! 🎵**

For questions or issues, please refer to the troubleshooting section or review the inline code documentation.
