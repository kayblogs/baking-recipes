import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { RecipeCard } from '../components/RecipeCard';
import type { BakingRecipe } from '../types/recipe';

const mockRecipe: BakingRecipe = {
  id: 'rec-test-1',
  title: 'Classic Victoria Sponge',
  category: 'Cakes',
  difficulty: 'Easy',
  prepTimeMinutes: 20,
  bakeTimeMinutes: 25,
  ovenTempCelsius: 180,
  servings: 8,
  imageUrl: 'https://example.com/sponge.jpg',
  description: 'Light and airy sponge cake layered with strawberry jam and cream.',
  ingredients: [{ amount: '200g', name: 'Caster sugar' }],
  instructions: ['Cream butter and sugar together.'],
  isFeatured: true,
};

describe('RecipeCard', () => {
  it('renders recipe title, category, difficulty, and baking metadata', () => {
    render(
      <MemoryRouter>
        <RecipeCard recipe={mockRecipe} />
      </MemoryRouter>
    );

    expect(screen.getByText('Classic Victoria Sponge')).toBeInTheDocument();
    expect(screen.getByText('Cakes')).toBeInTheDocument();
    expect(screen.getByText('Easy')).toBeInTheDocument();
    expect(screen.getByText('Prep: 20m')).toBeInTheDocument();
    expect(screen.getByText('Bake: 25m')).toBeInTheDocument();
    expect(screen.getByText('180°C')).toBeInTheDocument();
  });

  it('links to the recipe detail page using its id', () => {
    render(
      <MemoryRouter>
        <RecipeCard recipe={mockRecipe} />
      </MemoryRouter>
    );

    const link = screen.getByRole('link', { name: 'Classic Victoria Sponge' });
    expect(link).toHaveAttribute('href', '/recipes/rec-test-1');
  });
});