'use client'

import { useState, useEffect } from 'react'
import { Neighborhood } from '@/types'

export interface FilterState {
  neighborhoodSlug: string
  priceRange: number
  minRating: number
  openNow: boolean
}

interface FilterSidebarProps {
  neighborhoods: Neighborhood[]
  selectedNeighborhood?: string
  selectedPriceRange?: number
  selectedRating?: number
  openNow?: boolean
  onFilterChange: (filters: FilterState) => void
}

const PRICE_OPTIONS = [
  { label: '$', value: 1 },
  { label: '$$', value: 2 },
  { label: '$$$', value: 3 },
]

const RATING_OPTIONS = [
  { label: '3+ stars', value: 3 },
  { label: '4+ stars', value: 4 },
  { label: '4.5+ stars', value: 4.5 },
]

export default function FilterSidebar({
  neighborhoods,
  selectedNeighborhood = '',
  selectedPriceRange = 0,
  selectedRating = 0,
  openNow = false,
  onFilterChange,
}: FilterSidebarProps) {
  const [neighborhood, setNeighborhood] = useState(selectedNeighborhood)
  const [priceRange, setPriceRange] = useState(selectedPriceRange)
  const [minRating, setMinRating] = useState(selectedRating)
  const [isOpenNow, setIsOpenNow] = useState(openNow)

  useEffect(() => {
    onFilterChange({ neighborhoodSlug: neighborhood, priceRange, minRating, openNow: isOpenNow })
  }, [neighborhood, priceRange, minRating, isOpenNow]) // eslint-disable-line react-hooks/exhaustive-deps

  const clearAll = () => {
    setNeighborhood('')
    setPriceRange(0)
    setMinRating(0)
    setIsOpenNow(false)
  }

  const hasFilters = neighborhood || priceRange || minRating || isOpenNow

  return (
    <aside className="bg-white rounded-xl border border-warmgray-200 p-5 space-y-6 sticky top-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-[family-name:var(--font-playfair-display)] font-bold text-offblack text-lg">
          Filters
        </h2>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="text-xs text-rust hover:text-rust-dark font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust rounded"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Open Now */}
      <div>
        <label className="flex items-center gap-3 cursor-pointer group">
          <div className="relative">
            <input
              type="checkbox"
              checked={isOpenNow}
              onChange={(e) => setIsOpenNow(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-10 h-5 rounded-full bg-warmgray-200 peer-checked:bg-forest transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-forest peer-focus-visible:ring-offset-1" />
            <div className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
          </div>
          <span className="text-sm font-medium text-offblack">Open now</span>
        </label>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-xs font-semibold text-warmgray-500 uppercase tracking-widest mb-3">
          Price Range
        </h3>
        <div className="flex gap-2">
          {PRICE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setPriceRange(priceRange === opt.value ? 0 : opt.value)}
              className={`flex-1 py-1.5 text-sm font-semibold rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust ${
                priceRange === opt.value
                  ? 'bg-rust text-white border-rust'
                  : 'bg-white text-warmgray-600 border-warmgray-200 hover:border-rust hover:text-rust'
              }`}
              aria-pressed={priceRange === opt.value}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Minimum Rating */}
      <div>
        <h3 className="text-xs font-semibold text-warmgray-500 uppercase tracking-widest mb-3">
          Minimum Rating
        </h3>
        <div className="space-y-2">
          {RATING_OPTIONS.map((opt) => (
            <label key={opt.value} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="radio"
                name="min-rating"
                checked={minRating === opt.value}
                onChange={() => setMinRating(minRating === opt.value ? 0 : opt.value)}
                className="w-4 h-4 accent-rust focus-visible:ring-2 focus-visible:ring-rust"
              />
              <span className="text-sm text-offblack group-hover:text-rust transition-colors">
                {opt.label}
              </span>
              <span className="ml-auto text-amber-500 text-xs">{'★'.repeat(Math.floor(opt.value))}{opt.value % 1 ? '½' : ''}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Neighborhood */}
      <div>
        <h3 className="text-xs font-semibold text-warmgray-500 uppercase tracking-widest mb-3">
          Neighborhood
        </h3>
        <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
          {neighborhoods.map((n) => (
            <label key={n.slug} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={neighborhood === n.slug}
                onChange={() => setNeighborhood(neighborhood === n.slug ? '' : n.slug)}
                className="w-4 h-4 rounded accent-rust focus-visible:ring-2 focus-visible:ring-rust"
              />
              <span className="text-sm text-offblack group-hover:text-rust transition-colors flex-1">
                {n.name}
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  )
}
