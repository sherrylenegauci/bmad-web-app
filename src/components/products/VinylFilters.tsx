"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { useCallback, useState } from "react"

interface VinylFiltersProps {
  availableGenres: string[]
  availableArtists: string[]
}

export function VinylFilters({
  availableGenres,
  availableArtists,
}: VinylFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const selectedGenres = searchParams.getAll("genre")
  const selectedArtists = searchParams.getAll("artist")
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") ?? "")
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "")

  const updateParams = useCallback(
    (key: string, values: string[]) => {
      const params = new URLSearchParams(searchParams.toString())
      params.delete(key)
      values.forEach((v) => params.append(key, v))
      params.delete("page")
      router.push(`?${params.toString()}`)
    },
    [router, searchParams]
  )

  const updatePriceParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value && !isNaN(Number(value)) && Number(value) > 0) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
      params.delete("page")
      router.push(`?${params.toString()}`)
    },
    [router, searchParams]
  )

  const handleCheckboxChange = (
    key: string,
    currentValues: string[],
    value: string,
    checked: boolean
  ) => {
    const newValues = checked
      ? [...currentValues, value]
      : currentValues.filter((v) => v !== value)
    updateParams(key, newValues)
  }

  return (
    <div className="space-y-4">
      <details className="group" open>
        <summary className="cursor-pointer text-sm font-semibold select-none">
          Genre
        </summary>
        <div className="mt-2 space-y-2 pl-1">
          {availableGenres.map((genre) => (
            <label key={genre} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={selectedGenres.includes(genre)}
                onChange={(e) =>
                  handleCheckboxChange(
                    "genre",
                    selectedGenres,
                    genre,
                    e.target.checked
                  )
                }
                className="rounded border-input"
              />
              {genre}
            </label>
          ))}
        </div>
      </details>

      <details className="group" open>
        <summary className="cursor-pointer text-sm font-semibold select-none">
          Artist
        </summary>
        <div className="mt-2 space-y-2 pl-1">
          {availableArtists.map((artist) => (
            <label key={artist} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={selectedArtists.includes(artist)}
                onChange={(e) =>
                  handleCheckboxChange(
                    "artist",
                    selectedArtists,
                    artist,
                    e.target.checked
                  )
                }
                className="rounded border-input"
              />
              {artist}
            </label>
          ))}
        </div>
      </details>

      <details className="group" open>
        <summary className="cursor-pointer text-sm font-semibold select-none">
          Price Range
        </summary>
        <div className="mt-2 flex items-center gap-2 pl-1">
          <div className="flex items-center gap-1">
            <span className="text-sm text-muted-foreground" aria-hidden="true">£</span>
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="Min"
              aria-label="Minimum price in pounds"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              onBlur={(e) => updatePriceParam("minPrice", e.target.value)}
              className="w-20 rounded-md border border-input bg-background px-2 py-1 text-sm"
            />
          </div>
          <span className="text-sm text-muted-foreground">to</span>
          <div className="flex items-center gap-1">
            <span className="text-sm text-muted-foreground" aria-hidden="true">£</span>
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="Max"
              aria-label="Maximum price in pounds"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              onBlur={(e) => updatePriceParam("maxPrice", e.target.value)}
              className="w-20 rounded-md border border-input bg-background px-2 py-1 text-sm"
            />
          </div>
        </div>
      </details>
    </div>
  )
}
