import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../components/UI/Button';
import { initialMovies } from '../data/movies';
import { useFavorites } from '../context/FavoritesContext';

export default function MoviePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();

  // Находим конкретный фильм по ID из параметра URL
  const movie = initialMovies.find((m) => m.id === Number(id));

  if (!movie) {
    return (
      <section className="container main-content" style={{ padding: '40px 0', textAlign: 'center' }}>
        <h2>Фильм не найден 😢</h2>
        <Button text="← Вернуться в каталог" onClick={() => navigate('/catalog')} />
      </section>
    );
  }

  const isFav = isFavorite(movie.id);

  return (
    <section className="container main-content" style={{ padding: '40px 0' }}>
      <Button text="← Назад" onClick={() => navigate(-1)} />
      
      <div style={{ display: 'flex', gap: '30px', marginTop: '20px', flexWrap: 'wrap' }}>
        <img 
          src={movie.img} 
          alt={movie.title} 
          style={{ width: '300px', borderRadius: '12px', objectFit: 'cover' }} 
        />
        
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '10px' }}>{movie.title}</h1>
          <p style={{ color: '#aaa', marginBottom: '15px' }}>Жанр: {movie.category} | Рейтинг: ⭐ {movie.rating}</p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '20px' }}>{movie.desc}</p>
          <h3 style={{ fontSize: '1.4rem', color: '#e50914', marginBottom: '20px' }}>Цена билета: {movie.price} ₸</h3>
          
          <div style={{ display: 'flex', gap: '15px' }}>
            <Button 
              text={isFav ? '💔 Из избранного' : '❤️ В избранное'} 
              onClick={() => toggleFavorite(movie.id)} 
            />
          </div>
        </div>
      </div>
    </section>
  );
}