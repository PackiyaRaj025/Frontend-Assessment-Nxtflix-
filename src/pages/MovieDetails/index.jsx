import { useContext } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import { FaStar, FaArrowLeft, FaBookmark, FaCheck } from "react-icons/fa";
import Header from "../../components/Header";
import Button from "../../components/Button";
import WatchLaterContext from "../../context/WatchLaterContext";
import movies from "../../data/movies";
import "./index.css";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isInWatchLater, toggleWatchLater } = useContext(WatchLaterContext);

  // Find the movie by ID
  const movie = movies.find((eachMovie) => eachMovie.id === Number(id));

  // no movie ->  Not Found page.
  if (!movie) {
    return <Navigate to="/not-found" replace />;
  }

  const isSaved = isInWatchLater(movie.id);

  const handleWatchLaterClick = () => {
    toggleWatchLater(movie);
  };

  return (
    <div className="movie-details-page">
      <Header />

      <div
        className="movie-details-backdrop"
        style={{ backgroundImage: `url(${movie.backdrop})` }}
      >
        <div className="movie-details-backdrop-overlay"></div>
      </div>

      <div className="movie-details-content">
        <button
          type="button"
          className="movie-details-back-button"
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft />
          <span>Go Back</span>
        </button>

        <div className="movie-details-main">
          <img
            src={movie.poster}
            alt={movie.title}
            className="movie-details-poster"
          />

          <div className="movie-details-info">
            <h1 className="movie-details-title">{movie.title}</h1>

            <div className="movie-details-meta">
              <span className="movie-details-genre-tag">{movie.genre}</span>
              <span>{movie.year}</span>
              <span>{movie.duration}</span>
              <span className="movie-details-rating">
                <FaStar /> {movie.rating}
              </span>
            </div>

            <p className="movie-details-overview">{movie.overview}</p>

            <Button
              text={isSaved ? "Added to Watch Later" : "Watch Later"}
              icon={isSaved ? <FaCheck /> : <FaBookmark />}
              type={isSaved ? "secondary" : "primary"}
              onClick={handleWatchLaterClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
