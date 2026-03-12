import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails } from '../services/movieService';
import '../styles/MovieDetail.css';

function MovieDetail() {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setLoading(true);
      const result = await getMovieDetails(imdbID);

      if (result.Error) {
        setError(result.Error);
      } else {
        setMovie(result);
      }

      setLoading(false);
    };

    fetchMovieDetails();
  }, [imdbID]);

  if (loading) {
    return (
      <div className="detail-loading">
        <div className="spinner"></div>
        <p>Loading movie details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="detail-error">
        <p>{error}</p>
        <button onClick={() => navigate('/')} className="back-button">
          ← Back to Search
        </button>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="detail-error">
        <p>Movie not found</p>
        <button onClick={() => navigate('/')} className="back-button">
          ← Back to Search
        </button>
      </div>
    );
  }

  const getRatingColor = (rating) => {
    const rate = parseFloat(rating);
    if (rate >= 8) return '#10b981';
    if (rate >= 6) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="movie-detail">
      <button onClick={() => navigate('/')} className="back-button">
        ← Back to Search
      </button>

      <div className="detail-container">
        <div className="poster-section">
          {movie.Poster && movie.Poster !== 'N/A' ? (
            <img src={movie.Poster} alt={movie.Title} className="detail-poster" />
          ) : (
            <div className="no-poster-large">
              <span>No Image Available</span>
            </div>
          )}
        </div>

        <div className="info-section">
          <h1 className="detail-title">{movie.Title}</h1>

          <div className="meta-info">
            <span className="meta-item">
              <strong>Year:</strong> {movie.Year}
            </span>
            <span className="meta-item">
              <strong>Rated:</strong> {movie.Rated !== 'N/A' ? movie.Rated : 'Not Rated'}
            </span>
            <span className="meta-item">
              <strong>Type:</strong> {movie.Type}
            </span>
            {movie.Runtime !== 'N/A' && (
              <span className="meta-item">
                <strong>Runtime:</strong> {movie.Runtime}
              </span>
            )}
          </div>

          <div className="ratings-section">
            {movie.imdbRating !== 'N/A' && (
              <div
                className="rating-box"
                style={{ borderLeftColor: getRatingColor(movie.imdbRating) }}
              >
                <span className="rating-label">IMDb Rating</span>
                <span
                  className="rating-value"
                  style={{ color: getRatingColor(movie.imdbRating) }}
                >
                  {movie.imdbRating}/10 ⭐
                </span>
              </div>
            )}
          </div>

          {movie.Genre && movie.Genre !== 'N/A' && (
            <div className="detail-section">
              <h3>Genres</h3>
              <div className="genres">
                {movie.Genre.split(', ').map((genre, index) => (
                  <span key={index} className="genre-tag">
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          )}

          {movie.Director && movie.Director !== 'N/A' && (
            <div className="detail-section">
              <h3>Director</h3>
              <p>{movie.Director}</p>
            </div>
          )}

          {movie.Writer && movie.Writer !== 'N/A' && (
            <div className="detail-section">
              <h3>Writer</h3>
              <p>{movie.Writer}</p>
            </div>
          )}

          {movie.Actors && movie.Actors !== 'N/A' && (
            <div className="detail-section">
              <h3>Cast</h3>
              <p>{movie.Actors}</p>
            </div>
          )}

          {movie.Plot && movie.Plot !== 'N/A' && (
            <div className="detail-section">
              <h3>Plot</h3>
              <p className="plot-text">{movie.Plot}</p>
            </div>
          )}

          {movie.Awards && movie.Awards !== 'N/A' && (
            <div className="detail-section">
              <h3>Awards</h3>
              <p className="awards-text">{movie.Awards}</p>
            </div>
          )}

          {movie.Country && movie.Country !== 'N/A' && (
            <div className="detail-section">
              <h3>Country</h3>
              <p>{movie.Country}</p>
            </div>
          )}

          {movie.Language && movie.Language !== 'N/A' && (
            <div className="detail-section">
              <h3>Language</h3>
              <p>{movie.Language}</p>
            </div>
          )}

          {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
            <div className="detail-section">
              <h3>Box Office</h3>
              <p className="box-office">{movie.BoxOffice}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
