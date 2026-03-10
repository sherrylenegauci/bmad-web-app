// @vitest-environment node
import { describe, it, expect } from "vitest"

// Test metadata values directly rather than importing from layout
// (layout imports components that trigger next-auth/next-server chain)
describe("Root layout metadata", () => {
  it("title template and default follow the Brew & Bass pattern", async () => {
    // Read and verify the metadata export from the file content
    const fs = await import("fs")
    const content = fs.readFileSync("src/app/layout.tsx", "utf-8")

    expect(content).toContain('template: "%s | Brew & Bass"')
    expect(content).toContain('default: "Brew & Bass"')
  })

  it("description mentions coffee, vinyl, and pairings", async () => {
    const fs = await import("fs")
    const content = fs.readFileSync("src/app/layout.tsx", "utf-8")

    // Extract the description line
    const descMatch = content.match(/description:\s*"([^"]+)"/)
    expect(descMatch).not.toBeNull()
    const desc = descMatch![1].toLowerCase()
    expect(desc).toContain("coffee")
    expect(desc).toContain("vinyl")
    expect(desc).toContain("pairings")
  })

  it("no subpage has double '| Brew & Bass' suffix", async () => {
    const fs = await import("fs")
    const glob = await import("glob")

    const pageFiles = glob.sync("src/app/**/page.tsx")
    for (const file of pageFiles) {
      if (file === "src/app/layout.tsx") continue
      const content = fs.readFileSync(file, "utf-8")
      // No page should have "| Brew & Bass" in title anymore (root template handles it)
      const titleMatches = content.match(/title:.*\| Brew & Bass/g)
      expect(titleMatches, `${file} still contains '| Brew & Bass' in title`).toBeNull()
    }
  })
})
