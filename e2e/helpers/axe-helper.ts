import AxeBuilder from "@axe-core/playwright";
import type { AxeResults } from "axe-core";
import { Page, expect } from "@playwright/test";

interface AxeOptions {
  excludeRules?: string[];
  excludeSelectors?: string[];
}

export async function checkAccessibility(page: Page, options?: AxeOptions) {
  let builder = new AxeBuilder({ page }).withTags([
    "wcag2a",
    "wcag2aa",
    "wcag21a",
    "wcag21aa",
  ]);

  if (options?.excludeRules) {
    builder = builder.disableRules(options.excludeRules);
  }

  if (options?.excludeSelectors) {
    for (const selector of options.excludeSelectors) {
      builder = builder.exclude(selector);
    }
  }

  const results = await builder.analyze();

  const critical = results.violations.filter(
    (v) => v.impact === "critical" || v.impact === "serious"
  );

  const warnings = results.violations.filter(
    (v) => v.impact === "moderate" || v.impact === "minor"
  );

  if (warnings.length > 0) {
    console.warn(
      `[axe] ${warnings.length} moderate/minor violations:\n` +
        warnings
          .map(
            (v) =>
              `  - ${v.id} (${v.impact}): ${v.description}\n    Help: ${v.helpUrl}\n    Elements: ${v.nodes.map((n) => n.target.join(" > ")).join(", ")}`
          )
          .join("\n")
    );
  }

  expect(critical, formatViolations(critical)).toHaveLength(0);
}

function formatViolations(violations: AxeResults["violations"]) {
  if (violations.length === 0) return "No critical/serious violations";

  return (
    `${violations.length} critical/serious accessibility violations found:\n\n` +
    violations
      .map(
        (v) =>
          `[${v.impact?.toUpperCase()}] ${v.id}: ${v.description}\n` +
          `  WCAG: ${v.tags.filter((t) => t.startsWith("wcag")).join(", ")}\n` +
          `  Help: ${v.helpUrl}\n` +
          `  Elements:\n` +
          v.nodes
            .map(
              (n) =>
                `    - ${n.target.join(" > ")}\n      ${n.failureSummary}`
            )
            .join("\n")
      )
      .join("\n\n")
  );
}
