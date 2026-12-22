import React, { forwardRef } from 'react';

const SearchInput = forwardRef(function SearchInput({ placeholder = 'Поиск по полям или формам...', ...props }, ref) {
  return (
    <input
      ref={ref}
      type="text"
      placeholder={placeholder}
      {...props}
      style={{
        padding: '10px 14px',
        borderRadius: '6px',
        border: '1px solid #444',
        background: '#222',
        color: '#fff',
        flex: 1,
        ...props.style,
      }}
    />
  );
});

export default SearchInput;
