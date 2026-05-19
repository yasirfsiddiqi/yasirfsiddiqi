import Link from 'next/link'
import Image from 'next/image'
import { Listing } from '@/types'
import { priceRangeLabel, isOpenNow } from '@/lib/utils'
import StarRating from './StarRating'

interface ListingCardProps {
  listing: Listing
  view?: 'grid' | 'list'
}

function VerifiedBadge() {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-forest" title="Verified business">
      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
        <circle cx="6.5" cy="6.5" r="6" fill="#2D5A27" />
        <path d="M4 6.5l2 2 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Verified
    </span>
  )
}

function OpenIndicator({ hours }: { hours: Record<string, string> }) {
  const open = isOpenNow(hours)
  if (open === null) return null
  return (
    <span className={`text-xs font-medium ${open ? 'text-forest' : 'text-red-600'}`}>
      {open ? '● Open now' : '● Closed'}
    </span>
  )
}

export default function ListingCard({ listing, view = 'grid' }: ListingCardProps) {
  const coverImage = listing.images?.[0] ?? `https://picsum.photos/seed/${listing.slug}/800/600`

  if (view === 'list') {
    return (
      <Link
        href={`/listing/${listing.slug}`}
        className="group flex gap-4 bg-white rounded-xl border border-warmgray-200 p-3 hover:shadow-md transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust"
      >
        <div className="relative flex-shrink-0 w-32 h-24 rounded-lg overflow-hidden">
          <Image src={coverImage} alt={listing.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="128px" />
        </div>
        <div className="flex-1 min-w-0 py-1">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-[family-name:var(--font-playfair-display)] font-bold text-offblack text-base leading-tight group-hover:text-rust transition-colors line-clamp-1">
              {listing.name}
            </h3>
            <span className="text-sm font-medium text-warmgray-500 flex-shrink-0">{priceRangeLabel(listing.priceRange)}</span>
          </div>
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-xs text-warmgray-500 capitalize">{listing.neighborhoodSlug.replace(/-/g, ' ')}</span>
            {listing.verified && <VerifiedBadge />}
            <OpenIndicator hours={listing.hours} />
          </div>
          <StarRating rating={listing.rating} reviewCount={listing.reviewCount} size="sm" />
          <p className="mt-1 text-xs text-warmgray-500 line-clamp-2">{listing.description}</p>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={`/listing/${listing.slug}`}
      className="group flex flex-col bg-white rounded-xl border border-warmgray-200 overflow-hidden hover:shadow-lg transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-warmgray-100">
        <Image
          src={coverImage}
          alt={listing.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        {/* Category pill */}
        <div className="absolute top-2 left-2">
          <span className="px-2 py-0.5 bg-offblack/70 text-cream text-xs font-medium rounded-full backdrop-blur-sm capitalize">
            {listing.categorySlug.replace(/-/g, ' ')}
          </span>
        </div>
        {/* Price range */}
        <div className="absolute top-2 right-2">
          <span className="px-2 py-0.5 bg-white/90 text-offblack text-xs font-semibold rounded-full">
            {priceRangeLabel(listing.priceRange)}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 flex flex-col p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-[family-name:var(--font-playfair-display)] font-bold text-offblack text-lg leading-tight group-hover:text-rust transition-colors line-clamp-2">
            {listing.name}
          </h3>
        </div>

        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <span className="text-xs text-warmgray-500 capitalize">
            {listing.neighborhoodSlug.replace(/-/g, ' ')}
          </span>
          {listing.established && (
            <span className="text-xs text-warmgray-400">· Est. {listing.established}</span>
          )}
        </div>

        <div className="mb-2">
          <StarRating rating={listing.rating} reviewCount={listing.reviewCount} size="sm" />
        </div>

        <p className="text-sm text-warmgray-500 line-clamp-2 mb-3 flex-1">{listing.description}</p>

        <div className="flex items-center justify-between pt-2 border-t border-warmgray-100">
          <div className="flex items-center gap-2">
            {listing.verified && <VerifiedBadge />}
          </div>
          <OpenIndicator hours={listing.hours} />
        </div>
      </div>
    </Link>
  )
}
