import NextAuth from "next-auth"
import { CredentialsSignin } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { db } from "@/lib/db"
import { users } from "@/lib/db/schema/users"
import { eq } from "drizzle-orm"
import { verify } from "@node-rs/argon2"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const email = credentials.email as string
        const password = credentials.password as string

        if (!email || !password) return null

        const [user] = await db
          .select({
            id: users.id,
            email: users.email,
            name: users.name,
            password_hash: users.password_hash,
            role: users.role,
          })
          .from(users)
          .where(eq(users.email, email))

        if (!user) return null

        const isValid = await verify(user.password_hash, password)
        if (!isValid) return null

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        }
      },
    }),
  ],
  session: { strategy: "jwt", maxAge: 30 * 60 },
  jwt: { maxAge: 30 * 60 },
  logger: {
    error(error) {
      // Suppress expected CredentialsSignin errors (invalid login attempts)
      if (error instanceof CredentialsSignin) return
      console.error(error)
    },
  },
  pages: {
    signIn: "/login",
    newUser: "/register",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      session.user.id = token.id as string
      session.user.role = token.role as string
      return session
    },
  },
})
