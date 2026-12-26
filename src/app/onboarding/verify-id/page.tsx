import { ShieldCheck } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'
import VerificationForm from '@/components/onboarding/VerificationForm'

export default function VerifyIdPage() {
  return (
    <>
      <AuthHeader title="Check your NIN" backHref="/events/ready" />

      <main className="mx-auto max-w-md px-6 py-6">
        <div className="flex items-start gap-3 rounded-lg bg-accent-soft p-5">
          <ShieldCheck size={24} className="mt-0.5 shrink-0 text-accent-strong" />
          <div>
            <h2 className="text-xl font-bold">This is only to verify you</h2>
            <p className="mt-1">
              We don&apos;t show anyone your full name or anything else from
              your NIN. Your picture stays hidden too, until you choose to
              show it.
            </p>
          </div>
        </div>

        <VerificationForm />
      </main>
    </>
  )
}
