import { Link } from "react-router-dom";
import "../CSS/Card.css";
import { GiCheckMark } from "react-icons/gi";
function Cardview(props) {
  const { movie } = props;
  return (
    <div className="Card">
      <div className="container">
        <Link to={`/movie/${movie.id}`}>
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
        </Link>
      </div>
      <div className="text">
        <h3 className="title">{movie.original_title}</h3>
        <p>Relase Date {movie.release_date}</p>
        <p>
          Vote average {movie.vote_average}
          <GiCheckMark />
        </p>
      </div>
    </div>
  );
}
export default Cardview;
