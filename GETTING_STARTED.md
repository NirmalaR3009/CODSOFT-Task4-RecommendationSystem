# 🎬 Getting Started Guide - Recommendation System

## ✅ Your Project is Ready!

All files have been created and the project builds successfully. Here's how to run it.

## 📦 Installation (Already Done!)

```bash
npm install
```

All dependencies are already installed. Project is ready to run!

## 🚀 Running the Application

### Option 1: Development Mode (Recommended)
```bash
npm run dev
```

This starts a hot-reload development server. Changes are instant!

**Output will show**:
```
  Local:   http://localhost:5173/
  press h + enter to show help
```

### Option 2: Preview Production Build
```bash
npm run build    # Build for production
npm run preview  # Preview the build locally
```

## 🎬 How to Use the App (Step by Step)

### Step 1: Load the App
Open `http://localhost:5173` in your browser

You'll see:
- Purple gradient header
- User selector dropdown (default: user1)
- Two panels: "Rate Movies" (left) and "Recommendations" (right)

### Step 2: Select an Algorithm
In the left panel under the user selector:
- Choose **Collaborative Filtering** (default)
  - Gets recommendations based on similar users
- Or **Content-Based Filtering**
  - Gets recommendations based on genres

### Step 3: Rate Some Movies
- Scroll through movies in the left panel
- Click the dropdown under each movie
- Select a rating: 1-5 stars
- Ratings are saved instantly

### Step 4: See Recommendations
As soon as you rate movies:
- Right panel updates automatically
- Shows top 5 recommendations
- Each has a similarity/content score
- You can rate recommended movies too!

### Step 5: Try Different Features

**Switch Users**:
- Click user dropdown at top
- Select user2, user3, user4, or user5
- See their pre-existing ratings
- Get recommendations for them

**Switch Algorithms**:
- Select different algorithm radio button
- Recommendations update in real-time
- Compare how each algorithm recommends

**Rate More Movies**:
- Add more ratings
- Recommendations improve with more data
- More similar users = better collaborative results

## 📝 Test Scenarios

### Scenario 1: Discover with Collaborative Filtering
1. Select **user1**
2. Select **Collaborative Filtering**
3. You'll see movies that similar users rated highly
4. Even if they're different genres!

### Scenario 2: Get Consistent Recommendations
1. Select **user2**
2. Select **Content-Based Filtering**
3. You'll see movies in genres user2 likes
4. More predictable but boring

### Scenario 3: Compare Both Algorithms
1. Rate a few movies as new user
2. Keep algorithm switched to Collaborative
3. Note the recommendations
4. Switch to Content-Based
5. See the difference!

## 🔍 What to Look For

### Algorithm Differences

**Collaborative Filtering**:
- ✅ Surprising recommendations (new genres)
- ✅ Leverages other users
- ✅ Better discovery

**Content-Based**:
- ✅ Explainable (based on genres)
- ✅ Consistent
- ✅ No cold-start problem

## 🐛 Troubleshooting

### App won't start
```bash
# Make sure you're in right directory
cd "Recommendation System"

# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install

# Try again
npm run dev
```

### Port 5173 already in use
```bash
# Vite will ask to use different port
# Just press 'y' when prompted
```

### Changes not reflecting
- React uses hot module reload
- If it doesn't work, save again
- Or refresh browser (Ctrl+R)

### Recommendations look the same
- Rate more movies (3+ movies)
- Collaborative needs data to work
- With less data, content-based better

## 📱 Device Testing

**Desktop**: Full experience, try different screen sizes
**Tablet**: Layout switches to mobile view
**Mobile**: Scrollable panels, optimized UI

The app is fully responsive!

## 🎯 Demo Checklist (For Interview)

Use this when demoing to interviewers:

- [ ] Show the UI (modern, professional design)
- [ ] Rate a few movies as user1
- [ ] Show collaborative filtering recommendations
- [ ] Switch to content-based filtering
- [ ] Point out the difference in recommendations
- [ ] Explain the algorithms briefly
- [ ] Switch users to show how it handles multiple users
- [ ] Mention time complexity and scalability
- [ ] Talk about how you'd handle millions of users

## 💡 Talking Points During Demo

### About the UI
- "Built with React for responsive, fast UI"
- "Real-time updates as you rate movies"
- "Similarity scores explain why each movie is recommended"

### About Algorithms
- "Collaborative uses cosine similarity to find similar users"
- "Content-based builds preference profile from genres"
- "Hybrid approach would combine both for best results"

### About Code
- "Decoupled algorithms - easy to test independently"
- "Components are reusable and modular"
- "Uses React hooks for state management"
- "Memoization prevents unnecessary recalculations"

### About Scaling
- "Current: O(n²) for user similarities"
- "For millions: Would use approximate nearest neighbors"
- "Would move algorithms to backend with caching"
- "Database queries would be optimized"

## 📊 Inspect the Code (For Understanding)

### See the Algorithms
```bash
# Open in editor
src/algorithms/collaborativeFiltering.js
src/algorithms/contentBasedFiltering.js
```

### See the Components
```bash
src/components/MovieCard.jsx          # Individual movie display
src/components/RecommendationPanel.jsx # Shows recommendations
src/components/UserSelector.jsx        # User switcher
src/components/AlgorithmSelector.jsx   # Algorithm switcher
```

### See the Data
```bash
src/data/movies.js  # 10 movies, 5 users with ratings
```

### See the Main App Logic
```bash
src/App.jsx  # Orchestrates everything, handles state
```

## 🔗 Related Documentation

- **README.md** - Full project documentation
- **PROJECT_SUMMARY.md** - What's included and why
- **INTERVIEW_GUIDE.md** - Technical deep-dive for interviews

## ✨ Features to Highlight

1. **Two Different Algorithms**
   - Shows understanding of recommendation systems
   - Can compare and contrast approaches

2. **Clean Code Architecture**
   - Separation of concerns
   - Reusable components
   - Easy to test

3. **Beautiful UI/UX**
   - Modern design
   - Responsive layout
   - Smooth interactions

4. **Educational Value**
   - Well-documented
   - Interview-ready explanations
   - Real-world concepts

## 🎓 Learn More

Inside the code, you'll find comments explaining:
- How cosine similarity works
- How user preferences are calculated
- Why certain design choices were made
- Performance optimization techniques

## 🚀 Next Steps

1. **Run it**: `npm run dev`
2. **Try it**: Rate movies, see recommendations
3. **Understand it**: Read INTERVIEW_GUIDE.md
4. **Improve it**: Add features from Future Improvements section
5. **Deploy it**: Show to interviewers!

## 📞 Quick Reference

```bash
# Start development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check what npm scripts are available
npm run
```

## ✅ You're All Set!

The project is:
- ✅ Fully functional
- ✅ Production ready
- ✅ Interview ready
- ✅ Well-documented
- ✅ Beautiful design

Go run it and show it off! 🎬✨

---

**Happy coding and good luck with your AI internship interview! 🚀**
