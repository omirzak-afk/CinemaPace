import { memo } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/helpers';

// memo: карточка не рендерится заново, если её props не изменились
const ProductCard = memo(function ProductCard({ product, isFavorite, onAddToCart, onToggleFavorite }) {
  const favoriteClass = isFavorite
    ? 'product-card__favorite product-card__favorite--active'
    : 'product-card__favorite';

  return (
    <article className="product-card">
      <div className="product-card__image">
        <Link to={`/products/${product.id}`} className="product-card__link">
          <img className="product-card__photo" loading="lazy" src={product.thumbnail} alt={product.title} />
        </Link>
        <button
          type="button"
          className={favoriteClass}
          aria-label="В избранное"
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product)}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span>{product.category}</span>
          <span className="product-card__rating">★ {product.rating}</span>
        </div>
        <Link to={`/products/${product.id}`}>
          <h3 className="product-card__title">{product.title}</h3>
        </Link>
        <strong className="product-card__price">{formatPrice(product.price)}</strong>
        <div className="product-card__actions">
          <button className="button button--primary flex-1" onClick={() => onAddToCart(product)}>В корзину</button>
          <Link className="button button--secondary" to={`/products/${product.id}`}>Детали</Link>
        </div>
      </div>
    </article>
  );
});

export default ProductCard;
