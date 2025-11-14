 import { useEffect,useRef, useState } from 'react';

import MovieList from './components/movie-list';
// import { MoonLoader } from 'react-spinners';
import MovieCardSkelton from './components/loaders/movie-card-skelton';
import { Button } from './components/button';
import MovieDashboard from './components/movie-dashboard';
import { useMovie } from './hooks/use-movie';

// const baseURL = 'https://api.imdbapi.dev';

function App() {
  const [movieSearch, setMovieSearch] = useState('');
  const [myMovies, setMyMovies] = useState([]);
 
 const inputRef = useRef();
  useEffect(() => {
   inputRef.current.focus();
  }, []);
  const {movies, isLoading, error}=useMovie()

  return (
    <div className='movies'>
      <div className='movie-input-container'>
        <input
          type='text'
          id='search-movies'
          className='bg-white/95 border-2 border-transparent rounded-[50px] text-base w-[400px] font-sans py-4 px-6  transition-all duration-300 ease-in-out   shadow-[0_4px_20px_rgba(0,0,0,0.1)] focus:border-white   outline-none     focus:shadow-[0_8px_30px_rgba(0,0,0,0.2)]   focus:-translate-y-0.5  '
    placeholder='Search movies...'
     ref={inputRef}
          value={movieSearch}
          onChange={(e) => setMovieSearch(e.target.value)}
        />
      </div>
      <h1>Movie dashboard</h1>
      <MovieDashboard movies={movies} />
      <h1>Movies List</h1>
      {isLoading ? (
        <div className='movie-list'>
          {Array.from({ length: 10 }, (_, index) => (
            <MovieCardSkelton key={index} />
          ))}
        </div>
      ) : error ? (
        <p style={{ color: 'red', textAlign: 'c' }}>{error.message}</p>
      ) : (
        <MovieList moviesData={movies} setMyMovies={setMyMovies} />
      )}
      <h1>My Watchlist</h1>
      <MovieList movies={myMovies} setMyMovies={setMyMovies} />
    </div>
  );
}

export default App;