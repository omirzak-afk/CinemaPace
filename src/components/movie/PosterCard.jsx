import { Link } from 'react-router-dom';

// Постер-ссылка на страницу фильма
export default function PosterCard({ movie }) {
  return (
    <Link className="poster-card" to={`/movie/${movie.id}`}>
      <img className="poster-card__image" src={movie.img} alt={movie.title} loading="lazy" />
      <span className="poster-card__rating">★ {movie.rating}</span>
      <span className="poster-card__info">
        <strong className="poster-card__title">{movie.title}</strong>
        <span className="poster-card__meta">{movie.year} · {movie.category}</span>
      </span>
    </Link>
  );
}
