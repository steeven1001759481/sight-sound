import React, { useEffect, useState } from "react";
import MovieList from "./components/MovieList";
import Filters from "./components/Filters";

const API_BASE = "http://localhost:8000";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [watchedFilter, setWatchedFilter] = useState("all"); // all | watched | unwatched
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchMovies = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (watchedFilter === "watched") params.append("watched", "true");
    if (watchedFilter === "unwatched") params.append("watched", "false");
    if (search.trim()) params.append("search", search.trim());

    const res = await fetch(`${API_BASE}/movies?${params.toString()}`);
    const data = await res.json();
    setMovies(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchMovies();
  }, [watchedFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchMovies();
  };

  const toggleWatched = async (id, current) => {
    const res = await fetch(`${API_BASE}/movies/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ watched: !current }),
    });
    if (!res.ok) return;
    const updated = await res.json();
    setMovies((prev) =>
      prev.map((m) => (m._id === updated._id ? updated : m))
    );
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>BFI Greatest Films Checklist</h1>
        <p>Track which of the Sight &amp; Sound greatest films you’ve watched.</p>
      </header>

      <Filters
        watchedFilter={watchedFilter}
        setWatchedFilter={setWatchedFilter}
        search={search}
        setSearch={setSearch}
        onSearchSubmit={handleSearchSubmit}
      />

      {loading ? (
        <p>Loading films...</p>
      ) : (
        <MovieList movies={movies} onToggleWatched={toggleWatched} />
      )}
    </div>
  );
}
