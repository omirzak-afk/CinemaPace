import React, { forwardRef, useId } from 'react';

const Input = forwardRef(function Input({ label, error, ...props }, ref) {
  const id = useId();
  return (
    <div style={{ marginBottom: '12px' }}>
      {label && <label htmlFor={id} style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem' }}>{label}</label>}
      <input
        ref={ref}
        id={id}
        aria-invalid={Boolean(error)}
        {...props}
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '10px 12px',
          borderRadius: '6px',
          border: error ? '1px solid #ff4d4f' : '1px solid #444',
          background: '#222',
          color: '#fff',
          ...props.style,
        }}
      />
      {error && <span style={{ color: '#ff6b6b', fontSize: '0.82rem' }}>{error}</span>}
    </div>
  );
});

export default Input;