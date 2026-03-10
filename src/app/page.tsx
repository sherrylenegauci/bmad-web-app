import Link from "next/link";
import { Suspense } from "react";
import { Coffee, Disc3, RefreshCw } from "lucide-react";
import { FeaturedPairingBlock } from "@/components/shared/FeaturedPairingBlock";
import { AccountDeletedToast } from "@/components/shared/AccountDeletedToast";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Suspense fallback={null}>
        <AccountDeletedToast />
      </Suspense>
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

      {/* Subscription promo */}
      <section aria-labelledby="subscription-promo-heading" className="w-full pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-foreground/5 via-foreground/[0.03] to-transparent ring-1 ring-foreground/10">
            <div className="flex flex-col items-center md:flex-row md:items-stretch">
              {/* Decorative illustration side */}
              <div className="flex w-full items-center justify-center bg-foreground/[0.03] px-8 py-10 md:w-2/5 md:py-0">
                <div className="flex items-center gap-4">
                  <Coffee className="h-16 w-16 text-foreground/20" strokeWidth={1} />
                  <RefreshCw className="h-8 w-8 text-foreground/15" strokeWidth={1.5} />
                  <Disc3 className="h-16 w-16 text-foreground/20" strokeWidth={1} />
                </div>
              </div>
              {/* Content side */}
              <div className="flex flex-1 flex-col items-center gap-4 px-6 py-12 text-center sm:px-12 md:items-start md:text-left">
                <h2 id="subscription-promo-heading" className="font-editorial text-2xl font-semibold tracking-tight sm:text-3xl">
                  Never Run Out of Your Morning Ritual
                </h2>
                <p className="max-w-lg text-muted-foreground">
                  Subscribe to freshly roasted, single-origin coffee delivered to your door.
                  Plans from just £9.99/month.
                </p>
                <Link
                  href="/account/subscriptions"
                  className="mt-2 rounded-lg bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-subtle)] transition-colors hover:bg-[var(--color-brand-accent-hover)]"
                >
                  View Subscription Plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
