import axios from 'axios';

// API base URL - uses Vite proxy in development
const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Search movies through the Gateway
 * The OMDB_API_KEY stays on the server - browser never sees it
 * @param {string} query - Search query
 * @param {number} page - Page number (default: 1)
 * @param {string} type - Type filter (movie, series, episode)
 * @param {string} year - Year filter
 */
export const searchMovies = async (query, page = 1, type = '', year = '') => {
  try {
    const params = new URLSearchParams({
      s: query,
      page: page.toString()
    });
    
    if (type) params.append('type', type);
    if (year) params.append('y', year);

    const response = await api.get(`/movies?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('Search movies error:', error);
    throw error.response?.data || { error: 'Failed to search movies' };
  }
};

/**
 * Get movie details through the Gateway
 * The OMDB_API_KEY stays on the server - browser never sees it
 * @param {string} id - IMDB ID
 * @param {string} plot - Plot length (short/full)
 */
export const getMovieDetails = async (id, plot = 'full') => {
  try {
    const response = await api.get(`/movie/${id}?plot=${plot}`);
    return response.data;
  } catch (error) {
    console.error('Get movie details error:', error);
    throw error.response?.data || { error: 'Failed to get movie details' };
  }
};

/**
 * Health check
 */
export const checkHealth = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    console.error('Health check error:', error);
    throw error;
  }
};

export default api;
