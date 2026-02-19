import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import SearchBar from './components/SearchBar';
import { searchMovies } from './services/api';
import './App.css';

function App() {
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  // Predefined search queries for different categories
  const categories = [
    { title: 'Trending Now', query: 'action', type: '' },
    { title: 'Popular Movies', query: 'marvel', type: 'movie' },
    { title: 'TV Shows', query: 'breaking', type: 'series' },
    { title: 'Sci-Fi', query: 'star wars', type: '' },
  ];

  const handleSearch = useCallback(async (query) => {
    setIsSearching(true);
    try {
      const results = await searchMovies(query);
      setSearchResults({
        query,
        ...results
      });
    } catch (error) {
      console.error('Search failed:', error);
      setSearchResults({
        query,
        results: [],
        totalResults: 0,
        error: error.message
      });
    }
    setIsSearching(false);
  }, []);

  const clearSearch = () => {
    setSearchResults(null);
  };

  // Create fetch functions for each category
  const createFetchFunction = (query, type) => {
    return () => searchMovies(query, 1, type);
  };

  return (
    <div className="app">
      <Navbar />
      
      {/* Search Bar in Header */}
      <div className="search-container">
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Hero Section - Hidden during search */}
      {!searchResults && <Hero />}

      {/* Main Content */}
      <main className="main-content">
        {searchResults ? (
          // Search Results View
          <div className="search-results">
            <div className="search-header">
              <h2>
                Search Results for "{searchResults.query}"
                <span className="result-count">
                  ({searchResults.totalResults} found)
                </span>
              </h2>
              <button className="btn btn-secondary" onClick={clearSearch}>
                Back to Browse
              </button>
            </div>
            
            {isSearching ? (
              <div className="loading">Searching...</div>
            ) : searchResults.results?.length > 0 ? (
              <div className="results-grid">
                {searchResults.results.map((movie) => (
                  <div key={movie.imdbID} className="result-item">
                    <img 
                      src={movie.Poster} 
                      alt={movie.Title}
                      loading="lazy"
                    />
                    <div className="result-info">
                      <h3>{movie.Title}</h3>
                      <p>{movie.Year} • {movie.Type}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-results">
                <p>No movies found with valid posters.</p>
                <p className="hint">Try a different search term.</p>
              </div>
            )}
          </div>
        ) : (
          // Browse View - Movie Rows
          <>
            {categories.map((category) => (
              <MovieRow
                key={category.title}
                title={category.title}
                fetchMovies={createFetchFunction(category.query, category.type)}
                category={category.title}
              />
            ))}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-links">
            <a href="#">Audio Description</a>
            <a href="#">Help Center</a>
            <a href="#">Gift Cards</a>
            <a href="#">Media Center</a>
            <a href="#">Investor Relations</a>
            <a href="#">Jobs</a>
            <a href="#">Terms of Use</a>
            <a href="#">Privacy</a>
            <a href="#">Legal Notices</a>
            <a href="#">Cookie Preferences</a>
            <a href="#">Corporate Information</a>
            <a href="#">Contact Us</a>
          </div>
          <p className="copyright">
            © 2024 Netflix Clone. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
