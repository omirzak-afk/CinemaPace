import React from 'react';
import ProductCard from './ProductCard';

const ProductList = React.memo(function ProductList({ products, favoriteIds, onAddToCart, onToggleFavorite }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteIds.has(product.id)}
          onAddToCart={onAddToCart}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
});
export default ProductList;
