import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="page not-found">
      <h1>404 — Page Not Found</h1>
      <p>Looks like that recipe fell flat in the oven.</p>
      <Link to="/" className="btn btn--primary">
        Return to Home
      </Link>
    </div>
  );
}