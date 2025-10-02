import { useQuery } from '@tanstack/react-query';
import { productsAPI } from '../api/products';

const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  const { data: categories = [], isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: productsAPI.getCategories,
  });

  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="h-10 bg-gray-200 rounded mb-2"></div>
      </div>
    );
  }

  return (
    <div>
      <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
        Category
      </label>
      <select
        id="category"
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="input"
      >
        <option value="">All Categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;
