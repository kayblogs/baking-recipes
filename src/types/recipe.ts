export type BakingCategory = 'Cakes' | 'Bread' | 'Pastries' | 'Cookies' | 'Tarts';
export type DifficultyLevel = 'Easy' | 'Intermediate' | 'Advanced';

export interface Ingredient {
  name: string;
  amount: string;
}

export interface BakingRecipe {
  id: string;
  title: string;
  category: BakingCategory;
  difficulty: DifficultyLevel;
  prepTimeMinutes: number;
  bakeTimeMinutes: number;
  ovenTempCelsius: number;
  servings: number;
  imageUrl: string;
  description: string;
  ingredients: Ingredient[];
  instructions: string[];
  isFeatured: boolean;
}

export type RecipeFormData = Omit<BakingRecipe, 'id'>;