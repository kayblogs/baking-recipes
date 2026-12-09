import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';

export function Layout() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="container navbar__inner">
          <Link to="/" className="navbar__brand">
            The Baker&apos;s Bench
          </Link>

          <nav aria-label="Main navigation" className="navbar__links">
            <Link to="/">Home</Link>
            <Link to="/recipes">Recipes</Link>
            {isAuthenticated ? (
              <>
                <Link to="/recipes/new">+ Add Recipe</Link>
                <span className="navbar__user">Hi, {user?.username}</span>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="btn btn--primary btn--sm">
                Baker Login
              </Link>
            )}
          </nav>
        </div>
      </header>

      <div className="session-banner" role="note">
        <div className="container">
          Demo Mode: Recipe additions, edits, and deletions are stored in
          client-side session state and reset to the default JSON dataset on page
          refresh.
        </div>
      </div>

      <main className="container main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">
          <p>5COSC026W Advanced Client-Side Development — Baking Recipe Collection</p>
        </div>
      </footer>
    </div>
  );
}