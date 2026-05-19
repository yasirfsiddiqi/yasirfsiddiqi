import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { allListings, getListingBySlug, getSimilarListings } from '@/data/listings'
import { getCategoryBySlug } from '@/data/categories'
import { getNeighborhoodBySlug } from '@/data/neighborhoods'
import Breadcrumbs from '@/components/Breadcrumbs'
import StarRating from '@/components/StarRating'
import ReviewCard from '@/components/ReviewCard'
import ListingCard from '@/components/ListingCard'
import ImageGallery from '@/components/ImageGallery'
import OpenStatusBadge from '@/components/OpenStatusBadge'
import { priceRangeLabel, priceRangeDesc, formatDate } from '@/lib/utils'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return allListings.map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const listing = getListingBySlug(slug)
  if (!listing) return {}
  const category = getCategoryBySlug(listing.categorySlug)
  return {
    title: `${listing.name} — ${category?.name ?? listing.categorySlug} in Austin, TX`,
    description: listing.description.slice(0, 155) + '…',
    openGraph: {
      title: `${listing.name} | The Austin Index`,
      description: listing.description.slice(0, 200),
      images: listing.images[0] ? [{ url: listing.images[0], width: 800, height: 600 }] : [],
    },
  }
}

export default async function ListingPage({ params }: Props) {
  const { slug } = await params
  const listing = getListingBySlug(slug)
  if (!listing) notFound()

  const category = getCategoryBySlug(listing.categorySlug)
  const neighborhood = getNeighborhoodBySlug(listing.neighborhoodSlug)
  const similar = getSimilarListings(listing, 4)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: listing.name,
    description: listing.description.slice(0, 200),
    address: {
      '@type': 'PostalAddress',
      streetAddress: listing.address,
      addressLocality: 'Austin',
      addressRegion: 'TX',
      postalCode: listing.zip,
      addressCountry: 'US',
    },
    telephone: listing.phone,
    url: listing.website,
    image: listing.images[0],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: listing.rating,
      reviewCount: listing.reviewCount,
    },
  }

  const dayOrder = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <div className="bg-cream-dark border-b border-warmgray-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <Breadcrumbs
            items={[
              { label: 'Browse', href: '/browse' },
              { label: category?.name ?? listing.categorySlug, href: `/category/${listing.categorySlug}` },
              { label: listing.name },
            ]}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <Link
                  href={`/category/${listing.categorySlug}`}
                  className="inline-flex items-center gap-1 bg-cream-dark border border-warmgray-200 text-warmgray-600 text-xs font-medium px-3 py-1 rounded-full hover:border-rust hover:text-rust transition-colors"
                >
                  {category?.emoji} {category?.name ?? listing.categorySlug}
                </Link>
                {listing.verified && (
                  <span className="inline-flex items-center gap-1 bg-forest/10 text-forest text-xs font-medium px-3 py-1 rounded-full">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <circle cx="6" cy="6" r="5.5" fill="#2D5A27"/>
                      <path d="M3.5 6l2 2 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Verified
                  </span>
                )}
                {listing.claimed && (
                  <span className="bg-warmgray-100 text-warmgray-600 text-xs font-medium px-3 py-1 rounded-full">
                    Claimed
                  </span>
                )}
              </div>
              <h1 className="font-[family-name:var(--font-playfair-display)] text-3xl md:text-4xl font-bold text-offblack mb-3">
                {listing.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <StarRating rating={listing.rating} reviewCount={listing.reviewCount} size="md" />
                <span className="text-warmgray-400">·</span>
                <span className="text-warmgray-600 font-medium" title={priceRangeDesc(listing.priceRange)}>
                  {priceRangeLabel(listing.priceRange)}
                </span>
                <span className="text-warmgray-400">·</span>
                <span className="text-warmgray-600 text-sm">Est. {listing.established}</span>
                <span className="text-warmgray-400">·</span>
                <OpenStatusBadge hours={listing.hours} />
              </div>
              {listing.tags && listing.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {listing.tags.map((tag) => (
                    <span key={tag} className="bg-warmgray-100 text-warmgray-600 text-xs px-2.5 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Image Gallery */}
            {listing.images.length > 0 && (
              <ImageGallery images={listing.images} alt={listing.name} />
            )}

            {/* Description */}
            <div>
              <h2 className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack mb-4">
                About {listing.name}
              </h2>
              <div className="prose prose-stone max-w-none space-y-4">
                {listing.description.split('\n\n').map((para, i) => (
                  <p key={i} className="text-warmgray-700 leading-relaxed">{para}</p>
                ))}
              </div>
            </div>

            {/* Amenities */}
            {listing.amenities.length > 0 && (
              <div>
                <h2 className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack mb-4">
                  Features &amp; Amenities
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {listing.amenities.map((a) => (
                    <div key={a} className="flex items-center gap-2 text-sm text-warmgray-700">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <circle cx="8" cy="8" r="7" fill="#2D5A27" opacity="0.15"/>
                        <path d="M5 8l2.5 2.5L11 5.5" stroke="#2D5A27" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span className="capitalize">{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack">
                  Reviews ({listing.reviewCount.toLocaleString()})
                </h2>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-offblack">{listing.rating}</span>
                  <StarRating rating={listing.rating} size="sm" />
                </div>
              </div>

              {listing.reviews.length > 0 ? (
                <div className="space-y-4">
                  {listing.reviews.map((review) => (
                    <ReviewCard key={review.id} review={review} showOwnerResponse />
                  ))}
                  {listing.reviewCount > listing.reviews.length && (
                    <p className="text-sm text-warmgray-500 text-center pt-2">
                      Showing {listing.reviews.length} of {listing.reviewCount.toLocaleString()} reviews
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-warmgray-500 text-sm">No reviews yet.</p>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Contact card */}
            <div className="bg-white border border-warmgray-200 rounded-xl p-6 shadow-sm">
              <h2 className="font-[family-name:var(--font-playfair-display)] text-lg font-bold text-offblack mb-4">
                Contact &amp; Info
              </h2>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-warmgray-400 text-xs font-medium uppercase tracking-wide mb-0.5">Address</dt>
                  <dd className="text-offblack">
                    {listing.address}, Austin TX {listing.zip}
                    {neighborhood && (
                      <Link href={`/neighborhood/${neighborhood.slug}`} className="block text-rust hover:underline mt-0.5 text-xs">
                        {neighborhood.name} neighborhood →
                      </Link>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-warmgray-400 text-xs font-medium uppercase tracking-wide mb-0.5">Phone</dt>
                  <dd>
                    <a href={`tel:${listing.phone.replace(/\D/g, '')}`} className="text-rust hover:underline">
                      {listing.phone}
                    </a>
                  </dd>
                </div>
                {listing.website && (
                  <div>
                    <dt className="text-warmgray-400 text-xs font-medium uppercase tracking-wide mb-0.5">Website</dt>
                    <dd>
                      <a href={listing.website} target="_blank" rel="noopener noreferrer" className="text-rust hover:underline break-all">
                        {listing.website.replace(/^https?:\/\//, '')}
                      </a>
                    </dd>
                  </div>
                )}
                {listing.email && (
                  <div>
                    <dt className="text-warmgray-400 text-xs font-medium uppercase tracking-wide mb-0.5">Email</dt>
                    <dd>
                      <a href={`mailto:${listing.email}`} className="text-rust hover:underline break-all">
                        {listing.email}
                      </a>
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-warmgray-400 text-xs font-medium uppercase tracking-wide mb-0.5">Price range</dt>
                  <dd className="text-offblack">
                    {priceRangeLabel(listing.priceRange)} <span className="text-warmgray-500">· {priceRangeDesc(listing.priceRange)}</span>
                  </dd>
                </div>
              </dl>

              {listing.website && (
                <a
                  href={listing.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-rust text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-rust-dark transition-colors"
                >
                  Visit website
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M3 3h8v8M11 3L3 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </a>
              )}
            </div>

            {/* Hours */}
            <div className="bg-white border border-warmgray-200 rounded-xl p-6 shadow-sm">
              <h2 className="font-[family-name:var(--font-playfair-display)] text-lg font-bold text-offblack mb-4">
                Hours
              </h2>
              <dl className="space-y-1.5 text-sm">
                {Object.entries(listing.hours).map(([day, hours]) => (
                  <div key={day} className="flex justify-between">
                    <dt className="text-warmgray-500">{day}</dt>
                    <dd className={`font-medium ${hours === 'Closed' ? 'text-warmgray-400' : 'text-offblack'}`}>
                      {hours}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3 pt-3 border-t border-warmgray-100">
                <OpenStatusBadge hours={listing.hours} />
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-warmgray-100 rounded-xl overflow-hidden aspect-[4/3] flex items-center justify-center border border-warmgray-200">
              <div className="text-center p-4">
                <svg className="w-8 h-8 text-warmgray-400 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <p className="text-warmgray-500 text-sm">{listing.address}</p>
                <p className="text-warmgray-400 text-xs mt-1">Austin, TX {listing.zip}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(listing.address + ', Austin TX ' + listing.zip)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-rust text-xs font-medium hover:underline"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>

            {/* Report */}
            <div className="text-center">
              <Link href="/contact" className="text-xs text-warmgray-400 hover:text-warmgray-600 hover:underline">
                Report incorrect info
              </Link>
              {!listing.claimed && (
                <>
                  <span className="text-warmgray-300 mx-2">·</span>
                  <Link href="/submit" className="text-xs text-rust hover:underline font-medium">
                    Claim this listing
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>

        {/* Similar listings */}
        {similar.length > 0 && (
          <section className="mt-16 pt-12 border-t border-warmgray-200">
            <h2 className="font-[family-name:var(--font-playfair-display)] text-2xl font-bold text-offblack mb-6">
              Similar nearby
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similar.map((l) => (
                <ListingCard key={l.slug} listing={l} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
