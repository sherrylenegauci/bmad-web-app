import type { NextAuthConfig } from "next-auth"

export default {
  providers: [],
  session: { strategy: "jwt", maxAge: 30 * 60 },
  pages: {
    signIn: "/login",
    newUser: "/register",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isProtected =
        nextUrl.pathname.startsWith("/account") ||
        nextUrl.pathname.startsWith("/checkout")
      const isLoggedIn = !!auth?.user

      if (isProtected && !isLoggedIn) {
        return false
      }

      return true
    },
  },
} satisfies NextAuthConfig
