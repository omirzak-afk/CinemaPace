import React from 'react';
import CartItem from './CartItem';

export default function CartList({ items, onUpdateQuantity, onRemove }) {
  return (
    <div>
      {items.map((item) => (
        <CartItem key={item.product.id} item={item} onUpdateQuantity={onUpdateQuantity} onRemove={onRemove} />
      ))}
    </div>
  );
}