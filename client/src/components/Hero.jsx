import React, { useState, useEffect } from 'react';
import { getMovieDetails } from '../services/api';
import './Hero.css';

const Hero = () => {
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch a featured movie (using a popular movie ID)
    const fetchFeaturedMovie = async () => {
      try {
        // Using The Dark Knight as featured movie (tt0468569)
        const response = await getMovieDetails('tt0468569');
        setFeaturedMovie(response.movie);
      } catch (error) {
        console.error('Failed to fetch featured movie:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedMovie();
  }, []);

  if (loading) {
    return <div className="hero-loading">Loading...</div>;
  }

  if (!featuredMovie) {
    return null;
  }

  return (
    <div 
      className="hero"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(20, 20, 20, 0.3), #141414), url(${featuredMovie.Poster})`
      }}
    >
      <div className="hero-content">
        <h1 className="hero-title">{featuredMovie.Title}</h1>
        <div className="hero-meta">
          <span className="hero-rating">{featuredMovie.imdbRating} Rating</span>
          <span className="hero-year">{featuredMovie.Year}</span>
          <span className="hero-runtime">{featuredMovie.Runtime}</span>
        </div>
        <p className="hero-description">{featuredMovie.Plot}</p>
        <div className="hero-buttons">
          <button className="btn btn-primary hero-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Play
          </button>
          <button className="btn btn-secondary hero-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
            </svg>
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
