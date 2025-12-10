// Sample movie database with genres and metadata
export const moviesDatabase = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    genres: ["Drama", "Crime"],
    rating: 9.3,
    year: 1994,
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."
  },
  {
    id: 2,
    title: "The Dark Knight",
    genres: ["Action", "Crime", "Drama"],
    rating: 9.0,
    year: 2008,
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological tests."
  },
  {
    id: 3,
    title: "Inception",
    genres: ["Action", "Sci-Fi", "Thriller"],
    rating: 8.8,
    year: 2010,
    description: "A skilled thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea."
  },
  {
    id: 4,
    title: "Pulp Fiction",
    genres: ["Crime", "Drama"],
    rating: 8.9,
    year: 1994,
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption."
  },
  {
    id: 5,
    title: "Forrest Gump",
    genres: ["Drama", "Romance"],
    rating: 8.8,
    year: 1994,
    description: "The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man with an IQ of 75."
  },
  {
    id: 6,
    title: "The Matrix",
    genres: ["Action", "Sci-Fi"],
    rating: 8.7,
    year: 1999,
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers."
  },
  {
    id: 7,
    title: "Interstellar",
    genres: ["Adventure", "Drama", "Sci-Fi"],
    rating: 8.6,
    year: 2014,
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."
  },
  {
    id: 8,
    title: "The Godfather",
    genres: ["Crime", "Drama"],
    rating: 9.2,
    year: 1972,
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant youngest son."
  },
  {
    id: 9,
    title: "Fight Club",
    genres: ["Drama", "Thriller"],
    rating: 8.8,
    year: 1999,
    description: "An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into much more."
  },
  {
    id: 10,
    title: "The Lion King",
    genres: ["Animation", "Adventure", "Drama"],
    rating: 8.5,
    year: 1994,
    description: "Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself."
  }
];

// Sample user ratings (userId -> movieId -> rating)
export const userRatings = {
  user1: {
    1: 5,
    2: 4,
    3: 5,
    4: 4,
    10: 3
  },
  user2: {
    2: 5,
    3: 4,
    6: 5,
    7: 4,
    9: 5
  },
  user3: {
    1: 4,
    4: 5,
    5: 5,
    8: 5,
    9: 4
  },
  user4: {
    1: 5,
    2: 5,
    3: 4,
    4: 5,
    8: 4
  },
  user5: {
    5: 4,
    6: 3,
    7: 5,
    10: 5
  }
};
