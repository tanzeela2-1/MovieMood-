import { useEffect, useState } from 'react';

export function useMovie(){
     const baseURL = 'https://api.imdbapi.dev';
     const [movies, setMovies] = useState([]);
     const [isLoading, setIsLoading] = useState(false);
     const [error, setError] = useState(null);


 
async function getMovieData() {
   
    try {
      setIsLoading(true);
      const res = await fetch(`${baseURL}/titles`);
      const data = await res.json();
      setMovies(data?.titles);
      console.log(data.titles);   
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
}
  useEffect(() => {
    getMovieData();
  }, []);
  return {movies, isLoading,error}

}