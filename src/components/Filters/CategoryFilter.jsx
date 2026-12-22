export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <div className="category-filter">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`cat-btn ${cat === selectedCategory ? 'active' : ''}`}
          onClick={() => onSelectCategory(cat)}
        >
          {cat === 'All' ? 'Все жанры' : cat}
        </button>
      ))}
    </div>
  );
}