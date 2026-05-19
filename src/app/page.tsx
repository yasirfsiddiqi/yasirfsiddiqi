import Link from 'next/link'
import Image from 'next/image'
import { categories } from '@/data/categories'
import { neighborhoods } from '@/data/neighborhoods'
import { blogPosts } from '@/data/blog-posts'
import { authors } from '@/data/authors'
import { allListings, getFeaturedListings, getNewlyAddedListings, getMostReviewedListings } from '@/data/listings'
import SearchBar from '@/components/SearchBar'
import CategoryCard from '@/components/CategoryCard'
import ListingCard from '@/components/ListingCard'
import BlogCard from '@/components/BlogCard'

export default function HomePage() {
  const featured = getFeaturedListings(8)
  const newlyAdded = getNewlyAddedListings(8)
  const mostReviewed = getMostReviewedListings(4)
  const recentPosts = [...blogPosts].sort((a, b) => b.publishDate.localeCompare(a.publishDate)).slice(0, 3)
  const featuredCategories = categories.slice(0, 8)
  const featuredNeighborhoods = neighborhoods.slice(0, 6)

  return (
    <>
      {/* HERO */}
      <section className="relative bg-offblack overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://picsum.photos/seed/austin-skyline-hero/1600/900"
            alt="Austin, Texas skyline"
            fill
            priority
            className="object-cover opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-offblack/60 via-offblack/40 to-offblack/80" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 py-20 md:py-32 text-center">
          <div className="inline-block bg-rust/20 border border-rust/40 text-rust text-xs font-medium px-3 py-1 rounded-full mb-6 tracking-wide uppercase">
            Austin, Texas
          </div>
          <h1 className="font-[family-name:var(--font-playfair-display)] text-cream text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4">
            The Austin Index
          </h1>
          <p className="text-warmgray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Every neighborhood. Every hidden gem. The complete guide to local businesses
            across all 12 Austin neighborhoods — since&nbsp;2019.
          </p>
          <div className="max-w-2xl mx-auto">
            <SearchBar variant="hero" placeholder="Search restaurants, coffee shops, auto repair..." />
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm text-warmgray-400">
            <span><strong className="text-cream">4,847</strong> verified businesses</span>
            <span className="hidden sm:inline text-warmgray-600">·</span>
            <span><strong className="text-cream">92,000+</strong> reader reviews</span>
            <span className="hidden sm:inline text-warmgray-600">·</span>
            <span><strong className="text-cream">18</strong> categories</span>
            <span className="hidden sm:inline text-warmgray-600">·</span>
            <span><strong className="text-cream">12</strong> neighborhoods</span>
          </div>
        </div>
      </section>

      {/* BROWSE BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-rust text-xs font-semibold uppercase tracking-widest mb-2">Browse</p>
            <h2 className="font-[family-name:var(--font-playfair-display)] text-3xl md:text-4xl font-bold text-offblack">
              Every category, covered.
            </h2>
          </div>
          <Link href="/browse" className="text-sm font-medium text-rust hover:underline flex items-center gap-1">
            All 18 categories
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredCategories.map((cat) => (
            <CategoryCard
              key={cat.slug}
              category={cat}
              listingCount={allListings.filter((l) => l.categorySlug === cat.slug).length}
            />
          ))}
        </div>
      </section>

      {/* MOST REVIEWED */}
      {mostReviewed.length > 0 && (
        <section className="bg-warmgray-50 border-y border-warmgray-200">
          <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="mb-8">
              <p className="text-rust text-xs font-semibold uppercase tracking-widest mb-2">Community picks</p>
              <h2 className="font-[family-name:var(--font-playfair-display)] text-3xl md:text-4xl font-bold text-offblack">
                Most reviewed this month
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mostReviewed.map((listing) => (
                <ListingCard key={listing.slug} listing={listing} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NEWLY ADDED */}
      {newlyAdded.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-rust text-xs font-semibold uppercase tracking-widest mb-2">Fresh finds</p>
              <h2 className="font-[family-name:var(--font-playfair-display)] text-3xl md:text-4xl font-bold text-offblack">
                Newly added
              </h2>
            </div>
            <Link href="/browse" className="text-sm font-medium text-rust hover:underline flex items-center gap-1">
              Browse all
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {newlyAdded.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </div>
        </section>
      )}

      {/* BROWSE BY NEIGHBORHOOD */}
      <section className="bg-offblack">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-rust text-xs font-semibold uppercase tracking-widest mb-2">Explore Austin</p>
              <h2 className="font-[family-name:var(--font-playfair-display)] text-3xl md:text-4xl font-bold text-cream">
                Browse by neighborhood
              </h2>
            </div>
            <Link href="/neighborhoods" className="text-sm font-medium text-rust hover:underline flex items-center gap-1">
              All 12 neighborhoods
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredNeighborhoods.map((n) => {
              const count = allListings.filter((l) => l.neighborhoodSlug === n.slug).length
              return (
                <Link
                  key={n.slug}
                  href={`/neighborhood/${n.slug}`}
                  className="group relative rounded-xl overflow-hidden aspect-[4/3] block"
                >
                  <Image
                    src={n.image}
                    alt={n.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-offblack/80 via-offblack/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-[family-name:var(--font-playfair-display)] text-cream text-xl font-bold mb-1">
                      {n.name}
                    </h3>
                    <p className="text-warmgray-300 text-sm">
                      {count > 0 ? `${count} businesses` : 'Explore listings'}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* FROM THE BLOG */}
      {recentPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-rust text-xs font-semibold uppercase tracking-widest mb-2">Local knowledge</p>
              <h2 className="font-[family-name:var(--font-playfair-display)] text-3xl md:text-4xl font-bold text-offblack">
                From the blog
              </h2>
            </div>
            <Link href="/blog" className="text-sm font-medium text-rust hover:underline flex items-center gap-1">
              All articles
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentPosts.map((post, i) => (
              <BlogCard key={post.slug} post={post} authors={authors} variant={i === 0 ? 'featured' : 'default'} />
            ))}
          </div>
        </section>
      )}

      {/* TRUST STRIP */}
      <section className="bg-cream-dark border-t border-warmgray-200">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '4,847', label: 'Verified businesses' },
              { num: '92K+', label: 'Reader reviews' },
              { num: '12', label: 'Neighborhoods covered' },
              { num: '2019', label: 'Serving Austin since' },
            ].map(({ num, label }) => (
              <div key={label}>
                <div className="font-[family-name:var(--font-playfair-display)] text-3xl font-bold text-offblack mb-1">
                  {num}
                </div>
                <div className="text-warmgray-500 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUSTIN FAVORITES (top-rated list view) */}
      {featured.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="mb-8">
            <p className="text-rust text-xs font-semibold uppercase tracking-widest mb-2">Highly rated</p>
            <h2 className="font-[family-name:var(--font-playfair-display)] text-3xl md:text-4xl font-bold text-offblack">
              Austin favorites
            </h2>
          </div>
          <div className="space-y-4">
            {featured.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} view="list" />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
