import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import movies from "../data/movies";

function Movies() {
  // Search State
  const [searchText, setSearchText] = useState("");

  // Filter State
  const [selectedGenre, setSelectedGenre] = useState("All");

  // useRef
  const searchInputRef = useRef(null);

  // Focus Function
  function handleFocusSearch() {
    searchInputRef.current.focus();
  }

  // useMemo Filter Logic
  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      // Search Condition
      const matchesSearch = movie.title
        .toLowerCase()
        .includes(searchText.toLowerCase());

      // Genre Condition
      const matchesGenre =
        selectedGenre === "All" || movie.genre === selectedGenre;

      // Both conditions should match
      return matchesSearch && matchesGenre;
    });
  }, [movies, searchText, selectedGenre]);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-center mb-10 text-yellow-400">
        Explore Movies
      </h1>

      {/* Search + Filter + Focus Button */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-4 mb-10">
        {/* Search Input */}
        <input
          ref={searchInputRef}
          type="text"
          placeholder="Search movies..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="flex-1 px-5 py-4 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-yellow-400 text-white text-lg"
        />

        {/* Filter Dropdown */}
        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="px-5 py-4 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-yellow-400 text-white text-lg"
        >
          <option value="All">All Genres</option>

          <option value="Sci-Fi">Sci-Fi</option>

          <option value="Action">Action</option>

          <option value="Drama">Drama</option>

          <option value="Thriller">Thriller</option>

          <option value="Superhero">Superhero</option>
        </select>

        {/* Focus Button */}
        <button
          onClick={handleFocusSearch}
          className="bg-yellow-400 text-black px-6 py-4 rounded-xl font-semibold hover:bg-yellow-300 transition"
        >
          Focus Search
        </button>
      </div>

      {/* Results Count */}
      <p className="mb-8 text-gray-400 text-lg">
        Showing {filteredMovies.length} results
      </p>

      {/* Movies Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredMovies.map((movie) => (
          <div
            key={movie.id}
            className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
          >
            {/* Poster */}
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full h-[400px] object-cover"
            />

            {/* Content */}
            <div className="p-5">
              {/* Title */}
              <h2 className="text-2xl font-bold mb-4">{movie.title}</h2>

              {/* Movie Details */}
              <div className="space-y-2 text-gray-300">
                <p>
                  <span className="font-semibold text-white">Genre:</span>{" "}
                  {movie.genre}
                </p>

                <p>
                  <span className="font-semibold text-white">Rating:</span> ⭐{" "}
                  {movie.rating}
                </p>

                <p>
                  <span className="font-semibold text-white">Duration:</span>{" "}
                  {movie.duration}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-6">
                {/* View Details */}
                <Link
                  to={`/movies/${movie.id}`}
                  className="flex-1 text-center bg-yellow-400 text-black py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
                >
                  View Details
                </Link>

                {/* Save Button */}
                <button className="flex-1 bg-gray-800 py-2 rounded-lg font-semibold hover:bg-gray-700 transition">
                  ❤️ Save
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Movies Found */}
      {filteredMovies.length === 0 && (
        <div className="text-center mt-20">
          <h2 className="text-3xl font-bold text-red-400">No Movies Found</h2>
        </div>
      )}
    </div>
  );
}

export default Movies;
