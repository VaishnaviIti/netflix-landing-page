import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const OMDB_API_KEY = process.env.OMDB_API_KEY;
const OMDB_BASE_URL = 'http://www.omdbapi.com';

// Middleware
app.use(cors());
app.use(express.json());

// Validate OMDB API key is configured
if (!OMDB_API_KEY || OMDB_API_KEY === 'your_omdb_api_key_here') {
  console.warn('WARNING: OMDB_API_KEY is not configured. Please set it in your .env file.');
}

/**
 * Gateway Endpoint: Search Movies
 * GET /api/movies?s=query
 * Proxies to: omdbapi.com/?s=query&apikey=KEY
 * Filters out results without valid posters
 */
app.get('/api/movies', async (req, res) => {
  try {
    const { s, page = 1, type, y } = req.query;
    
    if (!s) {
      return res.status(400).json({ 
        error: 'Bad Request', 
        message: 'Search query parameter "s" is required' 
      });
    }

    // Build OMDB API URL
    const params = new URLSearchParams({
      s: s,
      apikey: OMDB_API_KEY,
      page: page.toString()
    });

    if (type) params.append('type', type);
    if (y) params.append('y', y);

    const omdbUrl = `${OMDB_BASE_URL}/?${params.toString()}`;
    
    console.log(`[Gateway] Searching movies: "${s}"`);
    
    const response = await axios.get(omdbUrl);
    const data = response.data;

    // Handle OMDB API errors
    if (data.Response === 'False') {
      return res.status(404).json({
        error: 'Not Found',
        message: data.Error || 'No movies found'
      });
    }

    // Data Cleaning: Filter out results without valid posters
    const filteredResults = data.Search.filter(movie => {
      // Check if poster exists and is not "N/A"
      return movie.Poster && movie.Poster !== 'N/A' && movie.Poster.trim() !== '';
    });

    console.log(`[Gateway] Found ${data.Search.length} results, ${filteredResults.length} with valid posters`);

    res.json({
      success: true,
      totalResults: filteredResults.length,
      results: filteredResults
    });

  } catch (error) {
    console.error('[Gateway] Search error:', error.message);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch movies from OMDB API'
    });
  }
});

/**
 * Gateway Endpoint: Get Movie Details
 * GET /api/movie/:id
 * Proxies to: omdbapi.com/?i=id&apikey=KEY
 */
app.get('/api/movie/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { plot = 'full' } = req.query;

    if (!id) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Movie ID is required'
      });
    }

    // Build OMDB API URL
    const params = new URLSearchParams({
      i: id,
      apikey: OMDB_API_KEY,
      plot: plot
    });

    const omdbUrl = `${OMDB_BASE_URL}/?${params.toString()}`;
    
    console.log(`[Gateway] Fetching movie details: ${id}`);
    
    const response = await axios.get(omdbUrl);
    const data = response.data;

    // Handle OMDB API errors
    if (data.Response === 'False') {
      return res.status(404).json({
        error: 'Not Found',
        message: data.Error || 'Movie not found'
      });
    }

    res.json({
      success: true,
      movie: data
    });

  } catch (error) {
    console.error('[Gateway] Details error:', error.message);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch movie details from OMDB API'
    });
  }
});

// Root endpoint - API info
app.get('/', (req, res) => {
  res.json({
    name: 'OMDB API Gateway',
    version: '1.0.0',
    description: 'Secure Gateway for OMDB API - API Key is hidden from browser',
    endpoints: {
      'GET /': 'This info page',
      'GET /api/health': 'Health check',
      'GET /api/movies?s=query': 'Search movies (filters out results without posters)',
      'GET /api/movie/:id': 'Get movie details by IMDB ID'
    },
    documentation: 'See README.md for usage instructions'
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    gateway: 'OMDB API Gateway',
    timestamp: new Date().toISOString()
  });
});

// Serve static files from client build in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('[Gateway] Unhandled error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'Something went wrong'
  });
});

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║           OMDB API Gateway Server                          ║
╠════════════════════════════════════════════════════════════╣
║  Server running on: http://localhost:${PORT}                  ║
║                                                            ║
║  Endpoints:                                                ║
║    GET /api/health        - Health check                   ║
║    GET /api/movies?s=...  - Search movies                  ║
║    GET /api/movie/:id     - Get movie details              ║
║                                                            ║
║  Security: OMDB_API_KEY is hidden from browser             ║
║  Data Cleaning: Results without posters are filtered       ║
╚════════════════════════════════════════════════════════════╝
  `);
});
