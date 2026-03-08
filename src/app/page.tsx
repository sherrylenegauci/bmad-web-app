import Link from "next/link";
import { Suspense } from "react";
import { FeaturedPairingBlock } from "@/components/shared/FeaturedPairingBlock";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center justify-center px-4 py-24 sm:py-32">
        {/* Hero */}
        <div className="text-center">
          <h1 className="font-editorial text-5xl tracking-tight sm:text-6xl">
            Coffee &amp; Vinyl
          </h1>
          <p className="mt-4 text-lg text-muted-foreground sm:text-xl">
            Curated pairings for every mood
          </p>
        </div>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/products/coffee"
            className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-subtle)] transition-colors hover:bg-[var(--color-brand-accent-hover)]"
          >
            Explore Coffee
          </Link>
          <Link
            href="/products/vinyl"
            className="rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-subtle)] transition-colors hover:bg-[var(--color-brand-accent-hover)]"
          >
            Discover Vinyl
          </Link>
          <Link
            href="/moods"
            className="rounded-lg border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-muted"
          >
            Browse by Mood
          </Link>
        </div>
      </div>

      {/* Featured Moods section */}
      <Suspense fallback={null}>
        <FeaturedPairingBlock />
      </Suspense>
    </>
  );
}
