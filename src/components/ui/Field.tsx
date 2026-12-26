import { ReactNode } from 'react'

type Props = {
  id: string
  label: string
  /** Shown under the field, and swapped for the error when there is one */
  hint?: string
  error?: string | null
  children: ReactNode
}

export default function Field({ id, label, hint, error, children }: Props) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold text-ink">
        {label}
      </label>
      {children}
      {(error || hint) && (
        <p
          id={`${id}-note`}
          role={error ? 'alert' : undefined}
          className={`mt-1.5 text-[15px] ${error ? 'text-red-700' : 'text-ink-muted'}`}
        >
          {error || hint}
        </p>
      )}
    </div>
  )
}
