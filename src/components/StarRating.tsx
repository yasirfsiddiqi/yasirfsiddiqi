import { getStarArray } from '@/lib/utils'

interface StarRatingProps {
  rating: number
  reviewCount?: number
  size?: 'sm' | 'md' | 'lg'
  showCount?: boolean
}

const sizeMap = {
  sm: { star: 14, text: 'text-xs' },
  md: { star: 18, text: 'text-sm' },
  lg: { star: 22, text: 'text-base' },
}

function Star({ type, size }: { type: 'full' | 'half' | 'empty'; size: number }) {
  if (type === 'full') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="#F59E0B" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    )
  }
  if (type === 'half') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <linearGradient id="half-grad">
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#D6D3D1" />
          </linearGradient>
        </defs>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="url(#half-grad)" />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#D6D3D1" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

export default function StarRating({ rating, reviewCount, size = 'md', showCount = true }: StarRatingProps) {
  const stars = getStarArray(rating)
  const { star: starSize, text } = sizeMap[size]

  return (
    <div className="flex items-center gap-1" role="img" aria-label={`${rating} out of 5 stars${reviewCount ? `, ${reviewCount} reviews` : ''}`}>
      <div className="flex items-center gap-0.5">
        {stars.map((type, i) => (
          <Star key={i} type={type} size={starSize} />
        ))}
      </div>
      <span className={`font-semibold text-offblack ${text}`}>{rating.toFixed(1)}</span>
      {showCount && reviewCount !== undefined && (
        <span className={`text-warmgray-500 ${text}`}>({reviewCount.toLocaleString()})</span>
      )}
    </div>
  )
}
