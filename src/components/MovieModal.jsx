import { useEffect, useState } from "react";

export function MovieModal({ movie, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!movie) return;

    async function fetchDetails() {
      try {
        setLoading(true);

        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${movie.id}?api_key=${
            import.meta.env.VITE_TMDB_API_KEY
          }`
        );

        const data = await res.json();
        setDetails(data);
      } catch (err) {
        console.error("Failed to fetch movie details");
      } finally {
        setLoading(false);
      }
    }

    fetchDetails();
  }, [movie]);

  if (!movie) return null;

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        {loading && <p>Loading movie details...</p>}

        {!loading && details && (
          <>
            <img src={posterUrl} alt={movie.title} />

            <h2>{details.title}</h2>

            <p>{details.overview}</p>

            <p>
              <strong>Runtime:</strong> {details.runtime} minutes
            </p>

            <p>
              <strong>Genres:</strong>{" "}
              {details.genres.map((g) => g.name).join(", ")}
            </p>

            <p>
              <strong>Rating:</strong> ⭐ {details.vote_average}
            </p>
          </>
        )}
      </div>
    </div>
  );
}