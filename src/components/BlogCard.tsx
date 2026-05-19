import Link from 'next/link'
import Image from 'next/image'
import { BlogPost, Author } from '@/types'
import { formatDateShort } from '@/lib/utils'

interface BlogCardProps {
  post: BlogPost
  authors: Author[]
  variant?: 'default' | 'featured'
}

export default function BlogCard({ post, authors, variant = 'default' }: BlogCardProps) {
  const author = authors.find((a) => a.id === post.authorId)
  const coverSrc = post.coverImage || `https://picsum.photos/seed/${post.slug}/1200/800`

  if (variant === 'featured') {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className="group relative flex flex-col md:flex-row overflow-hidden rounded-2xl bg-white border border-warmgray-200 hover:shadow-xl transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust"
      >
        <div className="relative md:w-1/2 aspect-[16/9] md:aspect-auto md:min-h-[320px] overflow-hidden bg-warmgray-100 flex-shrink-0">
          <Image
            src={coverSrc}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(min-width: 768px) 50vw, 100vw"
            priority
          />
        </div>
        <div className="flex flex-col justify-center p-8 md:p-10">
          <span className="inline-block mb-3 px-3 py-1 bg-rust/10 text-rust text-xs font-semibold rounded-full uppercase tracking-wide w-fit">
            {post.category}
          </span>
          <h2 className="font-[family-name:var(--font-playfair-display)] font-bold text-offblack text-2xl md:text-3xl leading-tight group-hover:text-rust transition-colors mb-3">
            {post.title}
          </h2>
          <p className="text-warmgray-500 text-base leading-relaxed mb-6 line-clamp-3">
            {post.excerpt}
          </p>
          <div className="flex items-center gap-3 mt-auto">
            {author && (
              <>
                <div className="w-8 h-8 rounded-full bg-rust flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {author.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-offblack leading-tight">{author.name}</p>
                  <p className="text-xs text-warmgray-500">{author.title}</p>
                </div>
                <span className="mx-2 text-warmgray-300">·</span>
              </>
            )}
            <p className="text-xs text-warmgray-500">{formatDateShort(post.publishDate)}</p>
            <span className="text-warmgray-300">·</span>
            <p className="text-xs text-warmgray-500">{post.readingTime} min read</p>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col bg-white rounded-xl border border-warmgray-200 overflow-hidden hover:shadow-lg transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-warmgray-100">
        <Image
          src={coverSrc}
          alt={post.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 bg-offblack/70 text-cream text-xs font-semibold rounded-full backdrop-blur-sm">
            {post.category}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-[family-name:var(--font-playfair-display)] font-bold text-offblack text-lg leading-snug group-hover:text-rust transition-colors mb-2 line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-warmgray-500 leading-relaxed line-clamp-3 mb-4 flex-1">
          {post.excerpt}
        </p>

        <div className="flex items-center gap-2 pt-3 border-t border-warmgray-100">
          {author && (
            <div className="w-7 h-7 rounded-full bg-rust flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {author.name.charAt(0)}
            </div>
          )}
          <div className="flex-1 min-w-0">
            {author && (
              <p className="text-xs font-medium text-offblack truncate">{author.name}</p>
            )}
            <p className="text-xs text-warmgray-500">
              {formatDateShort(post.publishDate)} · {post.readingTime} min read
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}
