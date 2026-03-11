module.exports = {
  ci: {
    collect: {
      startServerCommand: "node .next/standalone/server.js",
      startServerReadyPattern: "Ready",
      url: [
        "http://localhost:3000",
        "http://localhost:3000/products/coffee",
        "http://localhost:3000/products/vinyl",
        "http://localhost:3000/moods",
        "http://localhost:3000/products/coffee/ethiopian-yirgacheffe",
      ],
      numberOfRuns: 1,
      settings: {
        preset: "desktop",
        chromeFlags: ["--no-sandbox", "--headless"],
      },
    },
    assert: {
      assertions: {
        // Performance is "warn" not "error" — CI runners + external images cause unreliable scores
        "categories:performance": ["warn", { minScore: 0.9 }],
        "categories:accessibility": ["error", { minScore: 0.9 }],
        "categories:best-practices": ["error", { minScore: 0.8 }],
        "categories:seo": ["error", { minScore: 0.8 }],
        "largest-contentful-paint": ["error", { maxNumericValue: 2000 }],
        "interactive": ["error", { maxNumericValue: 2500 }],
        // CLS threshold relaxed for CI (0.25) vs ideal (0.1) due to font/layout shifts in headless Chrome
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.25 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: ".lighthouseci",
    },
  },
};
