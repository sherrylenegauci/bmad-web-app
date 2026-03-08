import { describe, it, expect, vi } from "vitest"
import { getEmailService } from "./email"

describe("EmailService", () => {
  it("returns an email service instance", () => {
    const service = getEmailService()
    expect(service).toBeDefined()
    expect(typeof service.sendPasswordResetEmail).toBe("function")
  })

  it("console email service logs to console", async () => {
    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {})
    const service = getEmailService()

    await service.sendPasswordResetEmail("test@example.com", "https://example.com/reset")

    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("test@example.com")
    )
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining("https://example.com/reset")
    )

    consoleSpy.mockRestore()
  })
})
