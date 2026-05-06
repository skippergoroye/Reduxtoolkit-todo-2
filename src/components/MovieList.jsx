import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeMovie, updateMovie } from "../movieSlice";

export const MovieList = () => {
  const movies = useSelector((state) => state.movies.movies);
  const dispatch = useDispatch();
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  const handleRemoveMovie = (id) => {
    dispatch(removeMovie(id));
  };

  const handleEditClick = (movie) => {
    setEditingId(movie.id);
    setEditName(movie.name);
  };

  const handleSaveEdit = (id) => {
    dispatch(updateMovie({ id, newName: editName }));
    setEditingId(null);
    setEditName("");
  };

  return (
    <div>
      {" "}
      <h1>Movie List</h1>
      {movies.map((movie) => (
        <div key={movie.id} style={{ marginBottom: "10px" }}>
          {" "}
          {editingId === movie.id ? (
            <>
              <input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
              <button onClick={() => handleSaveEdit(movie.id)}>Save</button>
              <button onClick={() => setEditingId(null)}>Cancel</button>
            </>
          ) : (
            <>
              <span>{movie.name}</span>{" "}
              <button onClick={() => handleEditClick(movie)}>Edit</button>
              <button onClick={() => handleRemoveMovie(movie.id)}>
                {" "}
                Delete
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
};
