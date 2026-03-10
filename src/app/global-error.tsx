"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <div style={{ display: "flex", minHeight: "100vh", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem", padding: "2rem", textAlign: "center", fontFamily: "system-ui, sans-serif" }}>
          <div style={{ fontSize: "3rem", fontWeight: "bold", color: "#dc2626" }}>500</div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 600 }}>Something went wrong</h1>
          <p style={{ maxWidth: "28rem", color: "#6b7280" }}>
            We&apos;re sorry for the inconvenience. Please try again.
          </p>
          <button
            onClick={reset}
            style={{ marginTop: "1rem", padding: "0.625rem 1.5rem", borderRadius: "0.5rem", backgroundColor: "#6366f1", color: "white", border: "none", cursor: "pointer", fontSize: "0.875rem", fontWeight: 500 }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
