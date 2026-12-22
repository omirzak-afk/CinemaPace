import React from 'react';

const ProductItem = React.memo(function ProductItem({ product, onAddToCart }) {
  console.log(`ProductItem render: ${product.name}`);

  return (
    <div style={{
      border: '1px solid #333',
      borderRadius: '8px',
      padding: '16px',
      background: '#1e1e1e',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: '10px'
    }}>
      <div>
        <span style={{ fontSize: '0.8rem', color: '#aaa', background: '#2c2c2c', padding: '2px 8px', borderRadius: '4px' }}>
          {product.category}
        </span>
        <h4 style={{ margin: '10px 0 6px 0' }}>{product.name}</h4>
        <p style={{ margin: '4px 0', color: '#ccc' }}>Цена: <strong>{product.price.toLocaleString()} ₸</strong></p>
        <p style={{ margin: '4px 0', color: '#f5c518' }}>Рейтинг: ★ {product.rating}</p>
      </div>

      <button
        onClick={() => onAddToCart(product)}
        style={{
          marginTop: '8px',
          padding: '8px 12px',
          background: '#e50914',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        Добавить в корзину
      </button>
    </div>
  );
});

export default ProductItem;