'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Mail } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'
import Field from '@/components/ui/Field'
import Input from '@/components/ui/Input'
import PasswordInput from '@/components/ui/PasswordInput'
import { startJourney } from '@/lib/journey'

export default function SignUpPage() {
  const router = useRouter()
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const email = String(form.get('email')).trim()
    const found = {
      email: /^\S+@\S+\.\S+$/.test(email) ? undefined : 'Check your email address. It should look like amara@example.com.',
      password: String(form.get('password')).length >= 8 ? undefined : 'Use at least 8 characters.',
    }
    setErrors(found)
    if (found.email || found.password) return

    // Not connected yet. This becomes POST /api/auth/signup.
    startJourney({ email })
    router.push('/signup/verify')
  }

  return (
    <>
      <AuthHeader title="Create your account" />

      <main className="mx-auto max-w-md px-6 py-8">
        <h2 className="text-3xl font-bold leading-tight text-ink">
          Meet people at your own pace.
        </h2>
        <p className="mt-2 text-ink-muted">
          Your face and contact details stay private.
        </p>

        <form onSubmit={handleSubmit} onChange={() => setErrors({})} noValidate className="mt-7 flex flex-col gap-5">
          <Field id="email" label="Email" error={errors.email}>
            <Input
              id="email"
              name="email"
              icon={Mail}
              type="email"
              autoComplete="email"
              placeholder="amara@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-note' : undefined}
            />
          </Field>

          <Field id="password" label="Create a password" hint="At least 8 characters" error={errors.password}>
            <PasswordInput
              id="password"
              name="password"
              autoComplete="new-password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby="password-note"
            />
          </Field>

          <button type="submit" className="btn-primary mt-1 w-full">
            Continue
          </button>
        </form>

        <p className="mt-6 text-center">
          Already a member?{' '}
          <Link href="/signin" className="py-2 font-bold underline underline-offset-4">
            Sign in
          </Link>
        </p>
      </main>
    </>
  )
}
