import React from "react";
import MovieItem from "./MovieItems";

export default function MovieList({ movies, onToggleWatched }) {
  if (!movies.length) return <p>No films match this filter.</p>;

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieItem
          key={movie._id}
          movie={movie}
          onToggleWatched={onToggleWatched}
        />
      ))}
    </div>
  );
}
