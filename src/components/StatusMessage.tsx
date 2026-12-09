interface StatusMessageProps {
  type: 'loading' | 'error' | 'empty';
  message: string;
  onRetry?: () => void;
}

export function StatusMessage({ type, message, onRetry }: StatusMessageProps) {
  return (
    <div
      className={`status-box status-box--${type}`}
      role={type === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn--secondary" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}