'use client'

import { useRouter } from 'next/navigation'
import AuthHeader from '@/components/auth/AuthHeader'
import VoiceRecorder from '@/components/onboarding/VoiceRecorder'
import { findEvent } from '@/data/events'
import { continueJoining, getJourney, updateJourney } from '@/lib/journey'

export default function VoiceIntroPage() {
  const router = useRouter()

  const handleUse = (seconds: number) => {
    updateJourney({ voiceSeconds: seconds })
    const { joining } = getJourney()
    router.push(continueJoining(joining, Boolean(findEvent(joining)?.price)))
  }

  return (
    <>
      <AuthHeader title="Record your voice" backHref="/events/ready" />

      <main className="mx-auto max-w-md px-6 py-6">
        <h2 className="text-3xl font-bold leading-tight text-ink">
          Say it like you&apos;d tell a friend.
        </h2>
        <p className="mb-5 mt-2 text-ink-muted">
          Pick something to talk about. Just don&apos;t say your name.
        </p>
        <VoiceRecorder onUse={handleUse} />
      </main>
    </>
  )
}
