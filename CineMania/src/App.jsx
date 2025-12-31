import './app.css';
import { useState } from 'react';

import Cart from './components/Cart';
import MovieCard from './components/MovieCard';

import Inception from './assets/Inception.jpg';
import Titanic from './assets/Titanic.webp';
import Joker from './assets/Joker.jpg';
import Avatar from './assets/Avatar.jpeg';

function App() {
  const moviesData = [
    { id: 1, title: "Inception", rating: 9, img: Inception, genre: "Sci-Fi" },
    { id: 2, title: "Titanic", rating: 8, img: Titanic, genre: "Drama" },
    { id: 3, title: "Joker", rating: 9.5, img: Joker, genre: "Thriller" },
    { id: 4, title: "Avatar", rating: 7.5, img: Avatar, genre: "Sci-Fi" }
  ];

  
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredMovies = moviesData.filter((movie) => {
    return movie.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
           movie.genre.toLowerCase().includes(searchTerm.toLowerCase());
  });

  
  const [favorites, setFavorites] = useState([]);
  
  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const addToCart = (movie) => {
    
    setCart([...cart, movie]);
  };
  const [cart, setCart] = useState([]);

  return (
    <div className="app-container">
      <header className='main-header'>
        <h1> CinéBook</h1>
        <div className="favorites-count">
          ❤️ {favorites.length} favoris
        </div>
      </header> 
      <div className="search-bar-container">
        <input 
          type="text" 
          placeholder="Rechercher un film..." 
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <p>Résultat pour : <strong>{searchTerm}</strong></p>
      </div>
   
      <div className="content-layout">
        
        <main className="catalog-section">
          <div className="movie-grid">
            {filteredMovies.map((movie) => (
              <MovieCard 
                key={movie.id} 
                movie={movie}
                isFavorite={favorites.includes(movie.id)}
                toggleFavorite={() => toggleFavorite(movie.id)}
                onAdd={() => addToCart(movie)}
              />
            ))}
            
            {filteredMovies.length === 0 && (
                <p>Aucun film trouvé pour "{searchTerm}" </p>
            )}
          </div>
        </main>

        <aside className="cart-section">
           <Cart cartItems={cart} />
        </aside>

      </div>

    </div>
  );
}

export default App;