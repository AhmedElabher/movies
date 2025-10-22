import Cover from "../Images/cover.jpg";
import "../CSS/Landing.css";
import Button from "react-bootstrap/Button";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router";

function Landing() {
  return (
    <div className="Landing">
      <div className="over-lay">
        <div className="landing-title">
          <h3>
            Enjoy you movies
            <Button className="button" variant="danger" as={Link} to="movies">
              Now
            </Button>
          </h3>
        </div>
      </div>
    </div>
  );
}
export default Landing;
