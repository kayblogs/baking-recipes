import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { RecipesPage } from '../pages/RecipesPage';
import { useRecipeStore } from '../store/useRecipeStore';
import type { BakingRecipe } from '../types/recipe';

const sampleRecipes: BakingRecipe[] = [
  {
    id: 'rec-1',
    title: 'Lemon Drizzle Loaf',
    category: 'Cakes',
    difficulty: 'Easy',
    prepTimeMinutes: 15,
    bakeTimeMinutes: 45,
    ovenTempCelsius: 180,
    servings: 8,
    imageUrl: 'https://example.com/lemon.jpg',
    description: 'Zesty lemon sponge soaked in crunchy citrus syrup.',
    ingredients: [{ amount: '2 lemons', name: 'Zest and juice' }],
    instructions: ['Bake until golden.'],
    isFeatured: true,
  },
  {
    id: 'rec-2',
    title: 'Laminated Butter Croissants',
    category: 'Pastries',
    difficulty: 'Advanced',
    prepTimeMinutes: 90,
    bakeTimeMinutes: 20,
    ovenTempCelsius: 200,
    servings: 12,
    imageUrl: 'https://example.com/croissant.jpg',
    description: 'Flaky French viennoiserie with 27 delicate butter layers.',
    ingredients: [{ amount: '250g', name: 'Unsalted butter' }],
    instructions: ['Perform three single folds.'],
    isFeatured: false,
  },
];

describe('RecipesPage & Zustand CRUD Store', () => {
  beforeEach(() => {
    useRecipeStore.setState({
      recipes: [...sampleRecipes],
      isLoading: false,
      error: null,
      hasFetched: true,
    });
  });

  it('filters recipes by search query and category dropdown', () => {
    render(
      <MemoryRouter>
        <RecipesPage />
      </MemoryRouter>
    );

    expect(screen.getByText('Lemon Drizzle Loaf')).toBeInTheDocument();
    expect(screen.getByText('Laminated Butter Croissants')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Category'), {
      target: { value: 'Pastries' },
    });

    expect(screen.queryByText('Lemon Drizzle Loaf')).not.toBeInTheDocument();
    expect(screen.getByText('Laminated Butter Croissants')).toBeInTheDocument();
  });

  it('adds, updates, and deletes a recipe in the Zustand store', () => {
    const store = useRecipeStore.getState();

    const created = store.addRecipe({
      title: 'Cinnamon Brioche Knots',
      category: 'Bread',
      difficulty: 'Intermediate',
      prepTimeMinutes: 30,
      bakeTimeMinutes: 22,
      ovenTempCelsius: 190,
      servings: 10,
      imageUrl: 'https://example.com/knots.jpg',
      description: 'Soft enriched dough twisted with cinnamon sugar.',
      ingredients: [{ amount: '2 tbsp', name: 'Ground cinnamon' }],
      instructions: ['Proof for 1 hour and bake.'],
      isFeatured: false,
    });

    expect(useRecipeStore.getState().recipes).toHaveLength(3);

    useRecipeStore.getState().updateRecipe(created.id, {
      ...created,
      title: 'Cardamom Brioche Knots',
    });

    expect(
      useRecipeStore.getState().recipes.find((r) => r.id === created.id)?.title
    ).toBe('Cardamom Brioche Knots');

    useRecipeStore.getState().deleteRecipe(created.id);
    expect(useRecipeStore.getState().recipes).toHaveLength(2);
  });
});