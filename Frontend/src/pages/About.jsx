function About() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-16">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h1 className="text-5xl font-bold text-yellow-400 mb-10 text-center">
          About MovieWatchlist
        </h1>

        {/* Intro */}
        <div className="bg-gray-900 rounded-2xl p-8 shadow-lg">
          <p className="text-lg text-gray-300 leading-8 mb-6">
            MovieWatchlist is a movie watchlist application built using React
            and Tailwind CSS.
          </p>

          <p className="text-lg text-gray-300 leading-8 mb-6">
            Users can explore movies, search movies, filter movies by genre,
            view movie details, and save their favourite movies to a personal
            watchlist.
          </p>

          <p className="text-lg text-gray-300 leading-8">
            The selected theme/flavour for this project is:
          </p>

          <h2 className="text-3xl font-bold text-yellow-400 mt-4">
            🎬 Movie Watchlist App
          </h2>
        </div>

        {/* Features Section */}
        <div className="mt-14">
          <h2 className="text-4xl font-bold mb-8 text-center">Main Features</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Feature Card */}
            <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                🔍 Search Movies
              </h3>

              <p className="text-gray-300 leading-7">
                Users can search movies by title using the search input feature.
              </p>
            </div>

            {/* Feature Card */}
            <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                🎭 Filter By Genre
              </h3>

              <p className="text-gray-300 leading-7">
                Movies can be filtered based on genres like Action, Drama,
                Thriller, and Sci-Fi.
              </p>
            </div>

            {/* Feature Card */}
            <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                📄 Dynamic Details Page
              </h3>

              <p className="text-gray-300 leading-7">
                Users can open a detailed page for each movie using dynamic
                routing and useParams.
              </p>
            </div>

            {/* Feature Card */}
            <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                ❤️ Save Favourite Movies
              </h3>

              <p className="text-gray-300 leading-7">
                Users can save favourite movies and manage them from the Saved
                Movies page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
