"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useRef, useState, useTransition } from "react"
import { Search, X, Loader2 } from "lucide-react"

interface SearchBarProps {
  placeholder?: string
}

function SearchBarInner({ placeholder = "Search products..." }: SearchBarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [value, setValue] = useState(query)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [isPending, startTransition] = useTransition()
  // Track whether the user is actively typing to avoid overwriting input
  const isTypingRef = useRef(false)

  // Sync value from URL when it changes externally (back/forward navigation)
  useEffect(() => {
    if (!isTypingRef.current) {
      setValue(query)
    }
  }, [query])

  const updateUrl = useCallback(
    (q: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (q.trim()) {
        params.set("q", q.trim())
      } else {
        params.delete("q")
      }
      params.delete("page")
      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`)
      })
    },
    [router, pathname, searchParams]
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    setValue(newValue)
    isTypingRef.current = true

    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }

    timerRef.current = setTimeout(() => {
      isTypingRef.current = false
      updateUrl(newValue)
    }, 300)
  }

  const handleClear = () => {
    setValue("")
    isTypingRef.current = false
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }
    updateUrl("")
    inputRef.current?.focus()
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  return (
    <div role="search" aria-label="Search products" className="relative w-full">
      {isPending ? (
        <Loader2
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground"
          aria-hidden="true"
        />
      ) : (
        <Search
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
      )}
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label="Search"
        className="w-full rounded-lg border border-input bg-background py-2 pl-10 pr-10 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

export function SearchBar({ placeholder }: SearchBarProps) {
  return <SearchBarInner placeholder={placeholder} />
}
