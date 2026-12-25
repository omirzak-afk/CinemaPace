export default function Card({ title, imageUrl, price, rating, category, isFavorite, onToggleFavorite, onQuickView }) {
  return (
    <article className="movie-card">
      <img src={imageUrl} alt={title} className="movie-card__poster" />

      <div className="movie-card__body">
        <div className="movie-card__top">
          <span className="badge">{category}</span>
          <button className="movie-card__favorite" onClick={onToggleFavorite} aria-label="В избранное">
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>

        <h3 className="movie-card__title">{title}</h3>
        <div className="movie-card__rating">★ {rating}</div>
        <div className="movie-card__price">{price} ₸ / билет</div>

        <button className="movie-card__button" onClick={onQuickView}>
          Быстрый просмотр
        </button>
      </div>
    </article>
  );
}
