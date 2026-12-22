import React from 'react';

export default function Card({ title, size = 'medium', children }) {
  const paddingMap = { small: '12px', medium: '18px', large: '26px' };
  return (
    <div
      style={{
        background: '#1e1e1e',
        border: '1px solid #333',
        borderRadius: '10px',
        padding: paddingMap[size] || '18px',
        color: '#fff',
      }}
    >
      {title && <h3 style={{ marginTop: 0, color: '#e50914' }}>{title}</h3>}
      {children}
    </div>
  );
}