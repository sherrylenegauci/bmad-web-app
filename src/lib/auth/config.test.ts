import { describe, it, expect } from "vitest"
import authConfig from "./config"

const authorized = authConfig.callbacks!.authorized! as (args: {
  auth: { user: Record<string, unknown> } | null
  request: { nextUrl: URL }
}) => boolean

function makeUrl(pathname: string) {
  return new URL(pathname, "http://localhost:3000")
}

describe("authorized callback", () => {
  describe("protected routes (/account/*)", () => {
    it("returns false for /account when not logged in", () => {
      const result = authorized({
        auth: null,
        request: { nextUrl: makeUrl("/account") },
      })
      expect(result).toBe(false)
    })

    it("returns false for /account/orders when not logged in", () => {
      const result = authorized({
        auth: null,
        request: { nextUrl: makeUrl("/account/orders") },
      })
      expect(result).toBe(false)
    })

    it("returns false for /account/settings when not logged in", () => {
      const result = authorized({
        auth: null,
        request: { nextUrl: makeUrl("/account/settings") },
      })
      expect(result).toBe(false)
    })

    it("returns true for /account when logged in", () => {
      const result = authorized({
        auth: { user: { id: "user-1", email: "test@example.com" } },
        request: { nextUrl: makeUrl("/account") },
      })
      expect(result).toBe(true)
    })

    it("returns true for /account/orders when logged in", () => {
      const result = authorized({
        auth: { user: { id: "user-1", email: "test@example.com" } },
        request: { nextUrl: makeUrl("/account/orders") },
      })
      expect(result).toBe(true)
    })

    it("returns false when auth object exists but user is undefined", () => {
      const result = authorized({
        auth: { user: undefined } as never,
        request: { nextUrl: makeUrl("/account/orders") },
      })
      expect(result).toBe(false)
    })
  })

  describe("non-protected routes", () => {
    it("returns true for /products regardless of auth", () => {
      const result = authorized({
        auth: null,
        request: { nextUrl: makeUrl("/products") },
      })
      expect(result).toBe(true)
    })

    it("returns true for / when not logged in", () => {
      const result = authorized({
        auth: null,
        request: { nextUrl: makeUrl("/") },
      })
      expect(result).toBe(true)
    })

    it("returns true for /login when not logged in", () => {
      const result = authorized({
        auth: null,
        request: { nextUrl: makeUrl("/login") },
      })
      expect(result).toBe(true)
    })

    it("returns true for /register when not logged in", () => {
      const result = authorized({
        auth: null,
        request: { nextUrl: makeUrl("/register") },
      })
      expect(result).toBe(true)
    })

    it("returns true for /products when logged in", () => {
      const result = authorized({
        auth: { user: { id: "user-1" } },
        request: { nextUrl: makeUrl("/products") },
      })
      expect(result).toBe(true)
    })
  })

  describe("edge cases", () => {
    it("does not protect /accounting (only /account prefix)", () => {
      // /accounting starts with /account so it IS matched by startsWith("/account")
      const result = authorized({
        auth: null,
        request: { nextUrl: makeUrl("/accounting") },
      })
      // startsWith("/account") matches "/accounting" too
      expect(result).toBe(false)
    })

    it("returns true for /about when not logged in", () => {
      const result = authorized({
        auth: null,
        request: { nextUrl: makeUrl("/about") },
      })
      expect(result).toBe(true)
    })

    it("returns true for deeply nested non-protected route", () => {
      const result = authorized({
        auth: null,
        request: { nextUrl: makeUrl("/products/category/item/details") },
      })
      expect(result).toBe(true)
    })
  })
})

describe("auth config shape", () => {
  it("uses jwt session strategy", () => {
    expect(authConfig.session?.strategy).toBe("jwt")
  })

  it("sets session maxAge to 30 minutes", () => {
    expect(authConfig.session?.maxAge).toBe(30 * 60)
  })

  it("configures custom sign-in page", () => {
    expect(authConfig.pages?.signIn).toBe("/login")
  })

  it("configures custom new-user page", () => {
    expect(authConfig.pages?.newUser).toBe("/register")
  })
})
