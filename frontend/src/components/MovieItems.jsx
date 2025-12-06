import React from "react";

export default function MovieItem({ movie, onToggleWatched }) {
  const { _id, rank, title, year, country, director, watched } = movie;

  return (
    <div className={`movie-item ${watched ? "watched" : ""}`}>
      <div className="movie-main">
        <span className="movie-rank">#{rank}</span>
        <div className="movie-info">
          <h3>{title}</h3>
          <p>
            {year} · {director}
          </p>
        </div>
      </div>
      <button
        className="toggle-button"
        onClick={() => onToggleWatched(_id, watched)}
      >
        {watched ? "Unmark" : "Mark watched"}
      </button>
    </div>
  );
}
