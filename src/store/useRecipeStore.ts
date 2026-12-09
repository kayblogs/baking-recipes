import { create } from 'zustand';
import type { BakingRecipe, RecipeFormData } from '../types/recipe';
import { recipeService } from '../services/recipeService';

interface RecipeState {
  recipes: BakingRecipe[];
  isLoading: boolean;
  error: string | null;
  hasFetched: boolean;
  loadRecipes: () => Promise<void>;
  addRecipe: (data: RecipeFormData) => BakingRecipe;
  updateRecipe: (id: string, data: RecipeFormData) => void;
  deleteRecipe: (id: string) => void;
  resetRecipes: () => Promise<void>;
}

export const useRecipeStore = create<RecipeState>((set, get) => ({
  recipes: [],
  isLoading: false,
  error: null,
  hasFetched: false,

  loadRecipes: async () => {
    if (get().hasFetched || get().isLoading) return;
    set({ isLoading: true, error: null });

    try {
      const recipes = await recipeService.fetchAllRecipes();
      set({ recipes, isLoading: false, hasFetched: true });
    } catch (err) {
      set({
        isLoading: false,
        error: err instanceof Error ? err.message : 'Unable to fetch recipes.',
      });
    }
  },

  addRecipe: (data) => {
    const newRecipe: BakingRecipe = {
      ...data,
      id: `rec-${Date.now()}`,
    };
    set((state) => ({
      recipes: [newRecipe, ...state.recipes],
    }));
    return newRecipe;
  },

  updateRecipe: (id, data) => {
    set((state) => ({
      recipes: state.recipes.map((recipe) =>
        recipe.id === id ? { ...data, id } : recipe
      ),
    }));
  },

  deleteRecipe: (id) => {
    set((state) => ({
      recipes: state.recipes.filter((recipe) => recipe.id !== id),
    }));
  },

  resetRecipes: async () => {
    set({ hasFetched: false });
    await get().loadRecipes();
  },
}));