// src/pages/Home.jsx
import { useState } from "react";
import { useMovies } from "../hooks/useMovies";
import { Hero } from "../components/Hero";
import { Categories } from "../components/Categories";
import { MovieCard } from "../components/MovieCard";
import { MovieModal } from "../components/MovieModal";
import { MovieSkeleton } from "../components/MovieSkeleton";

const CATEGORIES = [
  { id: "trending", label: "🔥 Trending" },
  { id: "popular", label: "⭐ Popular" },
  { id: "top_rated", label: "👑 Top Rated" },
  { id: "upcoming", label: "🎬 Upcoming" },
];

export function Home() {
  const { movies, loading, error, search, fetchByCategory } = useMovies();
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [activeCategory, setActiveCategory] = useState("trending");

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    fetchByCategory(categoryId);
  };

  return (
  <div>

    <Hero movies={movies} onSearch={search} />

    <Categories 
      categories={CATEGORIES}
      activeCategory={activeCategory}
      onCategoryChange={handleCategoryChange}
    />

    {loading && (
      <div className="movie-grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <MovieSkeleton key={i} />
        ))}
      </div>
    )}

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onClick={() => setSelectedMovie(movie)} // open modal
          />
        ))}
      </div>

      {/* Modal */}
      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)} // close modal
      />
    </div>
  );
}