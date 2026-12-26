'use client'

import { useId, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock, Pencil } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'
import { ageOf, getJourney, updateJourney, useReady } from '@/lib/journey'

export default function ProfileDetailsPage() {
  return (
    <>
      <AuthHeader title="Profile details" backHref="/you" />
      {useReady() && <ProfileForm />}
    </>
  )
}

function ProfileForm() {
  const router = useRouter()
  const [me] = useState(getJourney)
  const [secretName, setSecretName] = useState(me.secretName)
  const [work, setWork] = useState(me.work)
  const [city, setCity] = useState(me.city)

  const handleSave = () => {
    // Not connected yet. This becomes PATCH /api/users/me.
    updateJourney({
      secretName: secretName.trim() || me.secretName,
      work: work.trim() || me.work,
      city: city.trim() || me.city,
    })
    router.push('/you')
  }

  return (
    <main className="mx-auto max-w-md px-6 py-8">
      <div className="flex items-start gap-3 rounded-md bg-accent-soft p-4">
        <Lock size={16} className="mt-0.5 shrink-0 text-accent-strong" />
        <p className="text-sm text-ink">
          Your full name, your NIN and your contact details are never shown to anyone, so they
          aren&apos;t on this page.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <FieldRow label="Secret name" value={secretName} onChange={setSecretName} />
        {/* Comes from the date of birth on the NIN, so it can't be edited */}
        <div className="rounded-lg border border-accent-mid bg-white p-4">
          <p className="text-sm text-ink-muted">Age</p>
          <p className="font-semibold text-ink">{ageOf(me)}</p>
          <p className="mt-1 text-sm text-ink-muted">
            From your date of birth, which has to match your NIN.
          </p>
        </div>
        <FieldRow label="What you do" value={work} onChange={setWork} />
        <FieldRow label="City" value={city} onChange={setCity} />
      </div>

      <button type="button" onClick={handleSave} className="btn-primary mt-10 w-full">
        Save profile details
      </button>
    </main>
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
      <label htmlFor={id} className="text-sm text-ink-muted">
        {label}
      </label>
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
