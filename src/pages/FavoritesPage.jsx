import { useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';
import ProductList from '../components/product/ProductList';
import { Loader, EmptyState } from '../components/common/StatusBlocks';
import Button from '../components/common/Button';
import { initialMovies } from '../data/movies';

export default function FavoritesPage() {
  const { data: products, loading } = useFetch((signal) => fetchProducts(signal), []);
  const { favorites, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();

  const favoriteIds = useMemo(() => new Set(favorites), [favorites]);

  const favoriteProducts = useMemo(() => {
    if (!products) return [];
    return products.filter((p) => favoriteIds.has(p.id));
  }, [products, favoriteIds]);

  const handleToggleFavorite = useCallback(
    (product) => toggleFavorite(product.id),
    [toggleFavorite]
  );

  const favoriteMovies = initialMovies.filter(movie => favoriteIds.has(movie.id));
  if (loading) return <Loader text="Загрузка избранного..." />;

  return (
    <div>
      <h1 className="page__title">Избранные товары</h1>
      {favoriteProducts.length === 0 && favoriteMovies.length === 0 ? (
        <EmptyState
          message="В избранном пока пусто"
          action={<Link className="button button--primary" to="/products">Перейти в каталог</Link>}
        />
      ) : (
        <ProductList
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onAddToCart={addToCart}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
      {favoriteMovies.length > 0 && (
        <section className="section">
          <h2 className="section__title">Избранные фильмы</h2>
          <div className="product-grid">
            {favoriteMovies.map((movie) => (
              <article className="feature-card" key={movie.id}>
                <Link to={`/movie/${movie.id}`}>
                  <img className="feature-card__photo" src={movie.img} alt={movie.title} />
                </Link>
                <div className="feature-card__body">
                  <h3>{movie.title}</h3>
                  <Button variant="secondary" onClick={() => toggleFavorite(movie.id)}>Удалить из избранного</Button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}