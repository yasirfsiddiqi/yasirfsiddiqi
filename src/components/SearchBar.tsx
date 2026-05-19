'use client'

import { useState, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'

interface SearchBarProps {
  placeholder?: string
  defaultValue?: string
  onSearch?: (q: string) => void
  variant?: 'hero' | 'compact'
}

const CATEGORIES = [
  { label: 'All Categories', value: '' },
  { label: 'Restaurants', value: 'restaurants' },
  { label: 'Coffee Shops', value: 'coffee-shops' },
  { label: 'Bars & Nightlife', value: 'bars-nightlife' },
  { label: 'Shopping', value: 'shopping' },
  { label: 'Health & Wellness', value: 'health-wellness' },
  { label: 'Arts & Culture', value: 'arts-culture' },
  { label: 'Services', value: 'services' },
]

export default function SearchBar({
  placeholder,
  defaultValue = '',
  onSearch,
  variant = 'compact',
}: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue)
  const [category, setCategory] = useState('')
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const submit = useCallback(() => {
    const q = query.trim()
    if (onSearch) {
      onSearch(q)
    } else {
      const params = new URLSearchParams()
      if (q) params.set('q', q)
      if (category) params.set('category', category)
      router.push(`/search?${params.toString()}`)
    }
  }, [query, category, onSearch, router])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') submit()
    if (e.key === 'Escape') {
      setQuery('')
      inputRef.current?.blur()
    }
  }

  if (variant === 'hero') {
    return (
      <div className="w-full max-w-3xl mx-auto">
        <div className="flex flex-col sm:flex-row items-stretch gap-0 bg-white rounded-2xl shadow-2xl border border-warmgray-200 overflow-hidden">
          {/* Category select */}
          <div className="relative sm:w-52 flex-shrink-0 border-b sm:border-b-0 sm:border-r border-warmgray-200">
            <label htmlFor="search-category" className="sr-only">Category</label>
            <select
              id="search-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-full px-4 py-4 text-sm text-offblack bg-transparent appearance-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-rust"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 text-warmgray-400 pointer-events-none" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 6l4 4 4-4" />
            </svg>
          </div>

          {/* Search input */}
          <div className="flex-1 relative">
            <label htmlFor="search-hero" className="sr-only">Search businesses</label>
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-warmgray-400" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="7.5" cy="7.5" r="5.5" />
              <path d="M11.5 11.5L16 16" />
            </svg>
            <input
              ref={inputRef}
              id="search-hero"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder ?? 'Tacos, coffee, barbershops…'}
              className="w-full h-full px-4 py-4 pl-11 text-base text-offblack placeholder:text-warmgray-400 bg-transparent focus-visible:outline-none"
            />
          </div>

          {/* Location label */}
          <div className="hidden sm:flex items-center gap-1.5 px-4 border-l border-warmgray-200 text-sm text-warmgray-500 flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 1C5.07 1 3.5 2.57 3.5 4.5c0 2.625 3.5 7.5 3.5 7.5s3.5-4.875 3.5-7.5C10.5 2.57 8.93 1 7 1z" />
              <circle cx="7" cy="4.5" r="1" />
            </svg>
            Austin, TX
          </div>

          {/* Submit button */}
          <button
            onClick={submit}
            className="px-6 py-4 bg-rust text-white font-semibold text-sm hover:bg-rust-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust focus-visible:ring-offset-2 flex-shrink-0"
            aria-label="Search"
          >
            Search
          </button>
        </div>
      </div>
    )
  }

  // compact variant
  return (
    <div className="relative flex items-center">
      <label htmlFor="search-compact" className="sr-only">Search</label>
      <svg className="absolute left-3 text-warmgray-400 pointer-events-none" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="6.5" cy="6.5" r="4.5" />
        <path d="M10 10l3.5 3.5" />
      </svg>
      <input
        ref={inputRef}
        id="search-compact"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder ?? 'Search businesses…'}
        className="w-full pl-9 pr-4 py-2 text-sm text-offblack bg-white border border-warmgray-200 rounded-full placeholder:text-warmgray-400 hover:border-warmgray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust transition-colors"
      />
      {query && (
        <button
          onClick={() => { setQuery(''); inputRef.current?.focus() }}
          className="absolute right-3 text-warmgray-400 hover:text-warmgray-600 focus-visible:outline-none"
          aria-label="Clear search"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M3 3l8 8M11 3l-8 8" />
          </svg>
        </button>
      )}
    </div>
  )
}
