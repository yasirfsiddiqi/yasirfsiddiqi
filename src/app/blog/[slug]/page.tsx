import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { blogPosts, getBlogPostBySlug } from '@/data/blog-posts'
import { authors, getAuthorById } from '@/data/authors'
import Breadcrumbs from '@/components/Breadcrumbs'
import BlogCard from '@/components/BlogCard'
import { formatDate } from '@/lib/utils'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) return {}
  const author = getAuthorById(post.authorId)
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishDate,
      authors: author ? [author.name] : [],
      images: [{ url: post.coverImage, width: 1200, height: 628 }],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) notFound()

  const author = getAuthorById(post.authorId)
  const related = blogPosts
    .filter((p) => p.slug !== slug && (p.category === post.category || p.tags.some((t) => post.tags.includes(t))))
    .slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    datePublished: post.publishDate,
    author: author ? { '@type': 'Person', name: author.name } : undefined,
    publisher: {
      '@type': 'Organization',
      name: 'The Austin Index',
      url: 'https://theaustinindex.com',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative bg-offblack h-64 md:h-96 overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority
          className="object-cover opacity-50"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-offblack/20 via-offblack/30 to-offblack/80" />
        <div className="relative max-w-4xl mx-auto px-4 h-full flex flex-col justify-end pb-10">
          <Breadcrumbs
            items={[{ label: 'Blog', href: '/blog' }, { label: post.category }]}
            light
          />
          <span className="inline-block mt-3 bg-rust/90 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide self-start">
            {post.category}
          </span>
          <h1 className="font-[family-name:var(--font-playfair-display)] text-cream text-3xl md:text-4xl font-bold leading-tight mt-3 max-w-3xl">
            {post.title}
          </h1>
        </div>
      </section>

      {/* Author + meta */}
      <div className="bg-cream-dark border-b border-warmgray-200">
        <div className="max-w-4xl mx-auto px-4 py-5 flex items-center justify-between flex-wrap gap-4">
          {author && (
            <div className="flex items-center gap-3">
              <Image
                src={author.avatar}
                alt={author.name}
                width={44}
                height={44}
                className="rounded-full"
              />
              <div>
                <p className="font-medium text-offblack text-sm">{author.name}</p>
                <p className="text-warmgray-500 text-xs">{author.title}</p>
              </div>
            </div>
          )}
          <div className="flex items-center gap-4 text-xs text-warmgray-500">
            <span>{formatDate(post.publishDate)}</span>
            <span>·</span>
            <span>{post.readingTime} min read</span>
            <span>·</span>
            <div className="flex gap-1.5">
              {post.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="bg-warmgray-100 px-2 py-0.5 rounded-full text-warmgray-600">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <p className="text-xl text-warmgray-700 leading-relaxed mb-8 font-medium">{post.excerpt}</p>
        <div
          className="prose prose-stone prose-lg max-w-none prose-headings:font-[family-name:var(--font-playfair-display)] prose-a:text-rust prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Author bio */}
        {author && (
          <div className="mt-16 pt-8 border-t border-warmgray-200">
            <div className="flex items-start gap-5">
              <Image
                src={author.avatar}
                alt={author.name}
                width={64}
                height={64}
                className="rounded-full flex-shrink-0"
              />
              <div>
                <p className="text-xs font-semibold text-warmgray-400 uppercase tracking-wide mb-1">About the author</p>
                <p className="font-[family-name:var(--font-playfair-display)] text-lg font-bold text-offblack">{author.name}</p>
                <p className="text-warmgray-500 text-xs mb-2">{author.title} · The Austin Index</p>
                <p className="text-warmgray-600 text-sm leading-relaxed">{author.bio}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="bg-warmgray-50 border-t border-warmgray-200">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <h2 className="font-[family-name:var(--font-playfair-display)] text-2xl font-bold text-offblack mb-6">
              More from the blog
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} authors={authors} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
