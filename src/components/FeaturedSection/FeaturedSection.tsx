/**
 * =============================================================================
 * FEATURED SECTION COMPONENT
 * =============================================================================
 * 
 * Hero section displaying featured playlists and trending moods.
 * Creates an immersive, visually striking introduction to the app.
 * 
 * DESIGN NOTES:
 * - Large hero card with gradient background
 * - Horizontal scroll for featured playlists
 * - Trending moods as compact pills
 * - Animated decorative elements
 */

import React from 'react';
import { Playlist, MoodCategory } from '../../types';
import { moodThemes } from '../../data/moodThemes';
import './FeaturedSection.css';

interface FeaturedSectionProps {
  featuredPlaylists: Playlist[];
  trendingMoods: MoodCategory[];
  onPlaylistClick: (playlist: Playlist) => void;
  onMoodClick: (mood: MoodCategory) => void;
}

/**
 * Format duration from seconds to human-readable format
 */
const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes} min`;
};

const FeaturedSection: React.FC<FeaturedSectionProps> = ({
  featuredPlaylists,
  trendingMoods,
  onPlaylistClick,
  onMoodClick,
}) => {
  // Get the primary featured playlist for the hero
  const heroPlaylist = featuredPlaylists[0];
  const otherFeatured = featuredPlaylists.slice(1, 5);

  return (
    <section className="featured-section">
      {/* Hero Playlist */}
      {heroPlaylist && (
        <article
          className="featured-hero"
          onClick={() => onPlaylistClick(heroPlaylist)}
          style={{
            '--gradient-start': moodThemes[heroPlaylist.mood].gradientStart,
            '--gradient-end': moodThemes[heroPlaylist.mood].gradientEnd,
          } as React.CSSProperties}
        >
          {/* Decorative animated circles */}
          <div className="featured-hero__decoration">
            <div className="featured-hero__circle featured-hero__circle--1" />
            <div className="featured-hero__circle featured-hero__circle--2" />
            <div className="featured-hero__circle featured-hero__circle--3" />
          </div>

          <div className="featured-hero__content">
            <span className="featured-hero__badge">
              ⭐ Featured Playlist
            </span>
            <h2 className="featured-hero__title">{heroPlaylist.name}</h2>
            <p className="featured-hero__description">
              {heroPlaylist.description}
            </p>
            <div className="featured-hero__meta">
              <span>{moodThemes[heroPlaylist.mood].emoji} {moodThemes[heroPlaylist.mood].name}</span>
              <span>•</span>
              <span>{heroPlaylist.tracks.length} tracks</span>
              <span>•</span>
              <span>{formatDuration(heroPlaylist.totalDuration)}</span>
            </div>
            <button className="featured-hero__cta">
              ▶ Explore Now
            </button>
          </div>

          <div className="featured-hero__artwork">
            <img
              src={heroPlaylist.coverImage}
              alt={heroPlaylist.name}
              className="featured-hero__image"
            />
          </div>
        </article>
      )}

      {/* Trending Moods */}
      <div className="featured-trending">
        <h3 className="featured-trending__title">🔥 Trending Moods</h3>
        <div className="featured-trending__list">
          {trendingMoods.map((mood) => {
            const theme = moodThemes[mood];
            return (
              <button
                key={mood}
                className="featured-trending__item"
                onClick={() => onMoodClick(mood)}
                style={{
                  '--gradient-start': theme.gradientStart,
                  '--gradient-end': theme.gradientEnd,
                } as React.CSSProperties}
              >
                <span className="featured-trending__emoji">{theme.emoji}</span>
                <span className="featured-trending__name">{theme.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Carousel */}
      {otherFeatured.length > 0 && (
        <div className="featured-carousel">
          <h3 className="featured-carousel__title">✨ More Featured</h3>
          <div className="featured-carousel__list">
            {otherFeatured.map((playlist) => (
              <article
                key={playlist.id}
                className="featured-carousel__item"
                onClick={() => onPlaylistClick(playlist)}
                style={{
                  '--gradient-start': moodThemes[playlist.mood].gradientStart,
                  '--gradient-end': moodThemes[playlist.mood].gradientEnd,
                } as React.CSSProperties}
              >
                <img
                  src={playlist.coverImage}
                  alt={playlist.name}
                  className="featured-carousel__image"
                />
                <div className="featured-carousel__overlay" />
                <div className="featured-carousel__info">
                  <span className="featured-carousel__mood">
                    {moodThemes[playlist.mood].emoji}
                  </span>
                  <h4 className="featured-carousel__name">{playlist.name}</h4>
                  <span className="featured-carousel__tracks">
                    {playlist.tracks.length} tracks
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default FeaturedSection;
