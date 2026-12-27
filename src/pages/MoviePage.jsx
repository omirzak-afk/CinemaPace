import { useParams, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import MovieSpecs from '../components/movie/MovieSpecs';
import PosterCard from '../components/movie/PosterCard';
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
        <Button onClick={() => navigate('/catalog')}>← Вернуться в афишу</Button>
      </section>
    );
  }

  // Фильмы того же жанра, кроме текущего
  const similar = initialMovies
    .filter((m) => m.category === movie.category && m.id !== movie.id)
    .slice(0, 5);

  return (
    <>
      <Button variant="secondary" onClick={() => navigate('/catalog')}>← В афишу</Button>

      <article className="movie-page">
        <img src={movie.img} alt={`Постер фильма «${movie.title}»`} className="movie-page__poster" />

        <div className="movie-page__content">
          <h1 className="page__title">{movie.title}</h1>
          <p className="mb-5 font-bold text-star">★ {movie.rating}</p>
          <p className="mb-6 text-lg leading-relaxed">{movie.desc}</p>
          <MovieSpecs movie={movie} />
          <p className="my-6 text-2xl font-bold text-accent">{movie.price} ₸ / билет</p>
          <Button onClick={() => toggleFavorite(movie.id)}>
            {isFavorite(movie.id) ? '💔 Убрать из избранного' : '❤️ В избранное'}
          </Button>
        </div>
      </article>

      {similar.length > 0 && (
        <section className="section">
          <h2 className="section__title">Похожие фильмы</h2>
          <div className="poster-grid">
            {similar.map((item) => <PosterCard key={item.id} movie={item} />)}
          </div>
        </section>
      )}
    </>
  );
}
