'use client'

import { useId, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock, Pencil } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'

export default function ProfileDetailsPage() {
  const router = useRouter()
  const [secretName, setSecretName] = useState('Lila')
  const [profession, setProfession] = useState('Architect')
  const [city, setCity] = useState('Lagos')

  const handleSave = () => {
    // No backend to persist this to yet
    router.push('/you')
  }

  return (
    <>
      <AuthHeader title="Profile details" backHref="/you" />

      <main className="mx-auto max-w-md px-6 py-8">
        <div className="flex items-start gap-3 rounded-md bg-accent-soft p-4">
          <Lock size={16} className="mt-0.5 shrink-0 text-accent-strong" />
          <p className="text-sm text-ink">
            Your real name and contact details are private account
            information, not profile fields.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <FieldRow label="Secret name" value={secretName} onChange={setSecretName} />
          {/* Comes from the date of birth on the NIN, so it can't be edited */}
          <div className="rounded-lg border border-accent-mid bg-white p-4">
            <p className="text-sm text-ink-muted">Age</p>
            <p className="font-semibold text-ink">29</p>
            <p className="mt-1 text-sm text-ink-muted">From the date of birth on your NIN.</p>
          </div>
          <FieldRow label="Profession" value={profession} onChange={setProfession} />
          <FieldRow label="City" value={city} onChange={setCity} />
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="btn-primary mt-10 w-full"
        >
          Save profile details
        </button>
      </main>
    </>
  )
}

function FieldRow({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  const id = useId()

  return (
    <div className="relative rounded-lg border border-accent-mid bg-white px-4 pb-3 pt-2">
      <label htmlFor={id} className="text-sm text-ink-muted">{label}</label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full border-none bg-transparent p-0 text-base font-bold text-ink outline-none"
      />
      <Pencil size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-accent-strong" />
    </div>
  )
}
