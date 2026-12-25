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
      <Button variant="secondary" className="mb-5" onClick={() => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/products'))}>
        ← Назад
      </Button>

      <Card className="grid gap-7 md:grid-cols-2">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="max-h-90 w-full rounded-lg object-cover"
        />
        <div>
          <span className="text-sm font-bold text-accent uppercase">
            {product.category}
          </span>
          <h1 className="page__title">{product.title}</h1>
          <p className="mb-3 text-star">Рейтинг: ★ {product.rating} • Бренд: {product.brand}</p>
          <p className="leading-relaxed text-secondary">{product.description}</p>
          <h2 className="my-5 text-3xl">{formatPrice(product.price)}</h2>

          <div className="flex flex-wrap gap-3">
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