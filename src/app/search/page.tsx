import type { Metadata } from 'next'
import { Suspense } from 'react'
import { allListings } from '@/data/listings'
import { neighborhoods } from '@/data/neighborhoods'
import SearchPageClient from '@/components/SearchPageClient'

export const metadata: Metadata = {
  title: 'Search Austin Businesses',
  description: 'Search restaurants, coffee shops, bars, barbershops, and every local business in Austin, TX.',
}

export default function SearchPage() {
  return (
    <div>
      <div className="bg-cream-dark border-b border-warmgray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="font-[family-name:var(--font-playfair-display)] text-2xl font-bold text-offblack">
            Search Austin Businesses
          </h1>
          <p className="text-warmgray-500 text-sm mt-1">
            Search across {allListings.length.toLocaleString()} local businesses in 12 Austin neighborhoods.
          </p>
        </div>
      </div>
      <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-16 text-center text-warmgray-400">Searching…</div>}>
        <SearchPageClient allListings={allListings} neighborhoods={neighborhoods} />
      </Suspense>
    </div>
  )
}
