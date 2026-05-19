import { isOpenNow } from '@/lib/utils'

interface OpenStatusBadgeProps {
  hours: Record<string, string>
}

function getNextEvent(hours: Record<string, string>): string | null {
  if (!hours || Object.keys(hours).length === 0) return null

  const now = new Date()
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const todayName = dayNames[now.getDay()]

  let todayHours: string | null = null
  for (const [key, val] of Object.entries(hours)) {
    if (key === 'Daily' || key === 'Mon–Sun' || key.includes(todayName)) {
      todayHours = val
      break
    }
  }

  if (!todayHours || todayHours === 'Closed') return null

  const match = todayHours.match(/(\d+)(?::(\d+))?(am|pm)?–(\d+)(?::(\d+))?(am|pm)?/i)
  if (!match) return null

  const formatHour = (h: string, m: string | undefined, period: string | undefined): string => {
    const hour = parseInt(h)
    const min = m && parseInt(m) !== 0 ? `:${m}` : ''
    const p = period?.toLowerCase() ?? ''
    return `${hour}${min}${p}`
  }

  const open = isOpenNow(hours)
  if (open === true) return `closes ${formatHour(match[4], match[5], match[6])}`
  if (open === false) return `opens ${formatHour(match[1], match[2], match[3])}`
  return null
}

export default function OpenStatusBadge({ hours }: OpenStatusBadgeProps) {
  const open = isOpenNow(hours)
  const nextEvent = getNextEvent(hours)

  if (open === null) return null

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1 rounded-full ${
        open
          ? 'bg-forest/10 text-forest'
          : 'bg-red-50 text-red-600'
      }`}
      aria-label={open ? `Open now${nextEvent ? `, ${nextEvent}` : ''}` : `Closed${nextEvent ? `, ${nextEvent}` : ''}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${open ? 'bg-forest' : 'bg-red-500'}`}
        aria-hidden="true"
      />
      {open ? 'Open now' : 'Closed'}
      {nextEvent && (
        <span className="font-normal opacity-80">· {nextEvent}</span>
      )}
    </span>
  )
}
