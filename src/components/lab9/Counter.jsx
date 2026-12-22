import React from 'react';

export default function Counter({ count, onIncrement, onDecrement }) {
  console.log('Counter render');
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '12px',
      padding: '10px 16px',
      background: '#1e1e1e',
      border: '1px solid #444',
      borderRadius: '8px'
    }}>
      <span>Счётчик: <strong>{count}</strong></span>
      <button
        onClick={onDecrement}
        style={{ padding: '4px 12px', background: '#444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        -
      </button>
      <button
        onClick={onIncrement}
        style={{ padding: '4px 12px', background: '#e50914', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        +
      </button>
    </div>
  );
}