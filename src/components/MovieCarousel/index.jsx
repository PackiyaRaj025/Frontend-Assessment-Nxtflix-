import { Component } from "react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import "./index.css";

// Shows a horizontally auto-scrolling row of movie posters.
// props:
//   title -> section title, e.g. "Trending Now"
//   movies -> list of movies to show
//   direction -> "left" or "right", controls scroll direction
class MovieCarousel extends Component {
  render() {
    const { title, movies, direction } = this.props;
    const scrollDirection = direction || "left";

    // The list is duplicated so the scrolling animation can loop seamlessly.
    const duplicatedMovies = [...movies, ...movies];

    return (
      <section className="movie-carousel">
        <h2 className="movie-carousel-title">{title}</h2>
        <div className="movie-carousel-viewport">
          <div
            className={`movie-carousel-track movie-carousel-track-${scrollDirection}`}
          >
            {duplicatedMovies.map((movie, index) => (
              <Link
                to={`/movies/${movie.id}`}
                key={`${movie.id}-${index}`}
                className="movie-carousel-item"
              >
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="movie-carousel-poster"
                />
                <div className="movie-carousel-overlay">
                  <p className="movie-carousel-item-title">{movie.title}</p>
                  <p className="movie-carousel-item-meta">
                    <FaStar className="movie-carousel-star" /> {movie.rating}{" "}
                    · {movie.genre}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }
}

export default MovieCarousel;
