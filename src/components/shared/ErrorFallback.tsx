"use client";

interface ErrorFallbackProps {
  error?: Error;
  reset?: () => void;
  title?: string;
  message?: string;
}

export function ErrorFallback({
  error,
  reset,
  title = "Something went wrong",
  message = "We're sorry for the inconvenience. Please try again.",
}: ErrorFallbackProps) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 p-8 text-center">
      <h2 className="text-2xl font-semibold text-text-primary">{title}</h2>
      <p className="max-w-md text-text-secondary">{message}</p>
      {error && process.env.NODE_ENV === "development" && (
        <pre className="mt-2 max-w-lg overflow-auto rounded-lg bg-cream-surface p-4 text-sm">
          {error.message}
        </pre>
      )}
      {reset && (
        <button
          onClick={reset}
          className="mt-4 rounded-lg bg-brand-accent px-6 py-2 text-white transition-colors hover:bg-brand-accent-hover"
        >
          Try again
        </button>
      )}
    </div>
  );
}
