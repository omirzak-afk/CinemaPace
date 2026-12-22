import React, { useMemo } from 'react';

// Искусственно тяжёлое вычисление
const calculateSomething = (items) => {
  console.log('⚙️ Выполняется тяжёлое вычисление статистики (useMemo)...');
  let heavyValue = 0;
  for (let i = 0; i < 30_000_000; i++) {
    heavyValue += i % 7;
  }
  return heavyValue + items.length;
};

export default function ProductStats({ products }) {
  // Расчёт средней цены и рейтинга только при изменении массива products
  const { avgPrice, avgRating } = useMemo(() => {
    console.log('📊 Пересчёт средней цены и рейтинга (useMemo)...');
    if (products.length === 0) {
      return { avgPrice: 0, avgRating: 0 };
    }
    const totalPrice = products.reduce((sum, item) => sum + item.price, 0);
    const totalRating = products.reduce((sum, item) => sum + item.rating, 0);

    return {
      avgPrice: Math.round(totalPrice / products.length),
      avgRating: (totalRating / products.length).toFixed(2)
    };
  }, [products]);

  // Тяжёлое вычисление не запустится при клике на Counter
  const complexMetric = useMemo(() => calculateSomething(products), [products]);

  return (
    <div style={{
      display: 'flex',
      gap: '24px',
      flexWrap: 'wrap',
      padding: '15px 20px',
      background: '#181818',
      border: '1px solid #333',
      borderRadius: '8px',
      marginBottom: '20px'
    }}>
      <div>Найдено товаров: <strong>{products.length}</strong></div>
      <div>Средняя цена: <strong>{avgPrice.toLocaleString()} ₸</strong></div>
      <div>Средний рейтинг: <strong>⭐ {avgRating}</strong></div>
      <div style={{ color: '#888', fontSize: '0.85rem' }}>Индекс нагрузки: {complexMetric}</div>
    </div>
  );
}