import Button from '../common/Button';
import { formatPrice } from '../../utils/helpers';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  const { product, quantity } = item;

  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-card p-4">
      <div className="flex items-center gap-4">
        <img src={product.thumbnail} alt={product.title} className="size-15 rounded-md object-cover" />
        <div>
          <h4 className="mb-1">{product.title}</h4>
          <span className="text-secondary">{formatPrice(product.price)}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button className="quantity__button" onClick={() => onUpdateQuantity(product.id, quantity - 1)}>-</button>
        <span className="min-w-6 text-center font-bold">{quantity}</span>
        <button className="quantity__button" onClick={() => onUpdateQuantity(product.id, quantity + 1)}>+</button>
        <span className="min-w-25 text-right font-bold">{formatPrice(product.price * quantity)}</span>
        <Button variant="danger" onClick={() => onRemove(product.id)}>Удалить</Button>
      </div>
    </div>
  );
}
