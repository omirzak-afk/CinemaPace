import React from 'react';

export default function Card({ children, style }) {
  return (
    <div className="cp-panel"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: '10px',
        padding: '18px',
        ...style,
      }}
    >
      {children}
    </div>
  );
}