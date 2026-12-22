import React from 'react';

export default function Select({ label, options = [], value, onChange, ...props }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      {label && <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem' }}>{label}</label>}
      <select
        value={value}
        onChange={onChange}
        {...props}
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '10px 12px',
          borderRadius: '6px',
          border: '1px solid #444',
          background: '#222',
          color: '#fff',
        }}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}