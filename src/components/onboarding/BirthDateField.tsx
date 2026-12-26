'use client'

import { useState } from 'react'
import Input from '@/components/ui/Input'

/** The NIN check compares this date with the slip, so a birthday, not an age. */
export default function BirthDateField() {
  const [tooYoung, setTooYoung] = useState(false)

  const handleChange = (value: string) => {
    const latest = new Date()
    latest.setFullYear(latest.getFullYear() - 18)
    setTooYoung(value !== '' && new Date(value) > latest)
  }

  return (
    <>
      <label htmlFor="date-of-birth" className="mb-2 block text-sm font-medium text-ink">
        Date of birth
      </label>
      <Input
        id="date-of-birth"
        type="date"
        autoComplete="bday"
        aria-invalid={tooYoung}
        aria-describedby="date-of-birth-note"
        onChange={(e) => handleChange(e.target.value)}
      />
      <p
        id="date-of-birth-note"
        role={tooYoung ? 'alert' : undefined}
        className={`mt-2 text-sm ${tooYoung ? 'text-red-700' : 'text-ink-muted'}`}
      >
        {tooYoung
          ? 'You need to be 18 or over to join Gehtta.'
          : 'As it is on your NIN. Others only see your age.'}
      </p>
    </>
  )
}
