import React from 'react';
import '../styles/MovieCard.css';

const MovieCard = ({ movie, onRate, userRating, isRecommended = false, score = null, renderStars }) => {
  const renderInteractiveStars = (movieId, currentRating = 0) => {
    const stars = [];
    for (let i = 1; i <= 10; i++) {
      stars.push(
        <span
          key={i}
          className={i <= currentRating ? 'star-filled' : 'star-empty'}
          onClick={() => onRate(movieId, i)}
          style={{ cursor: 'pointer' }}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className={`movie-card ${isRecommended ? 'recommended' : ''}`}>
      <div className="movie-header">
        <h3>{movie.title}</h3>
        <span className="movie-year">{movie.year}</span>
      </div>

      <div className="movie-genres">
        {movie.genres.map(genre => (
          <span key={genre} className="genre-badge">
            {genre}
          </span>
        ))}
      </div>

      <p className="movie-description">{movie.description}</p>

      <div className="movie-rating">
        <span className="imdb-rating">★ {movie.rating.toFixed(1)}</span>
      </div>

      {score && (
        <div className="recommendation-score">
          <span className="score-label">Match:</span>
          <span className="score-value">{Math.round(score)}%</span>
        </div>
      )}

      <div className="rating-input">
        <label>Your Rating:</label>
        <div className="rating-stars-card interactive">
          {renderInteractiveStars(movie.id, userRating ? userRating * 2 : 0)}
        </div>
        <span className="rating-display">
          {userRating ? userRating * 2 : 'Not rated'}/10
        </span>
      </div>
    </div>
  );
};

export default MovieCard;
