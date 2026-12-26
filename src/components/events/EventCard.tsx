'use client'

import Link from 'next/link'
import Logo from '@/components/ui/Logo'
import { useJourney } from '@/lib/journey'

const badgeColorClasses = {
  soft: 'bg-accent-soft',
  mid: 'bg-accent-mid',
  primary: 'bg-accent-primary',
}

type EventCardProps = {
  id: string
  name: string
  subtitle: string
  detail?: string
  seatsLeftMale?: number
  seatsLeftFemale?: number
  actionLabel: string
  badgeColor?: 'soft' | 'mid' | 'primary'
  /** When provided, the action button runs this instead of linking to
   * /events/{id} — used for "Join" actions that need to decide between
   * the waiting room and the rating session based on timing. */
  onAction?: () => void
}

export default function EventCard({
  id,
  name,
  subtitle,
  detail,
  seatsLeftMale,
  seatsLeftFemale,
  actionLabel,
  badgeColor = 'soft',
  onAction,
}: EventCardProps) {
  const { who } = useJourney()
  const seatsText =
    detail ??
    (seatsLeftMale !== undefined && seatsLeftFemale !== undefined
      ? who === 'woman'
        ? `${seatsLeftFemale} places left for women`
        : `${seatsLeftMale} places left for men`
      : null)

  const actionClass =
    actionLabel === 'Join' ||
    actionLabel === 'Enter' || actionLabel === 'Start'
      ? 'shrink-0 rounded-pill bg-accent-primary px-5 py-3 text-sm font-semibold text-ink shadow-glow'
      : 'shrink-0 rounded-pill border border-accent-mid px-5 py-3 text-sm font-semibold text-ink hover:bg-accent-soft'

  return (
    <div className="flex items-center gap-3 rounded-lg border border-accent-mid bg-white p-4">
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${badgeColorClasses[badgeColor]}`}
      >
        <Logo variant="icon" height={26} bare />
      </span>

      <div className="min-w-0 flex-1">
        <p className="font-semibold text-ink">{name}</p>
        <p className="mt-0.5 text-sm text-ink-muted">{subtitle}</p>
        {seatsText && (
          <p className="mt-0.5 text-sm text-ink-muted">{seatsText}</p>
        )}
      </div>

      {onAction ? (
        <button type="button" onClick={onAction} className={actionClass}>
          {actionLabel}
        </button>
      ) : (
        <Link href={`/events/${id}`} className={actionClass}>
          {actionLabel}
        </Link>
      )}
    </div>
  )
}