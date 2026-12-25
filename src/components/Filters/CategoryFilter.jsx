export default function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div className="category-filter">
      {categories.map((category) => (
        <button
          key={category}
          className={
            category === selectedCategory
              ? 'category-filter__button category-filter__button--active'
              : 'category-filter__button'
          }
          onClick={() => onSelectCategory(category)}
        >
          {category === 'All' ? 'Все жанры' : category}
        </button>
      ))}
    </div>
  );
}
