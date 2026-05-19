'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import type { Listing, Category, Neighborhood } from '@/types'
import ListingCard from './ListingCard'
import FilterSidebar, { FilterState } from './FilterSidebar'
import { isOpenNow } from '@/lib/utils'

const PAGE_SIZE = 12

interface Props {
  listings: Listing[]
  category: Category
  neighborhoods: Neighborhood[]
}

export default function CategoryPageClient({ listings, category, neighborhoods }: Props) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [view, setView] = useState<'grid' | 'list'>('grid')

  const neighborhoodSlug = searchParams.get('neighborhood') || ''
  const priceRange = Number(searchParams.get('price') || 0)
  const minRating = Number(searchParams.get('rating') || 0)
  const openNow = searchParams.get('openNow') === 'true'
  const page = Math.max(1, Number(searchParams.get('page') || 1))
  const sort = searchParams.get('sort') || 'rating'

  const handleFilterChange = (filters: FilterState) => {
    const params = new URLSearchParams(searchParams.toString())
    if (filters.neighborhoodSlug) params.set('neighborhood', filters.neighborhoodSlug)
    else params.delete('neighborhood')
    if (filters.priceRange) params.set('price', String(filters.priceRange))
    else params.delete('price')
    if (filters.minRating) params.set('rating', String(filters.minRating))
    else params.delete('rating')
    if (filters.openNow) params.set('openNow', 'true')
    else params.delete('openNow')
    params.delete('page')
    router.push(`?${params.toString()}`, { scroll: false })
  }

  const handleSort = (s: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('sort', s)
    params.delete('page')
    router.push(`?${params.toString()}`, { scroll: false })
  }

  const filtered = useMemo(() => {
    let result = listings
    if (neighborhoodSlug) result = result.filter((l) => l.neighborhoodSlug === neighborhoodSlug)
    if (priceRange) result = result.filter((l) => l.priceRange === priceRange)
    if (minRating) result = result.filter((l) => l.rating >= minRating)
    if (openNow) result = result.filter((l) => isOpenNow(l.hours) === true)

    switch (sort) {
      case 'rating': return [...result].sort((a, b) => b.rating - a.rating)
      case 'reviews': return [...result].sort((a, b) => b.reviewCount - a.reviewCount)
      case 'name': return [...result].sort((a, b) => a.name.localeCompare(b.name))
      case 'newest': return [...result].sort((a, b) => b.established - a.established)
      default: return result
    }
  }, [listings, neighborhoodSlug, priceRange, minRating, openNow, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const goToPage = (p: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('page', String(p))
    router.push(`?${params.toString()}`, { scroll: true })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex gap-8">
      {/* Sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-24">
          <FilterSidebar
            neighborhoods={neighborhoods}
            selectedNeighborhood={neighborhoodSlug}
            selectedPriceRange={priceRange}
            selectedRating={minRating}
            openNow={openNow}
            onFilterChange={handleFilterChange}
          />
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0">
        {/* Controls */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <p className="text-warmgray-500 text-sm">
            <span className="font-semibold text-offblack">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'listing' : 'listings'}
            {filtered.length !== listings.length && ' (filtered)'}
          </p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-warmgray-500">Sort:</label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => handleSort(e.target.value)}
                className="text-sm border border-warmgray-200 rounded-lg px-3 py-1.5 bg-white text-offblack focus:outline-none focus:ring-2 focus:ring-rust"
              >
                <option value="rating">Highest rated</option>
                <option value="reviews">Most reviewed</option>
                <option value="name">A–Z</option>
                <option value="newest">Newest first</option>
              </select>
            </div>
            <div className="flex border border-warmgray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setView('grid')}
                aria-label="Grid view"
                className={`px-3 py-1.5 ${view === 'grid' ? 'bg-offblack text-cream' : 'bg-white text-warmgray-500 hover:bg-warmgray-50'}`}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="1" y="1" width="6" height="6" rx="1" fill="currentColor"/>
                  <rect x="9" y="1" width="6" height="6" rx="1" fill="currentColor"/>
                  <rect x="1" y="9" width="6" height="6" rx="1" fill="currentColor"/>
                  <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor"/>
                </svg>
              </button>
              <button
                onClick={() => setView('list')}
                aria-label="List view"
                className={`px-3 py-1.5 border-l border-warmgray-200 ${view === 'list' ? 'bg-offblack text-cream' : 'bg-white text-warmgray-500 hover:bg-warmgray-50'}`}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="1" y="2" width="14" height="2" rx="1" fill="currentColor"/>
                  <rect x="1" y="7" width="14" height="2" rx="1" fill="currentColor"/>
                  <rect x="1" y="12" width="14" height="2" rx="1" fill="currentColor"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Listings */}
        {paginated.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🔍</p>
            <h3 className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack mb-2">
              No listings match your filters
            </h3>
            <p className="text-warmgray-500 mb-6">Try removing some filters to see more results.</p>
            <button
              onClick={() => handleFilterChange({ neighborhoodSlug: '', priceRange: 0, minRating: 0, openNow: false })}
              className="bg-rust text-white px-6 py-2.5 rounded-lg font-medium hover:bg-rust-dark transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className={view === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
            : 'space-y-4'
          }>
            {paginated.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} view={view} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-2 rounded-lg border border-warmgray-200 text-sm font-medium text-offblack disabled:opacity-40 hover:bg-warmgray-50 disabled:cursor-not-allowed"
            >
              ← Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => Math.abs(p - currentPage) <= 2 || p === 1 || p === totalPages)
              .reduce<(number | '...')[]>((acc, p, i, arr) => {
                if (i > 0 && (p as number) - (arr[i - 1] as number) > 1) acc.push('...')
                acc.push(p)
                return acc
              }, [])
              .map((item, i) =>
                item === '...' ? (
                  <span key={`ellipsis-${i}`} className="px-2 text-warmgray-400">…</span>
                ) : (
                  <button
                    key={item}
                    onClick={() => goToPage(item as number)}
                    aria-current={currentPage === item ? 'page' : undefined}
                    className={`w-9 h-9 rounded-lg text-sm font-medium ${
                      currentPage === item
                        ? 'bg-rust text-white'
                        : 'border border-warmgray-200 text-offblack hover:bg-warmgray-50'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-2 rounded-lg border border-warmgray-200 text-sm font-medium text-offblack disabled:opacity-40 hover:bg-warmgray-50 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </nav>
        )}
      </div>
    </div>
  )
}
