import { useEffect, useState } from "react";
import CardView from "./Card";
import "../CSS/MoviesList.css";

function MoviesList() {
  const [Movie, setMovie] = useState([]);
  const [FilteredMovie, setFilteredMovie] = useState([]);
  const [Minrate, setMinrate] = useState([]);
  const Api_Url =
    "https://api.themoviedb.org/3/movie/popular?api_key=bc9e42da894fb0ab6d17fe89b3ff9985";
  const MoviesBoard = () => {
    fetch(Api_Url)
      .then((res) => res.json())
      .then((data) => {
        setMovie(data.results);
        setFilteredMovie(data.results);
      });
  };
  const HandleFilter = (rate) => {
    setMinrate(rate);
    const Filtered = Movie.filter((Movie) => Movie.vote_average >= rate);
    setFilteredMovie(Filtered);
  };
  useEffect(() => {
    MoviesBoard();
  }, []);

  return (
    <>
      <div className="text">
        <div className="buttons">
          <div className="landing-text">
            <ul>
              <li onClick={() => HandleFilter(0)}>All</li>
              <li onClick={() => HandleFilter(8)}>Rate 8+</li>
              <li onClick={() => HandleFilter(7)}>Rate 7+</li>
              <li onClick={() => HandleFilter(6)}>Rate 6+</li>
            </ul>
          </div>
        </div>

        <div className="card-container">
          {FilteredMovie.map((movie) => {
            return (
              <div className="col" key={movie.id}>
                <CardView movie={movie} />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
export default MoviesList;
