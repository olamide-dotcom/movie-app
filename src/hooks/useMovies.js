import { useState, useEffect } from "react";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export function useMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const search = async (query) => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
      );

      const data = await res.json();
      setMovies(data.results || []);
    } catch (err) {
      setError("Failed to fetch movies");
    } finally {
      setLoading(false);
    }
  };

  const fetchByCategory = async (category) => {
    try {
      setLoading(true);
      setError("");

      let endpoint = "";
      
      switch (category) {
        case "trending":
          endpoint = `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`;
          break;
        case "popular":
          endpoint = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
          break;
        case "top_rated":
          endpoint = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`;
          break;
        case "upcoming":
          endpoint = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`;
          break;
        default:
          endpoint = `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`;
      }

      const res = await fetch(endpoint);
      const data = await res.json();
      setMovies(data.results || []);
    } catch (err) {
      setError("Failed to load movies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchByCategory("trending");
  }, []);

  return { movies, loading, error, search, fetchByCategory };
}