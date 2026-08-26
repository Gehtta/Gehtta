'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Utensils, Home as HomeIcon, ShieldAlert } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'
import FeedbackModal from '@/components/matches/FeedbackModal'

export default function DateSafetyPage() {
  const router = useRouter()
  const [sharing, setSharing] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)

  // Real browser permission request — genuinely asks for location access.
  // Continuous background tracking while the phone is locked isn't
  // realistic in a pure web app though; that needs a native app
  // capability, this only gets a one-time location read.
  const handleShareLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Location sharing is not supported in this browser.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      () => {
        setSharing(true)
        setLocationError(null)
      },
      () => setLocationError('Location permission was denied.')
    )
  }

  const handleEmergency = () => {
    alert(
      'This would alert your trusted contact and Gehtta safety team in a real implementation — no backend wired up for that yet.'
    )
  }

  return (
    <>
      <AuthHeader title="You're on your way" backHref="/matches" />

      {/* Placeholder for a real map (Google Maps API per the PRD) */}
      <div className="relative h-[45vh] w-full bg-gradient-to-b from-accent-soft to-accent-mid">
        <Utensils size={22} className="absolute right-8 top-8 text-accent-primary" />
        <HomeIcon size={22} className="absolute bottom-16 left-10 text-accent-primary" />
        <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-primary shadow-glow" />
      </div>

      <main className="mx-auto max-w-md px-6 py-6">
        {sharing ? (
          <div className="rounded-lg bg-white p-4 text-center text-sm text-ink shadow-soft">
            Sharing your live location with a trusted contact
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={handleShareLocation}
              className="btn-secondary w-full"
            >
              Share my live location
            </button>
            {locationError && (
              <p className="mt-2 text-sm text-red-500">{locationError}</p>
            )}
          </>
        )}

        <button
          type="button"
          onClick={handleEmergency}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-pill bg-red-100 px-6 py-3 text-sm font-semibold text-red-600"
        >
          <ShieldAlert size={18} />
          Emergency — tap for help
        </button>

        {/* Demo-only trigger — a real version would show this
            automatically once the date's scheduled time has passed */}
        <button
          type="button"
          onClick={() => setShowFeedback(true)}
          className="mt-8 w-full text-center text-sm text-ink-muted underline"
        >
          Preview: date has ended, give feedback
        </button>
      </main>

      {showFeedback && (
        <FeedbackModal
          onClose={() => setShowFeedback(false)}
          onSubmit={() => router.push('/matches')}
        />
      )}
    </>
  )
}