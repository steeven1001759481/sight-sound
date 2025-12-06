import React from "react";

export default function Filters({
  watchedFilter,
  setWatchedFilter,
  search,
  setSearch,
  onSearchSubmit,
}) {
  return (
    <div className="filters">
      <div className="filter-buttons">
        <button
          className={watchedFilter === "all" ? "active" : ""}
          onClick={() => setWatchedFilter("all")}
        >
          All
        </button>
        <button
          className={watchedFilter === "watched" ? "active" : ""}
          onClick={() => setWatchedFilter("watched")}
        >
          Watched
        </button>
        <button
          className={watchedFilter === "unwatched" ? "active" : ""}
          onClick={() => setWatchedFilter("unwatched")}
        >
          Unwatched
        </button>
      </div>
      <form onSubmit={onSearchSubmit} className="search-form">
        <input
          type="text"
          placeholder="Search by title…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </div>
  );
}
