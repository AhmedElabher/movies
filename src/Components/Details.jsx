import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DetailsCard from "./Details-Card";

function Details() {
  const params = useParams();
  console.log(params);
  const Api_Url = "https://api.themoviedb.org/3/movie/";

  const Key = "api_key=bc9e42da894fb0ab6d17fe89b3ff9985";
  const [Movie, setMovie] = useState([]);
  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${params.movieId}?${Key}&language=en-US`
    )
      .then((res) => res.json())
      .then((data) => {
        setMovie(data);
        console.log(data);
      });
  }, [params.movieId]);
  return (
    <>
      <div className="container">
        <DetailsCard movie={Movie} />
      </div>
    </>
  );
}
export default Details;
