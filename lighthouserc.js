module.exports = {
  ci: {
    collect: {
      startServerCommand: "npm start",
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
        "categories:performance": ["error", { minScore: 0.9 }],
        "categories:accessibility": ["error", { minScore: 0.9 }],
        "categories:best-practices": ["error", { minScore: 0.8 }],
        "categories:seo": ["error", { minScore: 0.8 }],
        "largest-contentful-paint": ["error", { maxNumericValue: 2000 }],
        "interactive": ["error", { maxNumericValue: 2000 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: ".lighthouseci",
    },
  },
};
