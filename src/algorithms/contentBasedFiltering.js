// Content-Based Filtering Algorithm
// Recommends movies based on genres and attributes of movies the user liked

/**
 * Calculate similarity between two movies based on genres
 * @param {Object} movie1 - First movie object
 * @param {Object} movie2 - Second movie object
 * @returns {number} Similarity score between 0 and 1
 */
export const calculateMovieSimilarity = (movie1, movie2) => {
  const genres1 = new Set(movie1.genres);
  const genres2 = new Set(movie2.genres);

  // Calculate Jaccard similarity
  const intersection = new Set([...genres1].filter(x => genres2.has(x)));
  const union = new Set([...genres1, ...genres2]);

  if (union.size === 0) return 0;

  return intersection.size / union.size;
};

/**
 * Calculate user preference profile based on rated movies
 * @param {Object} userRatings - User's ratings {movieId: rating}
 * @param {Array} allMovies - All available movies
 * @returns {Object} Genre preference profile
 */
export const getUserPreferenceProfile = (userRatings, allMovies) => {
  const genreScores = {};
  const ratedMovies = Object.entries(userRatings);

  if (ratedMovies.length === 0) return genreScores;

  // Calculate average rating for each genre
  const genreTotals = {};
  const genreCounts = {};

  ratedMovies.forEach(([movieId, rating]) => {
    const movie = allMovies.find(m => m.id === Number(movieId));
    if (!movie) return;

    movie.genres.forEach(genre => {
      genreTotals[genre] = (genreTotals[genre] || 0) + rating;
      genreCounts[genre] = (genreCounts[genre] || 0) + 1;
    });
  });

  // Calculate average genre preferences
  Object.keys(genreTotals).forEach(genre => {
    genreScores[genre] = genreTotals[genre] / genreCounts[genre];
  });

  return genreScores;
};

/**
 * Calculate movie score based on user preferences
 * @param {Object} movie - Movie to score
 * @param {Object} userPreferences - User's genre preferences
 * @returns {number} Score for the movie
 */
export const calculateMovieScore = (movie, userPreferences) => {
  if (!movie.genres || movie.genres.length === 0) return 0;

  const genreScores = movie.genres.map(genre => userPreferences[genre] || 0);
  const averageScore = genreScores.reduce((a, b) => a + b, 0) / genreScores.length;

  // Boost score based on movie rating
  const ratingBoost = movie.rating / 10;

  return (averageScore * 0.7 + ratingBoost * 0.3);
};

/**
 * Content-based filtering recommendation
 * @param {string} userId - Current user ID
 * @param {Object} allUserRatings - All users' ratings
 * @param {Array} allMovies - All available movies
 * @returns {Array} Recommended movies with scores
 */
export const contentBasedFiltering = (userId, allUserRatings, allMovies) => {
  const userRatings = allUserRatings[userId];
  if (!userRatings) return [];

  const userRatedMovies = Object.keys(userRatings).map(Number);

  // Get user preference profile
  const userPreferences = getUserPreferenceProfile(userRatings, allMovies);

  // Score all unwatched movies
  const recommendations = allMovies
    .filter(movie => !userRatedMovies.includes(movie.id))
    .map(movie => ({
      ...movie,
      contentScore: calculateMovieScore(movie, userPreferences)
    }))
    .filter(movie => movie.contentScore > 0)
    .sort((a, b) => b.contentScore - a.contentScore)
    .slice(0, 5)
    .map(movie => ({
      ...movie,
      contentScore: (movie.contentScore * 100).toFixed(1)
    }));

  return recommendations;
};

/**
 * Get similar movies based on genre similarity
 * @param {number} movieId - Movie ID to find similar movies for
 * @param {Array} allMovies - All available movies
 * @returns {Array} Similar movies sorted by similarity
 */
export const getSimilarMovies = (movieId, allMovies) => {
  const targetMovie = allMovies.find(m => m.id === movieId);
  if (!targetMovie) return [];

  return allMovies
    .filter(m => m.id !== movieId)
    .map(movie => ({
      ...movie,
      similarity: calculateMovieSimilarity(targetMovie, movie)
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 5);
};
