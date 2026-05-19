import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { neighborhoods } from '@/data/neighborhoods'
import { allListings } from '@/data/listings'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Austin Neighborhoods — Browse Local Businesses by Area',
  description: 'Explore local businesses by Austin neighborhood — East Austin, Hyde Park, South Congress, Mueller, Barton Hills, and more.',
}

export default function NeighborhoodsPage() {
  return (
    <>
      <div className="bg-cream-dark border-b border-warmgray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Breadcrumbs items={[{ label: 'Neighborhoods' }]} />
          <h1 className="font-[family-name:var(--font-playfair-display)] text-4xl font-bold text-offblack mt-3">
            Austin neighborhoods
          </h1>
          <p className="text-warmgray-500 mt-2">
            Every corner of Austin, organized by neighborhood. Discover what makes each area distinct.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {neighborhoods.map((n) => {
            const count = allListings.filter((l) => l.neighborhoodSlug === n.slug).length
            return (
              <Link
                key={n.slug}
                href={`/neighborhood/${n.slug}`}
                className="group block rounded-xl overflow-hidden border border-warmgray-200 bg-white hover:shadow-md hover:border-warmgray-300 transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={n.image}
                    alt={n.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-offblack/60 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <span className="bg-cream/90 text-offblack text-xs font-medium px-2 py-0.5 rounded-full">
                      {n.zipCodes[0]}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h2 className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack group-hover:text-rust transition-colors mb-1">
                    {n.name}
                  </h2>
                  <p className="text-warmgray-500 text-sm line-clamp-2 mb-3">
                    {n.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-warmgray-400">
                      {count > 0 ? `${count} listings` : 'Explore'}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {n.highlights.slice(0, 2).map((h) => (
                        <span key={h} className="text-xs bg-warmgray-100 text-warmgray-600 px-2 py-0.5 rounded-full">
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </>
  )
}
