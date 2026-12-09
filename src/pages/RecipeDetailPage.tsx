import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useRecipeStore } from '../store/useRecipeStore';
import { useAuthStore } from '../store/useAuthStore';
import { Badge } from '../components/Badge';
import { StatusMessage } from '../components/StatusMessage';
import { ConfirmModal } from '../components/ConfirmModal';

export function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { recipes, isLoading, error, loadRecipes, deleteRecipe } = useRecipeStore();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    void loadRecipes();
  }, [loadRecipes]);

  const recipe = recipes.find((item) => item.id === id);

  if (isLoading) {
    return <StatusMessage type="loading" message="Loading recipe details..." />;
  }

  if (error) {
    return <StatusMessage type="error" message={error} onRetry={() => void loadRecipes()} />;
  }

  if (!recipe) {
    return (
      <div className="page">
        <StatusMessage type="empty" message="Recipe not found. It may have been deleted." />
        <Link to="/recipes" className="btn btn--primary">
          Back to All Recipes
        </Link>
      </div>
    );
  }

  const handleConfirmDelete = () => {
    deleteRecipe(recipe.id);
    setIsDeleteModalOpen(false);
    navigate('/recipes');
  };

  return (
    <article className="recipe-detail">
      <Link to="/recipes" className="back-link">
        &larr; Back to Recipes
      </Link>

      <div className="recipe-detail__header">
        <div>
          <div className="recipe-card__badges">
            <Badge>{recipe.category}</Badge>
            <Badge variant={recipe.difficulty.toLowerCase() as 'easy' | 'intermediate' | 'advanced'}>
              {recipe.difficulty}
            </Badge>
          </div>
          <h1>{recipe.title}</h1>
          <p className="recipe-detail__desc">{recipe.description}</p>
        </div>

        {isAuthenticated ? (
          <div className="recipe-detail__actions">
            <Link to={`/recipes/${recipe.id}/edit`} className="btn btn--secondary">
              Edit Recipe
            </Link>
            <button
              type="button"
              className="btn btn--danger"
              onClick={() => setIsDeleteModalOpen(true)}
            >
              Delete Recipe
            </button>
          </div>
        ) : (
          <p className="auth-hint">
            <Link to="/login">Log in</Link> to edit or delete this recipe.
          </p>
        )}
      </div>

      <img
        src={recipe.imageUrl}
        alt={recipe.title}
        className="recipe-detail__banner"
      />

      <div className="recipe-detail__stats">
        <div>
          <strong>Prep Time</strong>
          <span>{recipe.prepTimeMinutes} mins</span>
        </div>
        <div>
          <strong>Bake Time</strong>
          <span>{recipe.bakeTimeMinutes} mins</span>
        </div>
        <div>
          <strong>Oven Temp</strong>
          <span>{recipe.ovenTempCelsius}°C</span>
        </div>
        <div>
          <strong>Yield</strong>
          <span>{recipe.servings} servings</span>
        </div>
      </div>

      <div className="recipe-detail__content">
        <section>
          <h2>Ingredients</h2>
          <ul className="ingredient-list">
            {recipe.ingredients.map((item, idx) => (
              <li key={idx}>
                <strong>{item.amount}</strong> — {item.name}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Method</h2>
          <ol className="instruction-list">
            {recipe.instructions.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </section>
      </div>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="Delete Recipe?"
        message={`Are you sure you want to delete "${recipe.title}"? This removes it from your current session.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsDeleteModalOpen(false)}
      />
    </article>
  );
}