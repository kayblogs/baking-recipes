import { create } from 'zustand';

interface User {
  username: string;
  role: 'baker';
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (username: string) => void;
  logout: () => void;
}

const TOKEN_STORAGE_KEY = 'baking_app_mock_token';
const USER_STORAGE_KEY = 'baking_app_mock_user';

export const useAuthStore = create<AuthState>((set) => {
  const savedToken = sessionStorage.getItem(TOKEN_STORAGE_KEY);
  const savedUsername = sessionStorage.getItem(USER_STORAGE_KEY);

  return {
    user: savedUsername ? { username: savedUsername, role: 'baker' } : null,
    token: savedToken,
    isAuthenticated: Boolean(savedToken && savedUsername),

    login: (username: string) => {
      const trimmed = username.trim();
      const mockToken = `mock-jwt-${btoa(trimmed)}-${Date.now()}`;
      sessionStorage.setItem(TOKEN_STORAGE_KEY, mockToken);
      sessionStorage.setItem(USER_STORAGE_KEY, trimmed);

      set({
        user: { username: trimmed, role: 'baker' },
        token: mockToken,
        isAuthenticated: true,
      });
    },

    logout: () => {
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      sessionStorage.removeItem(USER_STORAGE_KEY);
      set({
        user: null,
        token: null,
        isAuthenticated: false,
      });
    },
  };
});