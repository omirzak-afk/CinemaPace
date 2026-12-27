// Характеристики фильма: используется в быстром просмотре и на странице фильма
export default function MovieSpecs({ movie }) {
  const specs = [
    { label: 'Режиссёр', value: movie.director },
    { label: 'Год', value: movie.year },
    { label: 'Длительность', value: `${movie.duration} мин` },
    { label: 'Страна', value: movie.country },
    { label: 'Жанр', value: movie.category },
    { label: 'В ролях', value: movie.cast.join(', ') },
  ];

  return (
    <dl className="movie-specs">
      {specs.map((spec) => (
        <div className="movie-specs__item" key={spec.label}>
          <dt className="movie-specs__label">{spec.label}</dt>
          <dd className="movie-specs__value">{spec.value}</dd>
        </div>
      ))}
    </dl>
  );
}
