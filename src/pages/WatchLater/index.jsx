import { useContext } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import MovieCard from "../../components/MovieCard";
import WatchLaterContext from "../../context/WatchLaterContext";
import "./index.css";

const WatchLater = () => {
  const { watchLater } = useContext(WatchLaterContext);

  return (
    <div className="watch-later-page">
      <Header />

      <div className="watch-later-content">
        <h1 className="watch-later-title">Watch Later</h1>

        {watchLater.length === 0 ? (
          <div className="watch-later-empty-state">
            <p className="watch-later-empty-text">
              Your Watch Later list is empty.
            </p>
            <Link to="/" className="watch-later-browse-link">
              Browse Movies
            </Link>
          </div>
        ) : (
          <div className="watch-later-grid">
            {watchLater.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WatchLater;
