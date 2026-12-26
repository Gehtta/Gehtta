import Link from 'next/link'
import { ArrowLeft, Menu } from 'lucide-react'

const SETUP_STEPS = 2

type AuthHeaderProps = {
  title: string
  /** Renders a back arrow that links here, e.g. backHref="/events" */
  backHref?: string
  /** Which part of setting up this is, out of 2. Shows real progress. */
  step?: number
  /** Renders a hamburger button that calls this, typically to open Sidebar */
  onMenuClick?: () => void
}

export default function AuthHeader({
  title,
  backHref,
  onMenuClick,
  step,
}: AuthHeaderProps) {
  return (
    <div className="app-header flex items-center justify-between gap-4 border-b border-accent-mid/30 px-6 py-5">
      <div className="flex items-center gap-3">
        {backHref && (
          <Link href={backHref} aria-label="Go back" className="-m-3 p-3">
            <ArrowLeft size={20} className="text-ink" />
          </Link>
        )}
        {onMenuClick && (
          <button type="button" onClick={onMenuClick} aria-label="Open menu" className="-m-3 p-3">
            <Menu size={20} className="text-ink" />
          </button>
        )}
        <h1 className="text-xl font-bold text-ink">{title}</h1>
      </div>

      {step && (
        <div className="shrink-0 text-right">
          <p className="text-sm font-semibold text-ink-muted">
            Step {step} of {SETUP_STEPS}
          </p>
          <div aria-hidden="true" className="mt-1.5 flex justify-end gap-1">
            {Array.from({ length: SETUP_STEPS }, (_, i) => (
              <span
                key={i}
                className={`h-1.5 w-7 rounded-pill ${i < step ? 'bg-accent-strong' : 'bg-accent-mid'}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
