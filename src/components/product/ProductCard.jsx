import { memo } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/helpers';
const ProductCard = memo(function ProductCard({ product, isFavorite, onAddToCart, onToggleFavorite }) {
  return <article className="cp-product">
    <div className="cp-product-image"><Link to={`/products/${product.id}`}><img loading="lazy" src={product.thumbnail} alt={product.title}/></Link>
    <button className="cp-heart" type="button" aria-label="В избранное" aria-pressed={isFavorite} onClick={() => onToggleFavorite(product)}>{isFavorite ? '♥' : '♡'}</button></div>
    <div className="cp-product-body"><div className="cp-product-meta"><span>{product.category}</span><span>★ {product.rating}</span></div>
    <Link to={`/products/${product.id}`}><h3>{product.title}</h3></Link><strong className="cp-price">{formatPrice(product.price)}</strong>
    <div className="cp-product-actions"><button className="cp-primary" onClick={() => onAddToCart(product)}>В корзину</button><Link className="cp-secondary" to={`/products/${product.id}`}>Детали</Link></div></div>
  </article>;
});
export default ProductCard;
