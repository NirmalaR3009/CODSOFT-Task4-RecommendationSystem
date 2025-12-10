import React, { useState, useMemo } from 'react';
import MovieCard from './components/MovieCard';
import RecommendationPanel from './components/RecommendationPanel';
import UserSelector from './components/UserSelector';
import { moviesDatabase, userRatings as initialUserRatings } from './data/movies';
import { collaborativeFiltering } from './algorithms/collaborativeFiltering';
import { contentBasedFiltering } from './algorithms/contentBasedFiltering';
import './styles/App.css';

function App() {
  const [currentUser, setCurrentUser] = useState('user1');
  const [userRatings, setUserRatings] = useState(initialUserRatings);

  // Get available users
  const availableUsers = Object.keys(initialUserRatings);

  // Handle movie rating
  const handleRateMovie = (movieId, rating) => {
    const updatedRatings = { ...userRatings };
    
    if (!updatedRatings[currentUser]) {
      updatedRatings[currentUser] = {};
    }

    if (rating === 0 || rating === null) {
      delete updatedRatings[currentUser][movieId];
    } else {
      // Convert 1-10 scale to internal 1-5 scale for algorithm
      updatedRatings[currentUser][movieId] = Math.ceil(rating / 2);
    }

    setUserRatings(updatedRatings);
  };

  // Helper function to render star rating (10 stars) with click handlers
  const renderInteractiveStars = (movieId, currentRating = 0, onRate) => {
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

  // Calculate both recommendations
  const collaborativeRecs = useMemo(() => {
    return collaborativeFiltering(currentUser, userRatings, moviesDatabase);
  }, [currentUser, userRatings]);

  const contentRecs = useMemo(() => {
    return contentBasedFiltering(currentUser, userRatings, moviesDatabase);
  }, [currentUser, userRatings]);

  // Get current user's ratings
  const currentUserRatings = userRatings[currentUser] || {};
  const hasRatings = Object.keys(currentUserRatings).length > 0;

  // Get unrated movies
  const unratedMovies = moviesDatabase.filter(
    movie => !currentUserRatings[movie.id]
  );

  return (
    <div className="app">
      {/* Top Navigation Bar */}
      <div className="top-nav">
        <div className="nav-container">
          <div className="logo">
            <h1>🎬 MovieFlix</h1>
          </div>
          
          {/* User Profiles Selection */}
          <UserSelector
            currentUser={currentUser}
            onUserChange={setCurrentUser}
            availableUsers={availableUsers}
          />
        </div>
      </div>

      <div className="app-container">
        {/* Collaborative Filtering - TOP (First Priority) */}
        <div className="recommendations-section collaborative-section">
          <RecommendationPanel
            recommendations={collaborativeRecs}
            algorithm="Recommended For You"
            onRate={handleRateMovie}
            userRatings={currentUserRatings}
            hasRatings={hasRatings}
            renderStars={renderInteractiveStars}
          />
        </div>

        {/* Your Rated Movies Section */}
        {hasRatings && (
          <div className="recommendations-section rated-section">
            <div className="content-header">
              <h2>⭐ Your Rated Movies</h2>
              <p>Movies you've already rated</p>
            </div>
            <div className="horizontal-scroll-container">
              {moviesDatabase
                .filter(movie => currentUserRatings[movie.id])
                .map(movie => (
                  <div key={movie.id} className="horizontal-movie-card rated-card">
                    <div className="horizontal-poster">
                      <div className="poster-placeholder">{movie.title.substring(0, 1)}</div>
                      <div className="poster-score">{movie.rating.toFixed(1)}</div>
                    </div>
                    <div className="horizontal-movie-info">
                      <h4>{movie.title}</h4>
                      <div className="horizontal-genres">
                        {movie.genres.slice(0, 2).map(genre => (
                          <span key={genre} className="genre-tag">{genre}</span>
                        ))}
                      </div>
                      <div className="horizontal-rating">
                        <span className="star">Your Rating:</span>
                      </div>
                      <div className="rating-controls">
                        <div className="rating-stars interactive">
                          {renderInteractiveStars(movie.id, currentUserRatings[movie.id] * 2, handleRateMovie)}
                        </div>
                        <span className="rating-value">
                          {currentUserRatings[movie.id] * 2}/10
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Content-Based Filtering - MIDDLE (Horizontal Scroll) */}
        <div className="recommendations-section content-section">
          <div className="content-header">
            <h2>🎯 Because You Watched</h2>
            <p>Similar to movies you love (Match %)</p>
          </div>
          <div className="horizontal-scroll-container">
            {hasRatings && contentRecs.length > 0 ? (
              contentRecs.map(movie => (
                <div key={movie.id} className="horizontal-movie-card">
                  <div className="horizontal-poster">
                    <div className="poster-placeholder">{movie.title.substring(0, 1)}</div>
                    <div className="poster-score">{Math.round(movie.contentScore)}%</div>
                  </div>
                  <div className="horizontal-movie-info">
                    <h4>{movie.title}</h4>
                    <div className="horizontal-genres">
                      {movie.genres.slice(0, 2).map(genre => (
                        <span key={genre} className="genre-tag">{genre}</span>
                      ))}
                    </div>
                    <div className="horizontal-rating">
                      <span className="star">★ {movie.rating.toFixed(1)}</span>
                    </div>
                    <div className="rating-controls">
                      <div className="rating-stars interactive">
                        {renderInteractiveStars(movie.id, currentUserRatings[movie.id] ? currentUserRatings[movie.id] * 2 : 0, handleRateMovie)}
                      </div>
                      <span className="rating-value">
                        {currentUserRatings[movie.id] ? currentUserRatings[movie.id] * 2 : 0}/10
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-scroll">
                <p>Rate movies to see similar recommendations 👈</p>
              </div>
            )}
          </div>
        </div>

        {/* Movies to Rate Section - BOTTOM */}
        <div className="rating-section">
          <h2>📽️ Discover & Rate</h2>
          <p className="section-subtitle">Help us learn your taste</p>
          <div className="movies-grid">
            {unratedMovies.length > 0 ? (
              unratedMovies.map(movie => (
                <div key={movie.id} className="rating-movie-card">
                  <div className="rating-header">
                    <h3>{movie.title}</h3>
                    <span className="year">{movie.year}</span>
                  </div>

                  <div className="rating-genres">
                    {movie.genres.map(genre => (
                      <span key={genre} className="rating-genre-badge">
                        {genre}
                      </span>
                    ))}
                  </div>

                  <p className="rating-description">{movie.description}</p>

                  <div className="rating-info">
                    <span className="imdb">★ {movie.rating.toFixed(1)}</span>
                  </div>

                  <div className="rating-input">
                    <label>Rate this movie</label>
                    <div className="slider-container">
                      <div className="rating-stars-big interactive">
                        {renderInteractiveStars(movie.id, currentUserRatings[movie.id] ? currentUserRatings[movie.id] * 2 : 0, handleRateMovie)}
                      </div>
                      <span className="slider-value">
                        {currentUserRatings[movie.id] ? currentUserRatings[movie.id] * 2 : 'Not rated'}/10
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', color: '#999', padding: '40px 20px', gridColumn: '1/-1' }}>
                <p>✅ You've rated all movies! Great job learning the algorithm! 🎉</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
