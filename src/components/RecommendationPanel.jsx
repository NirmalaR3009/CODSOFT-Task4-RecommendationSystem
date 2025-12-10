import React from 'react';
import MovieCard from './MovieCard';
import '../styles/RecommendationPanel.css';

const RecommendationPanel = ({ 
  recommendations, 
  algorithm, 
  onRate, 
  userRatings,
  hasRatings 
}) => {
  if (!hasRatings) {
    return (
      <div className="recommendation-panel empty">
        <div className="empty-state">
          <h3>📽️ No Recommendations Yet</h3>
          <p>Rate some movies first to get personalized recommendations!</p>
        </div>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return (
      <div className="recommendation-panel empty">
        <div className="empty-state">
          <h3>No recommendations available</h3>
          <p>Try rating more movies to get better recommendations</p>
        </div>
      </div>
    );
  }

  return (
    <div className="recommendation-panel">
      <div className="panel-header">
        <h2>Recommended for You</h2>
        <span className="algorithm-badge">{algorithm}</span>
      </div>
      <div className="recommendations-grid">
        {recommendations.map(movie => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onRate={onRate}
            userRating={userRatings[movie.id]}
            isRecommended={true}
            score={movie.similarityScore || movie.contentScore}
          />
        ))}
      </div>
    </div>
  );
};

export default RecommendationPanel;
