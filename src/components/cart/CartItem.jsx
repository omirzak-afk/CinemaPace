import React from 'react';
import Button from '../common/Button';
import { formatPrice } from '../../utils/helpers';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  const { product, quantity } = item;
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', marginBottom: '10px', flexWrap: 'wrap', gap: '12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        {product.thumbnail ? <img src={product.thumbnail} alt={product.title} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '6px' }} /> : <span aria-hidden="true" style={{fontSize:32}}>🎟</span>}
        <div>
          <h4 style={{ margin: '0 0 4px' }}>{product.title}</h4>
          <span style={{ color: '#aaa' }}>{formatPrice(product.price)}</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Button variant="secondary" onClick={() => onUpdateQuantity(product.id, quantity - 1)}>-</Button>
        <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: 'bold' }}>{quantity}</span>
        <Button variant="secondary" onClick={() => onUpdateQuantity(product.id, quantity + 1)}>+</Button>
        <span style={{ minWidth: '100px', textAlign: 'right', fontWeight: 'bold' }}>{formatPrice(product.price * quantity)}</span>
        <Button variant="danger" onClick={() => onRemove(product.id)}>Удалить</Button>
      </div>
    </div>
  );
}