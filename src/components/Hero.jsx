import { useEffect, useState } from "react";
import { SearchBar } from "./SearchBar";

export function Hero({ movies, onSearch }) {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    if (movies.length > 0) {
      const random = movies[Math.floor(Math.random() * movies.length)];
      setMovie(random);
    }
  }, [movies]);

  if (!movie) return null;

  const backdrop = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

  return (
    <div
      className="hero"
      style={{ backgroundImage: `url(${backdrop})` }}
    >
      <div className="hero-overlay">
        <h1>{movie.title}</h1>
        <p>{movie.overview}</p>
        <div className="hero-search">
          <SearchBar onSearch={onSearch} />
        </div>
      </div>
    </div>
  );
}