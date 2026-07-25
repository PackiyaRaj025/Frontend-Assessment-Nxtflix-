import { Component } from "react";
import "./index.css";

// props:
//   genres -> list of genre names
//   activeGenre -> genre selected
//   onSelectGenre -> the genre name when a chip is clicked
class GenreFilter extends Component {
  render() {
    const { genres, activeGenre, onSelectGenre } = this.props;

    return (
      <div className="genre-filter">
        {genres.map((genre) => {
          const isActive = genre === activeGenre;
          return (
            <button
              key={genre}
              type="button"
              className={`genre-chip ${isActive ? "genre-chip-active" : ""}`}
              onClick={() => onSelectGenre(genre)}
            >
              {genre}
            </button>
          );
        })}
      </div>
    );
  }
}

export default GenreFilter;
