import { useEffect, useMemo, useState } from 'react';
import { useRecipeStore } from '../store/useRecipeStore';
import type { BakingCategory, DifficultyLevel } from '../types/recipe';
import { FilterBar } from '../components/FilterBar';
import { RecipeCard } from '../components/RecipeCard';
import { StatusMessage } from '../components/StatusMessage';

export function RecipesPage() {
  const { recipes, isLoading, error, loadRecipes, resetRecipes } = useRecipeStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BakingCategory | 'All'>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'All'>('All');

  useEffect(() => {
    void loadRecipes();
  }, [loadRecipes]);

  const filteredRecipes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return recipes.filter((recipe) => {
      const matchesCategory =
        selectedCategory === 'All' || recipe.category === selectedCategory;
      const matchesDifficulty =
        selectedDifficulty === 'All' || recipe.difficulty === selectedDifficulty;
      const matchesQuery =
        !query ||
        recipe.title.toLowerCase().includes(query) ||
        recipe.description.toLowerCase().includes(query) ||
        recipe.ingredients.some((ing) => ing.name.toLowerCase().includes(query));

      return matchesCategory && matchesDifficulty && matchesQuery;
    });
  }, [recipes, searchQuery, selectedCategory, selectedDifficulty]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>All Baking Recipes</h1>
          <p>
            Showing {filteredRecipes.length} of {recipes.length} recipes
          </p>
        </div>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => void resetRecipes()}
        >
          Restore Default JSON Data
        </button>
      </div>

      <FilterBar
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        selectedDifficulty={selectedDifficulty}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        onDifficultyChange={setSelectedDifficulty}
        onReset={handleResetFilters}
      />

      {isLoading && <StatusMessage type="loading" message="Loading recipe collection..." />}

      {error && (
        <StatusMessage type="error" message={error} onRetry={() => void loadRecipes()} />
      )}

      {!isLoading && !error && filteredRecipes.length === 0 && (
        <StatusMessage
          type="empty"
          message="No recipes match your current search or filters."
        />
      )}

      {!isLoading && !error && filteredRecipes.length > 0 && (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}