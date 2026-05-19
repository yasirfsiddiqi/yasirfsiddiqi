import Link from 'next/link'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  light?: boolean
}

function ChevronRight({ light }: { light?: boolean }) {
  return (
    <svg
      width="14" height="14" viewBox="0 0 14 14" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true"
      className={`flex-shrink-0 ${light ? 'text-warmgray-400' : 'text-warmgray-400'}`}
    >
      <path d="M5 3l4 4-4 4" />
    </svg>
  )
}

export default function Breadcrumbs({ items, light = false }: BreadcrumbsProps) {
  const allItems = [{ label: 'Home', href: '/' }, ...items]

  return (
    <nav aria-label="Breadcrumb" className="w-full">
      <ol className="flex items-center flex-wrap gap-1 text-sm">
        {allItems.map((item, index) => {
          const isLast = index === allItems.length - 1
          return (
            <li key={index} className="flex items-center gap-1">
              {index > 0 && <ChevronRight light={light} />}
              {isLast || !item.href ? (
                <span
                  className={`${isLast ? 'font-medium' : ''} ${
                    light
                      ? isLast ? 'text-cream' : 'text-warmgray-300'
                      : isLast ? 'text-offblack' : 'text-warmgray-500'
                  }`}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust rounded ${
                    light
                      ? 'text-warmgray-300 hover:text-cream'
                      : 'text-warmgray-500 hover:text-rust'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
