export default function Card({
  title,
  description,
  imageUrl,
  price,
  rating,
  category,
  isFavorite,
  onToggleFavorite,
  onQuickView,
}) {
  return (
    <article className="movie-card">
      <img src={imageUrl} alt={title} className="movie-poster" />

      <div className="movie-card-body">
        <div className="card-top">
          <span className="category-badge">{category}</span>
          <button
            className="fav-btn"
            onClick={onToggleFavorite}
            aria-label="В избранное"
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>

        <h3>{title}</h3>
        <div className="rating">★ {rating}</div>
        <div className="price">{price} ₸ / билет</div>

        <button className="buy-btn" onClick={onQuickView}>
          Быстрый просмотр
        </button>
      </div>
    </article>
  );
}