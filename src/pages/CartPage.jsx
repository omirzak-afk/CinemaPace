import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { usePurchases } from '../context/PurchaseContext';
import CartList from '../components/cart/CartList';
import Card from '../components/common/Card';
import { EmptyState } from '../components/common/StatusBlocks';
import Modal from '../components/UI/Modal';
import Button from '../components/common/Button';
import { formatPrice } from '../utils/helpers';

export default function CartPage() {
  const { items, totalCount, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { addPurchase } = usePurchases();
  const navigate = useNavigate();
  const [orderModalOpen, setOrderModalOpen] = useState(false);

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/cart' } });
      return;
    }
    items.forEach(({ product, quantity }) => {
      addPurchase(product, quantity);
    });
    clearCart();
    setOrderModalOpen(true);
  };

  return (
    <div>
      <h1 className="page__title">Корзина</h1>
      {items.length === 0 ? (
        <EmptyState
          message="Ваша корзина пуста"
          action={<Link className="button button--primary" to="/products">Выбрать товары</Link>}
        />
      ) : (
        <>
          <CartList items={items} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} />
          <Card className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="mb-1 text-secondary">Товаров: {totalCount} шт.</p>
              <h2 className="text-2xl">Итого: {formatPrice(totalPrice)}</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={clearCart}>Очистить корзину</Button>
              <Button variant="primary" onClick={handleCheckout}>Оформить заказ</Button>
            </div>
          </Card>
        </>
      )}

      <Modal isOpen={orderModalOpen} onClose={() => setOrderModalOpen(false)} title="Заказ оформлен!">
        <p className="text-secondary">Спасибо за покупку! Заказ сохранён в вашем профиле.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="primary" onClick={() => { setOrderModalOpen(false); navigate('/profile/orders'); }}>
            Перейти к заказам
          </Button>
          <Button variant="secondary" onClick={() => setOrderModalOpen(false)}>Закрыть</Button>
        </div>
      </Modal>
    </div>
  );
}