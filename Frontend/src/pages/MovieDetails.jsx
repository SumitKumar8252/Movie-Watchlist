import { Link, useParams } from "react-router-dom";
import movies from "../data/movies";

function MovieDetails() {
  // Get ID from URL
  const { movieId } = useParams();

  // Find Movie
  const movie = movies.find((movie) => movie.id === Number(movieId));

  // If Movie Not Found
  if (!movie) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <h1 className="text-5xl font-bold text-red-500 mb-6">
          Movie Not Found
        </h1>

        <Link
          to="/movies"
          className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
        >
          Back To Movies
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Movie Poster */}
        <div>
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full rounded-2xl shadow-2xl"
          />
        </div>

        {/* Movie Details */}
        <div>
          {/* Title */}
          <h1 className="text-5xl font-bold mb-8 text-yellow-400">
            {movie.title}
          </h1>

          {/* Info */}
          <div className="space-y-4 text-lg text-gray-300">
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

            <p>
              <span className="font-semibold text-white">Release Year:</span>{" "}
              {movie.releaseYear}
            </p>
          </div>

          {/* Description */}
          <div className="mt-10">
            <h2 className="text-3xl font-bold mb-4">Description</h2>

            <p className="text-gray-400 leading-8 text-lg">
              {movie.description}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            {/* Save Button */}
            <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition">
              ❤️ Save To Watchlist
            </button>

            {/* Back Button */}
            <Link
              to="/movies"
              className="bg-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition text-center"
            >
              ← Back To Movies
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
