import DarkMode from "../DarkMode/DarkMode";
import "../CSS/Nav.css";
import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from "react-router";
function Header() {
  return (
    <header>
      <div class="contain">
        <div className="logos">
          <Link to="/" class="logo">
            Movies
          </Link>
          <DarkMode />
        </div>

        <nav>
          <div className="menu">
            <i class="toggle-menu">
              <GiHamburgerMenu />
            </i>
            <ul>
              <li>
                <Link to="/" class="active">
                  home
                </Link>
              </li>
              <li>
                <Link to="movies">Movies</Link>
              </li>
              <li>
                <Link to="contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div class="form"></div>
        </nav>
      </div>
    </header>
  );
}
export default Header;
