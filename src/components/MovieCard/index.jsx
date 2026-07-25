import { Component } from "react";
import { Link } from "react-router-dom";
import { FaStar, FaPlay } from "react-icons/fa";
import Badge from "../Badge";
import "./index.css";

// Shows one movie as a card with poster, rating, title and meta info.
// props:
//   movie -> the movie object to display
class MovieCard extends Component {
  render() {
    const { movie } = this.props;

    return (
      <Link to={`/movies/${movie.id}`} className="movie-card-link">
        <div className="movie-card">
          <div className="movie-card-poster-wrapper">
            <img
              src={movie.poster}
              alt={movie.title}
              className="movie-card-poster"
            />
            <div className="movie-card-rating-badge">
              <Badge
                text={movie.rating}
                icon={<FaStar />}
                variant="rating"
              />
            </div>
            <div className="movie-card-play-overlay">
              <FaPlay className="movie-card-play-icon" />
            </div>
          </div>
          <h3 className="movie-card-title">{movie.title}</h3>
          <p className="movie-card-meta">
            {movie.genre} · {movie.year} · {movie.duration}
          </p>
        </div>
      </Link>
    );
  }
}

export default MovieCard;
