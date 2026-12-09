import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { RecipeFormPage } from '../pages/RecipeFormPage';
import { useAuthStore } from '../store/useAuthStore';
import { useRecipeStore } from '../store/useRecipeStore';

describe('Form Validation & Protected Routes', () => {
  beforeEach(() => {
    sessionStorage.clear();
    useAuthStore.setState({
      user: null,
      token: null,
      isAuthenticated: false,
    });
    useRecipeStore.setState({
      recipes: [],
      isLoading: false,
      error: null,
      hasFetched: true,
    });
  });

  it('redirects unauthenticated users from protected route to /login', () => {
    render(
      <MemoryRouter initialEntries={['/recipes/new']}>
        <Routes>
          <Route
            path="/recipes/new"
            element={
              <ProtectedRoute>
                <RecipeFormPage />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<h1>Mock Login Screen</h1>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Mock Login Screen')).toBeInTheDocument();
  });

  it('shows inline validation errors and keeps submit disabled when fields are invalid', () => {
    render(
      <MemoryRouter>
        <RecipeFormPage />
      </MemoryRouter>
    );

    const titleInput = screen.getByLabelText(/Recipe Title/i);
    const submitButton = screen.getByRole('button', { name: /Create Recipe/i });

    expect(submitButton).toBeDisabled();

    fireEvent.change(titleInput, { target: { value: 'Pie' } });
    fireEvent.blur(titleInput);

    expect(
      screen.getByText('Title must be at least 4 characters long.')
    ).toBeInTheDocument();
    expect(submitButton).toBeDisabled();
  });
});