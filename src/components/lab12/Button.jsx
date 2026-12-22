import React from 'react';

export default function UIButton({ children, variant = 'primary', disabled = false, onClick }) {
  const colors = {
    primary: '#e50914',
    secondary: '#444',
    danger: '#991b1b',
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={{
        padding: '10px 16px',
        background: disabled ? '#2a2a2a' : colors[variant] || colors.primary,
        color: disabled ? '#777' : '#fff',
        border: 'none',
        borderRadius: '6px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontWeight: 'bold',
      }}
    >
      {children}
    </button>
  );
}