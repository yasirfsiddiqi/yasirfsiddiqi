import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { categories, getCategoryBySlug } from '@/data/categories'
import { neighborhoods } from '@/data/neighborhoods'
import { getListingsByCategory } from '@/data/listings'
import Breadcrumbs from '@/components/Breadcrumbs'
import { Suspense } from 'react'
import CategoryPageClient from '@/components/CategoryPageClient'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) return {}
  return {
    title: `${category.name} in Austin, TX`,
    description: `Browse ${category.name.toLowerCase()} in Austin. ${category.description}`,
    openGraph: {
      title: `${category.name} in Austin, TX | The Austin Index`,
      description: category.description,
      images: [{ url: category.image, width: 800, height: 600 }],
    },
  }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) notFound()

  const listings = getListingsByCategory(slug)

  return (
    <>
      {/* Hero */}
      <section className="relative bg-offblack h-48 md:h-64 overflow-hidden">
        <Image
          src={category.image}
          alt={category.name}
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-offblack/20 to-offblack/70" />
        <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-end pb-8">
          <Breadcrumbs
            items={[
              { label: 'Browse', href: '/browse' },
              { label: category.name },
            ]}
            light
          />
          <div className="flex items-center gap-3 mt-3">
            <span className="text-4xl" aria-hidden="true">{category.emoji}</span>
            <div>
              <h1 className="font-[family-name:var(--font-playfair-display)] text-cream text-3xl md:text-4xl font-bold">
                {category.name}
              </h1>
              <p className="text-warmgray-300 text-sm mt-1">
                {listings.length} {listings.length === 1 ? 'listing' : 'listings'} in Austin
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Description */}
      <div className="bg-cream-dark border-b border-warmgray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <p className="text-warmgray-600 text-sm max-w-3xl">{category.description}</p>
        </div>
      </div>

      {/* Listings */}
      <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-16 text-center text-warmgray-400">Loading listings…</div>}>
        <CategoryPageClient
          listings={listings}
          category={category}
          neighborhoods={neighborhoods}
        />
      </Suspense>
    </>
  )
}
