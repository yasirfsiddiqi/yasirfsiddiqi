'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import type { Listing, Neighborhood } from '@/types'
import { searchListings } from '@/lib/search'
import ListingCard from './ListingCard'
import FilterSidebar, { FilterState } from './FilterSidebar'
import SearchBar from './SearchBar'
import { isOpenNow } from '@/lib/utils'

const PAGE_SIZE = 12

interface Props {
  allListings: Listing[]
  neighborhoods: Neighborhood[]
}

export default function SearchPageClient({ allListings, neighborhoods }: Props) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const query = searchParams.get('q') || ''
  const categoryFilter = searchParams.get('category') || ''
  const neighborhoodSlug = searchParams.get('neighborhood') || ''
  const priceRange = Number(searchParams.get('price') || 0)
  const minRating = Number(searchParams.get('rating') || 0)
  const openNow = searchParams.get('openNow') === 'true'
  const page = Math.max(1, Number(searchParams.get('page') || 1))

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

  const results = useMemo(() => {
    let r = query ? searchListings(allListings, query) : allListings
    if (categoryFilter) r = r.filter((l) => l.categorySlug === categoryFilter)
    if (neighborhoodSlug) r = r.filter((l) => l.neighborhoodSlug === neighborhoodSlug)
    if (priceRange) r = r.filter((l) => l.priceRange === priceRange)
    if (minRating) r = r.filter((l) => l.rating >= minRating)
    if (openNow) r = r.filter((l) => isOpenNow(l.hours) === true)
    return r
  }, [allListings, query, categoryFilter, neighborhoodSlug, priceRange, minRating, openNow])

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const paginated = results.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const goToPage = (p: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('page', String(p))
    router.push(`?${params.toString()}`, { scroll: true })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <SearchBar variant="compact" defaultValue={query} />
      </div>
      <div className="flex gap-8">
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

        <div className="flex-1 min-w-0">
          <div className="mb-6">
            {query ? (
              <h1 className="font-[family-name:var(--font-playfair-display)] text-2xl font-bold text-offblack">
                Results for <em className="text-rust not-italic">&ldquo;{query}&rdquo;</em>
                <span className="text-warmgray-400 text-base font-normal ml-3">
                  {results.length} {results.length === 1 ? 'listing' : 'listings'}
                </span>
              </h1>
            ) : (
              <h1 className="font-[family-name:var(--font-playfair-display)] text-2xl font-bold text-offblack">
                All listings
                <span className="text-warmgray-400 text-base font-normal ml-3">
                  {results.length} businesses
                </span>
              </h1>
            )}
          </div>

          {paginated.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🔍</p>
              <h2 className="font-[family-name:var(--font-playfair-display)] text-2xl font-bold text-offblack mb-3">
                {query ? `No results for "${query}"` : 'No listings match your filters'}
              </h2>
              <p className="text-warmgray-500 mb-8 max-w-md mx-auto">
                Try a different search term, browse by category, or remove some filters.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="/browse" className="bg-rust text-white px-6 py-2.5 rounded-lg font-medium hover:bg-rust-dark transition-colors">
                  Browse all categories
                </a>
                <a href="/neighborhoods" className="border border-warmgray-200 text-offblack px-6 py-2.5 rounded-lg font-medium hover:bg-warmgray-50 transition-colors">
                  Browse by neighborhood
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginated.map((listing) => (
                  <ListingCard key={listing.slug} listing={listing} />
                ))}
              </div>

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
                        <span key={`e-${i}`} className="px-2 text-warmgray-400">…</span>
                      ) : (
                        <button
                          key={item}
                          onClick={() => goToPage(item as number)}
                          aria-current={currentPage === item ? 'page' : undefined}
                          className={`w-9 h-9 rounded-lg text-sm font-medium ${currentPage === item ? 'bg-rust text-white' : 'border border-warmgray-200 text-offblack hover:bg-warmgray-50'}`}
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
            </>
          )}
        </div>
      </div>
    </div>
  )
}
