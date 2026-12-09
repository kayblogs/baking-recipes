import type { BakingRecipe } from '../types/recipe';

// Uses Vite's BASE_URL so fetch works both locally and on GitHub Pages
const RECIPES_ENDPOINT = `${import.meta.env.BASE_URL}recipes.json`;

const simulateDelay = (ms = 400): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const recipeService = {
  async fetchAllRecipes(): Promise<BakingRecipe[]> {
    await simulateDelay(400);
    const response = await fetch(RECIPES_ENDPOINT);

    if (!response.ok) {
      throw new Error(`Failed to load recipes (HTTP ${response.status})`);
    }

    const data: unknown = await response.json();

    if (!Array.isArray(data)) {
      throw new Error('Invalid recipe data format received.');
    }

    return data as BakingRecipe[];
  },
};