import Link from 'next/link'
import { Category } from '@/types'

interface CategoryCardProps {
  category: Category
  listingCount?: number
}

export default function CategoryCard({ category, listingCount }: CategoryCardProps) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group flex flex-col items-center justify-center aspect-square bg-white rounded-xl border-2 border-warmgray-200 p-6 text-center hover:border-rust hover:scale-[1.03] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust focus-visible:ring-offset-2"
    >
      <span className="text-4xl mb-3 leading-none" aria-hidden="true">
        {category.emoji}
      </span>
      <h3 className="font-[family-name:var(--font-playfair-display)] font-bold text-offblack text-base leading-tight group-hover:text-rust transition-colors mb-1">
        {category.name}
      </h3>
      {listingCount !== undefined ? (
        <p className="text-xs text-warmgray-500">
          {listingCount > 0 ? `${listingCount} listings` : 'Browse listings'}
        </p>
      ) : (
        <p className="text-xs text-warmgray-500">
          {category.description.split(' ').slice(0, 4).join(' ')}…
        </p>
      )}
    </Link>
  )
}
