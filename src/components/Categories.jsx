export function Categories({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="categories-section">
      <h2>Trending Categories</h2>
      <div className="categories-container">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`category-btn ${activeCategory === category.id ? "active" : ""}`}
            onClick={() => onCategoryChange(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>
    </div>
  );
}
