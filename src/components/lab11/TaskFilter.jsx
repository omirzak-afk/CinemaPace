import React from 'react';

export default function TaskFilter({ currentFilter, onFilterChange }) {
  const filters = ['All', 'Active', 'Completed'];

  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          onClick={() => onFilterChange(filter)}
          style={{
            padding: '8px 16px',
            background: currentFilter === filter ? '#e50914' : '#333',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}