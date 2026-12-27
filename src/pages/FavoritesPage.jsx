import { useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';
import ProductList from '../components/product/ProductList';
import { Loader, EmptyState } from '../components/common/StatusBlocks';
import PosterCard from '../components/movie/PosterCard';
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
      <h1 className="page__title">Избранное</h1>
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
          <div className="movie-grid">
            {favoriteMovies.map((movie) => (
              <div className="grid gap-3" key={movie.id}>
                <PosterCard movie={movie} />
                <Button variant="secondary" onClick={() => toggleFavorite(movie.id)}>Удалить</Button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}