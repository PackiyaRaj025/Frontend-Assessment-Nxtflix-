import { createContext, useState, useEffect } from "react";
import { WATCH_LATER_STORAGE_KEY } from "../constants";

// This context stores list of movies for watch later.
export const WatchLaterContext = createContext();

// Reads the saved list from localStorage when the app starts.
const getInitialWatchLater = () => {
  try {
    const savedValue = localStorage.getItem(WATCH_LATER_STORAGE_KEY);
    if (!savedValue) {
      return [];
    }
    const parsedValue = JSON.parse(savedValue);
    if (Array.isArray(parsedValue)) {
      return parsedValue;
    }
    return [];
  } catch (error) {
    return [];
  }
};

export const WatchLaterProvider = (props) => {
  const [watchLater, setWatchLater] = useState(getInitialWatchLater);

  // Every time the watchLater list changes, save it to localStorage.
  useEffect(() => {
    localStorage.setItem(WATCH_LATER_STORAGE_KEY, JSON.stringify(watchLater));
  }, [watchLater]);

  // Checks if a movie (by id) is already saved in the Watch Later list.
  const isInWatchLater = (movieId) => {
    return watchLater.some((movie) => movie.id === movieId);
  };

  // Adds the movie if it is not already saved
  const toggleWatchLater = (movie) => {
    if (isInWatchLater(movie.id)) {
      const updatedList = watchLater.filter((item) => item.id !== movie.id);
      setWatchLater(updatedList);
    } else {
      setWatchLater([...watchLater, movie]);
    }
  };

  return (
    <WatchLaterContext.Provider
      value={{ watchLater, isInWatchLater, toggleWatchLater }}
    >
      {props.children}
    </WatchLaterContext.Provider>
  );
};

export default WatchLaterContext;
