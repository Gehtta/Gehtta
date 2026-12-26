'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { MapPin, PhoneCall } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'
import { people } from '@/data/people'
import { useJourney } from '@/lib/journey'
import FeedbackModal from '@/components/matches/FeedbackModal'


export default function DateSafetyPage() {
  const router = useRouter()
  const me = useJourney()
  // Example plan until real reservations are connected
  const PLAN = {
    person: people[me.who].calling.name,
    place: me.restaurant,
    when: 'Wednesday, 7:30 PM',
  }
  const [shared, setShared] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)

  // Reads the location once, then opens the phone's own share sheet (or
  // WhatsApp) with a map link, so it goes to someone she picks herself.
  // Updating it live all evening needs the backend, and isn't built yet.
  const handleShareLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('This browser can\'t read your location.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        setLocationError(null)
        const url = `https://maps.google.com/?q=${coords.latitude},${coords.longitude}`
        const text = `I'm on a date at ${PLAN.place}, ${PLAN.when}. This is where I am right now:`
        if (navigator.share) {
          try {
            await navigator.share({ text, url })
            setShared(true)
          } catch {
            // She closed the share sheet without sending, so nothing was shared
          }
          return
        }
        window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, '_blank', 'noopener')
        setShared(true)
      },
      () =>
        setLocationError(
          'We couldn\'t read your location. Allow location for this site in your browser, then try again.'
        )
    )
  }

  return (
    <>
      <AuthHeader title="Date day" backHref="/matches" />

      <main className="mx-auto max-w-md px-6 py-6">
        <div className="rounded-lg bg-accent-mid p-6">
          <p className="text-ink-muted">Dinner with {PLAN.person}</p>
          <h2 className="mt-1 text-3xl font-bold text-ink">{PLAN.place}</h2>
          <p className="mt-2 text-lg text-ink">{PLAN.when}</p>
        </div>

        <h3 className="mt-8 text-lg font-bold text-ink">
          Tell someone where you are
        </h3>
        <p className="mt-1 text-ink-muted">
          Sends a map link of where you are now to a friend you choose.
        </p>
        <button
          type="button"
          onClick={handleShareLocation}
          className="btn-primary mt-4 w-full"
        >
          <MapPin size={18} />
          {shared ? 'Send it again' : 'Send my location to a friend'}
        </button>
        {locationError && (
          <p role="alert" className="mt-3 text-red-700">
            {locationError}
          </p>
        )}

        <div className="mt-8 rounded-lg bg-red-50 p-5">
          <h3 className="text-lg font-bold text-ink">In danger right now?</h3>
          <p className="mt-1 text-ink">
            This calls Nigeria&apos;s emergency line from your phone.
          </p>
          <a
            href="tel:112"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-pill bg-red-700 px-6 py-4 text-lg font-bold text-white"
          >
            <PhoneCall size={20} />
            Call 112
          </a>
        </div>

        <button
          type="button"
          onClick={() => setShowFeedback(true)}
          className="btn-secondary mt-8 w-full"
        >
          Our date is over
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