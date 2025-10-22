import "../CSS/Details-Card.css";
import { FaEye } from "react-icons/fa";
import { GiCheckMark } from "react-icons/gi";
function DetailsCard(props) {
  const { movie } = props;
  return (
    <>
      <div className="card-details">
        <h3>Welcome</h3>
        <div className="card-area">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
          <div className="body-details">
            <h5 className="title">Title - {movie.original_title}</h5>
            <p>
              Views {movie.vote_count} <FaEye />
            </p>
            <p>
              Vote average {movie.vote_average}
              <GiCheckMark />
            </p>
            <p>Release Date "{movie.release_date}"</p>
            <p>Description - {movie.overview}</p>
          </div>
        </div>
      </div>
    </>
  );
}
export default DetailsCard;
