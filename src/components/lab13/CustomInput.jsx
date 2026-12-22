import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';

const CustomInput = forwardRef(function CustomInput({ placeholder = 'Введите текст для проверки useImperativeHandle...' }, ref) {
  const inputRef = useRef(null);
  const [val, setVal] = useState('');

  useImperativeHandle(ref, () => ({
    focus() {
      inputRef.current?.focus();
    },
    clear() {
      setVal('');
      inputRef.current?.focus();
    },
    getValue() {
      return val;
    },
  }));

  return (
    <input
      ref={inputRef}
      type="text"
      value={val}
      onChange={(e) => setVal(e.target.value)}
      placeholder={placeholder}
      style={{
        padding: '10px 14px',
        borderRadius: '6px',
        border: '1px solid #444',
        background: '#222',
        color: '#fff',
        width: '100%',
        boxSizing: 'border-box',
      }}
    />
  );
});

export default CustomInput;