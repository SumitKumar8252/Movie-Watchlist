import { createContext, useState } from "react";

// Create Context
export const SavedMoviesContext =
  createContext();

function SavedMoviesProvider({ children }) {

  const [savedMovies, setSavedMovies] =
    useState([]);

  // Save Movie
  function saveMovie(movie) {

    const alreadySaved = savedMovies.find(
      (savedMovie) =>
        savedMovie.id === movie.id
    );

    if (alreadySaved) {
      alert("Movie already saved");
      return;
    }

    setSavedMovies([
      ...savedMovies,
      movie,
    ]);
  }

  // Remove Movie
  function removeMovie(id) {

    const updatedMovies =
      savedMovies.filter(
        (movie) => movie.id !== id
      );

    setSavedMovies(updatedMovies);
  }

  return (
    <SavedMoviesContext.Provider
      value={{
        savedMovies,
        saveMovie,
        removeMovie,
      }}
    >
      {children}
    </SavedMoviesContext.Provider>
  );
}

// IMPORTANT
export default SavedMoviesProvider;