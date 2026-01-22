# Moodwave — Music Discovery & Mood-based Playlist Explorer

A bold, media-rich React + TypeScript single-page experience for exploring music by mood or activity. Browse expressive playlist cards, open immersive details, preview tracks, and favorite what you love.

## Use Case
- Explore mood-based playlists (Relax, Focus, Workout, Party, etc.).
- Preview tracks inline and mark playlists or tracks as favorites (persisted in localStorage).
- Filter by mood, tempo, and popularity, or search by playlist, track, or artist keywords.
- See curated discovery highlights and trending moods on the home screen.

## Features and Implementation
- **Browse Mood-based Playlists**: Large gradient cards with cover art and tags in [src/components/PlaylistCard.tsx](src/components/PlaylistCard.tsx). Mood metadata and gradients live in [src/data/mockData.ts](src/data/mockData.ts).
- **Playlist Detail View**: Slide-in drawer showing tracks, metadata, and tags in [src/components/PlaylistDetail.tsx](src/components/PlaylistDetail.tsx).
- **Track Preview & Favorites**: Track preview via a shared `Audio` element and favorites persisted with [src/hooks/usePersistentSet.ts](src/hooks/usePersistentSet.ts); wiring lives in [src/App.tsx](src/App.tsx).
- **Search & Filters**: Keyword search plus mood/tempo/popularity filters in [src/components/SearchFilters.tsx](src/components/SearchFilters.tsx).
- **Discovery Highlights**: Curated and trending sections in [src/components/DiscoveryHighlights.tsx](src/components/DiscoveryHighlights.tsx).

## Run the UI (Windows)
1. Ensure Node.js (v18+) and npm are on PATH.
2. From the project root, double-click or run `start.bat`. The script will install dependencies if missing, start Vite, and open http://localhost:5173.

## Project Structure
- [src/App.tsx](src/App.tsx) — main page layout, state, filtering, preview, drawer.
- [src/components/](src/components) — UI building blocks (cards, filters, highlights, detail view).
- [src/data/mockData.ts](src/data/mockData.ts) — playlists, tracks, moods, and gradient theming.
- [src/styles/global.css](src/styles/global.css) — color system, typography scale, spacing rhythm, card layout, and motion notes.

## Notes on Design Choices
- **Color**: Vibrant gradients per mood; primary accent `#ff5f8f`, secondary `#5fb0ff`, support `#8af5d9` to keep contrast sharp.
- **Typography**: Space Grotesk (Google-hosted) for a geometric, energetic feel; headline sizes 32/24/18/16 for hierarchy.
- **Spacing**: 4px base with 8/12/16 multiples; cards use 18px radii and layered shadows for depth.
- **Motion**: 160ms ease transitions on hover and taps; drawer uses a blurred backdrop to keep immersion.

## Development Scripts
- `npm run dev` — start Vite dev server.
- `npm run build` — production build.
- `npm run preview` — preview production build locally.

## Dependencies
- React 18 + TypeScript + Vite.
- `lucide-react` for crisp iconography.

Feel free to tweak palettes or data in `src/data/mockData.ts` to match new moods or campaigns.
