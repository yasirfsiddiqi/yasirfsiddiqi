import type { Metadata } from 'next'
import { blogPosts } from '@/data/blog-posts'
import { authors } from '@/data/authors'
import BlogCard from '@/components/BlogCard'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Blog — Local Guides, Best-Of Lists & Austin Stories',
  description: 'Neighborhood guides, best-of lists, and local stories from The Austin Index editorial team.',
}

const CATEGORIES = ['All', 'Food & Drink', 'Neighborhoods', 'Shopping', 'Wellness', 'City Life', 'Best-Of Lists']

export default function BlogPage() {
  const sorted = [...blogPosts].sort((a, b) => b.publishDate.localeCompare(a.publishDate))
  const featured = sorted[0]
  const rest = sorted.slice(1)

  return (
    <>
      <div className="bg-cream-dark border-b border-warmgray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Breadcrumbs items={[{ label: 'Blog' }]} />
          <h1 className="font-[family-name:var(--font-playfair-display)] text-4xl md:text-5xl font-bold text-offblack mt-3">
            Local knowledge
          </h1>
          <p className="text-warmgray-500 mt-2 max-w-2xl">
            Neighborhood guides, best-of lists, and stories from Austin's independent scene.
            Written by locals, for locals.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <span
              key={cat}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border cursor-default select-none ${
                cat === 'All'
                  ? 'bg-offblack text-cream border-offblack'
                  : 'bg-white text-warmgray-600 border-warmgray-200 hover:border-rust hover:text-rust'
              }`}
            >
              {cat}
            </span>
          ))}
        </div>

        {sorted.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-warmgray-400 text-lg">No posts yet. Check back soon.</p>
          </div>
        ) : (
          <>
            {/* Featured */}
            {featured && (
              <div className="mb-12">
                <BlogCard post={featured} authors={authors} variant="featured" />
              </div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post) => (
                <BlogCard key={post.slug} post={post} authors={authors} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}
