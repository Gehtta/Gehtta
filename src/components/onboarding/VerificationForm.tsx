'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Camera, CheckCircle2 } from 'lucide-react'
import Input from '@/components/ui/Input'

const MAX_FILE_MB = 8

export default function VerificationForm() {
  const router = useRouter()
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
    if (nin.length !== 11) return setError('Your NIN has 11 digits.')
    if (!slip) return setError('Add a photo of your NIN slip.')
    if (!agreed) return setError('Please agree to the check to continue.')

    // Sign-up isn't connected to the backend yet, so there is no account to
    // verify. Once it is, this sends { nin, slipPhoto, consent } to
    // POST /api/users/me/id-verification and shows its answer.
    router.push('/onboarding/voice-intro')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
      <div>
        <label htmlFor="nin" className="mb-2 block text-sm font-medium text-ink">
          Your NIN
        </label>
        <Input
          id="nin"
          inputMode="numeric"
          autoComplete="off"
          placeholder="11 digits"
          value={nin}
          onChange={(e) => setNin(e.target.value.replace(/\D/g, '').slice(0, 11))}
        />
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-ink">Photo of your NIN slip</p>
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

      <label className="flex items-start gap-3 text-sm text-ink">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0"
        />
        <span>
          I agree that Gehtta may read this slip once to check my name, date of
          birth and NIN. The photo and the number are not saved.
        </span>
      </label>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <button type="submit" className="btn-primary w-full">
        Check my NIN
      </button>
    </form>
  )
}
