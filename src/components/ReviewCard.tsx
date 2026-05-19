import { Review } from '@/types'
import { formatDate } from '@/lib/utils'
import StarRating from './StarRating'

interface ReviewCardProps {
  review: Review
  showOwnerResponse?: boolean
}

function AvatarInitial({ name }: { name: string }) {
  const initial = name.trim().charAt(0).toUpperCase()
  return (
    <div
      className="w-9 h-9 rounded-full bg-rust flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
      aria-hidden="true"
    >
      {initial}
    </div>
  )
}

export default function ReviewCard({ review, showOwnerResponse = true }: ReviewCardProps) {
  return (
    <article className="bg-white rounded-xl border border-warmgray-200 p-5">
      <div className="flex items-start gap-3 mb-3">
        <AvatarInitial name={review.author} />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-offblack text-sm leading-tight">{review.author}</p>
          <p className="text-xs text-warmgray-500 mt-0.5">{formatDate(review.date)}</p>
        </div>
        <StarRating rating={review.rating} size="sm" showCount={false} />
      </div>

      <p className="text-sm text-offblack leading-relaxed">{review.content}</p>

      {showOwnerResponse && review.ownerResponse && (
        <div className="mt-4 rounded-lg bg-warmgray-50 border border-warmgray-200 p-4">
          <p className="text-xs font-semibold text-forest uppercase tracking-wide mb-1.5">
            Owner&apos;s Response
          </p>
          <p className="text-sm text-warmgray-700 leading-relaxed">{review.ownerResponse}</p>
        </div>
      )}
    </article>
  )
}
