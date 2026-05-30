import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Navbar from "./pages/Navbar";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import SavedMovies from "./pages/SavedMovies";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Pages */}
      <main className="pt-6">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/movies" element={<Movies />} />

          <Route path="/movies/:movieId" element={<MovieDetails />} />

          <Route path="/saved" element={<SavedMovies />} />

          <Route path="/about" element={<About />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
