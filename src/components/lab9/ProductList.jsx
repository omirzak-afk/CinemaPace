import React from 'react';
import ProductItem from './ProductItem';

export default function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return <p style={{ textAlign: 'center', padding: '30px', color: '#aaa' }}>Товары не найдены</p>;
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
      gap: '16px'
    }}>
      {products.map((product) => (
        <ProductItem
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}