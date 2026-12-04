interface ErrorMessageProps {
  message?: string | undefined;
  onRetry?: () => void;
}

const ErrorMessage = ({
  message = "Something went wrong. Please try again.",
  onRetry
}: ErrorMessageProps) => {
  return (
    <div className="error-container" role="alert">
      <p>{message}</p>

      {onRetry && (
        <button type="button" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;