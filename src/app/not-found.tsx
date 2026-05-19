import Link from 'next/link'
import { categories } from '@/data/categories'
import SearchBar from '@/components/SearchBar'

export default function NotFound() {
  const suggested = categories.slice(0, 6)
  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-cream-dark border border-warmgray-200 mb-8">
        <span className="text-3xl" aria-hidden="true">📍</span>
      </div>
      <h1 className="font-[family-name:var(--font-playfair-display)] text-4xl font-bold text-offblack mb-4">
        Page not found
      </h1>
      <p className="text-warmgray-500 text-lg mb-8 max-w-md mx-auto">
        This listing, article, or page doesn&apos;t exist — or may have moved. Try searching instead.
      </p>

      <div className="max-w-lg mx-auto mb-12">
        <SearchBar variant="compact" placeholder="Search the Austin Index…" />
      </div>

      <div className="mb-10">
        <p className="text-sm font-semibold text-warmgray-400 uppercase tracking-wider mb-4">
          Browse popular categories
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {suggested.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="inline-flex items-center gap-2 bg-white border border-warmgray-200 px-4 py-2 rounded-full text-sm font-medium text-offblack hover:border-rust hover:text-rust transition-colors"
            >
              <span aria-hidden="true">{cat.emoji}</span>
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 text-sm">
        <Link href="/" className="text-rust font-medium hover:underline">← Back to home</Link>
        <span className="text-warmgray-300">·</span>
        <Link href="/contact" className="text-warmgray-500 hover:underline">Report a broken link</Link>
      </div>
    </div>
  )
}
