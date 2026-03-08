import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/session";
import { LogoutButton } from "@/components/auth/logout-button";

export default async function Home() {
  const user = await getCurrentUser();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4">
      {user ? (
        <>
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Welcome back
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              {user.name}
            </h1>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/products/coffee"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-subtle)] transition-colors hover:bg-[var(--color-brand-accent-hover)]"
            >
              Browse Coffee
            </Link>
            <Link
              href="/products/vinyl"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-subtle)] transition-colors hover:bg-[var(--color-brand-accent-hover)]"
            >
              Browse Vinyl
            </Link>
            <Link
              href="/account"
              className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              My Account
            </Link>
            <LogoutButton />
          </div>
        </>
      ) : (
        <>
          <div className="text-center">
            <h1 className="font-editorial text-4xl tracking-tight">
              Coffee & Vinyl
            </h1>
            <p className="mt-2 text-base text-muted-foreground">
              Curated pairings for every mood
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/products/coffee"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-subtle)] transition-colors hover:bg-[var(--color-brand-accent-hover)]"
            >
              Browse Coffee
            </Link>
            <Link
              href="/products/vinyl"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-subtle)] transition-colors hover:bg-[var(--color-brand-accent-hover)]"
            >
              Browse Vinyl
            </Link>
            <Link
              href="/login"
              className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              Sign up
            </Link>
          </div>
        </>
      )}
    </main>
  );
}
