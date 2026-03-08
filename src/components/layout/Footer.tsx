import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-[var(--color-brand-accent-secondary)] text-[var(--color-cream-bg)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          {/* Branding */}
          <div className="text-center sm:text-left">
            <p className="font-editorial text-lg">Brew &amp; Bass</p>
            <p className="mt-1 text-sm opacity-80">
              Coffee &amp; Vinyl &mdash; curated pairings for every mood
            </p>
          </div>

          {/* Links */}
          <nav className="flex gap-6" aria-label="Footer navigation">
            <Link
              href="/about"
              className="text-sm opacity-80 transition-opacity hover:opacity-100"
            >
              About
            </Link>
            <Link
              href="/privacy"
              className="text-sm opacity-80 transition-opacity hover:opacity-100"
            >
              Privacy Policy
            </Link>
          </nav>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs opacity-60">
          &copy; {new Date().getFullYear()} Brew &amp; Bass. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
