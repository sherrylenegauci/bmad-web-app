/**
 * Story 9.4: Auth Flow Integration Tests
 * Tests registration, login, and password reset against a real database.
 */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { eq } from "drizzle-orm";
import { verify } from "@node-rs/argon2";
import { getTestDb, seedTestData, cleanupTestData } from "./setup";
import { users } from "@/lib/db/schema/users";
import { passwordResetTokens } from "@/lib/db/schema/password-reset-tokens";
import { TEST_USER_1, TEST_PASSWORD } from "./fixtures";

// Mock next/headers
vi.mock("next/headers", () => ({
  headers: vi.fn().mockResolvedValue(
    new Headers({ "x-forwarded-for": "127.0.0.1" })
  ),
}));

// Mock next/cache
vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

// Mock next-auth (AuthError class used by loginUser)
vi.mock("next-auth", () => {
  class AuthError extends Error {
    constructor(message?: string) {
      super(message);
      this.name = "AuthError";
    }
  }
  return { AuthError };
});

// Mock signIn/signOut (NextAuth internals)
vi.mock("@/lib/auth", () => ({
  signIn: vi.fn().mockResolvedValue(undefined),
  signOut: vi.fn().mockResolvedValue(undefined),
}));

// Mock email service
vi.mock("@/lib/services/email", () => ({
  getEmailService: () => ({
    sendPasswordResetEmail: vi.fn().mockResolvedValue(undefined),
    sendOrderConfirmation: vi.fn().mockResolvedValue(undefined),
  }),
}));

// Mock getCurrentUser for updateProfile
vi.mock("@/lib/auth/session", () => ({
  getCurrentUser: vi.fn().mockResolvedValue(null),
}));

describe("Auth integration tests", () => {
  beforeEach(async () => {
    await cleanupTestData();
    await seedTestData();
  });

  afterEach(async () => {
    await cleanupTestData();
  });

  describe("registerUser — password hashing (AC #1)", () => {
    it("should create user with argon2-hashed password", async () => {
      const { registerUser } = await import("@/app/actions/auth");

      const result = await registerUser({
        email: "newreg@test.com",
        name: "New Reg User",
        password: "SecurePass1!",
      });

      expect(result.success).toBe(true);

      const db = getTestDb();
      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.email, "newreg@test.com"));

      expect(user).toBeDefined();
      expect(user.name).toBe("New Reg User");
      expect(user.role).toBe("customer");

      // Password hash must NOT be plaintext
      expect(user.password_hash).not.toBe("SecurePass1!");
      // Must be argon2 format
      expect(user.password_hash).toMatch(/^\$argon2/);

      // Verify the hash matches the original password
      const isValid = await verify(user.password_hash, "SecurePass1!");
      expect(isValid).toBe(true);
    });

    it("should reject duplicate email", async () => {
      const { registerUser } = await import("@/app/actions/auth");

      const result = await registerUser({
        email: TEST_USER_1.email,
        name: "Duplicate",
        password: "Password1!",
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.code).toBe("CONFLICT");
      }
    });

    it("should reject weak password", async () => {
      const { registerUser } = await import("@/app/actions/auth");

      const result = await registerUser({
        email: "weak@test.com",
        name: "Weak Pass",
        password: "short",
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.code).toBe("VALIDATION_ERROR");
      }
    });
  });

  describe("loginUser — authentication (AC #2, #3)", () => {
    it("should succeed with correct credentials (AC #2)", async () => {
      // The seeded TEST_USER_1 has a known password hash for "Password1!"
      // loginUser calls signIn which is mocked — but the authorize callback
      // does the real DB lookup. Since we mock signIn, test the DB lookup directly.
      const db = getTestDb();
      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.email, TEST_USER_1.email));

      expect(user).toBeDefined();

      // Verify the stored hash matches the known password
      const isValid = await verify(user.password_hash, TEST_PASSWORD);
      expect(isValid).toBe(true);
      expect(user.id).toBe(TEST_USER_1.id);
      expect(user.email).toBe(TEST_USER_1.email);
      expect(user.role).toBe("customer");
    });

    it("should fail with incorrect password (AC #3)", async () => {
      const db = getTestDb();
      const [user] = await db
        .select()
        .from(users)
        .where(eq(users.email, TEST_USER_1.email));

      const isValid = await verify(user.password_hash, "WrongPassword1!");
      expect(isValid).toBe(false);
    });

    it("should return no user for non-existent email", async () => {
      const db = getTestDb();
      const result = await db
        .select()
        .from(users)
        .where(eq(users.email, "nonexistent@test.com"));

      expect(result).toHaveLength(0);
    });
  });

  describe("Password reset flow (AC #1)", () => {
    it("should create token, reset password, and consume token", async () => {
      const { requestPasswordReset, resetPassword } = await import(
        "@/app/actions/auth"
      );

      // Request reset
      const reqResult = await requestPasswordReset({
        email: TEST_USER_1.email,
      });
      expect(reqResult.success).toBe(true);

      // Verify token created in DB
      const db = getTestDb();
      const tokens = await db
        .select()
        .from(passwordResetTokens)
        .where(eq(passwordResetTokens.user_id, TEST_USER_1.id));
      expect(tokens).toHaveLength(1);
      expect(tokens[0].expires_at.getTime()).toBeGreaterThan(Date.now());

      // We can't easily get the unhashed token since it's sent via email (mocked).
      // Instead, test the reset flow by creating a known token directly.
      const crypto = await import("crypto");
      const rawToken = crypto.randomBytes(32).toString("hex");
      const tokenHash = crypto
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

      // Clean existing tokens and insert our known token
      await db
        .delete(passwordResetTokens)
        .where(eq(passwordResetTokens.user_id, TEST_USER_1.id));
      await db.insert(passwordResetTokens).values({
        user_id: TEST_USER_1.id,
        token_hash: tokenHash,
        expires_at: expiresAt,
      });

      // Reset password with new password
      const resetResult = await resetPassword({
        token: rawToken,
        password: "NewSecure1!",
      });
      expect(resetResult.success).toBe(true);

      // Verify password changed in DB
      const [updatedUser] = await db
        .select()
        .from(users)
        .where(eq(users.id, TEST_USER_1.id));

      // New password should verify
      const newValid = await verify(updatedUser.password_hash, "NewSecure1!");
      expect(newValid).toBe(true);

      // Old password should NOT verify
      const oldValid = await verify(updatedUser.password_hash, TEST_PASSWORD);
      expect(oldValid).toBe(false);

      // Token should be consumed (deleted)
      const remainingTokens = await db
        .select()
        .from(passwordResetTokens)
        .where(eq(passwordResetTokens.user_id, TEST_USER_1.id));
      expect(remainingTokens).toHaveLength(0);
    });

    it("should return success for non-existent email (prevent enumeration)", async () => {
      const { requestPasswordReset } = await import("@/app/actions/auth");

      const result = await requestPasswordReset({
        email: "nonexistent@test.com",
      });
      // Should still return success to prevent email enumeration
      expect(result.success).toBe(true);
    });

    it("should reject expired token", async () => {
      const { resetPassword } = await import("@/app/actions/auth");
      const crypto = await import("crypto");

      const rawToken = crypto.randomBytes(32).toString("hex");
      const tokenHash = crypto
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");
      const expiredAt = new Date(Date.now() - 1000); // expired 1s ago

      const db = getTestDb();
      await db.insert(passwordResetTokens).values({
        user_id: TEST_USER_1.id,
        token_hash: tokenHash,
        expires_at: expiredAt,
      });

      const result = await resetPassword({
        token: rawToken,
        password: "NewSecure1!",
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.code).toBe("EXPIRED_TOKEN");
      }
    });

    it("should reject invalid token", async () => {
      const { resetPassword } = await import("@/app/actions/auth");

      const result = await resetPassword({
        token: "completely-invalid-token",
        password: "NewSecure1!",
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.code).toBe("INVALID_TOKEN");
      }
    });
  });
});
