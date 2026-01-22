# 🎵 MoodBeats - Music Discovery & Mood-based Playlist Explorer

A vibrant, immersive web application that allows users to explore music playlists based on mood or activity, preview tracks, save favorites, and discover new music through a visually stunning interface.

![MoodBeats Screenshot](https://via.placeholder.com/800x400/1a1a2e/ffffff?text=MoodBeats+-+Music+Discovery+App)

## 📋 Table of Contents

- [Overview](#overview)
- [Real-World Use Case](#real-world-use-case)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Design System](#design-system)
- [Architecture](#architecture)

---

## 🌟 Overview

MoodBeats is a music discovery platform designed to help users find the perfect playlist for any mood or activity. Whether you're looking to relax, focus, workout, or party, MoodBeats provides curated playlists with beautiful visual theming that matches each mood's emotional tone.

The application features:
- **Mood-based browsing** with 8 distinct mood categories
- **Immersive visuals** with gradient backgrounds and smooth animations
- **Track previews** to sample music before committing
- **Favorites system** to save playlists and individual tracks
- **Advanced filtering** by tempo, popularity, and search terms

---

## 🎯 Real-World Use Case

### Scenario
Sarah is a busy professional who uses music to enhance her daily activities. In the morning, she needs upbeat music to energize her commute. During work, she prefers focus-oriented ambient tracks. After work, she wants relaxing music to unwind.

### How MoodBeats Helps
1. **Morning**: Sarah opens MoodBeats and taps the "Energetic" mood button. She quickly browses featured playlists, previews a few tracks, and saves her favorites.

2. **Work Hours**: She switches to the "Focus" mood, filtering by "slow" tempo for deep work sessions. The visual theme shifts to calming blues, helping her concentrate.

3. **Evening**: She explores the "Relax" mood, discovering new meditation playlists. The purple gradient interface creates a peaceful atmosphere.

4. **Weekend Party**: Sarah hosts a gathering and uses the "Party" mood to find high-energy dance playlists. She can preview tracks to ensure they match the vibe she wants.

---

## ✨ Features

### 1. Browse Mood-based Playlists
**Implementation**: The `MoodSelector` component displays 8 mood categories (Relax, Focus, Workout, Party, Romantic, Melancholy, Energetic, Chill) as colorful gradient buttons. Each mood has:
- Unique color scheme defined in `moodThemes.ts`
- Emoji icons for quick visual identification
- Multi-select capability for combined mood filtering

```
Mood Categories:
🧘 Relax    - Purple gradients (#a855f7 → #6366f1)
🎯 Focus    - Blue gradients (#3b82f6 → #1d4ed8)
💪 Workout  - Red gradients (#ef4444 → #dc2626)
🎉 Party    - Pink gradients (#ec4899 → #be185d)
💕 Romantic - Rose gradients (#f472b6 → #db2777)
🌧️ Melancholy - Indigo gradients (#818cf8 → #4f46e5)
⚡ Energetic - Orange gradients (#fbbf24 → #f59e0b)
🌊 Chill    - Cyan gradients (#22d3d1 → #0891b2)
```

### 2. Playlist Detail View
**Implementation**: The `PlaylistDetail` component opens as a modal overlay when a playlist card is clicked. It displays:
- Large cover artwork with mood-themed gradient header
- Playlist description and metadata (track count, duration, popularity)
- Complete track list with the `TrackItem` component
- Play All and Save to Favorites actions

### 3. Track Preview & Favorites
**Implementation**: 
- **Preview**: The `AudioPlayer` component simulates a 30-second track preview with play/pause controls and progress bar
- **Favorites**: Both playlists and individual tracks can be marked as favorites via heart buttons. Favorite state is managed in the main App component and persisted across views

### 4. Search & Filters
**Implementation**: 
- **Search**: The `Header` component includes a search bar that filters playlists by name, description, track titles, and artist names
- **Filters**: The `FilterPanel` component provides:
  - Tempo filter (Slow/Medium/Fast)
  - Minimum popularity slider (0-100%)
  - Sort options (Most Popular, Most Recent, Name A-Z)

### 5. Discovery Highlights
**Implementation**: The `FeaturedSection` component displays:
- **Hero Playlist**: Large, visually prominent featured playlist
- **Trending Moods**: Popular mood categories as quick-access buttons
- **Featured Carousel**: Horizontal scroll of additional featured playlists

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI library with hooks |
| TypeScript | Type safety and better DX |
| CSS3 | Styling with modern features |
| Create React App | Build tooling |

### Key Technical Choices
- **Pure CSS** instead of CSS-in-JS for better performance and easier customization
- **useState/useMemo** for state management (no external state library needed)
- **CSS Custom Properties** for dynamic mood-based theming
- **CSS Grid/Flexbox** for responsive layouts

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Quick Start (Windows)

1. **Double-click `start.bat`**
   
   The script will:
   - Check for Node.js installation
   - Install dependencies (first run only)
   - Start the development server
   - Open your default browser to `http://localhost:3000`

### Manual Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm start
   ```

3. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

---

## 📁 Project Structure

```
music-discovery-app/
├── public/
│   ├── index.html          # HTML template
│   └── manifest.json       # PWA manifest
├── src/
│   ├── components/         # React components
│   │   ├── AudioPlayer/    # Mini player for track previews
│   │   ├── FeaturedSection/# Hero and featured playlists
│   │   ├── FilterPanel/    # Advanced filter options
│   │   ├── Header/         # App header with search
│   │   ├── MoodSelector/   # Mood category buttons
│   │   ├── PlaylistCard/   # Individual playlist card
│   │   ├── PlaylistDetail/ # Playlist detail modal
│   │   ├── PlaylistGrid/   # Grid layout for playlists
│   │   └── TrackItem/      # Individual track row
│   ├── data/
│   │   ├── mockData.ts     # Sample playlists and tracks
│   │   └── moodThemes.ts   # Color configurations
│   ├── types/
│   │   └── index.ts        # TypeScript interfaces
│   ├── App.tsx             # Main application component
│   ├── App.css             # Global styles
│   └── index.tsx           # Entry point
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── start.bat               # Windows startup script
└── README.md               # This file
```

---

## 🎨 Design System

### Color System

The app uses a dark theme with vibrant accent colors:

| Element | Color |
|---------|-------|
| Background Primary | `#0f0f1a` |
| Background Secondary | `#1a1a2e` |
| Text Primary | `#ffffff` |
| Text Secondary | `rgba(255, 255, 255, 0.7)` |
| Text Muted | `rgba(255, 255, 255, 0.5)` |

### Typography Scale

Using the Inter font family with a Minor Third scale (~1.2):

| Size | Value | Usage |
|------|-------|-------|
| xs | 0.75rem | Captions |
| sm | 0.8125rem | Meta text |
| base | 0.875rem | Body |
| md | 1rem | Inputs |
| lg | 1.125rem | Card titles |
| xl | 1.25rem | Section headings |
| 2xl | 1.5rem | Page sections |
| 3xl | 2rem | Hero titles |

### Spacing Rhythm

Base unit: 4px

Common values: 8, 12, 16, 20, 24, 32, 48, 64px

### Animation Principles

| Type | Duration | Easing |
|------|----------|--------|
| Hover states | 0.2s | ease |
| Transitions | 0.3s | ease |
| Modal open | 0.4s | ease-out |
| Decorative | 2s+ | ease-in-out |

---

## 🏗 Architecture

### State Management

The app uses React's built-in state management:

```typescript
// Main state in App.tsx
const [playlists, setPlaylists] = useState<Playlist[]>(mockPlaylists);
const [filters, setFilters] = useState<FilterState>(initialFilterState);
const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
```

### Data Flow

```
App (state owner)
├── Header (search input)
├── FeaturedSection (display only)
├── MoodSelector (filter actions)
├── FilterPanel (filter actions)
├── PlaylistGrid
│   └── PlaylistCard (favorite toggle, click to open)
├── PlaylistDetail (modal)
│   └── TrackItem (play, favorite)
└── AudioPlayer (playback controls)
```

### Component Patterns

1. **Container/Presenter**: App.tsx manages state, child components are presentational
2. **Compound Components**: PlaylistDetail contains TrackItem
3. **Controlled Inputs**: Search and filters controlled by App state

---

## 📝 Code Comments

All source files include comprehensive comments explaining:
- Component purpose and responsibilities
- Design decisions and rationale
- CSS class naming conventions
- Animation choices
- Responsive design breakpoints

---

## 🔧 Troubleshooting

### "Node.js is not installed" error
Download and install Node.js from [nodejs.org](https://nodejs.org/)

### Dependencies fail to install
1. Delete the `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

### Port 3000 is already in use
Either close the other application using port 3000, or modify `package.json`:
```json
"scripts": {
  "start": "set PORT=3001 && react-scripts start"
}
```

---

## 📄 License

This project is created for educational and demonstration purposes.

---

**Built with ❤️ using React and TypeScript**
