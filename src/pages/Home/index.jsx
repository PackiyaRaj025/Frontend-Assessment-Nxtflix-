import { useState } from "react";
import Header from "../../components/Header";
import MovieCarousel from "../../components/MovieCarousel";
import GenreFilter from "../../components/GenreFilter";
import MovieCard from "../../components/MovieCard";
import movies, { GENRES } from "../../data/movies";
import "./index.css";

const Home = () => {
  const [activeGenre, setActiveGenre] = useState("All");

  // Trending Now: top 16 movies sorted by rating, highest first
  const trendingMovies = [...movies]
    .sort((movieA, movieB) => Number(movieB.rating) - Number(movieA.rating))
    .slice(0, 16);

  // Fresh Releases: up to 16 movies released in 2015 or later
  const freshReleases = movies
    .filter((movie) => movie.year >= 2015)
    .slice(0, 16);

  // Movie Grid: filtered by the selected genre
  const filteredMovies =
    activeGenre === "All"
      ? movies
      : movies.filter((movie) => movie.genre === activeGenre);

  return (
    <div className="home-page">
      <Header />

      <section className="home-hero">
        <h1 className="home-hero-title">Discover your next favourite</h1>
        <p className="home-hero-subtitle">
          Browse {movies.length} movies across every genre and save your
          favourites to Watch Later.
        </p>
      </section>

      <MovieCarousel
        title="Trending Now"
        movies={trendingMovies}
        direction="left"
      />

      <MovieCarousel
        title="Fresh Releases"
        movies={freshReleases}
        direction="right"
      />

      <section className="home-genre-section">
        <GenreFilter
          genres={GENRES}
          activeGenre={activeGenre}
          onSelectGenre={setActiveGenre}
        />

        {filteredMovies.length === 0 ? (
          <p className="home-empty-state">No movies found for this genre.</p>
        ) : (
          <div className="home-movie-grid">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
