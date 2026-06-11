import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const MovieDetails = () => {
  const { id } = useParams();
  console.log("ID:", id);
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function getMovie() {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=f6e9d998&i=${id}`
      );
      const data = await res.json();

      console.log("Movie Data:", data);

      setMovie(data);
    }

    getMovie();
  }, [id]);

  if (!movie) {
    return <p>Loading...</p>;
  }

  return (
    <div className="movie-detail">
      <h2>{movie.Title}</h2>
      <img src={movie.Poster} alt={movie.Title} />

      <p>
        <strong>Genre:</strong> {movie.Genre}
      </p>

      <p>
        <strong>Released:</strong> {movie.Released}
      </p>

      <p>
        <strong>Plot:</strong> {movie.Plot}
      </p>
    </div>
  );
};

export default MovieDetails;