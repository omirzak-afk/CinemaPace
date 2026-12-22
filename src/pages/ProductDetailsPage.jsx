import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { Loader, ErrorMessage } from '../components/common/StatusBlocks';
import { formatPrice } from '../utils/helpers';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, loading, error, refetch } = useFetch((signal) => fetchProductById(id, signal), [id]);
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  if (loading) return <Loader text="Загрузка информации о товаре..." />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;
  if (!product) return null;

  const liked = isFavorite(product.id);

  return (
    <div>
      <Button variant="secondary" onClick={() => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/products'))} style={{ marginBottom: '20px' }}>
        ← Назад
      </Button>

      <Card style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '28px' }}>
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{ width: '100%', maxHeight: '360px', objectFit: 'cover', borderRadius: '8px', background: '#2a2a2a' }}
        />
        <div>
          <span style={{ color: '#e50914', textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 'bold' }}>
            {product.category}
          </span>
          <h1 style={{ margin: '8px 0' }}>{product.title}</h1>
          <p style={{ color: '#f5c518' }}>Рейтинг: ★ {product.rating} • Бренд: {product.brand}</p>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{product.description}</p>
          <h2 style={{ fontSize: '1.8rem', margin: '18px 0' }}>{formatPrice(product.price)}</h2>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Button variant="primary" onClick={() => addToCart(product)}>
              Добавить в корзину
            </Button>
            <Button variant="secondary" onClick={() => toggleFavorite(product.id)}>
              {liked ? '❤️ В избранном' : '🤍 В избранное'}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}