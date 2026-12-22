import React, { useState } from 'react';

export default function Input({ value, defaultValue, onChange, ...props }) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');

  const currentValue = isControlled ? value : internalValue;

  const handleChange = (e) => {
    const nextVal = e.target.value;
    if (!isControlled) {
      setInternalValue(nextVal);
    }
    if (onChange) {
      onChange(nextVal, e);
    }
  };

  return (
    <input
      {...props}
      value={currentValue}
      onChange={handleChange}
      style={{
        padding: '8px 12px',
        borderRadius: '6px',
        border: '1px solid #444',
        background: '#222',
        color: '#fff',
        width: '100%',
        boxSizing: 'border-box',
        ...props.style,
      }}
    />
  );
}