import Link from 'next/link'
import { Mail } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'
import Input from '@/components/ui/Input'
import PasswordInput from '@/components/ui/PasswordInput'

export default function SignInPage() {
  return (
    <>
      <AuthHeader title="Welcome back" />

      <main className="mx-auto max-w-md px-6 py-8">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-xl font-bold text-accent-strong">
          g
        </span>

        <h2 className="mt-6 text-2xl font-bold text-ink">
          Good to see you again.
        </h2>
        <p className="mt-2 text-ink-muted">
          Sign in to pick up where you left off.
        </p>

        <div className="mt-8 flex flex-col gap-6">
          <div>
            <label htmlFor="email-or-phone" className="mb-2 block text-sm font-medium text-ink">
              Email or phone
            </label>
            <Input id="email-or-phone" icon={Mail} type="text" placeholder="amara@example.com" />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-ink">
              Password
            </label>
            <PasswordInput id="password" />
          </div>

          <p className="text-center text-sm text-ink-muted">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="font-semibold text-ink">
              Sign up instead
            </Link>
          </p>

          {/* Was previously a dead button — now actually goes to Home.
              Still no real backend auth check, so this doesn't verify
              the entered credentials against anything yet. */}
          <Link href="/home" className="btn-primary w-full">
            Sign in
          </Link>

          <Link
            href="/signin/reset-password"
            className="text-center text-sm font-semibold text-accent-strong"
          >
            Forgot password?
          </Link>
        </div>
      </main>
    </>
  )
}