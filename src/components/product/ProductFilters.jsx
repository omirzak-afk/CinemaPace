import React from 'react';
import Input from '../common/Input';
import Select from '../common/Select';

export default function ProductFilters({ search, onSearchChange, category, onCategoryChange, categories, sort, onSortChange }) {
  const categoryOptions = [
    { value: 'all', label: 'Все категории' },
    ...categories.map((c) => ({ value: c, label: c })),
  ];

  const sortOptions = [
    { value: 'default', label: 'По умолчанию' },
    { value: 'price-asc', label: 'Цена: по возрастанию' },
    { value: 'price-desc', label: 'Цена: по убыванию' },
    { value: 'rating-desc', label: 'По рейтингу' },
  ];

  return (
    <div className="mb-5 grid gap-x-3 sm:grid-cols-3">
      <Input
        aria-label="Поиск товаров"
        placeholder="Поиск товаров..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <Select aria-label="Категория" value={category} onChange={(e) => onCategoryChange(e.target.value)} options={categoryOptions} />
      <Select aria-label="Сортировка" value={sort} onChange={(e) => onSortChange(e.target.value)} options={sortOptions} />
    </div>
  );
}