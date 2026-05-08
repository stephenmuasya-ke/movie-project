import { useParams, useOutletContext, Outlet, Link } from "react-router-dom";

function DirectorCard() {
  const { id } = useParams();
  const { directors } = useOutletContext();

  if (!directors || directors.length === 0) {
    return <h2>Loading directors...</h2>;
  }

  // SAFE ID MATCH (fixes all type issues)
  const director = directors.find(
    (d) => String(d.id) === String(id)
  );

  if (!director) {
    return <h2>Director not found</h2>;
  }

  return (
    <div>
      <h2>{director.name}</h2>

      <Link to="movies/new">➕ Add Movie</Link>

      <h3>Movies</h3>

      <ul>
        {director.movies?.map((movie) => (
          <li key={movie.id}>
            <Link to={`movies/${movie.id}`}>
              {movie.title}
            </Link>
          </li>
        ))}
      </ul>

      {/* PASS DIRECTOR TO MOVIES */}
      <Outlet context={{ director }} />
    </div>
  );
}

export default DirectorCard;