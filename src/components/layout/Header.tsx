import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { getCurrentUser } from "@/lib/auth/session"
import { LogoutButton } from "@/components/auth/logout-button"
import { MobileNav } from "./MobileNav"

const navLinks = [
  { href: "/products/coffee", label: "Coffee" },
  { href: "/products/vinyl", label: "Vinyl" },
  { href: "/moods", label: "Moods" },
]

export async function Header() {
  const user = await getCurrentUser()
  const isLoggedIn = !!user

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Mobile hamburger */}
        <MobileNav isLoggedIn={isLoggedIn} />

        {/* Logo */}
        <Link
          href="/"
          className="font-editorial text-xl tracking-tight text-foreground"
        >
          Brew &amp; Bass
        </Link>

        {/* Desktop nav links */}
        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side: auth + cart */}
        <div className="flex items-center gap-3">
          {/* Auth actions (desktop only) */}
          <div className="hidden items-center gap-3 md:flex">
            {isLoggedIn ? (
              <>
                <Link
                  href="/account"
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  My Account
                </Link>
                <LogoutButton />
              </>
            ) : (
              <Link
                href="/login"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Sign in
              </Link>
            )}
          </div>

          {/* Cart icon placeholder */}
          <button
            className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Shopping cart"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
