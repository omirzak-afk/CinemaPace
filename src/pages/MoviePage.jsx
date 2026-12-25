import { useParams, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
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
      <section className="py-10 text-center">
        <h1 className="page__title">Фильм не найден</h1>
        <Button onClick={() => navigate('/catalog')}>← Вернуться в каталог</Button>
      </section>
    );
  }

  return (
    <section>
      <Button variant="secondary" onClick={() => navigate(-1)}>← Назад</Button>

      <div className="mt-5 flex flex-wrap gap-8">
        <img src={movie.img} alt={movie.title} className="w-75 rounded-xl object-cover" />

        <div className="min-w-64 flex-1">
          <h1 className="page__title">{movie.title}</h1>
          <p className="mb-4 text-secondary">Жанр: {movie.category} | Рейтинг: ⭐ {movie.rating}</p>
          <p className="mb-5 text-lg">{movie.desc}</p>
          <p className="mb-5 text-2xl font-bold text-accent">Цена билета: {movie.price} ₸</p>
          <Button onClick={() => toggleFavorite(movie.id)}>
            {isFavorite(movie.id) ? '💔 Из избранного' : '❤️ В избранное'}
          </Button>
        </div>
      </div>
    </section>
  );
}
