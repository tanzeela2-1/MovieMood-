export default function MovieDashboard({ movies }) {
 
 
  const moviesFilter = movies.filter((movie) => movie.rating?.aggregateRating);
  const totalRatings = moviesFilter.reduce(
    (acc, curr) => acc + curr.rating?.aggregateRating,
    0
  );
  const averageRating = totalRatings / moviesFilter.length;
  const totalWatchTime = movies.reduce(
    (acc, curr) => (curr.runtimeSeconds ? acc + curr.runtimeSeconds : acc),
    0
  );
  const totalWatchTimeInMins = totalWatchTime / 60;


  const movieGroup = movies.reduce((acc,movie) =>{
    const year =movie?. startYear;
    if(year >=1990   && year < 2000){
      acc['1990-2000'].push(movie);
    }else if(year >= 2000 && year < 2010){
      acc['2000-2010'].push(movie);
    }else if (year >= 2010 && year < 2020){
      acc['2010-2020'].push(movie);
    } else{
       acc['2020-2030'].push(movie);
    }
    return acc;
  },{
     '1990-2000':[],
    '2000-2010':[],
    '2010-2020':[],
    '2020-2030':[]
  
  })
  const  renderMovieGroup =(decade , movieList) =>(
    <div className="movie-group" key={decade}>
      <h3>Movies from {decade}</h3>
      <ul>
        {movieList.length > 0 ?(
          movieList.map((movie) => (
            <li key ={movie.id || movie.primaryTitle}>
            ◾{movie.primaryTitle} ({movie.startYear})
            </li>
          ))

          ) : (
                 <li>No movies found for this decade.</li>
          )
        }
      </ul>
    </div>
  );




  return (
    <div className='movie-dashboard'>
      <div className="avg-watch-container">
      <div >
        <p className="average-rating">Average Rating: {averageRating.toFixed(2)}</p>
      </div>
      <div>
        <p className="watch-time">Total Watch Time: {totalWatchTimeInMins}</p>
      </div>
      </div>
            <div className="movie-groups">
        {Object.keys(movieGroup).map(decade =>
          renderMovieGroup(decade, movieGroup[decade])
        )}
      </div>
      </div>
  );
}