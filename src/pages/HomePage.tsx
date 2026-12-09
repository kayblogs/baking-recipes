import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useRecipeStore } from '../store/useRecipeStore';
import { RecipeCard } from '../components/RecipeCard';
import { StatusMessage } from '../components/StatusMessage';

export function HomePage() {
  const { recipes, isLoading, error, loadRecipes } = useRecipeStore();

  useEffect(() => {
    void loadRecipes();
  }, [loadRecipes]);

  const featuredRecipes = recipes.filter((r) => r.isFeatured);

  return (
    <div className="page">
      <section className="hero">
        <h1>Artisan Baking Recipes, Tested &amp; Timed</h1>
        <p>
          Explore reliable formulas for cakes, sourdough breads, laminated
          pastries, cookies, and tarts—or log in to manage your own bake log.
        </p>
        <div className="hero__actions">
          <Link to="/recipes" className="btn btn--primary">
            Browse All Recipes ({recipes.length})
          </Link>
          <Link to="/recipes/new" className="btn btn--secondary">
            Add a Recipe
          </Link>
        </div>
      </section>

      <section aria-labelledby="featured-heading">
        <h2 id="featured-heading">Featured Bakes</h2>

        {isLoading && (
          <StatusMessage type="loading" message="Preheating oven and loading recipes..." />
        )}

        {error && (
          <StatusMessage type="error" message={error} onRetry={() => void loadRecipes()} />
        )}

        {!isLoading && !error && featuredRecipes.length === 0 && (
          <StatusMessage type="empty" message="No featured recipes available right now." />
        )}

        {!isLoading && !error && featuredRecipes.length > 0 && (
          <div className="recipe-grid">
            {featuredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}