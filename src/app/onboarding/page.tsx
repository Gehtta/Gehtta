'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Shuffle } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'
import Field from '@/components/ui/Field'
import Input from '@/components/ui/Input'
import { newTopicSet } from '@/data/talk-topics'
import { ageOf, getJourney, startJourney, updateJourney, useReady } from '@/lib/journey'

const NAMES = {
  woman: ['Lila', 'Zuri', 'Ife', 'Nala', 'Sade', 'Imani', 'Amani', 'Kaya', 'Teni', 'Ayo', 'Safi', 'Noor'],
  man: ['Kofi', 'Jabari', 'Tayo', 'Zane', 'Bayo', 'Idris', 'Kito', 'Femi', 'Omari', 'Dayo', 'Sefu', 'Ade'],
}

const pickName = (who: 'woman' | 'man', not?: string) => {
  const others = NAMES[who].filter((name) => name !== not)
  return others[Math.floor(Math.random() * others.length)]
}

export default function AboutYouPage() {
  return (
    <>
      <AuthHeader title="About you" step={1} />
      {/* The form starts from what this browser already knows */}
      {useReady() && <AboutYouForm />}
    </>
  )
}

function AboutYouForm() {
  const router = useRouter()
  const [me] = useState(getJourney)
  const [who, setWho] = useState(me.who)
  const [secretName, setSecretName] = useState(() => me.secretName || pickName(me.who))
  const [typedOwnName, setTypedOwnName] = useState(false)
  const [errors, setErrors] = useState<Record<string, string | undefined>>({})

  const chooseWho = (next: 'woman' | 'man') => {
    setWho(next)
    if (!typedOwnName && next !== who) setSecretName(pickName(next))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const text = (name: string) => String(form.get(name)).trim()
    const dateOfBirth = text('birth')
    const age = ageOf({ ...me, dateOfBirth })

    const found = {
      secretName: secretName.trim().length >= 2 ? undefined : 'Pick a name with at least 2 letters.',
      birth: !dateOfBirth || !(age < 110)
        ? 'Add your date of birth.'
        : age < 18
          ? 'You need to be 18 or over to join Gehtta.'
          : undefined,
      work: text('work') ? undefined : 'Tell us what you do. Studying counts too.',
      city: text('city') ? undefined : 'Add your city, so we can show evenings near you.',
    }
    setErrors(found)
    if (Object.values(found).some(Boolean)) return

    if (!me.started) startJourney({})
    updateJourney({
      who,
      secretName: secretName.trim(),
      dateOfBirth,
      work: text('work'),
      city: text('city'),
      topicSet: newTopicSet(),
    })
    router.push('/onboarding/quiz/1')
  }

  return (
    <main className="mx-auto max-w-md px-6 py-6">
      <form onSubmit={handleSubmit} onChange={() => setErrors({})} noValidate className="flex flex-col gap-5">
        <div role="group" aria-label="I am" className="grid grid-cols-2 gap-3">
          {(['woman', 'man'] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => chooseWho(option)}
              aria-pressed={who === option}
              className={`min-h-14 rounded-md border-2 font-bold transition-colors ${
                who === option ? 'border-accent-strong bg-accent-soft' : 'border-accent-mid bg-white'
              }`}
            >
              I&apos;m a {option}
            </button>
          ))}
        </div>

        <Field
          id="secret-name"
          label="Your secret name"
          hint="This is all people see. Keep it, type your own or tap for another."
          error={errors.secretName}
        >
          <div className="flex gap-2.5">
            <Input
              id="secret-name"
              value={secretName}
              maxLength={30}
              autoComplete="off"
              onChange={(e) => {
                setSecretName(e.target.value)
                setTypedOwnName(true)
              }}
            />
            <button
              type="button"
              onClick={() => {
                setSecretName(pickName(who, secretName))
                setTypedOwnName(false)
              }}
              aria-label="Suggest another name"
              className="flex w-14 shrink-0 items-center justify-center rounded-md bg-accent-primary"
            >
              <Shuffle size={20} />
            </button>
          </div>
        </Field>

        <Field id="birth" label="Date of birth" hint="Others only see your age." error={errors.birth}>
          <Input id="birth" name="birth" type="date" autoComplete="bday" defaultValue={me.started ? me.dateOfBirth : ''} />
        </Field>

        <Field id="work" label="What do you do?" error={errors.work}>
          <Input id="work" name="work" autoComplete="organization-title" placeholder="Architect" defaultValue={me.started ? me.work : ''} />
        </Field>

        <Field id="city" label="City" error={errors.city}>
          <Input id="city" name="city" autoComplete="address-level2" defaultValue={me.city} />
        </Field>

        <button type="submit" className="btn-primary mt-2 w-full">
          Continue
        </button>
      </form>
    </main>
  )
}
