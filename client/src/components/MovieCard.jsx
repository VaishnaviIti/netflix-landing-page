import React, { useState } from 'react';
import './MovieCard.css';

const MovieCard = ({ movie, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="movie-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick?.(movie)}
    >
      <div className="movie-card-image">
        <img 
          src={movie.Poster} 
          alt={movie.Title}
          loading="lazy"
        />
        {isHovered && (
          <div className="movie-card-overlay">
            <div className="movie-card-actions">
              <button className="action-btn play">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </button>
              <button className="action-btn add">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
              </button>
              <button className="action-btn like">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.Title}</h3>
        <div className="movie-card-meta">
          <span className="movie-card-year">{movie.Year}</span>
          {movie.Type && (
            <span className="movie-card-type">{movie.Type}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
