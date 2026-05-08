import { useParams, useOutletContext } from "react-router-dom";

function MovieCard() {
  const { movieId } = useParams();
  const { director } = useOutletContext();

  if (!director || !director.movies) {
    return <h2>Loading movie...</h2>;
  }

  const movie = director.movies.find(
    (m) => String(m.id) === String(movieId)
  );

  if (!movie) {
    return <h2>Movie not found</h2>;
  }

  return (
    <div className="card">
      <h2>🎬 {movie.title}</h2>
      <p><strong>Genre:</strong> {movie.genre}</p>
      <p><strong>Year:</strong> {movie.year}</p>
    </div>
  );
}

export default MovieCard;