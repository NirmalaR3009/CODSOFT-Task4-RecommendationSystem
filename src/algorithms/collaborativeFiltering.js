// Collaborative Filtering Algorithm
// Based on user-to-user similarity and rating patterns

/**
 * Calculate similarity between two users using Cosine Similarity
 * @param {Object} user1Ratings - Ratings of user 1 {movieId: rating}
 * @param {Object} user2Ratings - Ratings of user 2 {movieId: rating}
 * @returns {number} Similarity score between 0 and 1
 */
export const calculateUserSimilarity = (user1Ratings, user2Ratings) => {
  const commonMovies = Object.keys(user1Ratings).filter(
    movieId => user2Ratings[movieId] !== undefined
  );

  if (commonMovies.length === 0) return 0;

  let dotProduct = 0;
  let magnitude1 = 0;
  let magnitude2 = 0;

  commonMovies.forEach(movieId => {
    const r1 = user1Ratings[movieId];
    const r2 = user2Ratings[movieId];

    dotProduct += r1 * r2;
    magnitude1 += r1 * r1;
    magnitude2 += r2 * r2;
  });

  magnitude1 = Math.sqrt(magnitude1);
  magnitude2 = Math.sqrt(magnitude2);

  if (magnitude1 === 0 || magnitude2 === 0) return 0;

  return dotProduct / (magnitude1 * magnitude2);
};

/**
 * Find similar users and recommend movies they liked
 * @param {string} userId - Current user ID
 * @param {Object} allUserRatings - All users' ratings
 * @param {Array} allMovies - All available movies
 * @returns {Array} Recommended movies with scores
 */
export const collaborativeFiltering = (userId, allUserRatings, allMovies) => {
  const userRatings = allUserRatings[userId];
  if (!userRatings) return [];

  const userRatedMovies = Object.keys(userRatings).map(Number);
  const recommendations = {};

  // Calculate similarity with all other users
  const userSimilarities = [];
  Object.entries(allUserRatings).forEach(([otherUserId, otherRatings]) => {
    if (otherUserId === userId) return;

    const similarity = calculateUserSimilarity(userRatings, otherRatings);
    if (similarity > 0) {
      userSimilarities.push({ userId: otherUserId, similarity, ratings: otherRatings });
    }
  });

  // Collect recommendations from similar users
  userSimilarities.forEach(({ similarity, ratings }) => {
    Object.entries(ratings).forEach(([movieId, rating]) => {
      const movieIdNum = Number(movieId);

      // Skip movies user has already rated
      if (userRatedMovies.includes(movieIdNum)) return;

      if (!recommendations[movieIdNum]) {
        recommendations[movieIdNum] = { score: 0, weightSum: 0 };
      }

      // Weight the recommendation by user similarity and rating
      recommendations[movieIdNum].score += similarity * rating;
      recommendations[movieIdNum].weightSum += Math.abs(similarity);
    });
  });

  // Calculate weighted average scores
  const recommendedMovies = Object.entries(recommendations)
    .map(([movieId, { score, weightSum }]) => ({
      movieId: Number(movieId),
      score: weightSum > 0 ? score / weightSum : 0
    }))
    .filter(rec => rec.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  return recommendedMovies.map(rec => ({
    ...allMovies.find(m => m.id === rec.movieId),
    similarityScore: (rec.score * 100).toFixed(1)
  }));
};
