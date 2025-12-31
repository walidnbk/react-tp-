
function MovieCard ({movie, isFavorite, toggleFavorite , onAdd}) { 

  return (
    <div className={`movie-card ${isFavorite ? 'fav-border' : ''}`}>
      <img src={movie.img} alt={movie.title} className="movie-img" />

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="genre">{movie.genre}</p>

        <div className="rating">
          ⭐{movie.rating}/10
        </div>
        <button className='btn-fav' onClick={toggleFavorite}>
          {isFavorite ? '❤️' : '🤍 Ajouter aux favoris'}
        </button>

        <button 
                className="btn-buy"
                onClick={onAdd} 
            >
                 Réserver (10€)
            </button>
      </div>
    </div>
  )
}
export default MovieCard;
