'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Camera, CheckCircle2 } from 'lucide-react'
import Field from '@/components/ui/Field'
import Input from '@/components/ui/Input'
import { findEvent } from '@/data/events'
import { continueJoining, getJourney, updateJourney } from '@/lib/journey'

const MAX_FILE_MB = 8

export default function VerificationForm() {
  const router = useRouter()
  const [realName, setRealName] = useState('')
  const [nin, setNin] = useState('')
  const [slip, setSlip] = useState<File | null>(null)
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File | undefined) => {
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please choose a JPG or PNG photo of your slip.')
      return
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setError(`That photo is too large. The limit is ${MAX_FILE_MB} MB.`)
      return
    }
    setSlip(file)
    setError(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (realName.trim().split(/\s+/).length < 2) {
      return setError('Type your first name and surname, as they are on the slip.')
    }
    if (nin.length !== 11) return setError('Your NIN has 11 digits.')
    if (!slip) return setError('Add a photo of your NIN slip.')
    if (!agreed) return setError('Please agree to the check to continue.')

    // Not connected yet, so nothing here leaves the phone. Once it is, this
    // saves the real name with PATCH /api/users/me, then sends { nin,
    // slipPhoto, consent } to POST /api/users/me/id-verification and shows
    // its answer.
    updateJourney({ nin: true })
    const { joining } = getJourney()
    router.push(continueJoining(joining, Boolean(findEvent(joining)?.price)))
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
      <Field id="real-name" label="Your name on the slip" hint="First name and surname. Only used for this check.">
        <Input
          id="real-name"
          autoComplete="name"
          placeholder="Amara Okonkwo"
          aria-describedby="real-name-note"
          value={realName}
          onChange={(e) => setRealName(e.target.value)}
        />
      </Field>

      <Field id="nin" label="Your NIN">
        <Input
          id="nin"
          inputMode="numeric"
          autoComplete="off"
          placeholder="11 digits"
          value={nin}
          onChange={(e) => setNin(e.target.value.replace(/\D/g, '').slice(0, 11))}
        />
      </Field>

      <div>
        <p className="mb-2 font-semibold text-ink">Photo of your NIN slip</p>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex w-full flex-col items-center rounded-lg border-2 border-dashed border-accent-mid px-6 py-8 text-center transition-colors hover:bg-accent-soft"
        >
          {slip ? (
            <CheckCircle2 size={28} className="text-green-600" />
          ) : (
            <Camera size={28} className="text-accent-strong" />
          )}
          <span className="mt-3 font-semibold text-ink">
            {slip ? 'Slip added. Tap to change it' : 'Take or choose a photo'}
          </span>
          <span className="mt-1 max-w-full text-sm text-ink-muted break-words">
            {slip ? slip.name : 'Lay it flat, in good light, with all the text showing'}
          </span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          aria-label="Photo of your NIN slip"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>

      <label className="flex items-start gap-3 text-ink">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-0.5 h-6 w-6 shrink-0 accent-accent-strong"
        />
        <span>
          I agree that Gehtta can read this slip to check my name, date of
          birth and NIN, and keep a record that I passed. The slip photo and
          the number itself aren&apos;t kept.
        </span>
      </label>

      {error && (
        <p role="alert" className="font-semibold text-red-700">
          {error}
        </p>
      )}

      <button type="submit" className="btn-primary w-full">
        Check my NIN
      </button>
    </form>
  )
}
