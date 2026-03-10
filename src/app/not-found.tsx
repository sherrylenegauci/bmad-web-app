import Link from "next/link";
import { Coffee, Disc3, Music, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 p-8 text-center">
      <div className="text-6xl font-bold text-brand-accent">404</div>
      <h1 className="text-2xl font-semibold sm:text-3xl">Page not found</h1>
      <p className="max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Let&apos;s get you back on track.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-accent-hover"
        >
          <Home className="h-4 w-4" />
          Home
        </Link>
        <Link
          href="/products/coffee"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
        >
          <Coffee className="h-4 w-4" />
          Coffee
        </Link>
        <Link
          href="/products/vinyl"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
        >
          <Disc3 className="h-4 w-4" />
          Vinyl
        </Link>
        <Link
          href="/moods"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
        >
          <Music className="h-4 w-4" />
          Moods
        </Link>
      </div>
    </div>
  );
}
