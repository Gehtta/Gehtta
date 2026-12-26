'use client'

import { useRef, useState, ClipboardEvent, KeyboardEvent } from 'react'

const LENGTH = 6

type Props = {
  /** Runs as soon as the last digit is in, typed or pasted */
  onComplete?: (code: string) => void
}

export default function OtpInput({ onComplete }: Props) {
  const [values, setValues] = useState<string[]>(Array(LENGTH).fill(''))
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (index: number, value: string) => {
    if (!/^[0-9]?$/.test(value)) return // digits only, one character
    const next = [...values]
    next[index] = value
    setValues(next)
    if (next.every(Boolean)) onComplete?.(next.join(''))
    if (value && index < LENGTH - 1) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !values[index] && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
  }

  // Pasting the whole code from an email or SMS fills every box
  const handlePaste = (e: ClipboardEvent) => {
    const digits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, LENGTH)
    if (!digits) return
    e.preventDefault()
    setValues(Array.from({ length: LENGTH }, (_, i) => digits[i] ?? ''))
    inputsRef.current[Math.min(digits.length, LENGTH - 1)]?.focus()
    if (digits.length === LENGTH) onComplete?.(digits)
  }

  return (
    <div role="group" aria-label="6-digit code" onPaste={handlePaste} className="flex justify-between gap-2">
      {values.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            inputsRef.current[index] = el
          }}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          aria-label={`Digit ${index + 1} of ${LENGTH}`}
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          className="h-14 w-12 rounded-md border border-accent-mid bg-white text-center text-lg font-semibold text-ink focus:border-accent-strong focus:outline-none"
        />
      ))}
    </div>
  )
}
