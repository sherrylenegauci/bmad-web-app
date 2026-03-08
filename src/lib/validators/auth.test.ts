import { describe, it, expect } from "vitest"
import { registerSchema, loginSchema, resetPasswordRequestSchema, resetPasswordSchema, updateProfileSchema } from "./auth"

describe("registerSchema", () => {
  const validInput = {
    name: "Test User",
    email: "test@example.com",
    password: "Password1",
  }

  it("accepts valid input", () => {
    const result = registerSchema.safeParse(validInput)
    expect(result.success).toBe(true)
  })

  it("requires name", () => {
    const result = registerSchema.safeParse({ ...validInput, name: "" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe("Name is required")
    }
  })

  it("rejects missing name field", () => {
    const result = registerSchema.safeParse({ email: validInput.email, password: validInput.password })
    expect(result.success).toBe(false)
  })

  it("rejects invalid email format", () => {
    const result = registerSchema.safeParse({ ...validInput, email: "not-an-email" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe("Please enter a valid email address")
    }
  })

  it("rejects empty email", () => {
    const result = registerSchema.safeParse({ ...validInput, email: "" })
    expect(result.success).toBe(false)
  })

  it("rejects password shorter than 8 characters", () => {
    const result = registerSchema.safeParse({ ...validInput, password: "Pass1" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe("Password must be at least 8 characters")
    }
  })

  it("rejects password without uppercase letter", () => {
    const result = registerSchema.safeParse({ ...validInput, password: "password1" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.message.includes("uppercase"))).toBe(true)
    }
  })

  it("rejects password without lowercase letter", () => {
    const result = registerSchema.safeParse({ ...validInput, password: "PASSWORD1" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.message.includes("lowercase"))).toBe(true)
    }
  })

  it("rejects password without number", () => {
    const result = registerSchema.safeParse({ ...validInput, password: "Passwordd" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.message.includes("number"))).toBe(true)
    }
  })

  it("rejects password longer than 128 characters", () => {
    const longPassword = "A" + "a".repeat(126) + "1"
    expect(longPassword.length).toBe(128)
    const validLong = registerSchema.safeParse({ ...validInput, password: longPassword })
    expect(validLong.success).toBe(true)

    const tooLong = "A" + "a".repeat(127) + "1"
    expect(tooLong.length).toBe(129)
    const result = registerSchema.safeParse({ ...validInput, password: tooLong })
    expect(result.success).toBe(false)
  })

  it("rejects name longer than 255 characters", () => {
    const result = registerSchema.safeParse({ ...validInput, name: "a".repeat(256) })
    expect(result.success).toBe(false)
  })

  it("rejects email longer than 255 characters", () => {
    const result = registerSchema.safeParse({
      ...validInput,
      email: "a".repeat(247) + "@test.com",
    })
    expect(result.success).toBe(false)
  })

  it("normalizes email to lowercase", () => {
    const result = registerSchema.safeParse({ ...validInput, email: "Test@EXAMPLE.COM" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.email).toBe("test@example.com")
    }
  })

  it("normalizes mixed-case email with no extra characters", () => {
    const result = registerSchema.safeParse({ ...validInput, email: "MyEmail@Test.COM" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.email).toBe("myemail@test.com")
    }
  })
})

describe("loginSchema", () => {
  const validLogin = {
    email: "test@example.com",
    password: "anypassword",
  }

  it("accepts valid login input", () => {
    const result = loginSchema.safeParse(validLogin)
    expect(result.success).toBe(true)
  })

  it("rejects invalid email format", () => {
    const result = loginSchema.safeParse({ ...validLogin, email: "not-an-email" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe("Please enter a valid email address")
    }
  })

  it("rejects empty email", () => {
    const result = loginSchema.safeParse({ ...validLogin, email: "" })
    expect(result.success).toBe(false)
  })

  it("rejects empty password", () => {
    const result = loginSchema.safeParse({ ...validLogin, password: "" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe("Password is required")
    }
  })

  it("rejects missing fields", () => {
    const result = loginSchema.safeParse({})
    expect(result.success).toBe(false)
  })

  it("does not enforce password strength rules", () => {
    const result = loginSchema.safeParse({ ...validLogin, password: "weak" })
    expect(result.success).toBe(true)
  })

  it("normalizes email to lowercase", () => {
    const result = loginSchema.safeParse({ ...validLogin, email: "USER@Example.COM" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.email).toBe("user@example.com")
    }
  })

  it("normalizes mixed-case email with no extra characters", () => {
    const result = loginSchema.safeParse({ ...validLogin, email: "MyEmail@Test.COM" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.email).toBe("myemail@test.com")
    }
  })
})

describe("resetPasswordRequestSchema", () => {
  it("accepts valid email", () => {
    const result = resetPasswordRequestSchema.safeParse({ email: "test@example.com" })
    expect(result.success).toBe(true)
  })

  it("rejects invalid email format", () => {
    const result = resetPasswordRequestSchema.safeParse({ email: "not-an-email" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe("Please enter a valid email address")
    }
  })

  it("rejects empty email", () => {
    const result = resetPasswordRequestSchema.safeParse({ email: "" })
    expect(result.success).toBe(false)
  })

  it("normalizes email to lowercase", () => {
    const result = resetPasswordRequestSchema.safeParse({ email: "TEST@Example.COM" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.email).toBe("test@example.com")
    }
  })

  it("rejects email longer than 255 characters", () => {
    const result = resetPasswordRequestSchema.safeParse({ email: "a".repeat(247) + "@test.com" })
    expect(result.success).toBe(false)
  })
})

describe("resetPasswordSchema", () => {
  const validInput = { token: "some-token", password: "Password1" }

  it("accepts valid input", () => {
    const result = resetPasswordSchema.safeParse(validInput)
    expect(result.success).toBe(true)
  })

  it("rejects empty token", () => {
    const result = resetPasswordSchema.safeParse({ ...validInput, token: "" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe("Reset token is required")
    }
  })

  it("rejects short password", () => {
    const result = resetPasswordSchema.safeParse({ ...validInput, password: "Pass1" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe("Password must be at least 8 characters")
    }
  })

  it("rejects password without uppercase", () => {
    const result = resetPasswordSchema.safeParse({ ...validInput, password: "password1" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.message.includes("uppercase"))).toBe(true)
    }
  })

  it("rejects password without lowercase", () => {
    const result = resetPasswordSchema.safeParse({ ...validInput, password: "PASSWORD1" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.message.includes("lowercase"))).toBe(true)
    }
  })

  it("rejects password without number", () => {
    const result = resetPasswordSchema.safeParse({ ...validInput, password: "Passwordd" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.some((i) => i.message.includes("number"))).toBe(true)
    }
  })

  it("rejects password longer than 128 characters", () => {
    const tooLong = "A" + "a".repeat(127) + "1"
    const result = resetPasswordSchema.safeParse({ ...validInput, password: tooLong })
    expect(result.success).toBe(false)
  })
})

describe("updateProfileSchema", () => {
  it("accepts valid name", () => {
    const result = updateProfileSchema.safeParse({ name: "Test User" })
    expect(result.success).toBe(true)
  })

  it("rejects empty name", () => {
    const result = updateProfileSchema.safeParse({ name: "" })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe("Name is required")
    }
  })

  it("rejects name longer than 255 characters", () => {
    const result = updateProfileSchema.safeParse({ name: "a".repeat(256) })
    expect(result.success).toBe(false)
  })

  it("rejects missing name field", () => {
    const result = updateProfileSchema.safeParse({})
    expect(result.success).toBe(false)
  })

  it("accepts name at max length (255)", () => {
    const result = updateProfileSchema.safeParse({ name: "a".repeat(255) })
    expect(result.success).toBe(true)
  })

  it("trims whitespace from name", () => {
    const result = updateProfileSchema.safeParse({ name: "  Test User  " })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.name).toBe("Test User")
    }
  })

  it("rejects whitespace-only name after trim", () => {
    const result = updateProfileSchema.safeParse({ name: "   " })
    expect(result.success).toBe(false)
  })
})
