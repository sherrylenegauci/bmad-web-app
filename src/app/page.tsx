import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/session";
import { LogoutButton } from "@/components/auth/logout-button";

export default async function Home() {
  const user = await getCurrentUser();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      {user ? (
        <>
          <h1 className="text-2xl font-semibold">
            Welcome back, {user.name}
          </h1>
          <div className="flex gap-3">
            <Link
              href="/account"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/80"
            >
              My Account
            </Link>
            <LogoutButton />
          </div>
        </>
      ) : (
        <>
          <h1 className="text-2xl font-semibold">Welcome</h1>
          <div className="flex gap-3">
            <Link
              href="/login"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/80"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              Sign up
            </Link>
          </div>
        </>
      )}
    </main>
  );
}
