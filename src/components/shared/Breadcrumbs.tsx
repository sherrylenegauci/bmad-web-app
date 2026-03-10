import Link from "next/link"
import { ChevronRight } from "lucide-react"

export interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          const isEarlyItem = index < items.length - 2

          return (
            <li key={item.label} className={`flex items-center gap-1.5 ${isEarlyItem ? "hidden sm:flex" : ""}`}>
              {index > 0 && (
                <ChevronRight className={`h-3.5 w-3.5 shrink-0 ${isEarlyItem ? "hidden sm:block" : ""}`} aria-hidden="true" />
              )}
              {/* Show ellipsis on mobile before the parent item */}
              {index === items.length - 2 && items.length > 2 && (
                <span className="flex items-center gap-1.5 sm:hidden">
                  <span aria-hidden="true">…</span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </span>
              )}
              {isLast ? (
                <span aria-current="page" className="font-medium text-foreground truncate max-w-[200px]">
                  {item.label}
                </span>
              ) : item.href ? (
                <Link href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
