import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-6xl font-bold mb-6 text-yellow-400">
          Welcome to MovieWatchlist
        </h1>

        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-8">
          Explore amazing movies, view detailed information, and save your
          favourite movies to your personal watchlist.
        </p>

        {/* Explore Button */}
        <Link
          to="/movies"
          className="inline-block mt-10 bg-yellow-400 text-black px-8 py-4 rounded-xl text-lg font-semibold hover:bg-yellow-300 transition"
        >
          Explore Movies
        </Link>
      </section>

      {/* Summary Section */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-gray-900 p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-yellow-400">
              Discover Movies
            </h2>

            <p className="text-gray-300 leading-7">
              Browse through a collection of popular and trending movies from
              different genres.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-900 p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-yellow-400">
              Save Favourites
            </h2>

            <p className="text-gray-300 leading-7">
              Add movies to your personal watchlist and access them anytime from
              the saved page.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-900 p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-yellow-400">
              View Details
            </h2>

            <p className="text-gray-300 leading-7">
              Open detailed pages to see movie ratings, duration, release year,
              and descriptions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
