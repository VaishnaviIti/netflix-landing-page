import React, { useState, useEffect, useRef } from 'react';
import MovieCard from './MovieCard';
import './MovieRow.css';

const MovieRow = ({ title, fetchMovies, category }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const rowRef = useRef(null);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        const data = await fetchMovies();
        setMovies(data.results || []);
      } catch (err) {
        setError(err.message || 'Failed to load movies');
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [fetchMovies]);

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const scrollAmount = 800;
      const newPosition = direction === 'left' 
        ? Math.max(0, scrollPosition - scrollAmount)
        : scrollPosition + scrollAmount;
      
      rowRef.current.scrollTo({
        left: newPosition,
        behavior: 'smooth'
      });
      
      setScrollPosition(newPosition);
    }
  };

  if (loading) {
    return (
      <div className="movie-row">
        <h2 className="row-title">{title}</h2>
        <div className="row-loading">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="movie-row">
        <h2 className="row-title">{title}</h2>
        <div className="row-error">{error}</div>
      </div>
    );
  }

  if (movies.length === 0) {
    return null;
  }

  return (
    <div className="movie-row">
      <h2 className="row-title">{title}</h2>
      <div className="row-container">
        <button 
          className="scroll-btn left"
          onClick={() => handleScroll('left')}
          style={{ opacity: scrollPosition > 0 ? 1 : 0 }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </button>
        
        <div className="row-movies" ref={rowRef}>
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
        
        <button 
          className="scroll-btn right"
          onClick={() => handleScroll('right')}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
