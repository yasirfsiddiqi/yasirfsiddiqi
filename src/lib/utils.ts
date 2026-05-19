export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter((x): x is string => typeof x === 'string' && x.length > 0).join(' ')
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export function formatPhone(phone: string): string {
  return phone
}

export function priceRangeLabel(range: 1 | 2 | 3): string {
  return range === 1 ? '$' : range === 2 ? '$$' : '$$$'
}

export function priceRangeDesc(range: 1 | 2 | 3): string {
  return range === 1
    ? 'Budget-friendly'
    : range === 2
    ? 'Moderately priced'
    : 'Higher-end'
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatDateShort(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function timeAgo(dateStr: string): string {
  const now = new Date()
  const then = new Date(dateStr)
  const diffMs = now.getTime() - then.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays < 1) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`
  return `${Math.floor(diffDays / 365)} years ago`
}

export function readingTime(content: string): number {
  const words = content.split(/\s+/).length
  return Math.max(1, Math.ceil(words / 200))
}

export function isOpenNow(hours: Record<string, string>): boolean | null {
  if (!hours || Object.keys(hours).length === 0) return null

  const now = new Date()
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const todayName = dayNames[now.getDay()]
  const currentHour = now.getHours()
  const currentMin = now.getMinutes()
  const currentTime = currentHour * 60 + currentMin

  // Find today's hours
  let todayHours: string | null = null
  for (const [key, val] of Object.entries(hours)) {
    if (
      key === 'Daily' ||
      key === 'Mon–Sun' ||
      key.includes(todayName)
    ) {
      todayHours = val
      break
    }
  }

  if (!todayHours || todayHours === 'Closed') return false

  const match = todayHours.match(/(\d+)(?::(\d+))?(am|pm)?–(\d+)(?::(\d+))?(am|pm)?/i)
  if (!match) return null

  const parseTime = (h: string, m: string | undefined, period: string | undefined): number => {
    let hour = parseInt(h)
    const min = m ? parseInt(m) : 0
    if (period?.toLowerCase() === 'pm' && hour !== 12) hour += 12
    if (period?.toLowerCase() === 'am' && hour === 12) hour = 0
    return hour * 60 + min
  }

  const open = parseTime(match[1], match[2], match[3])
  const close = parseTime(match[4], match[5], match[6])

  return currentTime >= open && currentTime < close
}

export function getStarArray(rating: number): ('full' | 'half' | 'empty')[] {
  const stars: ('full' | 'half' | 'empty')[] = []
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push('full')
    else if (rating >= i - 0.5) stars.push('half')
    else stars.push('empty')
  }
  return stars
}
