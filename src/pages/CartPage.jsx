import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { usePurchases } from '../context/PurchaseContext';
import CartList from '../components/cart/CartList';
import Card from '../components/common/Card';
import { EmptyState, Modal } from '../components/common/StatusBlocks';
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
      <h1>Корзина</h1>
      {items.length === 0 ? (
        <EmptyState
          message="Ваша корзина пуста"
          action={<Link className="cp-primary" to="/products">Выбрать товары</Link>}
        />
      ) : (
        <>
          <CartList items={items} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} />
          <Card style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <p style={{ margin: '0 0 4px', color: '#aaa' }}>Товаров: {totalCount} шт.</p>
              <h2 style={{ margin: 0 }}>Итого: {formatPrice(totalPrice)}</h2>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <Button variant="secondary" onClick={clearCart}>Очистить корзину</Button>
              <Button variant="primary" onClick={handleCheckout}>Оформить заказ</Button>
            </div>
          </Card>
        </>
      )}

      <Modal isOpen={orderModalOpen} onClose={() => setOrderModalOpen(false)} title="Заказ оформлен!">
        <p style={{ color: '#ccc' }}>Спасибо за покупку! Заказ сохранён в вашем профиле.</p>
        <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
          <Button variant="primary" onClick={() => { setOrderModalOpen(false); navigate('/profile/orders'); }}>
            Перейти к заказам
          </Button>
          <Button variant="secondary" onClick={() => setOrderModalOpen(false)}>Закрыть</Button>
        </div>
      </Modal>
    </div>
  );
}