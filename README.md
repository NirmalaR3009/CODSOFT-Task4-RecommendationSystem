# 🎬 Movie Recommendation System

A modern AI-powered movie recommendation system built with React and Vite. This project demonstrates two popular recommendation algorithms: **Collaborative Filtering** and **Content-Based Filtering**.

## Features

- **Collaborative Filtering**: Recommends movies based on similar users' preferences
- **Content-Based Filtering**: Recommends movies based on genres and movie attributes
- **Interactive UI**: Rate movies and get personalized recommendations
- **User Selection**: Switch between different user profiles
- **Algorithm Comparison**: Compare recommendations from both algorithms
- **Beautiful Design**: Modern, responsive UI with gradient backgrounds

## How It Works

### Collaborative Filtering
This algorithm finds users with similar rating patterns and recommends movies that similar users have liked. It uses **cosine similarity** to measure how alike two users' preferences are.

**Formula**: 
- Similarity = (dot product of ratings) / (magnitude1 × magnitude2)

### Content-Based Filtering
This algorithm analyzes the genres and attributes of movies the user has rated highly and recommends similar movies. It calculates a **user preference profile** based on genre preferences.

**Process**:
1. Extract genres from highly-rated movies
2. Calculate average rating per genre
3. Score unrated movies based on their genres
4. Recommend top-scoring movies

## Project Structure

```
src/
├── components/
│   ├── MovieCard.jsx              # Movie display component with rating
│   ├── RecommendationPanel.jsx    # Shows recommendations
│   ├── UserSelector.jsx            # Switch between users
│   └── AlgorithmSelector.jsx       # Choose algorithm
├── styles/
│   ├── App.css                     # Main app styles
│   ├── MovieCard.css               # Movie card styling
│   ├── RecommendationPanel.css     # Recommendation panel styling
│   ├── UserSelector.css            # User selector styling
│   └── AlgorithmSelector.css       # Algorithm selector styling
├── algorithms/
│   ├── collaborativeFiltering.js   # Collaborative filtering logic
│   └── contentBasedFiltering.js    # Content-based filtering logic
├── data/
│   └── movies.js                   # Movie database and sample user ratings
├── App.jsx                         # Main app component
├── main.jsx                        # Entry point
└── index.css                       # Global styles
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "Recommendation System"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Select a User**: Choose from the available users (user1-user5)
2. **Rate Movies**: Rate movies in the left panel using the dropdown menu (1-5 stars)
3. **Choose Algorithm**: Select between Collaborative Filtering or Content-Based Filtering
4. **View Recommendations**: See personalized recommendations in the right panel with similarity scores

## Sample Data

The application comes with:
- **10 popular movies** with genres, ratings, and descriptions
- **5 sample users** with pre-existing ratings
- **Movie database** that you can extend by adding more movies

## Technologies Used

- **React 18**: UI library
- **Vite**: Fast build tool and dev server
- **JavaScript**: Algorithm implementation
- **CSS3**: Styling with gradients and flexbox

## Algorithm Details

### Cosine Similarity (Collaborative Filtering)
```
similarity = Σ(r1[i] × r2[i]) / (√Σ(r1[i]²) × √Σ(r2[i]²))
```

### Genre-Based Scoring (Content-Based)
```
score = (avg_genre_preference × 0.7) + (movie_rating / 10 × 0.3)
```

## Customization

### Adding More Movies
Edit `src/data/movies.js` and add movies to the `moviesDatabase` array:
```javascript
{
  id: 11,
  title: "Your Movie Title",
  genres: ["Genre1", "Genre2"],
  rating: 8.5,
  year: 2023,
  description: "Movie description"
}
```

### Adding More Users
Add user ratings to the `userRatings` object:
```javascript
user6: {
  1: 5,
  2: 4,
  3: 5
}
```

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Performance Considerations

- **Memoization**: Uses `useMemo` to prevent unnecessary recalculations
- **Filtering**: Only processes unrated movies for recommendations
- **Scalability**: Algorithms have O(n×m) complexity where n = users, m = movies

## Future Improvements

- Hybrid recommendation system combining both algorithms
- User feedback loop to improve recommendations
- Genre weighting based on user preferences
- Movie search and filtering
- Recommendation explanation feature
- User similarity visualization
- Rating history tracking
- Persistence with local storage or backend

## Educational Value

This project demonstrates:
- React hooks (useState, useMemo)
- Component composition
- Algorithm implementation
- Data structure design
- CSS styling best practices
- UI/UX design principles

## License

This project is open source and available for educational purposes.

## Support

For questions or suggestions about the recommendation algorithms or the React implementation, feel free to reach out!

---

**Happy recommending! 🎬✨**
