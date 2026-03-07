import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-4xl font-semibold text-text-primary">404</h1>
      <h2 className="text-xl text-text-secondary">Page not found</h2>
      <p className="max-w-md text-text-secondary">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-4 rounded-lg bg-brand-accent px-6 py-2 text-white transition-colors hover:bg-brand-accent-hover"
      >
        Go home
      </Link>
    </main>
  );
}
