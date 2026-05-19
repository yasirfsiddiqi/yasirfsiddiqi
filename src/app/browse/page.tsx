import type { Metadata } from 'next'
import { categories } from '@/data/categories'
import { allListings } from '@/data/listings'
import CategoryCard from '@/components/CategoryCard'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Browse All Categories — Austin Businesses',
  description: 'Browse all 18 categories of Austin local businesses — from coffee shops and restaurants to tattoo studios and art galleries.',
}

export default function BrowsePage() {
  return (
    <>
      <div className="bg-cream-dark border-b border-warmgray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Breadcrumbs items={[{ label: 'Browse' }]} />
          <h1 className="font-[family-name:var(--font-playfair-display)] text-4xl font-bold text-offblack mt-3">
            Browse all categories
          </h1>
          <p className="text-warmgray-500 mt-2">
            {allListings.length} local businesses across {categories.length} categories in Austin, TX.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.slug}
              category={cat}
              listingCount={allListings.filter((l) => l.categorySlug === cat.slug).length}
            />
          ))}
        </div>
      </div>
    </>
  )
}
