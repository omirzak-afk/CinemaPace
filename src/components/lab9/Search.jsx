import React from 'react';

export default function Search({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
  sortBy,
  onSortChange,
}) {
  return (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Поиск товара по названию..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{
          flex: 1,
          minWidth: '220px',
          padding: '10px',
          borderRadius: '6px',
          border: '1px solid #444',
          background: '#222',
          color: '#fff',
        }}
      />

      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        style={{
          padding: '10px',
          borderRadius: '6px',
          border: '1px solid #444',
          background: '#222',
          color: '#fff',
        }}
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat === 'All' ? 'Все категории' : cat}
          </option>
        ))}
      </select>

      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        style={{
          padding: '10px',
          borderRadius: '6px',
          border: '1px solid #444',
          background: '#222',
          color: '#fff',
        }}
      >
        <option value="default">Без сортировки</option>
        <option value="price-asc">Цена: по возрастанию</option>
        <option value="price-desc">Цена: по убыванию</option>
        <option value="rating-desc">По рейтингу (высокий)</option>
      </select>
    </div>
  );
}