import React from 'react';

export default function Button({ children, variant = 'primary', disabled = false, type = 'button', onClick, style }) {
  const variants = {
    primary: { background: '#e50914', color: '#fff' },
    secondary: { background: '#333', color: '#fff' },
    danger: { background: '#8b1a1a', color: '#fff' },
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{
        padding: '9px 16px',
        borderRadius: '6px',
        border: 'none',
        fontWeight: 'bold',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        ...variants[variant],
        ...style,
      }}
    >
      {children}
    </button>
  );
}