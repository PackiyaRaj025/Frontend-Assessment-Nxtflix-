
export const ROUTES = {
  LOGIN: "/login",
  HOME: "/",
  MOVIE_DETAILS: "/movies/:id",
  WATCH_LATER: "/watch-later",
  NOT_FOUND: "/not-found",
};

//  Home page filter bar.
export const GENRES = [
  "All",
  "Action",
  "Drama",
  "Comedy",
  "Thriller",
  "Sci-Fi",
  "Romance",
  "Horror",
  "Fantasy",
];

// Cookie used to store the login token
export const JWT_COOKIE_NAME = "jwt_token";
export const JWT_COOKIE_EXPIRY_DAYS = 7;

// localStorage key used to store the Watch Later list
export const WATCH_LATER_STORAGE_KEY = "nxtflix_watch_later";

// Login API endpoint
export const SIGN_IN_API_URL = "https://serverless-api-teal.vercel.app/api/auth/signin";
