import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { FormField } from '../components/FormField';

export function LoginPage() {
  const [username, setUsername] = useState('');
  const [passcode, setPasscode] = useState('');
  const [touched, setTouched] = useState(false);

  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const location = useLocation();

  const from =
    (location.state as { from?: { pathname: string } } | null)?.from?.pathname ||
    '/recipes';

  const usernameError =
    username.trim().length < 3 ? 'Baker name must be at least 3 characters.' : undefined;
  const passcodeError =
    passcode.trim().length < 4 ? 'Demo passcode must be at least 4 characters.' : undefined;

  const isValid = !usernameError && !passcodeError;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!isValid) return;

    login(username);
    navigate(from, { replace: true });
  };

  return (
    <div className="page auth-page">
      <h1>Baker Login (Simulated)</h1>
      <p>
        Sign in with any demo baker name and 4+ character passcode to unlock adding,
        editing, and deleting recipes. Do not use real passwords.
      </p>

      <form onSubmit={handleSubmit} noValidate className="recipe-form">
        <FormField
          id="login-username"
          label="Baker Username *"
          error={touched ? usernameError : undefined}
        >
          <input
            id="login-username"
            type="text"
            placeholder="e.g. MaryBerry"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onBlur={() => setTouched(true)}
          />
        </FormField>

        <FormField
          id="login-passcode"
          label="Demo Passcode *"
          error={touched ? passcodeError : undefined}
        >
          <input
            id="login-passcode"
            type="password"
            placeholder="Any 4+ characters (e.g. bake123)"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            onBlur={() => setTouched(true)}
          />
        </FormField>

        <button type="submit" className="btn btn--primary" disabled={!isValid}>
          Sign In
        </button>
      </form>
    </div>
  );
}