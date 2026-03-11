import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "node",
    globals: true,
    include: ["src/**/*.test.{ts,tsx}"],
    exclude: ["src/test/integration/**", "node_modules/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "text-summary", "html", "lcov"],
      include: ["src/**/*.{ts,tsx}"],
      exclude: [
        "src/**/*.test.{ts,tsx}",
        "src/**/*.spec.{ts,tsx}",
        "src/test/**",
        "src/components/ui/**",
        "src/lib/db/schema/**",
        "src/lib/db/seed.ts",
        "src/lib/db/index.ts",
        "src/lib/redis/index.ts",
        "src/types/**",
        "src/**/loading.tsx",
        "src/**/*Skeleton.tsx",
        "src/app/layout.tsx",
        "src/app/error.tsx",
        "src/app/not-found.tsx",
        "src/app/**/layout.tsx",
        "src/middleware.ts",
        "src/app/api/**",
        "src/app/**/page.tsx",
        "src/components/shared/FeaturedPairingBlock.tsx",
      ],
      thresholds: {
        // Baseline (2026-03-09, pre-remediation): stmts 48.8%, branches 37.7%, funcs 51.7%, lines 49.5%
        // Note: thresholds apply to included files only; server component pages, loading
        // screens, layouts, middleware, and API routes are excluded (covered by E2E tests)
        statements: 80,
        branches: 80,
        functions: 80,
        lines: 80,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
