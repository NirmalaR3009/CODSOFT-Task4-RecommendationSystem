# Implementation Notes for AI Interview

## 📚 Algorithms Explained (For Your Interview!)

### 1. Collaborative Filtering - How It Works

**Problem**: How do we find movies that users like based on others' preferences?

**Solution**: If two users rate movies similarly, they probably like the same things!

**Steps**:
1. **Calculate User Similarity** using Cosine Similarity
   ```
   similarity = (user1 · user2) / (||user1|| × ||user2||)
   ```
   - Takes dot product of rating vectors
   - Normalizes by magnitude of each vector
   - Results in value between 0 and 1

2. **Find Similar Users**
   - Compare current user with all other users
   - Keep users with similarity > 0

3. **Weighted Recommendation**
   ```
   score = Σ(similarity × rating) / Σ(|similarity|)
   ```
   - For each movie not seen by current user
   - Collect ratings from similar users
   - Weight by how similar they are
   - Average weighted ratings

**Example**:
```
User A rated: Movie1=5, Movie2=4, Movie3=5
User B rated: Movie1=5, Movie2=4, Movie3=5

Similarity = (5×5 + 4×4 + 5×5) / √(5²+4²+5²) × √(5²+4²+5²)
           = (25 + 16 + 25) / √66 × √66
           = 66 / 66 = 1.0 (perfect match!)

If User B watched Movie4=5 but User A hasn't:
User A gets Movie4 recommendation score = 1.0 × 5 = 5
```

**Advantages**:
- Discovers unexpected movies
- Works across genres
- Leverages collective intelligence

**Disadvantages**:
- Cold start problem (new users/movies)
- Sparsity (not all movies rated)
- Popularity bias

### 2. Content-Based Filtering - How It Works

**Problem**: How do we recommend movies based on what the user likes?

**Solution**: If a user liked action movies, recommend more action movies!

**Steps**:
1. **Build User Preference Profile**
   ```
   For each genre:
   avg_rating = sum of user's ratings for that genre / count
   ```

2. **Score Unrated Movies**
   ```
   score = (genre_preference_score × 0.7) + (movie_rating / 10 × 0.3)
   ```
   - 70% weight: How much user likes that genre
   - 30% weight: Movie's overall IMDB quality
   - Balances personalization with quality

3. **Sort and Recommend**
   - Top 5 movies by score

**Example**:
```
User A's genre preferences:
- Drama: 4.5/5 (avg from rated dramas)
- Action: 3.0/5 (avg from rated actions)
- Sci-Fi: 4.8/5 (avg from rated sci-fi)

Movie to recommend: Inception (Action+Sci-Fi, Rating=8.8)
score = ((3.0 + 4.8) / 2 × 0.7) + (8.8/10 × 0.3)
      = (3.9 × 0.7) + (0.88 × 0.3)
      = 2.73 + 0.264
      = 2.994 (Good score!)
```

**Advantages**:
- No cold start problem
- Explains recommendations (shows genres)
- Consistent recommendations

**Disadvantages**:
- Boring (similar recommendations)
- Can't discover new genres
- Limited by available features

### 3. Comparison Matrix

| Aspect | Collaborative | Content-Based |
|--------|---------------|----------------|
| **Basis** | User similarity | Item features |
| **Data Needed** | Ratings only | Item metadata |
| **Cold Start** | ❌ Problem | ✅ Handles well |
| **Discovery** | ✅ Good | ❌ Limited |
| **Explanation** | Harder | ✅ Easy |
| **Sparsity** | ❌ Suffers | ✅ Better |
| **Popularity Bias** | ❌ Yes | ✅ Less |

### 4. Hybrid Approach (Advanced)

Combine both algorithms:
```javascript
final_score = (collab_score × 0.6) + (content_score × 0.4)
```

This gets benefits of both:
- Discovery from collaborative
- Explanation from content-based
- Better coverage with less data

## 🔬 Code Structure Analysis

### collaborativeFiltering.js

**Key Function**: `calculateUserSimilarity(user1Ratings, user2Ratings)`
```javascript
// Finds common rated movies
// Calculates cosine similarity
// Returns 0-1 score
```

**Key Function**: `collaborativeFiltering(userId, allUserRatings, allMovies)`
```javascript
// 1. Find all similar users
// 2. Collect their ratings for unwatched movies
// 3. Weight by similarity score
// 4. Sort and return top 5
```

**Time Complexity**: O(n² × m)
- n users: compare current with all others
- ²: for each pair, check common movies
- m: number of movies

### contentBasedFiltering.js

**Key Function**: `getUserPreferenceProfile(userRatings, allMovies)`
```javascript
// Extract genres from rated movies
// Calculate average rating per genre
// Return preference scores
```

**Key Function**: `contentBasedFiltering(userId, allUserRatings, allMovies)`
```javascript
// 1. Get user's genre preferences
// 2. Score all unwatched movies
// 3. Sort by score
// 4. Return top 5
```

**Time Complexity**: O(m × g)
- m movies: score each
- g genres: check genres per movie

## 💾 Data Structures

### Movie Object
```javascript
{
  id: number,
  title: string,
  genres: string[],
  rating: number (0-10),
  year: number,
  description: string
}
```

### User Ratings
```javascript
{
  userId: {
    movieId: rating (1-5)
  }
}
```

## 🎯 Interview Tips

### When asked "How does it work?"
1. Start with the problem (cold start, sparsity)
2. Explain the algorithm in simple terms
3. Show the math/formula
4. Give a concrete example
5. Discuss trade-offs

### When asked "How would you improve it?"
- Mention hybrid approach
- Discuss matrix factorization (advanced)
- Talk about temporal dynamics
- Explain A/B testing approach

### When asked "Scale to millions?"
- Current: O(n²) similarity matrix
- Solution: 
  - Approximate nearest neighbors (ANN)
  - Clustering similar users
  - Spark/distributed computing
  - Matrix factorization (SVD)
  - Use LRU cache for similarity scores

### When asked about limitations"
- Cold start: No data for new users/items
- Sparsity: 99% of matrix is empty
- Popularity bias: Popular items get recommended
- Gray sheep: Users whose tastes differ from others
- Filter bubble: Only get similar recommendations

## 🧪 Testing Approach

### Manual Testing
1. Rate 2-3 movies as user1
2. Switch algorithm → see different recommendations
3. Switch user → see their recommendations
4. Add rating → watch recommendations update

### Algorithm Testing (to add)
```javascript
// Test collaborative filtering
const collab = collaborativeFiltering('user1', userRatings, movies);
assert(collab.length <= 5, 'Max 5 recommendations');
assert(collab.every(m => !userRatings.user1[m.id]), 'No rated movies');

// Test content-based
const content = contentBasedFiltering('user1', userRatings, movies);
assert(content.length <= 5, 'Max 5 recommendations');
assert(content.every(m => m.contentScore > 0), 'All scores positive');
```

## 🚀 Production Considerations

### Current State
- ✅ Working algorithms
- ✅ Beautiful UI
- ✅ Sample data
- ❌ No persistence
- ❌ No backend
- ❌ Limited data

### To Add for Production
1. **Backend API**
   ```javascript
   POST /api/rate (save rating)
   GET /api/recommendations (get recs)
   POST /api/auth (user auth)
   ```

2. **Database**
   ```
   users collection
   movies collection
   ratings collection (userId, movieId, rating, timestamp)
   ```

3. **Caching**
   - Cache similarity matrix
   - Cache preference profiles
   - Invalidate on new rating

4. **Monitoring**
   - Recommendation quality metrics
   - User satisfaction
   - Algorithm performance

## 📊 Evaluation Metrics

For your interview, know these metrics:

**Precision@K**: Of top K recommendations, how many did user like?
```
Precision@5 = (liked recommendations in top 5) / 5
```

**Recall@K**: Of all items user liked, how many are in top K?
```
Recall@5 = (liked recommendations in top 5) / (total liked items)
```

**RMSE**: Root mean square error of rating predictions
```
RMSE = √(Σ(predicted - actual)² / n)
```

**MAP (Mean Average Precision)**: Considering both ranking and accuracy

## 🎓 Summary for Interview

**What to emphasize**:
1. ✨ Implemented two different algorithms
2. ✨ Clean, modular code
3. ✨ Real-time React UI
4. ✨ Trade-off analysis
5. ✨ Scalability thinking
6. ✨ Ready for production

**What to be ready to discuss**:
1. Math behind algorithms
2. Time/space complexity
3. When to use which algorithm
4. How to handle edge cases
5. Scaling to larger datasets
6. Alternative approaches

---

**You're ready to ace that interview! 🚀**
