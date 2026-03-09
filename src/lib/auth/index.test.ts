import { describe, it, expect, vi, beforeEach } from "vitest"

// Mock external dependencies before imports
vi.mock("@/lib/db", () => ({
  db: {
    select: vi.fn(),
  },
}))

vi.mock("@node-rs/argon2", () => ({
  verify: vi.fn(),
}))

vi.mock("@/lib/db/schema/users", () => ({
  users: {
    id: "id",
    email: "email",
    name: "name",
    password_hash: "password_hash",
    role: "role",
  },
}))

vi.mock("drizzle-orm", () => ({
  eq: vi.fn((_col: unknown, val: unknown) => ({ eq: val })),
}))

// Use vi.hoisted so the variable is available inside hoisted mock factories
const { capturedConfig } = vi.hoisted(() => {
  return { capturedConfig: { value: null as Record<string, unknown> | null } }
})

vi.mock("next-auth", () => {
  const mockNextAuth = vi.fn((config: unknown) => {
    capturedConfig.value = config as Record<string, unknown>
    return {
      handlers: {},
      signIn: vi.fn(),
      signOut: vi.fn(),
      auth: vi.fn(),
    }
  })
  return { default: mockNextAuth }
})

vi.mock("next-auth/providers/credentials", () => {
  // Pass-through: return the config object so we can extract authorize
  return { default: vi.fn((config: unknown) => config) }
})

// This import triggers the module-level NextAuth() call, populating capturedConfig
import "@/lib/auth/index"
import { db } from "@/lib/db"
import { verify } from "@node-rs/argon2"

interface AuthConfig {
  providers: Array<{
    credentials: Record<string, unknown>
    authorize: (credentials: Record<string, unknown>) => Promise<unknown>
  }>
  callbacks: {
    jwt: (args: {
      token: Record<string, unknown>
      user?: Record<string, unknown>
    }) => Promise<Record<string, unknown>>
    session: (args: {
      session: { user: Record<string, unknown> }
      token: Record<string, unknown>
    }) => Promise<{ user: Record<string, unknown> }>
  }
}

function getAuthConfig(): AuthConfig {
  if (!capturedConfig.value) {
    throw new Error("NextAuth config was not captured — module import failed")
  }
  return capturedConfig.value as unknown as AuthConfig
}

function mockSelectChain(results: unknown[]) {
  const chain = {
    from: vi.fn().mockReturnThis(),
    where: vi.fn().mockResolvedValue(results),
  }
  vi.mocked(db.select).mockReturnValue(chain as never)
  return chain
}

describe("Credentials authorize", () => {
  let authorize: (credentials: Record<string, unknown>) => Promise<unknown>

  beforeEach(() => {
    vi.clearAllMocks()
    const config = getAuthConfig()
    authorize = config.providers[0].authorize
  })

  it("returns null when email is missing", async () => {
    const result = await authorize({ email: "", password: "Password1" })
    expect(result).toBeNull()
  })

  it("returns null when password is missing", async () => {
    const result = await authorize({ email: "test@example.com", password: "" })
    expect(result).toBeNull()
  })

  it("returns null when both email and password are missing", async () => {
    const result = await authorize({ email: "", password: "" })
    expect(result).toBeNull()
  })

  it("returns null when user is not found in database", async () => {
    mockSelectChain([])

    const result = await authorize({
      email: "unknown@example.com",
      password: "Password1",
    })
    expect(result).toBeNull()
    expect(db.select).toHaveBeenCalled()
  })

  it("returns null when password verification fails", async () => {
    mockSelectChain([
      {
        id: "user-1",
        email: "test@example.com",
        name: "Test User",
        password_hash: "hashed_pw",
        role: "customer",
      },
    ])
    vi.mocked(verify).mockResolvedValue(false)

    const result = await authorize({
      email: "test@example.com",
      password: "WrongPassword1",
    })
    expect(result).toBeNull()
    expect(verify).toHaveBeenCalledWith("hashed_pw", "WrongPassword1")
  })

  it("returns user object when credentials are valid", async () => {
    mockSelectChain([
      {
        id: "user-1",
        email: "test@example.com",
        name: "Test User",
        password_hash: "hashed_pw",
        role: "customer",
      },
    ])
    vi.mocked(verify).mockResolvedValue(true)

    const result = await authorize({
      email: "test@example.com",
      password: "Password1",
    })
    expect(result).toEqual({
      id: "user-1",
      email: "test@example.com",
      name: "Test User",
      role: "customer",
    })
  })

  it("does not include password_hash in the returned user object", async () => {
    mockSelectChain([
      {
        id: "user-1",
        email: "test@example.com",
        name: "Test User",
        password_hash: "hashed_pw",
        role: "customer",
      },
    ])
    vi.mocked(verify).mockResolvedValue(true)

    const result = await authorize({
      email: "test@example.com",
      password: "Password1",
    })
    expect(result).not.toHaveProperty("password_hash")
  })
})

describe("jwt callback", () => {
  let jwtCallback: (args: {
    token: Record<string, unknown>
    user?: Record<string, unknown>
  }) => Promise<Record<string, unknown>>

  beforeEach(() => {
    vi.clearAllMocks()
    const config = getAuthConfig()
    jwtCallback = config.callbacks.jwt
  })

  it("adds user id and role to token on initial sign-in", async () => {
    const token = { sub: "some-sub" }
    const user = { id: "user-1", email: "test@example.com", role: "customer" }

    const result = await jwtCallback({ token, user })
    expect(result.id).toBe("user-1")
    expect(result.role).toBe("customer")
  })

  it("preserves existing token fields", async () => {
    const token = { sub: "some-sub", email: "test@example.com" }
    const user = { id: "user-1", role: "admin" }

    const result = await jwtCallback({ token, user })
    expect(result.sub).toBe("some-sub")
    expect(result.email).toBe("test@example.com")
    expect(result.id).toBe("user-1")
    expect(result.role).toBe("admin")
  })

  it("returns token unchanged on subsequent requests (no user)", async () => {
    const token = { sub: "some-sub", id: "user-1", role: "customer" }

    const result = await jwtCallback({ token })
    expect(result).toEqual(token)
  })

  it("does not overwrite id/role when user is undefined", async () => {
    const token = { sub: "some-sub", id: "user-1", role: "customer" }

    const result = await jwtCallback({ token, user: undefined })
    expect(result.id).toBe("user-1")
    expect(result.role).toBe("customer")
  })
})

describe("session callback", () => {
  let sessionCallback: (args: {
    session: { user: Record<string, unknown> }
    token: Record<string, unknown>
  }) => Promise<{ user: Record<string, unknown> }>

  beforeEach(() => {
    vi.clearAllMocks()
    const config = getAuthConfig()
    sessionCallback = config.callbacks.session
  })

  it("copies id and role from token to session user", async () => {
    const session = { user: { email: "test@example.com", name: "Test User" } }
    const token = { id: "user-1", role: "customer" }

    const result = await sessionCallback({
      session: session as never,
      token,
    })
    expect(result.user.id).toBe("user-1")
    expect(result.user.role).toBe("customer")
  })

  it("preserves existing session user fields", async () => {
    const session = { user: { email: "test@example.com", name: "Test User" } }
    const token = { id: "user-1", role: "admin" }

    const result = await sessionCallback({
      session: session as never,
      token,
    })
    expect(result.user.email).toBe("test@example.com")
    expect(result.user.name).toBe("Test User")
    expect(result.user.id).toBe("user-1")
    expect(result.user.role).toBe("admin")
  })

  it("returns the session object", async () => {
    const session = { user: { email: "test@example.com" } }
    const token = { id: "user-1", role: "customer" }

    const result = await sessionCallback({
      session: session as never,
      token,
    })
    expect(result).toBe(session)
  })
})
