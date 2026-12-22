import React from 'react';

function RatingStars({ score, reviewsCount }) {
  const stars = '★'.repeat(Math.round(score)) + '☆'.repeat(5 - Math.round(score));
  return (
    <div style={{ color: '#fbc02d', display: 'flex', gap: '6px', alignItems: 'center' }}>
      <span>{stars}</span>
      <strong style={{ color: '#333' }}>{score}</strong>
      {reviewsCount && <span style={{ color: '#777', fontSize: '12px' }}>({reviewsCount} отзывов)</span>}
    </div>
  );
}

export default RatingStars;