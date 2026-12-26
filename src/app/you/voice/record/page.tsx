'use client'

import { useRouter } from 'next/navigation'
import AuthHeader from '@/components/auth/AuthHeader'
import VoiceRecorder from '@/components/onboarding/VoiceRecorder'
import { updateJourney } from '@/lib/journey'

export default function ReRecordVoicePage() {
  const router = useRouter()

  return (
    <>
      <AuthHeader title="Record a new intro" backHref="/you/voice" />

      <main className="mx-auto max-w-md px-6 py-6">
        <p className="mb-5 text-ink-muted">
          Your old one stays until you choose to use the new one.
        </p>
        <VoiceRecorder
          onUse={(seconds) => {
            updateJourney({ voiceSeconds: seconds })
            router.push('/you/voice')
          }}
        />
      </main>
    </>
  )
}
