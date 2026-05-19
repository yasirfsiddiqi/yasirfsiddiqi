import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { neighborhoods, getNeighborhoodBySlug } from '@/data/neighborhoods'
import { categories } from '@/data/categories'
import { allListings, getListingsByNeighborhood } from '@/data/listings'
import Breadcrumbs from '@/components/Breadcrumbs'
import ListingCard from '@/components/ListingCard'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return neighborhoods.map((n) => ({ slug: n.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const neighborhood = getNeighborhoodBySlug(slug)
  if (!neighborhood) return {}
  return {
    title: `${neighborhood.name}, Austin TX — Local Businesses`,
    description: neighborhood.description,
  }
}

export default async function NeighborhoodPage({ params }: Props) {
  const { slug } = await params
  const neighborhood = getNeighborhoodBySlug(slug)
  if (!neighborhood) notFound()

  const listings = getListingsByNeighborhood(slug)

  // Group by category
  const byCategory = categories
    .map((cat) => ({
      category: cat,
      listings: listings.filter((l) => l.categorySlug === cat.slug),
    }))
    .filter((g) => g.listings.length > 0)

  return (
    <>
      {/* Hero */}
      <section className="relative bg-offblack h-56 md:h-80 overflow-hidden">
        <Image
          src={neighborhood.image}
          alt={neighborhood.name}
          fill
          priority
          className="object-cover opacity-50"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-offblack/70" />
        <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-end pb-8">
          <Breadcrumbs
            items={[
              { label: 'Neighborhoods', href: '/neighborhoods' },
              { label: neighborhood.name },
            ]}
            light
          />
          <h1 className="font-[family-name:var(--font-playfair-display)] text-cream text-4xl md:text-5xl font-bold mt-3">
            {neighborhood.name}
          </h1>
          <p className="text-warmgray-300 text-sm mt-2">
            {listings.length} businesses · Austin, TX {neighborhood.zipCodes.join(', ')}
          </p>
        </div>
      </section>

      {/* Intro */}
      <div className="bg-cream-dark border-b border-warmgray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <p className="text-warmgray-700 leading-relaxed text-base">{neighborhood.description}</p>
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-playfair-display)] text-sm font-bold text-offblack uppercase tracking-widest mb-3">
                Neighborhood highlights
              </h2>
              <ul className="space-y-2">
                {neighborhood.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-warmgray-600">
                    <svg className="w-4 h-4 text-rust flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 16 16">
                      <circle cx="8" cy="8" r="7" fill="#C4622D" opacity="0.15"/>
                      <path d="M5 8l2.5 2.5L11 5.5" stroke="#C4622D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Listings by category */}
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
        {byCategory.length > 0 ? (
          byCategory.map(({ category, listings: catListings }) => (
            <section key={category.slug}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-[family-name:var(--font-playfair-display)] text-2xl font-bold text-offblack flex items-center gap-2">
                  <span>{category.emoji}</span> {category.name}
                </h2>
                {catListings.length > 4 && (
                  <Link
                    href={`/category/${category.slug}?neighborhood=${slug}`}
                    className="text-sm font-medium text-rust hover:underline"
                  >
                    See all {catListings.length} →
                  </Link>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {catListings.slice(0, 4).map((listing) => (
                  <ListingCard key={listing.slug} listing={listing} />
                ))}
              </div>
            </section>
          ))
        ) : (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">📍</p>
            <h3 className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack mb-2">
              No listings yet in {neighborhood.name}
            </h3>
            <p className="text-warmgray-500 mb-6">Know a great local business? Help us grow the index.</p>
            <Link href="/submit" className="bg-rust text-white px-6 py-2.5 rounded-lg font-medium hover:bg-rust-dark transition-colors">
              Submit a listing
            </Link>
          </div>
        )}
      </div>

      {/* Other neighborhoods */}
      <section className="bg-warmgray-50 border-t border-warmgray-200">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="font-[family-name:var(--font-playfair-display)] text-2xl font-bold text-offblack mb-6">
            Explore other neighborhoods
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {neighborhoods
              .filter((n) => n.slug !== slug)
              .slice(0, 8)
              .map((n) => (
                <Link
                  key={n.slug}
                  href={`/neighborhood/${n.slug}`}
                  className="block p-3 rounded-lg border border-warmgray-200 bg-white hover:border-rust hover:shadow-sm transition-all text-sm font-medium text-offblack hover:text-rust"
                >
                  {n.name}
                  <span className="block text-xs text-warmgray-400 font-normal mt-0.5">
                    {allListings.filter((l) => l.neighborhoodSlug === n.slug).length} listings
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  )
}
