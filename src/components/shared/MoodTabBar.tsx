"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"

interface MoodTabBarProps {
  moods: Array<{
    name: string
    slug: string
    colour: string
  }>
  currentSlug: string
}

export function MoodTabBar({ moods, currentSlug }: MoodTabBarProps) {
  return (
    <nav aria-label="Mood categories" className="overflow-x-auto">
      <ul className="flex gap-1 min-w-max" role="list">
        {moods.map((mood) => {
          const isActive = mood.slug === currentSlug
          return (
            <li key={mood.slug}>
              <Link
                href={`/moods/${mood.slug}`}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-block rounded-full px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap",
                  "hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  isActive
                    ? "text-white"
                    : "text-muted-foreground"
                )}
                style={
                  isActive
                    ? { backgroundColor: mood.colour }
                    : undefined
                }
              >
                {mood.name}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
