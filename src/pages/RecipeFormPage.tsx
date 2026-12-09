import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useRecipeStore } from '../store/useRecipeStore';
import type { BakingCategory, DifficultyLevel, RecipeFormData } from '../types/recipe';
import { FormField } from '../components/FormField';

interface FormErrors {
  title?: string;
  description?: string;
  prepTimeMinutes?: string;
  bakeTimeMinutes?: string;
  ovenTempCelsius?: string;
  servings?: string;
  ingredientsText?: string;
  instructionsText?: string;
}

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800';

export function RecipeFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const { recipes, loadRecipes, addRecipe, updateRecipe } = useRecipeStore();

  useEffect(() => {
    void loadRecipes();
  }, [loadRecipes]);

  const existingRecipe = isEditMode ? recipes.find((r) => r.id === id) : undefined;

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<BakingCategory>('Cakes');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Easy');
  const [prepTimeMinutes, setPrepTimeMinutes] = useState('20');
  const [bakeTimeMinutes, setBakeTimeMinutes] = useState('25');
  const [ovenTempCelsius, setOvenTempCelsius] = useState('180');
  const [servings, setServings] = useState('8');
  const [imageUrl, setImageUrl] = useState(DEFAULT_IMAGE);
  const [description, setDescription] = useState('');
  const [ingredientsText, setIngredientsText] = useState('');
  const [instructionsText, setInstructionsText] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (existingRecipe) {
      setTitle(existingRecipe.title);
      setCategory(existingRecipe.category);
      setDifficulty(existingRecipe.difficulty);
      setPrepTimeMinutes(String(existingRecipe.prepTimeMinutes));
      setBakeTimeMinutes(String(existingRecipe.bakeTimeMinutes));
      setOvenTempCelsius(String(existingRecipe.ovenTempCelsius));
      setServings(String(existingRecipe.servings));
      setImageUrl(existingRecipe.imageUrl);
      setDescription(existingRecipe.description);
      setIngredientsText(
        existingRecipe.ingredients.map((i) => `${i.amount} | ${i.name}`).join('\n')
      );
      setInstructionsText(existingRecipe.instructions.join('\n'));
      setIsFeatured(existingRecipe.isFeatured);
    }
  }, [existingRecipe]);

  const validate = (): FormErrors => {
    const errors: FormErrors = {};
    if (title.trim().length < 4) {
      errors.title = 'Title must be at least 4 characters long.';
    }
    if (description.trim().length < 15) {
      errors.description = 'Description must be at least 15 characters long.';
    }
    const prep = Number(prepTimeMinutes);
    if (!Number.isFinite(prep) || prep < 1 || prep > 600) {
      errors.prepTimeMinutes = 'Prep time must be between 1 and 600 minutes.';
    }
    const bake = Number(bakeTimeMinutes);
    if (!Number.isFinite(bake) || bake < 1 || bake > 480) {
      errors.bakeTimeMinutes = 'Bake time must be between 1 and 480 minutes.';
    }
    const temp = Number(ovenTempCelsius);
    if (!Number.isFinite(temp) || temp < 100 || temp > 260) {
      errors.ovenTempCelsius = 'Oven temperature must be between 100°C and 260°C.';
    }
    const yieldNum = Number(servings);
    if (!Number.isFinite(yieldNum) || yieldNum < 1 || yieldNum > 50) {
      errors.servings = 'Servings must be between 1 and 50.';
    }
    const validIngredients = ingredientsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    if (validIngredients.length === 0) {
      errors.ingredientsText = 'Add at least one ingredient (e.g., 200g | Caster sugar).';
    }
    const validSteps = instructionsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    if (validSteps.length === 0) {
      errors.instructionsText = 'Add at least one instruction step.';
    }
    return errors;
  };

  const errors = validate();
  const isFormValid = Object.keys(errors).length === 0;

  const markTouched = (field: string) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    const parsedIngredients = ingredientsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [amountPart, ...nameParts] = line.split('|');
        if (nameParts.length === 0) {
          return { amount: 'To taste', name: amountPart.trim() };
        }
        return {
          amount: amountPart.trim(),
          name: nameParts.join('|').trim(),
        };
      });

    const payload: RecipeFormData = {
      title: title.trim(),
      category,
      difficulty,
      prepTimeMinutes: Number(prepTimeMinutes),
      bakeTimeMinutes: Number(bakeTimeMinutes),
      ovenTempCelsius: Number(ovenTempCelsius),
      servings: Number(servings),
      imageUrl: imageUrl.trim() || DEFAULT_IMAGE,
      description: description.trim(),
      ingredients: parsedIngredients,
      instructions: instructionsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      isFeatured,
    };

    if (isEditMode && id) {
      updateRecipe(id, payload);
      navigate(`/recipes/${id}`);
    } else {
      const created = addRecipe(payload);
      navigate(`/recipes/${created.id}`);
    }
  };

  return (
    <div className="page form-page">
      <h1>{isEditMode ? 'Edit Baking Recipe' : 'Add New Baking Recipe'}</h1>

      <form onSubmit={handleSubmit} noValidate className="recipe-form">
        <FormField
          id="recipe-title"
          label="Recipe Title *"
          error={touched.title ? errors.title : undefined}
        >
          <input
            id="recipe-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => markTouched('title')}
            aria-invalid={Boolean(touched.title && errors.title)}
          />
        </FormField>

        <div className="form-row">
          <FormField id="recipe-category" label="Category *">
            <select
              id="recipe-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as BakingCategory)}
            >
              <option value="Cakes">Cakes</option>
              <option value="Bread">Bread</option>
              <option value="Pastries">Pastries</option>
              <option value="Cookies">Cookies</option>
              <option value="Tarts">Tarts</option>
            </select>
          </FormField>

          <FormField id="recipe-difficulty" label="Difficulty *">
            <select
              id="recipe-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
            >
              <option value="Easy">Easy</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </FormField>
        </div>

        <div className="form-row">
          <FormField
            id="prep-time"
            label="Prep Time (mins) *"
            error={touched.prepTimeMinutes ? errors.prepTimeMinutes : undefined}
          >
            <input
              id="prep-time"
              type="number"
              value={prepTimeMinutes}
              onChange={(e) => setPrepTimeMinutes(e.target.value)}
              onBlur={() => markTouched('prepTimeMinutes')}
            />
          </FormField>

          <FormField
            id="bake-time"
            label="Bake Time (mins) *"
            error={touched.bakeTimeMinutes ? errors.bakeTimeMinutes : undefined}
          >
            <input
              id="bake-time"
              type="number"
              value={bakeTimeMinutes}
              onChange={(e) => setBakeTimeMinutes(e.target.value)}
              onBlur={() => markTouched('bakeTimeMinutes')}
            />
          </FormField>

          <FormField
            id="oven-temp"
            label="Oven Temp (°C) *"
            error={touched.ovenTempCelsius ? errors.ovenTempCelsius : undefined}
          >
            <input
              id="oven-temp"
              type="number"
              value={ovenTempCelsius}
              onChange={(e) => setOvenTempCelsius(e.target.value)}
              onBlur={() => markTouched('ovenTempCelsius')}
            />
          </FormField>

          <FormField
            id="servings"
            label="Servings *"
            error={touched.servings ? errors.servings : undefined}
          >
            <input
              id="servings"
              type="number"
              value={servings}
              onChange={(e) => setServings(e.target.value)}
              onBlur={() => markTouched('servings')}
            />
          </FormField>
        </div>

        <FormField
          id="recipe-description"
          label="Short Description *"
          error={touched.description ? errors.description : undefined}
        >
          <textarea
            id="recipe-description"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onBlur={() => markTouched('description')}
          />
        </FormField>

        <FormField
          id="recipe-ingredients"
          label="Ingredients (one per line: Amount | Ingredient) *"
          error={touched.ingredientsText ? errors.ingredientsText : undefined}
        >
          <textarea
            id="recipe-ingredients"
            rows={5}
            placeholder={'200g | Unsalted butter\n200g | Caster sugar'}
            value={ingredientsText}
            onChange={(e) => setIngredientsText(e.target.value)}
            onBlur={() => markTouched('ingredientsText')}
          />
        </FormField>

        <FormField
          id="recipe-instructions"
          label="Instructions (one step per line) *"
          error={touched.instructionsText ? errors.instructionsText : undefined}
        >
          <textarea
            id="recipe-instructions"
            rows={5}
            placeholder={'Preheat oven to 180°C.\nMix wet and dry ingredients.'}
            value={instructionsText}
            onChange={(e) => setInstructionsText(e.target.value)}
            onBlur={() => markTouched('instructionsText')}
          />
        </FormField>

        <FormField id="recipe-image" label="Image URL">
          <input
            id="recipe-image"
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </FormField>

        <div className="form-checkbox">
          <input
            id="recipe-featured"
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
          />
          <label htmlFor="recipe-featured">Feature this recipe on the Home page</label>
        </div>

        <div className="form-actions">
          <Link to="/recipes" className="btn btn--secondary">
            Cancel
          </Link>
          <button
            type="submit"
            className="btn btn--primary"
            disabled={!isFormValid}
          >
            {isEditMode ? 'Save Changes' : 'Create Recipe'}
          </button>
        </div>
      </form>
    </div>
  );
}