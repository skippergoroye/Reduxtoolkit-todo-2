import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  movies: [
    { id: 1, name: "Interstellar" },
    { id: 2, name: "Harry Potter" },
  ],
};

const movieSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    addMovie: (state, action) => {
      const lastMovie = state.movies[state.movies.length - 1];
      const newId = lastMovie ? lastMovie.id + 1 : 1;
      const newMovie = {
        id: newId,
        name: action.payload,
      };
      state.movies.push(newMovie);
    },
    removeMovie: (state, action) => {
      state.movies = state.movies.filter(
        (movie) => movie.id !== action.payload
      );
    },
    updateMovie: (state, action) => {
      const { id, newName } = action.payload;
      const movieToUpdate = state.movies.find((movie) => movie.id === id);
      if (movieToUpdate) {
        movieToUpdate.name = newName;
      }
    },
  },
});

export const { addMovie, removeMovie, updateMovie } = movieSlice.actions;
export default movieSlice.reducer;
