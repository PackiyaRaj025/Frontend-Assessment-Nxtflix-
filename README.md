# NXTFLIX

A movie streaming discovery app built with React 19, Vite, React Router DOM and Plain CSS. Users sign in, browse movies in auto-scrolling carousels and a filterable grid, view movie details, and save movies to a Watch Later list.

## Tech Stack

- React 19 (Functional Components for pages/context/routing, Class Components for reusable UI)
- Vite 7
- React Router DOM 7
- js-cookie (auth token storage)
- react-icons
- Plain CSS (Flexbox, Grid, Media Queries)

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:3000`.

To build for production:

```bash
npm run build
```

The build output goes to the `build/` folder.

## Test Credentials

| Field    | Value              |
| -------- | ------------------ |
| Email    | admin@example.com  |
| Password | admin123           |

## Features

- **Authentication** — Sign in against a live API, JWT stored in a `jwt_token` cookie (7-day expiry) via `js-cookie`.
- **Protected Routes** — `/`, `/movies/:id`, and `/watch-later` redirect to `/login` if not authenticated.
- **Home Page** — Header, hero section, Trending Now / Fresh Releases carousels, genre filter chips, and a responsive movie grid.
- **Movie Details** — Backdrop, poster, meta info, overview, and a Watch Later toggle button.
- **Watch Later** — Full movie objects persisted in `localStorage` under the key `nxtflix_watch_later`.
- **Not Found Page** — Shown for unmatched routes and invalid movie ids, without the Header.

## Folder Structure

```
src/
├── api/            # signIn API call
├── components/     # Reusable Class Components (Header, MovieCard, MovieCarousel, GenreFilter, Button, Badge) + ProtectedRoute
├── pages/           # Functional page components (Login, Home, MovieDetails, WatchLater, NotFound)
├── context/         # WatchLaterContext (Functional)
├── data/            # Static movie catalog (50 movies) + GENRES
├── constants/       # Routes, genres, cookie/storage keys, API URL
├── App.jsx          # Route definitions
├── main.jsx         # Entry point
└── index.css        # Global design tokens and base styles
```
