import React, { useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import ProductFilters from '../components/product/ProductFilters';
import ProductList from '../components/product/ProductList';
import { Loader, ErrorMessage, EmptyState } from '../components/common/StatusBlocks';
import Button from '../components/common/Button';

export default function ProductsPage() {
  const { data: products, loading, error, refetch } = useFetch((signal) => fetchProducts(signal), []);
  const { addToCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();

  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'all';
  const sort = searchParams.get('sort') || 'default';

  const debouncedSearch = useDebounce(search, 350);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || value === 'default') next.delete(key);
    else next.set(key, value);
    setSearchParams(next);
  };

  const categories = useMemo(() => {
    if (!products) return [];
    return Array.from(new Set(products.map((p) => p.category)));
  }, [products]);

  const favoriteIds = useMemo(() => new Set(favorites), [favorites]);

  const handleToggleFavorite = useCallback(
    (product) => toggleFavorite(product.id),
    [toggleFavorite]
  );

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    let list = products.filter((item) => {
      const matchesQuery = item.title.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesCategory = category === 'all' || item.category === category;
      return matchesQuery && matchesCategory;
    });

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating-desc') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, debouncedSearch, category, sort]);

  return (
    <div className="cp-shop">
      <p className="cp-eyebrow">CINEMAPACE / STORE · LAB 14</p>
      <h1>Каталог товаров</h1>
      <p className="cp-intro">Всё для идеального киносеанса — от билетов до любимых снеков.</p>
      <ProductFilters
        search={search}
        onSearchChange={(val) => updateParam('q', val)}
        category={category}
        onCategoryChange={(val) => updateParam('category', val)}
        categories={categories}
        sort={sort}
        onSortChange={(val) => updateParam('sort', val)}
      />

      {loading && <Loader text="Загружаем каталог товаров..." />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}
      {!loading && !error && filteredProducts.length === 0 && (
        <EmptyState
          message="Товары по вашему запросу не найдены"
          action={<Button variant="secondary" onClick={() => setSearchParams({})}>Сбросить фильтры</Button>}
        />
      )}
      {!loading && !error && filteredProducts.length > 0 && (
        <ProductList
          products={filteredProducts}
          favoriteIds={favoriteIds}
          onAddToCart={addToCart}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
    </div>
  );
}