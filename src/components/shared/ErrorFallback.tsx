"use client";

import Link from "next/link";
import { Coffee, Disc3, Music, Home, RotateCcw } from "lucide-react";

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
    <div className="flex min-h-[400px] flex-col items-center justify-center gap-6 p-8 text-center">
      <div className="text-5xl font-bold text-destructive">500</div>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="max-w-md text-muted-foreground">{message}</p>
      {error && process.env.NODE_ENV === "development" && (
        <pre className="mt-2 max-w-lg overflow-auto rounded-lg bg-secondary p-4 text-sm">
          {error.message}
        </pre>
      )}
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        {reset && (
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-accent-hover"
          >
            <RotateCcw className="h-4 w-4" />
            Try again
          </button>
        )}
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
        >
          <Home className="h-4 w-4" />
          Home
        </Link>
        <Link
          href="/products/coffee"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
        >
          <Coffee className="h-4 w-4" />
          Coffee
        </Link>
        <Link
          href="/products/vinyl"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
        >
          <Disc3 className="h-4 w-4" />
          Vinyl
        </Link>
        <Link
          href="/moods"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
        >
          <Music className="h-4 w-4" />
          Moods
        </Link>
      </div>
    </div>
  );
}
