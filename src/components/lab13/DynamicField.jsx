import React from 'react';
import { useFormBuilder } from './FormProvider';

export default function DynamicField({ field }) {
  const { values, errors, updateValue } = useFormBuilder();
  const value = values[field.id] ?? '';
  const error = errors[field.id];

  const baseStyle = {
    padding: '10px',
    borderRadius: '6px',
    border: error ? '1px solid #ff4d4f' : '1px solid #444',
    background: '#222',
    color: '#fff',
    width: '100%',
    boxSizing: 'border-box',
  };

  const renderControl = () => {
    if (field.type === 'select') {
      const opts = (field.options || 'Вариант 1, Вариант 2')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <select value={value} onChange={(e) => updateValue(field.id, e.target.value)} style={baseStyle}>
          <option value="">-- Выберите вариант --</option>
          {opts.map((opt, i) => (
            <option key={i} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      );
    }

    return (
      <input
        type={field.type}
        value={value}
        onChange={(e) => updateValue(field.id, e.target.value)}
        placeholder={`Введите ${field.label.toLowerCase()}...`}
        style={baseStyle}
      />
    );
  };

  return (
    <div style={{ marginBottom: '14px' }}>
      <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold' }}>
        {field.label} {field.required && <span style={{ color: '#e50914' }}>*</span>}
      </label>
      {renderControl()}
      {error && <p style={{ color: '#ff6b6b', fontSize: '0.85rem', margin: '4px 0 0' }}>{error}</p>}
    </div>
  );
}