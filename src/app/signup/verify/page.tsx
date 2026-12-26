'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AuthHeader from '@/components/auth/AuthHeader'
import OtpInput from '@/components/ui/OtpInput'
import ResendCountdown from '@/components/ui/ResendCountdown'
import { useJourney } from '@/lib/journey'

export default function VerifyAccountPage() {
  const router = useRouter()
  const { email } = useJourney()

  return (
    <>
      <AuthHeader title="Check your email" backHref="/signup" />

      <main className="mx-auto max-w-md px-6 py-8">
        <h2 className="text-3xl font-bold leading-tight text-ink">
          Enter the 6-digit code
        </h2>
        <p className="mt-2 text-ink-muted">
          Sent to <strong className="break-words text-ink">{email}</strong>.{' '}
          <Link href="/signup" className="py-2 font-bold text-accent-strong underline underline-offset-4">
            Wrong email?
          </Link>
        </p>

        <div className="mt-7">
          {/* Not connected yet, so any six digits work. This becomes
              POST /api/auth/verify-otp. */}
          <OtpInput onComplete={() => router.push('/onboarding')} />
        </div>

        <p className="mb-4 mt-6 text-ink-muted">
          No button to press. When the last digit is in, you move on.
        </p>
        <ResendCountdown seconds={24} />
      </main>
    </>
  )
}
