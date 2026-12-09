import type { BakingCategory, DifficultyLevel } from '../types/recipe';

interface FilterBarProps {
  searchQuery: string;
  selectedCategory: BakingCategory | 'All';
  selectedDifficulty: DifficultyLevel | 'All';
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: BakingCategory | 'All') => void;
  onDifficultyChange: (value: DifficultyLevel | 'All') => void;
  onReset: () => void;
}

const CATEGORIES: Array<BakingCategory | 'All'> = [
  'All',
  'Cakes',
  'Bread',
  'Pastries',
  'Cookies',
  'Tarts',
];

const DIFFICULTIES: Array<DifficultyLevel | 'All'> = [
  'All',
  'Easy',
  'Intermediate',
  'Advanced',
];

export function FilterBar({
  searchQuery,
  selectedCategory,
  selectedDifficulty,
  onSearchChange,
  onCategoryChange,
  onDifficultyChange,
  onReset,
}: FilterBarProps) {
  return (
    <section className="filter-bar" aria-label="Filter recipes">
      <div className="filter-bar__group">
        <label htmlFor="recipe-search">Search Recipes</label>
        <input
          id="recipe-search"
          type="search"
          placeholder="Search by title or ingredient..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-bar__group">
        <label htmlFor="category-filter">Category</label>
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(e) =>
            onCategoryChange(e.target.value as BakingCategory | 'All')
          }
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-bar__group">
        <label htmlFor="difficulty-filter">Difficulty</label>
        <select
          id="difficulty-filter"
          value={selectedDifficulty}
          onChange={(e) =>
            onDifficultyChange(e.target.value as DifficultyLevel | 'All')
          }
        >
          {DIFFICULTIES.map((diff) => (
            <option key={diff} value={diff}>
              {diff}
            </option>
          ))}
        </select>
      </div>

      <button type="button" className="btn btn--secondary" onClick={onReset}>
        Reset Filters
      </button>
    </section>
  );
}