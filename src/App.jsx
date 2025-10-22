import { Route, Routes } from "react-router-dom";
import Landing from "./Components/Landing";
import MoviesList from "./Components/MoviesList";
import Header from "./Components/Nav";
import SplashCursor from "./Components/Splashcursor";

import Details from "./Components/Details";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Landing />
              <SplashCursor />
            </>
          }
        />
        <Route
          path="movies/"
          element={
            <>
              <SplashCursor />
              <MoviesList />
            </>
          }
        />
        <Route
          path="movie/:movieId"
          element={
            <>
              <Details />
            </>
          }
        />
        <Route
          path="contact/"
          element={
            <>
              <Contact />
              <SplashCursor />
            </>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
