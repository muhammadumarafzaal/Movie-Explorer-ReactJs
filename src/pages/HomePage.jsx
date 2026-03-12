import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { searchMovies } from '../services/movieService';
import '../styles/HomePage.css';

function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();

  const itemsPerPage = 10;
  const totalPages = Math.ceil(totalResults / itemsPerPage);

  const handleSearch = async (e) => {
    e.preventDefault();
    const query = searchInputRef.current.value.trim();

    if (!query) {
      setError('Please enter a movie name');
      return;
    }

    setLoading(true);
    setError('');
    setCurrentPage(1);
    setHasSearched(true);

    const result = await searchMovies(query, 1);

    if (result.Error) {
      setError(result.Error);
      setMovies([]);
      setTotalResults(0);
    } else {
      setMovies(result.Search || []);
      setTotalResults(parseInt(result.totalResults) || 0);
    }

    setLoading(false);
  };

  const handlePagination = async (page) => {
    setLoading(true);
    setError('');

    const query = searchInputRef.current.value.trim();
    const result = await searchMovies(query, page);

    if (result.Error) {
      setError(result.Error);
      setMovies([]);
    } else {
      setMovies(result.Search || []);
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    setLoading(false);
  };

  const handleMovieClick = (imdbID) => {
    navigate(`/movie/${imdbID}`);
  };

  useEffect(() => {
    // Set focus to search input on component mount
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  return (
    <div className="home-page">
      <div className="search-container">
        <div className="search-header">
          <h1 className="app-title">🎬 Movie Explorer</h1>
          <p className="app-subtitle">Discover movies from around the world</p>
        </div>

        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-wrapper">
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search for movies, TV shows, or episodes..."
              className="search-input"
            />
            <button type="submit" className="search-button">
              Search
            </button>
          </div>
        </form>

        {error && <div className="error-message">{error}</div>}
      </div>

      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading movies...</p>
        </div>
      )}

      {!loading && hasSearched && movies.length === 0 && !error && (
        <div className="no-results">
          <p>No movies found. Try a different search.</p>
        </div>
      )}

      {!loading && movies.length > 0 && (
        <>
          <div className="results-info">
            <p>Found {totalResults} result(s)</p>
          </div>

          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => handlePagination(currentPage - 1)}
                disabled={currentPage === 1}
                className="pagination-btn"
              >
                ← Previous
              </button>

              <div className="page-info">
                <span>
                  Page {currentPage} of {totalPages}
                </span>
              </div>

              <button
                onClick={() => handlePagination(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="pagination-btn"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}

      {!hasSearched && !loading && (
        <div className="welcome-section">
          <div className="welcome-content">
            <h2>Welcome to Movie Explorer</h2>
            <p>Search for your favorite movies and get detailed information about them.</p>
            <div className="featured-text">
              <p>✨ Search for movies by title</p>
              <p>📄 View detailed information including plot, ratings, and cast</p>
              <p>⭐ Browse through different types of content</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HomePage;
